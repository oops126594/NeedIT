"use client";

import { formatSar } from "@/lib/money";
import { useTranslations } from "next-intl";
import { summarizeCod, type PaymentSummaryOrder } from "@/lib/payments";
import type { OrderPaymentAudit, PaymentMethod, PaymentStatus } from "@/lib/types";

export function PaymentDetails({ order, locale, showHistory = true }: {
  order: OrderPaymentAudit & { paymentMethod?: PaymentMethod; paymentStatus?: PaymentStatus };
  locale: "ar" | "en";
  showHistory?: boolean;
}) {
  const ar = locale === "ar";
  const tOrder = useTranslations("Order");
  const labels = ar
    ? { PENDING: "قيد الانتظار", PAID: "مدفوع", FAILED: "فشل", REFUNDED: "مسترد" }
    : { PENDING: "Pending", PAID: "Paid", FAILED: "Failed", REFUNDED: "Refunded" };
  return <div className="my-2 text-xs text-slate-700">
    <p><strong>{ar ? "طريقة الدفع" : "Payment method"}:</strong> {order.paymentMethod === "COD" ? (ar ? "الدفع النقدي عند الاستلام (COD)" : "Cash on Delivery (COD)") : order.paymentMethod}</p>
    <p><strong>{ar ? "حالة الدفع" : "Payment status"}:</strong> {labels[order.paymentStatus ?? "PENDING"]}</p>
    {order.cashCollectedAt && <p>{ar ? "تم تحصيل النقد" : "Cash collected"}: {formatSar(order.cashCollectedHalalas ?? 0, locale)} · {new Date(order.cashCollectedAt).toLocaleString(locale, { timeZone: "Asia/Riyadh" })}</p>}
    {showHistory && !!order.history?.length && <details className="mt-1">
      <summary className="cursor-pointer">{ar ? "سجل الطلب والدفع" : "Order and payment history"}</summary>
      <ol className="mt-1 space-y-1">
        {order.history.map(event => <li key={event.id}>
          {new Date(event.at).toLocaleString(locale, { timeZone: "Asia/Riyadh" })} ·
          {({ CREATED: ar ? "إنشاء الطلب" : "Order placed", STATUS_CHANGED: ar ? "تحديث التوصيل" : "Delivery updated", CASH_COLLECTED: ar ? "تحصيل النقد" : "Cash collected", AMOUNT_CHANGED: ar ? "تحديث المبلغ" : "Amount updated" })[event.kind]} ·
          {({ CUSTOMER: ar ? "العميل" : "Customer", MERCHANT: ar ? "المتجر" : "Merchant", COURIER: ar ? "المندوب" : "Courier", ADMIN: ar ? "الإدارة" : "Admin" })[event.actorRole]} ·
          {tOrder(`status.${event.toStatus}`)} ·
          {labels[event.toPaymentStatus]} · {formatSar(event.amountHalalas, locale)}
        </li>)}
      </ol>
    </details>}
  </div>;
}

export function CodSummary({ orders, locale }: { orders: PaymentSummaryOrder[]; locale: "ar" | "en" }) {
  const totals = summarizeCod(orders);
  return <div className="my-3 flex flex-wrap gap-4 rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-slate-800">
    <span>{locale === "ar" ? "النقد المحصل" : "COD collected"}: {formatSar(totals.collectedHalalas, locale)}</span>
    <span>{locale === "ar" ? "النقد المستحق" : "COD outstanding"}: {formatSar(totals.outstandingHalalas, locale)}</span>
  </div>;
}
