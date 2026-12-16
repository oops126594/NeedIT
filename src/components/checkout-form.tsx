"use client";

import { CheckIcon, ChevronDownIcon, ClockIcon } from "@/components/icons";
import { ProductImage } from "@/components/product-image";
import { fieldClass, primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { ViewBeacon } from "@/components/view-beacon";
import { Link, useRouter } from "@/i18n/navigation";
import { celebrate } from "@/lib/celebrate";
import { formatNumber } from "@/lib/format";
import { getLocation } from "@/lib/locations";
import { calculateDeliveryFee, formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import { isSaudiMobile } from "@/lib/validate";
import { useTranslations } from "next-intl";
import { cloneElement, useEffect, useId, useRef, useState, type FormEvent, type ReactElement } from "react";
import { useShop } from "./shop-provider";

type FieldErrors = Partial<Record<"recipient" | "phone" | "district" | "line", string>>;

const panelClass = "rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5";

export function CheckoutForm() {
  const t = useTranslations("Cart");
  const { ready } = useShop();

  return ready ? <ReadyCheckout /> : <p role="status" className="py-8 text-sm text-muted">{t("loading")}</p>;
}

function ReadyCheckout() {
  const t = useTranslations("Checkout");
  const tCart = useTranslations("Cart");
  const locale = useAppLocale();
  const router = useRouter();
  const { summary, shop, locationId, placeOrder } = useShop();
  const location = getLocation(locationId);
  const saved = shop.savedAddress;

  const [recipient, setRecipient] = useState(saved?.recipient ?? "");
  const [phone, setPhone] = useState(saved?.phone ?? "");
  const [district, setDistrict] = useState(shop.place?.district || saved?.district || textOf(location.district, locale));
  const [line, setLine] = useState(shop.place?.label || saved?.line || "");
  const [instructions, setInstructions] = useState(saved?.instructions ?? "");
  const [ecoDelivery, setEcoDelivery] = useState(true);
  const [noPlastic, setNoPlastic] = useState(true);
  const [ecoPackaging, setEcoPackaging] = useState(true);
  const [digitalReceiptOnly, setDigitalReceiptOnly] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const submitting = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const errorMessage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formError) errorMessage.current?.focus();
    else if (Object.keys(errors).length) {
      const firstInvalid = form.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalid?.focus({ preventScroll: true });
      firstInvalid?.scrollIntoView({ block: "center" });
    }
  }, [errors, formError]);

  if (orderId) {
    return (
      <section className={`${panelClass} mx-auto mt-4 max-w-md text-center`}>
        <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-[#ECFDF3] text-[#14532D]">
          <CheckIcon aria-hidden="true" className="size-6" />
        </span>
        <h1 role="status" className="mb-4 text-xl font-extrabold">{t("placed")}</h1>
        <Link href={`/orders/${orderId}`} className={primaryButtonClass}>{t("trackOrder")}</Link>
      </section>
    );
  }

  if (!summary.store) {
    return (
      <section className={`${panelClass} mx-auto mt-4 max-w-md`}>
        <h1 className="text-xl font-extrabold">{t("title")}</h1>
        <p className="my-3 text-sm text-muted" role="status">{pending ? t("placing") : tCart("empty")}</p>
        {!pending && <Link href="/cart" className={primaryButtonClass}>{t("backToCart")}</Link>}
      </section>
    );
  }

  const closed = !summary.store.isOpen;
  const range = `${formatNumber(summary.store.deliveryMinMinutes, locale)}–${formatNumber(summary.store.deliveryMaxMinutes, locale)}`;
  const finalDelivery = calculateDeliveryFee(summary.subtotal, { ecoDelivery });
  const finalTotal = summary.subtotal + finalDelivery;
  const ecoSavings = calculateDeliveryFee(summary.subtotal) - calculateDeliveryFee(summary.subtotal, { ecoDelivery: true });
  const itemCount = summary.detailed.reduce((sum, item) => sum + item.line.quantity, 0);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || closed) return;

    const nextErrors: FieldErrors = {};
    if (recipient.trim().length < 2) nextErrors.recipient = t("errors.recipient");
    if (!isSaudiMobile(phone)) nextErrors.phone = t("errors.phone");
    if (district.trim().length < 2) nextErrors.district = t("errors.district");
    if (line.trim().length < 4) nextErrors.line = t("errors.line");

    setErrors(nextErrors);
    setFormError(null);
    if (Object.keys(nextErrors).length > 0) return;

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const bounds = submitter?.getBoundingClientRect();

    submitting.current = true;
    setPending(true);

    try {
      const result = await placeOrder({
        address: {
          recipient: recipient.trim(),
          phone: phone.trim(),
          district: district.trim(),
          line: line.trim(),
          instructions: instructions.trim(),
          lat: shop.place?.lat ?? location.lat,
          lng: shop.place?.lng ?? location.lng,
        },
        paymentMethod: "COD",
        ecoDelivery,
        noPlastic,
        ecoPackaging,
        digitalReceiptOnly,
        carbonSavedGrams: (ecoDelivery ? 350 : 0) + (noPlastic ? 50 : 0) + (ecoPackaging ? 40 : 0),
      });

      if (!result.ok) {
        setFormError(result.reason);
        return;
      }

      setOrderId(result.orderId);
      celebrate("checkout", bounds && { x: bounds.left + bounds.width / 2, y: bounds.top });
      router.replace(`/orders/${result.orderId}`);
    } catch {
      setFormError("connection");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <form ref={form} onSubmit={(event) => void onSubmit(event)} className="mx-auto max-w-5xl space-y-5 pb-20 md:pb-8" noValidate>
      <ViewBeacon event="checkout_started" />
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#0F2320] sm:text-3xl">{t("title")}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <ClockIcon aria-hidden="true" className="size-4 text-[#14532D]" />
            {t("eta", { range })}
          </p>
        </div>
        <Link href="/cart" className={secondaryButtonClass}>{t("backToCart")}</Link>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.75fr)] lg:gap-6">
        <div className="min-w-0 space-y-4">
          <fieldset className={`${panelClass} grid min-w-0 gap-4 sm:grid-cols-2`} disabled={pending}>
            <legend className="px-1 text-sm font-extrabold text-[#0F2320]">{t("address")}</legend>
            <Field label={t("recipient")} error={errors.recipient}>
              <input className={fieldClass} autoComplete="name" required value={recipient} onChange={(event) => setRecipient(event.target.value)} />
            </Field>
            <Field label={t("phone")} error={errors.phone}>
              <input className={`${fieldClass} text-start`} dir="ltr" type="tel" inputMode="tel" autoComplete="tel" placeholder="05XXXXXXXX" required value={phone} onChange={(event) => setPhone(event.target.value)} />
            </Field>
            <Field label={t("district")} error={errors.district}>
              <input className={fieldClass} autoComplete="address-level3" required value={district} onChange={(event) => setDistrict(event.target.value)} />
            </Field>
            <Field label={t("line")} error={errors.line}>
              <input className={fieldClass} autoComplete="address-line1" required value={line} onChange={(event) => setLine(event.target.value)} />
            </Field>
            <div className="sm:col-span-2">
              <Field label={t("instructions")} hint={t("instructionsHint")}>
                <textarea className={`${fieldClass} h-20 resize-y py-2`} rows={2} maxLength={200} value={instructions} onChange={(event) => setInstructions(event.target.value)} />
              </Field>
            </div>
          </fieldset>

          <section className={panelClass} aria-label={t("payment")}>
            <h2 className="mb-3 text-sm font-extrabold text-[#0F2320]">{t("payment")}</h2>
            <div className="flex gap-3 rounded-xl border border-[#BBF7D0] bg-[#ECFDF3] p-3.5 text-[#14532D]">
              <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="font-bold">{t("cod")}</p>
                <p className="mt-1 text-sm">{t("codHelp")}</p>
              </div>
            </div>
          </section>

          <details className={`${panelClass} group p-0 sm:p-0`}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 text-sm font-bold text-[#0F2320] focus-visible:outline-2 focus-visible:outline-[#14532D] marker:content-none [&::-webkit-details-marker]:hidden">
              {t("preferences")}
              <ChevronDownIcon aria-hidden="true" className="size-4 shrink-0 group-open:rotate-180" />
            </summary>
            <fieldset disabled={pending} aria-label={t("preferences")} className="space-y-1 border-t border-[#E5E7EB] px-4 py-2 text-sm">
              <Preference checked={ecoDelivery} onChange={setEcoDelivery} label={ecoSavings > 0 ? t("ecoDeliverySavings", { amount: formatSar(ecoSavings, locale) }) : t("ecoDelivery")} />
              <Preference checked={noPlastic} onChange={setNoPlastic} label={t("noPlastic")} />
              <Preference checked={ecoPackaging} onChange={setEcoPackaging} label={t("ecoPackaging")} />
              <Preference checked={digitalReceiptOnly} onChange={setDigitalReceiptOnly} label={t("digitalReceipt")} />
            </fieldset>
          </details>
        </div>

        <section className={`${panelClass} min-w-0`} aria-labelledby="checkout-summary">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 id="checkout-summary" className="font-extrabold text-[#0F2320]">{tCart("summary")}</h2>
              <p className="mt-1 text-xs text-muted">{textOf(summary.store.name, locale)}</p>
            </div>
            <span className="text-xs text-muted">{t("itemCount", { count: itemCount })}</span>
          </div>

          <ul className="my-4 max-h-56 divide-y divide-[#E5E7EB] overflow-y-auto border-y border-[#E5E7EB]">
            {summary.detailed.map((item) => (
              <li key={item.product.id} className="flex items-center gap-2 py-2 text-xs">
                <span className="size-9 shrink-0 overflow-hidden rounded-lg border border-[#E5E7EB] p-0.5" aria-hidden="true">
                  <ProductImage productId={item.product.id} categoryId={item.product.categoryId} imageUrl={item.product.imageUrl} compact alt="" />
                </span>
                <span className="min-w-0 flex-1 break-words font-semibold">{textOf(item.product.name, locale)}</span>
                <span className="shrink-0 text-muted">×{formatNumber(item.line.quantity, locale)}</span>
                <span className="shrink-0 font-semibold tabular-nums">{formatSar(item.lineHalalas, locale)}</span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-3 text-muted"><dt>{tCart("subtotal")}</dt><dd className="tabular-nums">{formatSar(summary.subtotal, locale)}</dd></div>
            <div className="flex justify-between gap-3 text-muted"><dt>{tCart("delivery")}</dt><dd className="tabular-nums">{formatSar(finalDelivery, locale)}</dd></div>
            <div className="flex justify-between gap-3 border-t border-[#E5E7EB] pt-3 font-extrabold text-[#0F2320]"><dt>{t("dueOnDelivery")}</dt><dd className="tabular-nums">{formatSar(finalTotal, locale)}</dd></div>
          </dl>

          {closed && <p role="status" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{tCart("closed")}</p>}
          {formError && (
            <div ref={errorMessage} tabIndex={-1} role="alert" className="mt-4 scroll-mb-36 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 focus-visible:outline-2">
              {t(`errors.${formError}`)}
              {formError === "auth" && <Link href={{ pathname: "/account", query: { next: "/checkout" } }} className="ms-2 font-bold underline">{t("signIn")}</Link>}
            </div>
          )}

          <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-30 border-t border-[#E5E7EB] bg-white px-4 py-2.5 shadow-[0_-4px_18px_rgba(20,83,45,0.08)] md:static md:mt-4 md:border-0 md:p-0 md:shadow-none">
            <button type="submit" disabled={pending || closed} className={`${primaryButtonClass} mx-auto flex min-h-12 max-w-5xl flex-wrap gap-x-3 px-3`}>
              {pending ? <span role="status" className="flex items-center gap-2"><span aria-hidden="true" className="size-4 rounded-full border-2 border-white border-t-transparent motion-safe:animate-spin" />{t("placing")}</span> : <><span>{t("place")}</span><span className="font-semibold tabular-nums">{formatSar(finalTotal, locale)}</span></>}
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            {t.rich("consent", {
              terms: (label) => <Link href="/terms" className="font-semibold underline">{label}</Link>,
              privacy: (label) => <Link href="/privacy" className="font-semibold underline">{label}</Link>,
              returns: (label) => <Link href="/returns" className="font-semibold underline">{label}</Link>,
            })}
          </p>
        </section>
      </div>
    </form>
  );
}

function Preference({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-5 shrink-0 accent-[#14532D]" />
      <span>{label}</span>
    </label>
  );
}

function Field({ label, hint, error, children }: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactElement<{ id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string }>;
}) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#0F2320]">{label}</label>
      {cloneElement(children, { id, "aria-invalid": Boolean(error) || undefined, "aria-describedby": describedBy })}
      {hint && <p id={`${id}-hint`} className="text-xs text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="text-xs font-semibold text-danger">{error}</p>}
    </div>
  );
}
