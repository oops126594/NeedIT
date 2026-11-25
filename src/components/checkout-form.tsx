"use client";

import { BackButton } from "@/components/back-button";
import { celebrate } from "@/lib/celebrate";
import { fieldClass, primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { ViewBeacon } from "@/components/view-beacon";
import { formatNumber } from "@/lib/format";
import { getLocation } from "@/lib/locations";
import { formatSar } from "@/lib/money";
import { productImage } from "@/lib/photos";
import { textOf } from "@/lib/text";
import { isSaudiMobile } from "@/lib/validate";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
} from "react";
import { useShop } from "./shop-provider";

type FieldErrors = Partial<Record<"recipient" | "phone" | "district" | "line", string>>;

export function CheckoutForm() {
  const t = useTranslations("Checkout");
  const tCart = useTranslations("Cart");
  const locale = useAppLocale();
  const isAr = locale === "ar";
  const router = useRouter();
  const { ready, summary, shop, locationId, placeOrder } = useShop();

  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [line, setLine] = useState("");
  const [instructions, setInstructions] = useState("");

  // Eco Options
  const [ecoDelivery, setEcoDelivery] = useState(true);
  const [noPlastic, setNoPlastic] = useState(true);
  const [ecoPackaging, setEcoPackaging] = useState(true);
  const [digitalReceiptOnly, setDigitalReceiptOnly] = useState(true);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const leaving = useRef(false);

  useEffect(() => {
    if (!ready || hydrated) return;
    const saved = shop.savedAddress;
    const area = getLocation(locationId).district;
    setRecipient(saved?.recipient ?? "");
    setPhone(saved?.phone ?? "");
    setDistrict(shop.place?.district || saved?.district || textOf(area, locale));
    setLine(shop.place?.label || saved?.line || "");
    setInstructions(saved?.instructions ?? "");
    setHydrated(true);
  }, [ready, hydrated, shop.savedAddress, shop.place, locationId, locale]);

  useEffect(() => {
    if (!ready || leaving.current || summary.detailed.length > 0) return;
    router.replace("/cart");
  }, [ready, summary.detailed.length, router]);

  if (!ready) {
    return <p className="px-4 py-8 text-sm text-muted">{tCart("loading")}</p>;
  }

  if (!summary.store) {
    return (
      <p className="px-4 py-8 text-sm text-muted">{leaving.current ? t("placing") : tCart("empty")}</p>
    );
  }

  const range = `${formatNumber(summary.store.deliveryMinMinutes, locale)}–${formatNumber(summary.store.deliveryMaxMinutes, locale)}`;
  const finalDelivery = ecoDelivery ? Math.max(0, summary.delivery - 200) : summary.delivery;
  const finalTotal = summary.subtotal + finalDelivery;
  const carbonSavedGrams =
    (ecoDelivery ? 350 : 0) + (noPlastic ? 50 : 0) + (ecoPackaging ? 40 : 0);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const submitBounds = submitter?.getBoundingClientRect();

    const nextErrors: FieldErrors = {};
    if (recipient.trim().length < 2) nextErrors.recipient = t("errors.recipient");
    if (!isSaudiMobile(phone)) nextErrors.phone = t("errors.phone");
    if (district.trim().length < 2) nextErrors.district = t("errors.district");
    if (line.trim().length < 4) nextErrors.line = t("errors.line");

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(null);
      return;
    }

    setPending(true);
    setFormError(null);
    leaving.current = true;

    const result = await placeOrder({
      address: {
        recipient: recipient.trim(),
        phone: phone.trim(),
        district: district.trim(),
        line: line.trim(),
        instructions: instructions.trim(),
        lat: shop.place?.lat ?? getLocation(locationId).lat,
        lng: shop.place?.lng ?? getLocation(locationId).lng,
      },
      paymentMethod: "COD",
      ecoDelivery,
      noPlastic,
      ecoPackaging,
      digitalReceiptOnly,
      carbonSavedGrams,
    });

    if (!result.ok) {
      leaving.current = false;
      setPending(false);
      setFormError(t(`errors.${result.reason}`));
      return;
    }

    celebrate(
      "checkout",
      submitBounds
        ? {
            x: submitBounds.left + submitBounds.width / 2,
            y: submitBounds.top,
          }
        : undefined,
    );
    window.setTimeout(() => router.push(`/orders/${result.orderId}`), 650);
  }

  return (
    <form onSubmit={(event) => void onSubmit(event)} className="flex flex-col gap-6 px-4 py-5" noValidate>
      <ViewBeacon event="checkout_started" />
      <BackButton />

      {/* Step Progress Tracker */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-2xs backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-full bg-emerald-500 text-xs font-black text-white">
            ✓
          </span>
          <span className="text-xs font-semibold text-slate-700">{tCart("title")}</span>
        </div>
        <span className="h-0.5 w-8 bg-emerald-500" />
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-full bg-rose-500 text-xs font-black text-white shadow-xs shadow-rose-500/30">
            2
          </span>
          <span className="text-xs font-bold text-slate-900">
            {t("title")} · ⚡ {range} {isAr ? "دقيقة" : "min"}
          </span>
        </div>
        <span className="h-0.5 w-8 bg-slate-200" />
        <div className="flex items-center gap-2 text-slate-400">
          <span className="flex size-7 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xs font-bold">
            3
          </span>
          <span className="text-xs">{isAr ? "التتبع" : "Track"}</span>
        </div>
      </div>

      {/* Delivery Address Fieldset */}
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-bold text-slate-900">{t("address")}</legend>
        <Field label={t("recipient")} error={errors.recipient}>
          <input
            className={fieldClass}
            autoComplete="name"
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
          />
        </Field>
        <Field label={t("phone")} error={errors.phone}>
          <input
            className={fieldClass}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="05XXXXXXXX"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </Field>
        <Field label={t("district")} error={errors.district}>
          <input
            className={fieldClass}
            value={district}
            onChange={(event) => setDistrict(event.target.value)}
          />
        </Field>
        <Field label={t("line")} error={errors.line}>
          <input
            className={fieldClass}
            placeholder={isAr ? "مثال: طريق الملك فهد، عمارة 14، شقة 4" : "e.g. King Fahd Rd, Building 14, Apt 4"}
            value={line}
            onChange={(event) => setLine(event.target.value)}
          />
        </Field>
        <Field label={t("instructions")} hint={t("instructionsHint")}>
          <textarea
            className={`${fieldClass} h-20 resize-none py-2`}
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
          />
        </Field>
      </fieldset>

      {/* Eco Delivery Options */}
      <fieldset className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
        <legend className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
          <span>🌱</span>
          <span>{isAr ? "خيارات التوصيل المستدام والصديق للبيئة" : "Eco-Friendly Delivery Options"}</span>
        </legend>
        <div className="mt-3 flex flex-col gap-2.5 text-xs text-emerald-900 font-medium">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={ecoDelivery}
              onChange={(e) => setEcoDelivery(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>⚡ {isAr ? "توصيل بالمركبات الكهربائية / الدراجات (خصم 2 ريال)" : "EV / Bicycle Dispatch (Save 2 SAR)"}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={noPlastic}
              onChange={(e) => setNoPlastic(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>🛍️ {isAr ? "أكياس ورقية قابلة للتحلل بدون بلاستيك" : "100% Biodegradable bags, no plastic"}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={ecoPackaging}
              onChange={(e) => setEcoPackaging(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>📦 {isAr ? "تغليف كرتوني صديق للبيئة وقابل لإعادة التدوير" : "Recycled eco cardboard packaging"}</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={digitalReceiptOnly}
              onChange={(e) => setDigitalReceiptOnly(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>📱 {isAr ? "فاتورة إلكترونية رقمية فقط بدون ورق" : "Digital e-receipt only (Tree friendly)"}</span>
          </label>
        </div>
      </fieldset>

      {/* Payment on Delivery Section */}
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-bold text-slate-900">{t("payment")}</legend>
        <div className="flex items-start gap-3.5 rounded-2xl border border-rose-500 bg-rose-50/60 p-4 shadow-xs ring-2 ring-rose-500/20">
          <input
            type="radio"
            name="payment"
            checked
            readOnly
            className="mt-1 size-4 accent-rose-500"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-900">{t("cod")}</span>
              <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-[10px] shadow-xs">
                💵 COD
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-600">{t("codHelp")}</p>
          </div>
        </div>
      </fieldset>

      {/* Order Summary & Pricing Breakdown */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">{tCart("summary")}</h2>
          <span className="text-xs font-semibold text-muted">
            {summary.detailed.reduce((sum, item) => sum + item.line.quantity, 0)} {isAr ? "منتجات" : "items"}
          </span>
        </div>

        {/* Compact item preview packshots */}
        <div className="mb-4 flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {summary.detailed.map((item) => (
            <div
              key={item.product.id}
              className="relative size-14 shrink-0 rounded-xl img-stage p-1.5 product-shadow border border-slate-100/80"
              title={textOf(item.product.name, locale)}
            >
              <img
                src={productImage(item.product.id, item.product.categoryId)}
                alt=""
                className="size-full object-contain"
              />
              <span className="absolute -top-1.5 -end-1.5 flex size-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-black text-white shadow-xs">
                {item.line.quantity}
              </span>
            </div>
          ))}
        </div>

        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between text-slate-600">
            <dt>{tCart("subtotal")}</dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(summary.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between text-slate-600 items-center">
            <dt className="flex items-center gap-1.5">
              <span>{tCart("delivery")}</span>
              {ecoDelivery && (
                <span className="rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 text-[10px] font-bold text-emerald-700">
                  🌱 {isAr ? "خصم بيئي" : "Eco Save"}
                </span>
              )}
            </dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(finalDelivery, locale)}</dd>
          </div>
          <div className="border-t border-slate-100 pt-2.5 flex justify-between font-bold text-base text-slate-950">
            <dt>{tCart("total")}</dt>
            <dd className="tabular-nums text-rose-600">{formatSar(finalTotal, locale)}</dd>
          </div>
        </dl>
      </div>

      {formError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
          ⚠️ {formError}
        </div>
      )}

      {/* Submit CTA Button */}
      <button
        type="submit"
        disabled={pending}
        className={`${primaryButtonClass} h-13 rounded-2xl text-base shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2`}
      >
        {pending ? (
          <span className="size-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
        ) : (
          <>
            <span>
              {isAr
                ? `تأكيد الطلب — الدفع عند الاستلام (${formatSar(finalTotal, locale)})`
                : `Confirm Order — Pay on Delivery (${formatSar(finalTotal, locale)})`}
            </span>
            <span>➔</span>
          </>
        )}
      </button>

      {/* Saudi E-Commerce Law Consent Notice */}
      <p className="text-center text-[11px] text-slate-500 leading-normal">
        {isAr ? (
          <>
            بتأكيد طلبك، فإنك توافق على{" "}
            <Link href="/terms" className="underline hover:text-slate-900 font-semibold">
              الشروط والأحكام
            </Link>
            ، و
            <Link href="/privacy" className="underline hover:text-slate-900 font-semibold">
              سياسة الخصوصية
            </Link>
            ، و
            <Link href="/returns" className="underline hover:text-slate-900 font-semibold">
              سياسة الاسترجاع
            </Link>
            .
          </>
        ) : (
          <>
            By confirming your order, you agree to our{" "}
            <Link href="/terms" className="underline hover:text-slate-900 font-semibold">
              Terms of Service
            </Link>
            ,{" "}
            <Link href="/privacy" className="underline hover:text-slate-900 font-semibold">
              Privacy Policy
            </Link>
            , and{" "}
            <Link href="/returns" className="underline hover:text-slate-900 font-semibold">
              Return Policy
            </Link>
            .
          </>
        )}
      </p>
    </form>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactElement<{ id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string }>;
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-bold text-slate-800">
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {cloneElement(children, {
        id,
        "aria-invalid": Boolean(error) || undefined,
        "aria-describedby": describedBy,
      })}
      {error ? (
        <p id={`${id}-error`} className="text-xs font-semibold text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
