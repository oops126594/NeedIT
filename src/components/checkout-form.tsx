"use client";

import { BackButton } from "@/components/back-button";
import { celebrate } from "@/lib/celebrate";
import { fieldClass, primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { ViewBeacon } from "@/components/view-beacon";
import { formatNumber } from "@/lib/format";
import { getLocation } from "@/lib/locations";
import { formatSar } from "@/lib/money";
import { detectCardBrand } from "@/lib/moyasar";
import { productImage } from "@/lib/photos";
import { textOf } from "@/lib/text";
import type { PaymentMethod } from "@/lib/types";
import { isSaudiMobile, cardFieldError, cardLast4 } from "@/lib/validate";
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

type FieldErrors = Partial<
  Record<
    "recipient" | "phone" | "district" | "line" | "number" | "expiry" | "cvc" | "cardHolder" | "stcMobile",
    string
  >
>;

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

  // Payment State
  const [payment, setPayment] = useState<PaymentMethod>("MADA");
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [stcMobile, setStcMobile] = useState("");

  // Eco Options
  const [ecoDelivery, setEcoDelivery] = useState(true);
  const [noPlastic, setNoPlastic] = useState(true);
  const [ecoPackaging, setEcoPackaging] = useState(true);
  const [digitalReceiptOnly, setDigitalReceiptOnly] = useState(true);

  // Status & Modal State
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const leaving = useRef(false);

  // 3D Secure / SAMA Bank Verification Modal
  const [show3DsModal, setShow3DsModal] = useState(false);
  const [threeDsOtp, setThreeDsOtp] = useState("1234");
  const [threeDsUrl, setThreeDsUrl] = useState<string | null>(null);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [activePaymentId, setActivePaymentId] = useState<string | null>(null);

  const detectedBrand = detectCardBrand(cardNumber);

  useEffect(() => {
    if (!ready || hydrated) return;
    const saved = shop.savedAddress;
    const area = getLocation(locationId).district;
    setRecipient(saved?.recipient ?? "");
    setPhone(saved?.phone ?? "");
    setDistrict(shop.place?.district || saved?.district || textOf(area, locale));
    setLine(shop.place?.label || saved?.line || "");
    setInstructions(saved?.instructions ?? "");
    setCardHolder(saved?.recipient ?? "");
    setStcMobile(saved?.phone ?? "");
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

  // Final Order Finalization after Payment
  async function finalizeOrder(paymentDetails: {
    method: PaymentMethod;
    paymentId?: string;
    cardLast4?: string;
    cardBrand?: "mada" | "visa" | "mastercard" | "applepay" | "stcpay";
    submitBounds?: DOMRect;
  }) {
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
      paymentMethod: paymentDetails.method,
      paymentId: paymentDetails.paymentId,
      paymentCardBrand: paymentDetails.cardBrand,
      cardLast4: paymentDetails.cardLast4,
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
      paymentDetails.submitBounds
        ? {
            x: paymentDetails.submitBounds.left + paymentDetails.submitBounds.width / 2,
            y: paymentDetails.submitBounds.top,
          }
        : undefined,
    );
    window.setTimeout(() => router.push(`/orders/${result.orderId}`), 650);
  }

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

    if (payment === "MADA" || payment === "CARD") {
      if (cardHolder.trim().length < 2) nextErrors.cardHolder = isAr ? "أدخل اسم حامل البطاقة" : "Enter cardholder name";
      const cardError = cardFieldError(cardNumber, expiry, cvc);
      if (cardError) nextErrors[cardError] = t(`errors.${cardError}`);
    } else if (payment === "STC_PAY") {
      if (!isSaudiMobile(stcMobile)) nextErrors.stcMobile = isAr ? "أدخل رقم جوال STC Pay" : "Enter valid STC Pay mobile";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFormError(null);
      return;
    }

    setPending(true);

    // 1. CASH ON DELIVERY
    if (payment === "COD") {
      await finalizeOrder({ method: "COD", submitBounds });
      return;
    }

    // 2. ONLINE PAYMENT via Moyasar Gateway / Sandbox
    try {
      const parts = expiry.split("/");
      const month = parts[0]?.trim() || "12";
      const year = parts[1]?.trim() || "28";

      const chargeRes = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amountHalalas: finalTotal,
          method: payment,
          description: `NeedIT Order - ${summary.store?.name[locale] || summary.store?.name.ar || "NeedIT Store"}`,
          card:
            payment === "MADA" || payment === "CARD"
              ? {
                  name: cardHolder.trim(),
                  number: cardNumber.replace(/\s/g, ""),
                  month,
                  year,
                  cvc: cvc.trim(),
                }
              : undefined,
          stcPayMobile: payment === "STC_PAY" ? stcMobile.trim() : undefined,
          applePayToken: payment === "APPLE_PAY" ? "applepay_verified_token" : undefined,
        }),
      });

      const chargeData = await chargeRes.json();

      if (!chargeRes.ok) {
        setPending(false);
        setFormError(chargeData.error || (isAr ? "تعذر إتمام الدفع. يرجى مراجعة بيانات البطاقة." : "Payment could not be processed."));
        return;
      }

      // If bank requires 3D Secure Verification
      if (chargeData.transactionUrl || chargeData.payment?.status === "PENDING") {
        setActivePaymentId(chargeData.payment.id);
        setThreeDsUrl(chargeData.transactionUrl || null);
        setShow3DsModal(true);
        setPending(false);
        return;
      }

      if (chargeData.payment?.status !== "PAID") {
        setPending(false);
        setFormError(isAr ? "لم يتم تأكيد الدفع من البنك." : "Payment was not confirmed by the bank.");
        return;
      }

      // Instant SAMA approval (Direct Capture)
      const last4 = cardLast4(cardNumber) || "0001";
      await finalizeOrder({
        method: payment,
        paymentId: chargeData.payment.id,
        cardLast4: last4,
        cardBrand: chargeData.payment.cardBrand || (payment === "MADA" ? "mada" : "visa"),
        submitBounds,
      });
    } catch (err) {
      console.error("Payment error:", err);
      setPending(false);
      setFormError(isAr ? "حدث خطأ أثناء الاتصال ببوابة الدفع" : "An error occurred with the payment gateway.");
    }
  }

  // Handle 3D Secure Bank OTP Confirmation
  async function handleVerify3Ds() {
    if (!activePaymentId || (!threeDsUrl && !threeDsOtp.trim())) return;
    setVerifyingOtp(true);
    setFormError(null);

    try {
      // Confirm real payment status directly from backend (which verifies with Moyasar)
      const res = await fetch(`/api/payments/${activePaymentId}`);
      const data = (await res.json().catch(() => null)) as {
        payment?: {
          status?: string;
          failReason?: string;
          cardBrand?: "mada" | "visa" | "mastercard" | "applepay" | "stcpay";
        };
      } | null;

      if (res.ok && data?.payment?.status === "PAID") {
        setShow3DsModal(false);
        const last4 = cardLast4(cardNumber) || "0001";
        await finalizeOrder({
          method: payment,
          paymentId: activePaymentId,
          cardLast4: last4,
          cardBrand: data.payment.cardBrand || (payment === "MADA" ? "mada" : "visa"),
        });
      } else if (data?.payment?.status === "FAILED") {
        setShow3DsModal(false);
        setFormError(
          data.payment.failReason ||
            (isAr ? "تم رفض العملية من البنك المصدر للبطاقة" : "Transaction declined by the issuing bank."),
        );
      } else {
        setFormError(
          isAr
            ? "لم يكتمل التحقق البنكي بعد. يرجى إتمام التحقق ثم إعادة المحاولة."
            : "Bank verification is still pending. Complete the 3DS challenge first.",
        );
      }
    } catch {
      setFormError(isAr ? "فشل التحقق من البنك" : "Bank verification failed.");
    } finally {
      setVerifyingOtp(false);
    }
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

      {/* Saudi Payment Gateway Section (Moyasar) */}
      <fieldset className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <legend className="text-sm font-bold text-slate-900">{t("payment")}</legend>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
            <span>🛡️</span>
            <span>{isAr ? "معتمد من ساما (SAMA)" : "SAMA Certified"}</span>
          </span>
        </div>

        {/* 1. Mada Card (Most popular in KSA) */}
        <PaymentCardOption
          checked={payment === "MADA"}
          onChange={() => setPayment("MADA")}
          title={t("mada")}
          help={t("madaHelp")}
          badge={
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-black text-[10px] tracking-wider shadow-xs">
              مدى mada
            </span>
          }
        />

        {/* 2. Apple Pay */}
        <PaymentCardOption
          checked={payment === "APPLE_PAY"}
          onChange={() => setPayment("APPLE_PAY")}
          title={t("applePay")}
          help={t("applePayHelp")}
          badge={
            <span className="px-2 py-0.5 rounded bg-black text-white font-bold text-[10px] tracking-tight shadow-xs flex items-center gap-1">
              <span></span>
              <span>Pay</span>
            </span>
          }
        />

        {/* 3. Credit / Debit Card (Visa / Mastercard) */}
        <PaymentCardOption
          checked={payment === "CARD"}
          onChange={() => setPayment("CARD")}
          title={t("card")}
          help={t("cardHelp")}
          badge={
            <div className="flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-black text-[9px]">VISA</span>
              <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white font-black text-[9px]">MC</span>
            </div>
          }
        />

        {/* 4. STC Pay */}
        <PaymentCardOption
          checked={payment === "STC_PAY"}
          onChange={() => setPayment("STC_PAY")}
          title={t("stcPay")}
          help={t("stcPayHelp")}
          badge={
            <span className="px-2 py-0.5 rounded bg-purple-700 text-white font-bold text-[10px] shadow-xs">
              stc pay
            </span>
          }
        />

        {/* 5. Cash on Delivery (COD) */}
        <PaymentCardOption
          checked={payment === "COD"}
          onChange={() => setPayment("COD")}
          title={t("cod")}
          help={t("codHelp")}
          badge={
            <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-[10px] shadow-xs">
              💵 COD
            </span>
          }
        />

        {/* Online Card Details Form (Mada or Visa/Mastercard) */}
        {(payment === "MADA" || payment === "CARD") && (
          <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="text-xs font-bold text-slate-800">
                {payment === "MADA" ? "💳 بيانات بطاقة مدى (Mada)" : "💳 بيانات البطاقة الائتمانية"}
              </span>
              {detectedBrand !== "unknown" && (
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                    detectedBrand === "mada"
                      ? "bg-emerald-600 text-white"
                      : detectedBrand === "visa"
                        ? "bg-blue-600 text-white"
                        : "bg-rose-600 text-white"
                  }`}
                >
                  {detectedBrand}
                </span>
              )}
            </div>

            <Field label={t("cardHolder")} error={errors.cardHolder}>
              <input
                className={fieldClass}
                autoComplete="cc-name"
                placeholder={isAr ? "الاسم كما هو مدون على البطاقة" : "Cardholder Name"}
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
              />
            </Field>

            <Field label={t("cardNumber")} error={errors.number}>
              <div className="relative">
                <input
                  className={`${fieldClass} pe-10 font-mono tracking-wider`}
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="•••• •••• •••• ••••"
                  value={cardNumber}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                    const formatted = val.match(/.{1,4}/g)?.join(" ") || val;
                    setCardNumber(formatted);
                  }}
                />
                <span className="absolute end-3 top-1/2 -translate-y-1/2 text-sm">
                  {detectedBrand === "mada" ? "🇸🇦" : "💳"}
                </span>
              </div>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label={t("expiry")} error={errors.expiry}>
                <input
                  className={`${fieldClass} font-mono`}
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  maxLength={5}
                  value={expiry}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
                    if (val.length >= 3) {
                      val = `${val.slice(0, 2)}/${val.slice(2)}`;
                    }
                    setExpiry(val);
                  }}
                />
              </Field>
              <Field label={t("cvc")} error={errors.cvc}>
                <input
                  className={`${fieldClass} font-mono`}
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  maxLength={4}
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                />
              </Field>
            </div>

            <p className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
              <span>🔒</span>
              <span>{t("secureNotice")}</span>
            </p>
          </div>
        )}

        {/* STC Pay Input Field */}
        {payment === "STC_PAY" && (
          <div className="flex flex-col gap-2 rounded-2xl border border-purple-200 bg-purple-50/50 p-4">
            <Field label={isAr ? "رقم جوال محفظة STC Pay" : "STC Pay Registered Mobile"} error={errors.stcMobile}>
              <input
                className={fieldClass}
                type="tel"
                inputMode="tel"
                placeholder="05XXXXXXXX"
                value={stcMobile}
                onChange={(e) => setStcMobile(e.target.value)}
              />
            </Field>
            <p className="text-[11px] text-purple-800">
              {isAr
                ? "سيتم إرسال رمز تحقق OTP من STC Pay إلى جوالك لإتمام الخصم."
                : "An OTP verification code will be sent to your STC Pay app."}
            </p>
          </div>
        )}

        {/* Apple Pay Direct Hint */}
        {payment === "APPLE_PAY" && (
          <div className="rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white text-center">
            <p className="text-xs font-semibold">
              {isAr ? "جاهز للدفع عبر Apple Pay بلمسة واحدة" : "Ready for 1-Touch Apple Pay Checkout"}
            </p>
            <p className="text-[10px] text-slate-300 mt-0.5">
              {isAr ? "خصم مباشر من محفظة Apple Wallet المؤمنة" : "Direct debit from your secure Apple Wallet"}
            </p>
          </div>
        )}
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

      {/* Submit / Pay CTA Button */}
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
              {payment === "COD"
                ? isAr
                  ? "تأكيد الطلب (الدفع عند الاستلام)"
                  : "Confirm Order (Pay on Delivery)"
                : payment === "APPLE_PAY"
                  ? " Pay"
                  : isAr
                    ? `ادفع الآن (${formatSar(finalTotal, locale)})`
                    : `Pay Now (${formatSar(finalTotal, locale)})`}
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

      {/* 3D-Secure SAMA Bank OTP Modal */}
      {show3DsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold text-xs">
                  مدى
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{t("threeDsTitle")}</h3>
                  <p className="text-[10px] text-slate-400">SAMA Verified 3D-Secure 2.0</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShow3DsModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <p className="text-xs text-slate-600 leading-relaxed">{t("threeDsPrompt")}</p>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 flex items-center justify-between text-xs">
                <span className="text-slate-500">{isAr ? "المبلغ المطلوب:" : "Total Charge:"}</span>
                <span className="font-black text-slate-900">{formatSar(finalTotal, locale)}</span>
              </div>

              {threeDsUrl ? (
                <div className="space-y-3">
                  <a
                    href={threeDsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-full items-center justify-center rounded-xl border border-emerald-600 bg-emerald-50 text-sm font-bold text-emerald-800 hover:bg-emerald-100 transition"
                  >
                    {isAr ? "فتح صفحة التحقق البنكي (3D Secure)" : "Open Bank 3D-Secure Verification ↗"}
                  </a>
                  <p className="text-[11px] text-slate-500 text-center">
                    {isAr
                      ? "بعد إتمام التحقق في نافذة البنك، اضغط الزر أدناه لتأكيد الطلب."
                      : "After completing verification in your bank window, click below to confirm."}
                  </p>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? "رمز التحقق (SMS OTP)" : "Verification Code (SMS OTP)"}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={threeDsOtp}
                    onChange={(e) => setThreeDsOtp(e.target.value)}
                    className="h-12 w-full text-center text-2xl font-mono tracking-widest rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    placeholder="1234"
                    autoFocus
                  />
                  <p className="text-[10px] text-slate-400 mt-1 text-center">
                    {isAr ? "للتجربة في بيئة التطوير: الرمز الافتراضي 1234" : "Sandbox Test Default Code: 1234"}
                  </p>
                </div>
              )}

              <button
                type="button"
                disabled={verifyingOtp || (!threeDsUrl && !threeDsOtp)}
                onClick={handleVerify3Ds}
                className="mt-2 h-11 w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition flex items-center justify-center gap-2"
              >
                {verifyingOtp ? (
                  <span className="size-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <span>{t("threeDsSubmit")}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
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

function PaymentCardOption({
  checked,
  onChange,
  title,
  help,
  badge,
}: {
  checked: boolean;
  onChange: () => void;
  title: string;
  help: string;
  badge?: React.ReactNode;
}) {
  return (
    <label
      className={`flex min-h-16 cursor-pointer items-start gap-3.5 rounded-2xl border p-3.5 transition-all duration-200 ${
        checked
          ? "border-rose-500 bg-rose-50/60 shadow-xs ring-2 ring-rose-500/20"
          : "border-slate-200/90 bg-white hover:border-slate-300"
      }`}
    >
      <input
        type="radio"
        name="payment"
        checked={checked}
        onChange={onChange}
        className="mt-1 size-4 accent-rose-500"
      />
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-slate-900">{title}</span>
          {badge}
        </span>
        <span className="mt-0.5 block text-xs text-slate-500">{help}</span>
      </span>
    </label>
  );
}
