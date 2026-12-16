"use client";

import { PaymentDetails } from "@/components/payment-details";

import { Link } from "@/i18n/navigation";
import { formatNumber, formatTime } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { ORDER_FLOW, arrivalMinutes, canCancel, canRate } from "@/lib/orders";
import { ProductImage } from "@/components/product-image";
import { textOf } from "@/lib/text";
import { BackButton } from "@/components/back-button";
import { LiveDelivery } from "@/components/live-delivery";
import { useShop } from "@/components/shop-provider";
import { primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import type { CustomerOrder, OrderStatus } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type TrackedOrder = CustomerOrder & { status: OrderStatus };

function fromServer(order: TrackedOrder): TrackedOrder {
  const terminal = order.status === "CANCELLED" || order.status === "REJECTED" || order.status === "FAILED";
  return {
    ...order,
    notifiedStatus: order.status,
    persistedStatus: order.status,
    frozenStatus: terminal ? (order.status as "CANCELLED" | "REJECTED" | "FAILED") : undefined,
  };
}

export function OrderTracker({ id }: { id: string }) {
  const t = useTranslations("Order");
  const tCart = useTranslations("Cart");
  const locale = useAppLocale();
  const { ready, orders, cancelOrder, rateOrder } = useShop();
  const [confirming, setConfirming] = useState(false);
  const [cancelError, setCancelError] = useState(false);
  const [remote, setRemote] = useState<TrackedOrder | null>(null);
  const [lastRead, setLastRead] = useState<{ id: string; status: "ok" | "missing" | "error" }>();
  const [retry, setRetry] = useState(0);
  const local = orders.find((item) => item.id === id);
  const order = remote?.id === id ? remote : local;
  const readStatus = lastRead?.id === id ? lastRead.status : undefined;

  useEffect(() => {
    let active = true;
    let request: AbortController | undefined;

    async function pull() {
      if (request || document.hidden || !active) return;
      const controller = new AbortController();
      request = controller;
      const timeout = window.setTimeout(() => controller.abort(), 12_000);
      try {
        const response = await fetch(`/api/orders/${id}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!active) return;
        if (response.status === 404 || response.status === 401) {
          setLastRead({ id, status: "missing" });
          window.clearInterval(timer);
          return;
        }
        if (!response.ok) throw new Error("Order refresh failed");
        const data = (await response.json()) as { order: TrackedOrder };
        if (!active) return;
        const next = fromServer(data.order);
        setRemote(next);
        setLastRead({ id, status: "ok" });

        const awaitingCash = next.paymentMethod === "COD" && next.paymentStatus === "PENDING";
        if (next.frozenStatus || (next.status === "DELIVERED" && !awaitingCash)) window.clearInterval(timer);
      } catch {
        if (active) setLastRead({ id, status: "error" });
      } finally {
        window.clearTimeout(timeout);
        request = undefined;
      }
    }

    const timer = window.setInterval(() => void pull(), 5000);
    void pull();

    const onVisibilityChange = () => void pull();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      active = false;
      request?.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [id, retry]);

  if (!order && (!ready || !readStatus)) {
    return <p role="status" className="px-4 py-8 text-sm text-muted">{t("loadingOrder")}</p>;
  }
  if (!order) {
    return (
      <div className="flex flex-col gap-3 px-4 py-8">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <p role="status" className="text-muted">{t(readStatus === "error" ? "refreshFailed" : "notFound")}</p>
        {readStatus === "error" && (
          <button type="button" onClick={() => { setLastRead(undefined); setRetry((attempt) => attempt + 1); }} className={secondaryButtonClass}>
            {t("retryOrder")}
          </button>
        )}
        <Link href="/orders" className={primaryButtonClass}>
          {t("history")}
        </Link>
      </div>
    );
  }

  const minutes = arrivalMinutes(order, Date.now());
  const range = `${formatNumber(order.etaMinMinutes, locale)}–${formatNumber(order.etaMaxMinutes, locale)}`;
  const currentIndex = ORDER_FLOW.indexOf(order.status as (typeof ORDER_FLOW)[number]);
  const showCountdown = order.status === "PICKED_UP" || order.status === "OUT_FOR_DELIVERY";

  return (
    <div className="flex flex-col gap-6 px-4 py-5">
      <BackButton />
      {readStatus === "error" && <p role="status" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{t("refreshFailed")}</p>}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted">{formatTime(order.createdAt, locale)}</span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
            {order.id}
          </span>
        </div>
        <h1 className="text-2xl font-black text-slate-900">{textOf(order.storeName, locale)}</h1>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] p-4 shadow-xs" aria-live="polite">
        <span className="relative flex size-3 items-center justify-center">
          <span className="animate-ping absolute size-full rounded-full bg-[#16A34A] opacity-75" />
          <span className="relative size-2 rounded-full bg-[#16A34A]" />
        </span>
        <span className="text-sm font-bold text-[#14532D]">
          {order.frozenStatus
            ? t(`status.${order.status}`)
            : showCountdown && minutes
              ? t("arriving", { minutes: formatNumber(minutes, locale) })
              : order.status === "DELIVERED"
                ? t("delivered")
                : t("eta", { range })}
        </span>
      </div>

      <p className="text-xs font-semibold text-[#5C6B67]">
        {order.courierName ? t("partnerNote", { name: order.courierName.split(" ")[0] ?? order.courierName }) : order.persistedStatus ? t("savedNote") : t("simulated")}
      </p>

      <LiveDelivery
        order={order}
        onOrder={(next) => {
          setRemote(fromServer(next));
        }}
      />

      {order.frozenStatus ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-bold text-danger">
          {t(`status.${order.status}`)}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#EAEFEA] bg-white p-5 shadow-xs">
          <h2 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-[#5C6B67]">{t("deliveryProgress")}</h2>
          <ol className="relative flex flex-col gap-4">
            {ORDER_FLOW.map((step, index) => {
              const reached = currentIndex >= index;
              const current = order.status === step;
              return (
                <li key={step} className="flex items-start gap-3.5" aria-current={current ? "step" : undefined}>
                  <span
                    className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-all duration-300 ${
                      reached
                        ? "bg-[#14532D] text-[#FDE68A] shadow-[0_2px_8px_rgba(20,83,45,0.28)]"
                        : "border border-[#E5E7EB] bg-[#F5F7F5] text-slate-400"
                    } ${current ? "ring-4 ring-[#22C55E]/40 scale-110" : ""}`}
                  >
                    {reached ? "✓" : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className={`block text-sm font-bold ${reached ? "text-[#0F2320]" : "text-slate-400"}`}>
                      {t(`status.${step}`)}
                    </span>
                    {current ? (
                      <span className="mt-0.5 block text-xs font-medium text-[#5C6B67]">
                        {t(`detail.${step}`)}
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 className="text-sm font-bold text-slate-900">{t("bill")}</h2>
          <button
            type="button"
            className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
            onClick={() => window.print()}
          >
            {t("printBill")}
          </button>
        </div>
        {order.persistedStatus ? <p className="mt-2 text-xs text-muted">{t("emailedBill")}</p> : null}
        <ul className="mt-3 flex flex-col gap-2.5 text-sm divide-y divide-slate-100">
          {order.lines.map((line) => (
            <li key={line.productId} className="flex items-center justify-between gap-3 pt-2.5 first:pt-0 text-slate-700">
              <div className="flex items-center gap-3 min-w-0">
                <span className="size-11 shrink-0 overflow-hidden rounded-xl img-stage p-1 product-shadow border border-slate-100">
                  <ProductImage
                    productId={line.productId}
                    compact
                    alt={textOf(line.name, locale)}
                  />
                </span>
                <span className="font-medium text-slate-900 truncate">
                  {textOf(line.name, locale)} <span className="text-muted text-xs font-normal">× {line.quantity}</span>
                </span>
              </div>
              <span className="font-semibold tabular-nums text-slate-900 shrink-0">
                {formatSar(line.priceHalalas * line.quantity, locale)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3 text-sm">
          <div className="flex justify-between text-slate-600">
            <dt>{tCart("delivery")}</dt>
            <dd className="font-semibold tabular-nums text-slate-900">{formatSar(order.deliveryFeeHalalas, locale)}</dd>
          </div>
          <div className="flex justify-between text-base font-extrabold text-[#0F2320]">
            <dt>{tCart("total")}</dt>
            <dd className="tabular-nums text-[#14532D]">{formatSar(order.totalHalalas, locale)}</dd>
          </div>
        </dl>
        <div className="mt-4 rounded-2xl bg-slate-50 p-3.5 text-xs text-muted border border-slate-100">
          <PaymentDetails order={order} locale={locale} />
          {order.paymentId && (
            <p className="text-[10px] text-slate-400 font-mono mt-1">
              Gateway Ref: {order.paymentId}
            </p>
          )}
          <p className="mt-2 text-slate-600 border-t border-slate-200/60 pt-2">
            {order.address.recipient} · {order.address.phone}
            <br />
            {order.address.line}, {order.address.district}
          </p>
        </div>
      </section>
      {canCancel(order.status) ? (
        <div className="flex flex-col gap-2">
          {confirming ? (
            <>
              <p className="text-sm font-medium">{t("confirmCancel")}</p>
              <button
                type="button"
                className={primaryButtonClass}
                onClick={() => {
                  void (async () => {
                    if (order.persistedStatus) {
                      const response = await fetch(`/api/orders/${order.id}/cancel`, { method: "POST" });
                      if (!response.ok) setCancelError(true);
                      else {
                        const data = (await response.json()) as { order: TrackedOrder };
                        setRemote(fromServer(data.order));
                      }
                    } else {
                      const result = cancelOrder(order.id);
                      if (!result.ok) setCancelError(true);
                    }
                    setConfirming(false);
                  })();
                }}
              >
                {t("confirmYes")}
              </button>
              <button type="button" className={secondaryButtonClass} onClick={() => setConfirming(false)}>
                {t("confirmNo")}
              </button>
            </>
          ) : (
            <button type="button" className={secondaryButtonClass} onClick={() => setConfirming(true)}>
              {t("cancel")}
            </button>
          )}
          {cancelError ? <p className="text-sm text-danger">{t("tooLate")}</p> : null}
        </div>
      ) : null}
      {canRate(order.status) ? (
        <div>
          <h2 className="text-sm font-semibold">{t("rate")}</h2>
          {order.rating ? (
            <p className="mt-2 text-sm font-bold text-[#14532D]">
              {t("thanks")} {"★".repeat(order.rating)}
            </p>
          ) : (
            <div className="mt-2 flex gap-2" role="group" aria-label={t("rate")}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-lg text-[#14532D] hover:bg-[#22C55E] transition"
                  aria-label={t("star", { count: star })}
                  onClick={() => {
                    if (order.persistedStatus) {
                      void fetch(`/api/orders/${order.id}/rate`, {
                        method: "POST",
                        headers: { "content-type": "application/json" },
                        body: JSON.stringify({ rating: star }),
                      }).then(async (response) => {
                        if (!response.ok) return;
                        const data = (await response.json()) as { order: TrackedOrder };
                        setRemote(fromServer(data.order));
                      });
                      return;
                    }
                    rateOrder(order.id, star);
                  }}
                >
                  ★
                </button>
              ))}
            </div>
          )}
        </div>
      ) : null}
      <Link href={`/support?order=${order.id}`} className="text-sm font-bold text-[#14532D] hover:underline">
        {t("support")}
      </Link>
    </div>
  );
}
