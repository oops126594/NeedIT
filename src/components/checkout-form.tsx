"use client";

import { BackButton } from "@/components/back-button";
import { celebrate } from "@/lib/celebrate";
import { fieldClass, primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { ViewBeacon } from "@/components/view-beacon";
import { formatNumber } from "@/lib/format";
import { getLocation } from "@/lib/locations";
import { calculateDeliveryFee, formatSar } from "@/lib/money";
import { ProductImage } from "@/components/product-image";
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
import { CheckIcon, ClockIcon, ShieldCheckIcon } from "@/components/icons";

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
  const finalDelivery = calculateDeliveryFee(summary.subtotal, { ecoDelivery });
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
      <div className="flex items-center justify-between rounded-2xl border border-[#EAEFEA] bg-white p-3.5 sm:px-6 shadow-[0_2px_8px_rgba(20,83,45,0.03)]">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-[#16A34A] text-xs font-bold text-white">
            <CheckIcon className="size-3.5" />
          </span>
          <span className="text-xs font-semibold text-[#0F2320]">{tCart("title")}</span>
        </div>
        <span className="h-px w-8 bg-[#16A34A]" />
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-full bg-[#14532D] text-xs font-extrabold text-[#FDE68A]">
            2
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2320]">
            <span>{t("title")}</span>
            <span className="text-[#CBD5E1]">·</span>
            <ClockIcon className="size-3.5 text-[#14532D]" />
            <span>{range} {isAr ? "دقيقة" : "min"}</span>
          </span>
        </div>
        <span className="h-px w-8 bg-[#E5E7EB]" />
        <div className="flex items-center gap-2 text-[#5C6B67]">
          <span className="flex size-6 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] text-xs font-bold">
            3
          </span>
          <span className="text-xs">{isAr ? "التتبع" : "Track"}</span>
        </div>
      </div>

      {/* Delivery Address Fieldset */}
      <fieldset className="flex flex-col gap-3 rounded-2xl border border-[#EAEFEA] bg-white p-4 sm:p-5">
        <legend className="px-1 text-sm font-extrabold text-[#0F2320]">{t("address")}</legend>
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
      <fieldset className="rounded-2xl border border-[#EAEFEA] bg-white p-4 sm:p-5">
        <legend className="px-1 text-sm font-extrabold text-[#0F2320] flex items-center gap-1.5">
          <ShieldCheckIcon className="size-4 text-[#14532D]" />
          <span>{isAr ? "خيارات التوصيل المستدام" : "Fulfillment & Sustainability Preferences"}</span>
        </legend>
        <div className="mt-2.5 flex flex-col gap-2.5 text-xs text-[#0F2320] font-medium">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={ecoDelivery}
              onChange={(e) => setEcoDelivery(e.target.checked)}
              className="size-4 rounded accent-[#14532D]"
            />
            <span>{isAr ? "توصيل بالمركبات الكهربائية / الدراجات (خصم 2 ريال)" : "EV / Bicycle Dispatch (Save 2 SAR)"}</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={noPlastic}
              onChange={(e) => setNoPlastic(e.target.checked)}
              className="size-4 rounded accent-[#14532D]"
            />
            <span>{isAr ? "أكياس ورقية قابلة للتحلل بدون بلاستيك" : "Biodegradable paper packaging, no plastic"}</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={ecoPackaging}
              onChange={(e) => setEcoPackaging(e.target.checked)}
              className="size-4 rounded accent-[#14532D]"
            />
            <span>{isAr ? "تغليف كرتوني قابل لإعادة التدوير" : "Recycled cardboard packaging"}</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={digitalReceiptOnly}
              onChange={(e) => setDigitalReceiptOnly(e.target.checked)}
              className="size-4 rounded accent-[#14532D]"
            />
            <span>{isAr ? "فاتورة إلكترونية رقمية فقط بدون ورق" : "Digital e-receipt only"}</span>
          </label>
        </div>
      </fieldset>

      {/* Payment on Delivery Section */}
      <fieldset className="flex flex-col gap-3 rounded-2xl border border-[#EAEFEA] bg-white p-4 sm:p-5">
        <legend className="px-1 text-sm font-extrabold text-[#0F2320]">{t("payment")}</legend>
        <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#14532D] bg-[#ECFDF3] p-4">
          <input
            type="radio"
            name="payment"
            checked
            readOnly
            className="mt-1 size-4 accent-[#14532D]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#0F2320]">{t("cod")}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#14532D] text-[#FDE68A] font-extrabold text-[10px]">
                COD / MADA
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#14532D]">{t("codHelp")}</p>
          </div>
        </div>
      </fieldset>

      {/* Order Summary & Pricing Breakdown */}
      <div className="rounded-2xl border border-[#EAEFEA] bg-white p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#0F2320]">{tCart("summary")}</h2>
          <span className="text-xs font-semibold text-[#5C6B67]">
            {(() => {
              const count = summary.detailed.reduce((sum, item) => sum + item.line.quantity, 0);
              if (isAr) return count === 1 ? "منتج واحد" : `${count} منتجات`;
              return `${count} ${count === 1 ? "item" : "items"}`;
            })()}
          </span>
        </div>

        {/* Compact item preview packshots */}
        <div className="mb-4 flex items-center gap-2.5 overflow-x-auto pt-2 pb-1 scrollbar-none">
          {summary.detailed.map((item) => (
            <div
              key={item.product.id}
              className="relative size-14 shrink-0"
              title={textOf(item.product.name, locale)}
            >
              <div className="size-full overflow-hidden rounded-xl border border-[#EAEFEA] bg-white p-1">
                <ProductImage
                  productId={item.product.id}
                  categoryId={item.product.categoryId}
                  imageUrl={item.product.imageUrl}
                  compact
                  alt={textOf(item.product.name, locale)}
                />
              </div>
              <span className="absolute -top-1.5 -end-1.5 z-10 flex size-5 items-center justify-center rounded-full bg-[#14532D] text-[10px] font-extrabold text-[#FDE68A] ring-2 ring-white">
                {item.line.quantity}
              </span>
            </div>
          ))}
        </div>

        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between text-[#5C6B67]">
            <dt>{tCart("subtotal")}</dt>
            <dd className="font-bold tabular-nums text-[#0F2320]">{formatSar(summary.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between text-[#5C6B67] items-center">
            <dt className="flex items-center gap-1.5">
              <span>{tCart("delivery")}</span>
              {ecoDelivery && (
                <span className="rounded-full bg-[#ECFDF3] border border-[#BBF7D0] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                  {isAr ? "خصم التوصيل" : "Eco Save"}
                </span>
              )}
            </dt>
            <dd className="font-bold tabular-nums text-[#0F2320]">{formatSar(finalDelivery, locale)}</dd>
          </div>
          <div className="border-t border-[#F0F2F0] pt-2.5 flex justify-between font-extrabold text-base text-[#0F2320]">
            <dt>{tCart("total")}</dt>
            <dd className="tabular-nums text-[#14532D]">{formatSar(finalTotal, locale)}</dd>
          </div>
        </dl>
      </div>

      {formError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
          {formError}
        </div>
      )}

      <fieldset className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
        <legend className="px-1 font-bold">{isAr ? "طريقة الدفع" : "Payment method"}</legend>
        <label className="flex items-center gap-2"><input type="radio" name="paymentMethod" value="COD" checked readOnly />
          {isAr ? "الدفع النقدي عند الاستلام" : "Cash on Delivery"}
        </label>
        <p className="mt-2 text-xs">{isAr ? "يبقى الدفع قيد الانتظار حتى يؤكد المندوب استلام النقد." : "Payment stays pending until your courier confirms cash collection."}</p>
      </fieldset>
      {/* Submit CTA Button */}
      <button
        type="submit"
        disabled={pending}
        className={`${primaryButtonClass} h-12 rounded-full text-sm flex items-center justify-center gap-2`}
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
