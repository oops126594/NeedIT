"use client";

import { Link } from "@/i18n/navigation";
import { PaymentDetails } from "@/components/payment-details";
import { formatTime } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import { useShop } from "@/components/shop-provider";
import { primaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import type { OrderStatus, PaymentMethod, PaymentStatus } from "@/lib/types";
import type { ServiceRequest } from "@/lib/service-types";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type ListedOrder = {
  paymentMethod?: PaymentMethod;
  paymentStatus?: PaymentStatus;
  id: string;
  status: OrderStatus;
  storeName: { ar: string; en: string };
  totalHalalas: number;
  createdAt: number;
};

export function OrderHistory() {
  const t = useTranslations("Order");
  const locale = useAppLocale();
  const { ready, orders } = useShop();
  const [saved, setSaved] = useState<ListedOrder[] | null>(null);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);

  useEffect(() => {
    let alive = true;
    fetch("/api/orders")
      .then(async (response) => {
        if (!alive || !response.ok) return;
        const data = (await response.json()) as { orders: ListedOrder[] };
        setSaved(data.orders);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/services")
      .then(async (response) => {
        if (!alive || !response.ok) return;
        const data = (await response.json()) as { requests: ServiceRequest[] };
        setServiceRequests(data.requests);
      })
      .catch(() => undefined);
    return () => { alive = false; };
  }, []);

  if (!ready) return <p className="px-4 py-8 text-sm text-muted">{t("history")}</p>;

  const savedIds = new Set(saved?.map((order) => order.id) ?? []);
  const localOnly = orders.filter((order) => !savedIds.has(order.id) && !order.persistedStatus);
  const rows = [
    ...(saved ?? []),
    ...localOnly.map((order) => ({
      id: order.id,
      status: order.status,
      storeName: order.storeName,
      totalHalalas: order.totalHalalas,
      createdAt: order.createdAt,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
    })),
  ];

  return (
    <div className="flex flex-col gap-4 px-4 py-5">
      <h1 className="text-2xl font-semibold">{t("historyTitle")}</h1>
      {serviceRequests.length > 0 ? (
        <section className="mb-2">
          <h2 className="mb-3 text-lg font-bold">{t("serviceRequests")}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {serviceRequests.map((request) => (
              <li key={request.id} className="friendly-card rounded-2xl p-4">
                <span className="flex items-start justify-between gap-3">
                  <span><span className="block font-bold">{request.kind === "HOME_DELIVERY" ? t("serviceDelivery") : t("serviceFuel")}</span><span className="mt-1 block text-xs text-muted">{request.id}</span></span>
                  <span className="rounded-full bg-[#ECFDF3] px-2.5 py-1 text-xs font-bold text-[#14532D]">{t(`serviceStatus.${request.status}`)}</span>
                </span>
                <span className="mt-3 flex justify-between text-sm"><span className="text-[#5C6B67]">{formatTime(request.createdAt, locale)}</span><strong className="text-[#0F2320]">{formatSar(request.estimatedTotalHalalas, locale)}</strong></span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {rows.length === 0 ? (
        <div className="rounded-3xl border border-[#EAEFEA] bg-white p-10 text-center">
          <p className="text-sm font-semibold text-[#5C6B67] mb-4">{t("empty")}</p>
          <Link href="/" className={`${primaryButtonClass} max-w-xs mx-auto`}>
            {t("emptyAction")}
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3.5">
          {rows.map((order) => (
            <li key={order.id}>
              <PaymentDetails order={order} locale={locale} showHistory={false} />
              <Link
                href={`/orders/${order.id}`}
                className="group block rounded-2xl border border-[#EAEFEA] bg-white p-4 shadow-[0_2px_8px_rgba(20,83,45,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-extrabold text-[#0F2320] group-hover:text-[#14532D] transition-colors">
                      {order.id}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#5C6B67]">{textOf(order.storeName, locale)}</span>
                  </div>
                  <span className="text-base font-extrabold tabular-nums text-[#0F2320]">
                    {formatSar(order.totalHalalas, locale)}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#F0F2F0] pt-2.5 text-xs">
                  <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 font-bold text-[#14532D]">
                    {t(`status.${order.status}`)}
                  </span>
                  <span className="font-medium text-[#5C6B67]">{formatTime(order.createdAt, locale)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
