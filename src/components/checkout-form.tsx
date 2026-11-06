"use client";

import { useRouter } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import { cardFieldError, cardLast4, isSaudiMobile } from "@/lib/validate";
import type { PaymentMethod } from "@/lib/types";
import { BackButton } from "@/components/back-button";
import { useShop } from "@/components/shop-provider";
import { fieldClass, primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { ViewBeacon } from "@/components/view-beacon";
import { getLocation } from "@/lib/locations";
import { useTranslations } from "next-intl";
import { cloneElement, useEffect, useId, useRef, useState, type FormEvent, type ReactElement } from "react";
import { celebrate } from "@/lib/celebrate";

type FieldErrors = Partial<Record<"recipient" | "phone" | "district" | "line" | "number" | "expiry" | "cvc" | "form", string>>;

export function CheckoutForm() {
  const t = useTranslations("Checkout");
  const tCart = useTranslations("Cart");
  const locale = useAppLocale();
  const router = useRouter();
  const { ready, summary, shop, locationId, placeOrder } = useShop();
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [line, setLine] = useState("");
  const [instructions, setInstructions] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("COD");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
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
    (ecoDelivery ? 350 : 0) + (noPlastic ? 50 : 0) + (ecoPackaging ? 40 : 0) + (digitalReceiptOnly ? 20 : 0);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLElement | null;
    const submitBounds = submitter?.getBoundingClientRect();
    const nextErrors: FieldErrors = {};
    if (recipient.trim().length < 2) nextErrors.recipient = t("errors.recipient");
    if (!isSaudiMobile(phone)) nextErrors.phone = t("errors.phone");
    if (district.trim().length < 2) nextErrors.district = t("errors.district");
    if (line.trim().length < 4) nextErrors.line = t("errors.line");
    let last4: string | undefined;
    if (payment === "CARD") {
      const cardError = cardFieldError(cardNumber, expiry, cvc);
      if (cardError) nextErrors[cardError] = t(`errors.${cardError}`);
      else last4 = cardLast4(cardNumber);
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(null);
      return;
    }

    setPending(true);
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
      paymentMethod: payment,
      cardLast4: last4,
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
    setCardNumber("");
    setCvc("");
    celebrate("checkout", submitBounds ? { x: submitBounds.left + submitBounds.width / 2, y: submitBounds.top } : undefined);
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
        <div className="h-0.5 flex-1 bg-emerald-400 mx-3" />
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-full bg-accent text-xs font-black text-white">
            2
          </span>
          <span className="text-xs font-black text-slate-900">{t("title")}</span>
        </div>
        <div className="h-0.5 flex-1 bg-slate-200 mx-3" />
        <div className="flex items-center gap-2 text-muted">
          <span className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
            3
          </span>
          <span className="hidden sm:inline text-xs font-semibold">Track Order</span>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{t("title")}</h1>
        <p className="mt-1 text-xs text-muted">
          {textOf(summary.store.name, locale)} · {t("eta", { range })}
        </p>
      </div>
      {formError ? (
        <p role="alert" className="rounded-2xl bg-paper px-4 py-3 text-sm text-danger">
          {formError}
        </p>
      ) : null}
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold">{t("address")}</legend>
        <Field label={t("recipient")} error={errors.recipient}>
          <input className={fieldClass} autoComplete="name" value={recipient} onChange={(event) => setRecipient(event.target.value)} />
        </Field>
        <Field label={t("phone")} error={errors.phone}>
          <input className={fieldClass} autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
        </Field>
        <Field label={t("district")} error={errors.district}>
          <input className={fieldClass} autoComplete="address-level2" value={district} onChange={(event) => setDistrict(event.target.value)} />
        </Field>
        <Field label={t("line")} error={errors.line}>
          <input className={fieldClass} autoComplete="address-line1" value={line} onChange={(event) => setLine(event.target.value)} />
        </Field>
        <Field label={t("instructions")} hint={t("instructionsHint")}>
          <textarea
            className={`${fieldClass} h-24 py-3`}
            maxLength={200}
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
          />
        </Field>
      </fieldset>

      {/* Sustainable & Eco-Friendly Delivery Options */}
      <fieldset className="flex flex-col gap-3 rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-emerald-50/50 to-white p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <legend className="flex items-center gap-1.5 text-sm font-bold text-emerald-950">
            <span>🌱</span>
            <span>{locale === "ar" ? "خيارات التوصيل المستدام" : "Sustainable Delivery"}</span>
          </legend>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
            {locale === "ar" ? `وفرت ~${carbonSavedGrams} جرام كربون` : `Saved ~${carbonSavedGrams}g CO₂`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-1">
          {/* Option 1: Eco Batch */}
          <label
            className={`flex cursor-pointer flex-col rounded-2xl border p-3.5 transition-all ${
              ecoDelivery
                ? "border-emerald-500 bg-white ring-2 ring-emerald-500/20 shadow-xs"
                : "border-slate-200 bg-white/70 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-black text-slate-900">
                <input
                  type="radio"
                  name="deliverySpeed"
                  checked={ecoDelivery}
                  onChange={() => setEcoDelivery(true)}
                  className="size-4 accent-emerald-600"
                />
                <span>🌱 {locale === "ar" ? "توصيل ذكي مستدام (دفعات)" : "Eco-Batch Delivery"}</span>
              </span>
              <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-800">
                -2 SAR
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-muted ps-6">
              {locale === "ar"
                ? "دمج ذكي مع طلبات حيك لتخفيض انبعاثات الكربون وأولوية الأسطول الكهربائي."
                : "Grouped with nearby neighborhood drops. Prioritizes EV & cycle fleet."}
            </p>
          </label>

          {/* Option 2: Express Lightning */}
          <label
            className={`flex cursor-pointer flex-col rounded-2xl border p-3.5 transition-all ${
              !ecoDelivery
                ? "border-accent bg-white ring-2 ring-accent/20 shadow-xs"
                : "border-slate-200 bg-white/70 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-black text-slate-900">
                <input
                  type="radio"
                  name="deliverySpeed"
                  checked={!ecoDelivery}
                  onChange={() => setEcoDelivery(false)}
                  className="size-4 accent-accent"
                />
                <span>⚡ {locale === "ar" ? "توصيل سريع مباشر" : "Express Lightning"}</span>
              </span>
              <span className="text-[11px] font-mono font-bold text-slate-700">{range}m</span>
            </div>
            <p className="mt-1.5 text-[11px] text-muted ps-6">
              {locale === "ar"
                ? "انطلاق مباشر وسريع من المتجر إلى باب منزلك فوراً."
                : "Direct point-to-point dispatch without grouping."}
            </p>
          </label>
        </div>

        {/* Eco Packaging & Cutlery Preferences */}
        <div className="mt-2.5 flex flex-col gap-2 rounded-2xl border border-emerald-200/60 bg-emerald-50/40 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            {locale === "ar" ? "تفضيلات تقليل الهدر والتغليف" : "Zero-Waste Packaging Preferences"}
          </p>

          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={noPlastic}
              onChange={(e) => setNoPlastic(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>🍴 {locale === "ar" ? "بدون ملاعق أو شوك بلاستيكية (تقليل البلاستيك)" : "No plastic cutlery or napkins (Save plastic)"}</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={ecoPackaging}
              onChange={(e) => setEcoPackaging(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>📦 {locale === "ar" ? "تغليف ورقي قابل للتحلل والتدوير 100%" : "Minimal biodegradable / recyclable packaging"}</span>
          </label>

          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={digitalReceiptOnly}
              onChange={(e) => setDigitalReceiptOnly(e.target.checked)}
              className="size-4 rounded accent-emerald-600"
            />
            <span>📱 {locale === "ar" ? "فاتورة رقمية فقط (بدون طباعة ورقية)" : "Digital e-receipt only (Tree friendly)"}</span>
          </label>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold">{t("payment")}</legend>
        <PaymentOption
          name="payment"
          checked={payment === "COD"}
          onChange={() => setPayment("COD")}
          title={t("cod")}
          help={t("codHelp")}
        />
        <PaymentOption
          name="payment"
          checked={payment === "CARD"}
          onChange={() => setPayment("CARD")}
          title={t("card")}
          help={t("cardHelp")}
        />
        {payment === "CARD" ? (
          <div className="flex flex-col gap-3 rounded-2xl border border-line p-3">
            <p className="text-sm text-muted">{t("demoNote")}</p>
            <Field label={t("cardNumber")} error={errors.number}>
              <input
                className={fieldClass}
                inputMode="numeric"
                autoComplete="cc-number"
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value)}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label={t("expiry")} error={errors.expiry}>
                <input
                  className={fieldClass}
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(event) => setExpiry(event.target.value)}
                />
              </Field>
              <Field label={t("cvc")} error={errors.cvc}>
                <input
                  className={fieldClass}
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  value={cvc}
                  onChange={(event) => setCvc(event.target.value)}
                />
              </Field>
            </div>
          </div>
        ) : null}
      </fieldset>
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <h2 className="mb-3 text-sm font-bold text-slate-900">{tCart("summary")}</h2>
        <dl className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between text-slate-600">
            <dt>{tCart("subtotal")}</dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(summary.subtotal, locale)}</dd>
          </div>
          <div className="flex justify-between text-slate-600 items-center">
            <dt className="flex items-center gap-1.5">
              <span>{tCart("delivery")}</span>
              {ecoDelivery ? (
                <span className="rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 text-[10px] font-bold text-emerald-700">
                  🌱 {locale === "ar" ? "خصم بيئي" : "Eco Save"}
                </span>
              ) : null}
            </dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(finalDelivery, locale)}</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-slate-100 pt-3 text-base font-black text-slate-900">
            <dt>{tCart("total")}</dt>
            <dd className="tabular-nums text-accent-text">{formatSar(finalTotal, locale)}</dd>
          </div>
        </dl>
      </div>
      <div className="h-28" />
      <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 border-t border-slate-200/80 bg-white/90 px-4 py-3.5 shadow-lg backdrop-blur-xl md:bottom-0">
        <div className="mx-auto max-w-6xl">
          <button type="submit" className={primaryButtonClass} disabled={pending || !summary.store.isOpen}>
            {pending ? t("placing") : `${t("place")} · ${formatSar(finalTotal, locale)}`}
          </button>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactElement<{ id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string }>;
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <label htmlFor={id} className="font-bold text-slate-800">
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

function PaymentOption({
  name,
  checked,
  onChange,
  title,
  help,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  help: string;
}) {
  return (
    <label
      className={`flex min-h-16 cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-all duration-200 ${
        checked
          ? "border-accent bg-rose-50/70 shadow-xs ring-2 ring-accent/20"
          : "border-slate-200/90 bg-white hover:border-slate-300"
      }`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="mt-0.5 size-4 accent-accent"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-slate-900">{title}</span>
        <span className="mt-0.5 block text-xs text-muted">{help}</span>
      </span>
    </label>
  );
}
