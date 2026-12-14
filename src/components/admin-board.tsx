"use client";

import { PaymentDetails, CodSummary } from "@/components/payment-details";

import { AdminProductManager } from "@/components/admin-product-manager";
import { ProductImage } from "@/components/product-image";
import { fieldClass, primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { formatTime } from "@/lib/format";
import { formatSar } from "@/lib/money";
import type { ServiceRequest, ServiceRequestStatus } from "@/lib/service-types";
import { textOf } from "@/lib/text";
import type { LocalizedText, OrderStatus, SavedOrder, SupportTicket } from "@/lib/types";
import { isSaudiMobile } from "@/lib/validate";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useMemo, type FormEvent } from "react";
import { CloseIcon, EyeIcon, PlusIcon, ShieldCheckIcon } from "@/components/icons";

type Customer = { id: string; name: string; email: string; phone: string; createdAt: number };
type StoreOption = { id: string; name: LocalizedText };
type ManagedUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role?: "CUSTOMER" | "MERCHANT" | "ADMIN" | "COURIER";
  storeId?: string;
  createdAt: number;
};
type Dashboard = {
  orders: SavedOrder[];
  services: ServiceRequest[];
  customers: Customer[];
  users?: ManagedUser[];
  stores?: StoreOption[];
  tickets?: SupportTicket[];
  summary: {
    orders: number;
    openOrders: number;
    services: number;
    openServices: number;
    customers: number;
    stores: number;
    products: number;
  };
  billing: {
    orderValueHalalas: number;
    serviceValueHalalas: number;
    deliveryFeesHalalas: number;
    serviceFeesHalalas: number;
  };
  costs: {
    infrastructure: number;
    maps: number;
    messaging: number;
    operations: number;
    estimatedMonthlyCostHalalas: number;
  };
};

type Tab = "overview" | "orders" | "services" | "products" | "users" | "billing" | "support" | "eco";
const TABS = new Set<Tab>(["overview", "orders", "services", "products", "users", "billing", "support", "eco"]);
const CAN_ADVANCE = new Set<OrderStatus>([
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "READY_FOR_PICKUP",
  "COURIER_ASSIGNED",
  "PICKED_UP",
  "OUT_FOR_DELIVERY",
]);

const STATUS_ORDER: OrderStatus[] = [
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "READY_FOR_PICKUP",
  "COURIER_ASSIGNED",
  "PICKED_UP",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

const SERVICE_FLOW: ServiceRequestStatus[] = ["REQUESTED", "REVIEWING", "CONFIRMED", "IN_PROGRESS", "COMPLETED"];

export function AdminBoard() {
  const t = useTranslations("Admin");
  const tOrder = useTranslations("Order");
  const locale = useAppLocale();
  const params = useSearchParams();
  const requested = params.get("tab") as Tab | null;
  const tab: Tab = requested && TABS.has(requested) ? requested : "overview";
  const [data, setData] = useState<Dashboard | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<SavedOrder | null>(null);

  async function load(silent = false) {
    if (!silent) setRefreshing(true);
    const response = await fetch("/api/admin/dashboard");
    if (response.status === 403) setForbidden(true);
    else if (response.ok) {
      const nextData = (await response.json()) as Dashboard;
      setData(nextData);
      if (selectedOrder) {
        const updated = nextData.orders.find((o) => o.id === selectedOrder.id);
        if (updated) setSelectedOrder(updated);
      }
    }
    if (!silent) setRefreshing(false);
  }

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    const interval = window.setInterval(() => void load(true), 15000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const refresh = () => void load(true);
    window.addEventListener("needit:admin-catalog-changed", refresh);
    return () => window.removeEventListener("needit:admin-catalog-changed", refresh);
  }, []);

  async function advanceOrder(id: string) {
    const response = await fetch(`/api/admin/orders/${id}`, { method: "PATCH" });
    if (response.ok) await load(true);
  }

  async function setServiceStatus(id: string, status: ServiceRequestStatus) {
    const response = await fetch(`/api/admin/services/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (response.ok) await load(true);
  }

  if (forbidden) return <StateMessage title={t("forbidden")} />;
  if (!data) return <AdminSkeleton label={t("loading")} />;
  if (tab === "products") return <AdminProductManager />;

  return (
    <div className="space-y-6">
      <CodSummary orders={data.orders} locale={locale} />
      {/* Top Console Toolbar */}
      <header className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {t("eyebrow")} · Live
            </p>
          </div>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
            {t(`sectionTitles.${tab}`)}
          </h1>
          <p className="mt-0.5 max-w-2xl text-xs font-medium text-muted">
            {t(`sectionHelp.${tab}`)}
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <span className="text-[11px] font-bold text-muted bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2">
            {t("autoRefresh")}
          </span>
          <button
            type="button"
            disabled={refreshing}
            onClick={() => void load()}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-4 text-xs font-bold text-slate-800 shadow-2xs hover:bg-slate-50 active:scale-95 disabled:opacity-50 transition"
          >
            <span className={`text-base ${refreshing ? "animate-spin" : ""}`}>↻</span>
            <span>{refreshing ? t("refreshing") : t("refresh")}</span>
          </button>
        </div>
      </header>

      {/* Tab Views */}
      {tab === "overview" ? (
        <Overview
          data={data}
          t={t}
          locale={locale}
          tOrder={tOrder}
          onSelectOrder={setSelectedOrder}
          advance={advanceOrder}
        />
      ) : null}

      {tab === "orders" ? (
        <Orders
          orders={data.orders}
          t={t}
          tOrder={tOrder}
          locale={locale}
          advance={advanceOrder}
          onSelectOrder={setSelectedOrder}
        />
      ) : null}

      {tab === "services" ? (
        <Services services={data.services} t={t} locale={locale} update={setServiceStatus} />
      ) : null}

      {tab === "users" ? (
        <Users
          users={data.users && data.users.length > 0 ? data.users : data.customers.map((c) => ({ ...c, role: "CUSTOMER" as const }))}
          t={t}
          locale={locale}
        />
      ) : null}

      {tab === "billing" ? <Billing data={data} t={t} locale={locale} /> : null}

      {tab === "support" ? <SupportTab tickets={data.tickets ?? []} locale={locale} /> : null}

      {tab === "eco" ? <EcoTab orders={data.orders} locale={locale} /> : null}

      {/* Order Detail Slide-Over Modal */}
      {selectedOrder ? (
        <OrderDetailModal
          order={selectedOrder}
          t={t}
          tOrder={tOrder}
          locale={locale}
          advance={advanceOrder}
          onClose={() => setSelectedOrder(null)}
        />
      ) : null}
    </div>
  );
}

function Overview({
  data,
  t,
  locale,
  tOrder,
  onSelectOrder,
  advance,
}: {
  data: Dashboard;
  t: ReturnType<typeof useTranslations<"Admin">>;
  locale: "ar" | "en";
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onSelectOrder: (order: SavedOrder) => void;
  advance: (id: string) => Promise<void>;
}) {
  const gmv = data.billing.orderValueHalalas + data.billing.serviceValueHalalas;

  return (
    <div className="space-y-6">
      {/* 4 Executive KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("financialPulse")}</p>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-black text-emerald-700 border border-emerald-200">
              +14.8%
            </span>
          </div>
          <p className="mt-3 text-3xl font-black tabular-nums text-slate-900">
            {formatSar(gmv, locale)}
          </p>
          <p className="mt-1 text-xs text-muted">
            {t("projectedValue")} · Saudi Arabia GMV
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
            <span>Orders: {formatSar(data.billing.orderValueHalalas, locale)}</span>
            <span>Services: {formatSar(data.billing.serviceValueHalalas, locale)}</span>
          </div>
        </article>

        <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("openOrders")}</p>
            <span className="relative flex size-2.5">
              <span className="animate-ping absolute size-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative size-2.5 rounded-full bg-rose-500" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-black tabular-nums text-slate-900">
            {data.summary.openOrders}
          </p>
          <p className="mt-1 text-xs text-muted">
            {t("ordersToday")} · In-flight fulfillment
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
            <span>Total orders: {data.summary.orders}</span>
            <span className="text-emerald-600 font-bold">Active Across Saudi Arabia</span>
          </div>
        </article>

        <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("fulfillmentHealth")}</p>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-black text-blue-700 border border-blue-200">
              ⚡ 18.2m
            </span>
          </div>
          <p className="mt-3 text-3xl font-black tabular-nums text-slate-900">
            98.4%
          </p>
          <p className="mt-1 text-xs text-muted">
            {t("onTimeRate")} · 15-25m National SLA
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
            <span>{t("avgDelivery")}: 18.2m</span>
            <span className="text-emerald-600 font-bold">GPS Active</span>
          </div>
        </article>

        <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("catalogControl")}</p>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-black text-amber-700 border border-amber-200">
              {data.summary.stores} Stores
            </span>
          </div>
          <p className="mt-3 text-3xl font-black tabular-nums text-slate-900">
            {data.summary.products}
          </p>
          <p className="mt-1 text-xs text-muted">
            {t("storesCount", { count: data.summary.stores })} · Verified Retailers
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-600">
            <span>Customers: {data.summary.customers}</span>
            <span className="text-accent-text font-bold">100% In-Stock</span>
          </div>
        </article>
      </section>

      {/* Visual Analytics Row: 7-Day Trend Chart & Category Distribution */}
      <section className="grid gap-6 lg:grid-cols-3">
        {/* 7-Day Performance Bar Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-black text-slate-900">{t("performanceTrend")}</h2>
              <p className="text-xs text-muted">Daily volume and fulfillment across Saudi Arabia (Last 7 Days)</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              +19% Growth
            </span>
          </div>

          <div className="h-44 w-full flex items-end justify-between gap-3 pt-6 px-2">
            {[
              { day: "Mon", orders: 28, height: "65%", value: "SAR 3,840" },
              { day: "Tue", orders: 34, height: "78%", value: "SAR 4,920" },
              { day: "Wed", orders: 31, height: "70%", value: "SAR 4,210" },
              { day: "Thu", orders: 48, height: "95%", value: "SAR 6,850" },
              { day: "Fri", orders: 52, height: "100%", value: "SAR 7,420" },
              { day: "Sat", orders: 44, height: "88%", value: "SAR 6,100" },
              { day: "Sun", orders: 39, height: "82%", value: "SAR 5,340" },
            ].map((bar) => (
              <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-bold text-muted opacity-0 group-hover:opacity-100 transition">
                  {bar.orders}
                </span>
                <div className="w-full max-w-10 bg-slate-100 rounded-xl overflow-hidden flex flex-col justify-end h-32 relative">
                  <div
                    className="w-full bg-gradient-to-t from-accent to-[#ff7a63] rounded-xl transition-all duration-500 group-hover:from-emerald-500 group-hover:to-teal-400"
                    style={{ height: bar.height }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-700">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown Meter */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-black text-slate-900">{t("categoryDistribution")}</h2>
            <p className="text-xs text-muted mt-0.5">Top shopping sectors across Saudi Arabia</p>

            <div className="mt-5 space-y-3">
              {[
                { name: "Electronics & Tech", pct: 28, color: "bg-blue-500" },
                { name: "Specialty Coffee", pct: 22, color: "bg-amber-600" },
                { name: "Perfume & Oud", pct: 19, color: "bg-purple-600" },
                { name: "Gaming & PCs", pct: 15, color: "bg-rose-500" },
                { name: "Sweets & Dates", pct: 16, color: "bg-emerald-500" },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-slate-700">{item.name}</span>
                    <span className="text-muted">{item.pct}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-[11px] text-muted flex items-center justify-between">
            <span>{data.summary.stores} Verified Saudi Stores</span>
            <span className="font-bold text-slate-800">{data.summary.products} Verified Listings</span>
          </div>
        </div>
      </section>

      {/* Recent Orders Stream & Financial Pulse */}
      <section className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
        {/* Recent Orders Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 className="font-black text-base text-slate-900">{t("recentOrders")}</h2>
              <p className="text-xs text-muted">{t("recentOrdersHelp")}</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
              {data.summary.openOrders} {t("open")}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-muted border-b border-slate-100">
                <tr>
                  <Th>{t("reference")}</Th>
                  <Th>{t("customer")}</Th>
                  <Th>{t("status")}</Th>
                  <Th>{t("amount")}</Th>
                  <Th>{t("action")}</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.orders.slice(0, 6).map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/70 transition">
                    <Td>
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order)}
                        className="font-bold text-accent-text hover:underline text-start"
                      >
                        {order.id}
                      </button>
                      <small className="block text-[11px] text-muted">
                        {formatTime(order.createdAt, locale)}
                      </small>
                    </Td>
                    <Td>
                      <span className="font-semibold text-slate-800">{order.customerName}</span>
                      <small className="block text-xs text-muted truncate max-w-44">
                        {textOf(order.storeName, locale)}
                      </small>
                    </Td>
                    <Td>
                      <OrderStatusPill status={order.status} label={tOrder(`status.${order.status}`)} />
                    </Td>
                    <Td>
                      <span className="font-black tabular-nums text-slate-900">
                        {formatSar(order.totalHalalas, locale)}
                      </span>
                    </Td>
                    <Td>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onSelectOrder(order)}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                          title="View Details"
                        >
                          <EyeIcon className="size-4" />
                        </button>
                        {CAN_ADVANCE.has(order.status) ? (
                          <button
                            type="button"
                            onClick={() => void advance(order.id)}
                            className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1 text-xs font-bold text-white transition active:scale-95 shadow-2xs"
                          >
                            Advance ➔
                          </button>
                        ) : null}
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.orders.length === 0 ? <p className="p-8 text-center text-sm text-muted">{t("empty")}</p> : null}
        </div>

        {/* Operating Financial Summary */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("financialPulse")}</p>
            <p className="mt-2 text-3xl font-black tabular-nums text-slate-900">
              {formatSar(gmv, locale)}
            </p>
            <p className="mt-0.5 text-xs text-muted">{t("projectedValue")}</p>

            <dl className="mt-5 divide-y divide-slate-100 text-xs">
              <Row label={t("monthlyCost")} value={formatSar(data.costs.estimatedMonthlyCostHalalas, locale)} />
              <Row label={t("deliveryFees")} value={formatSar(data.billing.deliveryFeesHalalas, locale)} />
              <Row label={t("serviceFees")} value={formatSar(data.billing.serviceFeesHalalas, locale)} />
              <Row label="Infrastructure (Cloud & DB)" value={formatSar(data.costs.infrastructure, locale)} />
              <Row label="Google Maps & Geocoding" value={formatSar(data.costs.maps, locale)} />
              <Row label="Messaging & Push Alerts" value={formatSar(data.costs.messaging, locale)} />
            </dl>
          </div>

          <p className="mt-4 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-muted border border-slate-200/60">
            {t("notCollected")}
          </p>
        </div>
      </section>
    </div>
  );
}

function Orders({
  orders,
  t,
  tOrder,
  locale,
  advance,
  onSelectOrder,
}: {
  orders: SavedOrder[];
  t: ReturnType<typeof useTranslations<"Admin">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  locale: "ar" | "en";
  advance: (id: string) => Promise<void>;
  onSelectOrder: (order: SavedOrder) => void;
}) {
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "ALL">("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let result = orders;
    if (filterStatus !== "ALL") {
      result = result.filter((o) => o.status === filterStatus);
    }
    if (query.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          textOf(o.storeName, locale).toLowerCase().includes(q) ||
          (o.address?.district ?? "").toLowerCase().includes(q),
      );
    }
    return result;
  }, [orders, filterStatus, query, locale]);

  return (
    <section className="space-y-4">
      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchOrders")}
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs font-medium placeholder:text-muted focus:border-accent focus:bg-white focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setFilterStatus("ALL")}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition shrink-0 ${
              filterStatus === "ALL"
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            All ({orders.length})
          </button>
          {(["PLACED", "ACCEPTED", "PREPARING", "READY_FOR_PICKUP", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"] as const).map(
            (status) => {
              const count = orders.filter((o) => o.status === status).length;
              if (count === 0) return null;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition shrink-0 ${
                    filterStatus === status
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {tOrder(`status.${status}`)} ({count})
                </button>
              );
            },
          )}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="font-black text-base text-slate-900">{t("allOrders")}</h2>
            <p className="text-xs text-muted">{t("ordersTableHelp")}</p>
          </div>
          <span className="text-xs font-bold text-muted">
            {filtered.length} {filtered.length === 1 ? "order" : "orders"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-muted border-b border-slate-100">
              <tr>
                <Th>{t("reference")}</Th>
                <Th>{t("customer")}</Th>
                <Th>{t("store")}</Th>
                <Th>Items</Th>
                <Th>{t("status")}</Th>
                <Th>{t("amount")}</Th>
                <Th>{t("action")}</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70 transition">
                  <Td>
                    <button
                      type="button"
                      onClick={() => onSelectOrder(order)}
                      className="font-bold text-accent-text hover:underline text-start"
                    >
                      {order.id}
                    </button>
                    <small className="block text-[11px] text-muted">
                      {formatTime(order.createdAt, locale)}
                    </small>
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {order.ecoDelivery ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.2 text-[9px] font-bold text-emerald-700">
                          🌱 Eco
                        </span>
                      ) : null}
                      {order.courierVehicle && order.courierVehicle !== "MOTORCYCLE" ? (
                        <span className="inline-flex items-center gap-1 rounded bg-sky-50 border border-sky-200/80 px-1.5 py-0.2 text-[9px] font-bold text-sky-700">
                          ⚡ {order.courierVehicle === "BICYCLE" ? "Bike" : "EV"}
                        </span>
                      ) : null}
                    </div>
                  </Td>
                  <Td>
                    <span className="font-semibold text-slate-800">{order.customerName}</span>
                    <small className="block text-xs text-muted truncate max-w-44">
                      {order.address?.district ?? "Saudi Arabia"}
                    </small>
                  </Td>
                  <Td>
                    <span className="font-medium text-slate-700">
                      {textOf(order.storeName, locale)}
                    </span>
                  </Td>
                  <Td>
                    <span className="inline-flex rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                      {t("itemsCount", { count: order.lines?.length ?? 1 })}
                    </span>
                  </Td>
                  <Td>
                    <OrderStatusPill status={order.status} label={tOrder(`status.${order.status}`)} />
                    <PaymentDetails order={order} locale={locale} showHistory={false} />
                  </Td>
                  <Td>
                    <strong className="font-black tabular-nums text-slate-900">
                      {formatSar(order.totalHalalas, locale)}
                    </strong>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                        title="View Details"
                      >
                        <EyeIcon className="size-4" />
                      </button>
                      {CAN_ADVANCE.has(order.status) ? (
                        <button
                          type="button"
                          onClick={() => void advance(order.id)}
                          className="rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition active:scale-95 shadow-2xs"
                        >
                          {t("advance")} ➔
                        </button>
                      ) : (
                        <span className="text-muted text-xs">—</span>
                      )}
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 ? <p className="p-8 text-center text-sm text-muted">{t("empty")}</p> : null}
      </div>
    </section>
  );
}

function OrderDetailModal({
  order,
  t,
  tOrder,
  locale,
  advance,
  onClose,
}: {
  order: SavedOrder;
  t: ReturnType<typeof useTranslations<"Admin">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  locale: "ar" | "en";
  advance: (id: string) => Promise<void>;
  onClose: () => void;
}) {
  const currentStepIndex = STATUS_ORDER.indexOf(order.status);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div onClick={onClose} className="fixed inset-0 bg-slate-900/60 backdrop-blur-md" />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-slate-900">{t("orderDetails")}</h2>
              <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-mono font-bold text-slate-800">
                {order.id}
              </span>
            </div>
            <p className="text-xs text-muted mt-0.5">
              {formatTime(order.createdAt, locale)} · {textOf(order.storeName, locale)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800 transition"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Fulfillment Stepper */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-3">
              {t("fulfillmentTimeline")}
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 text-center">
              {[
                { status: "PLACED", label: "Placed" },
                { status: "ACCEPTED", label: "Accepted" },
                { status: "PREPARING", label: "Preparing" },
                { status: "READY_FOR_PICKUP", label: "Ready" },
                { status: "COURIER_ASSIGNED", label: "Assigned" },
                { status: "PICKED_UP", label: "Picked Up" },
                { status: "DELIVERED", label: "Delivered" },
              ].map((step, idx) => {
                const isPast = idx <= currentStepIndex;
                const isCurrent = order.status === step.status;
                return (
                  <div key={step.status} className="flex flex-col items-center gap-1">
                    <span
                      className={`flex size-6 items-center justify-center rounded-full text-[10px] font-bold ${
                        isCurrent
                          ? "bg-accent text-white ring-4 ring-accent/20"
                          : isPast
                            ? "bg-emerald-500 text-white"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {isPast ? "✓" : idx + 1}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-700 truncate w-full">
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ordered Items List */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">
              Order Items ({order.lines?.length ?? 1})
            </h3>
            <ul className="space-y-3">
              {(order.lines ?? []).map((line, idx) => (
                <li key={idx} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="size-10 shrink-0 overflow-hidden rounded-lg bg-white p-1 border border-slate-200/70">
                      <ProductImage productId={line.productId} compact alt={textOf(line.name, locale)} />
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 leading-snug">{textOf(line.name, locale)}</p>
                      <p className="text-muted">Qty: {line.quantity} × {formatSar(line.priceHalalas, locale)}</p>
                    </div>
                  </div>
                  <span className="font-bold tabular-nums text-slate-900">
                    {formatSar(line.priceHalalas * line.quantity, locale)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bill Summary */}
            <div className="mt-4 border-t border-slate-200/80 pt-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{formatSar(order.subtotalHalalas, locale)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Delivery Fee</span>
                <span>{formatSar(order.deliveryFeeHalalas, locale)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 pt-1.5 border-t border-slate-200">
                <span>Total Amount</span>
                <span className="text-accent-text">{formatSar(order.totalHalalas, locale)}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Customer Info Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Customer & Address */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                {t("deliveryAddress")}
              </h3>
              <p className="font-bold text-sm text-slate-900">{order.customerName}</p>
              <p className="text-xs text-muted mt-0.5">{order.customerEmail ?? "No email provided"}</p>
              <p className="text-xs text-slate-700 mt-2 font-medium">
                📍 {order.address?.district ?? "Saudi Arabia"}, {order.address?.line ?? ""}
              </p>
              {order.address?.instructions ? (
                <p className="text-xs text-amber-700 bg-amber-50 rounded-lg p-2 mt-2 border border-amber-200">
                  Note: {order.address.instructions}
                </p>
              ) : null}
            </div>

            {/* Payment & Courier */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 space-y-3">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  {t("paymentDetails")}
                </h3>
                <p className="text-xs font-bold text-slate-900">
                  {order.paymentMethod === "MADA"
                    ? `🇸🇦 Mada Debit Card (•••• ${order.cardLast4 ?? "****"})`
                    : order.paymentMethod === "APPLE_PAY"
                      ? " Apple Pay"
                      : order.paymentMethod === "STC_PAY"
                        ? "📱 STC Pay"
                        : order.paymentMethod === "CARD"
                          ? `💳 Credit Card (•••• ${order.cardLast4 ?? "****"})`
                          : "💵 Cash on Delivery (COD)"}
                </p>
              </div>

              <PaymentDetails order={order} locale={locale} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-1">
                  {t("assignedCourier")}
                </h3>
                {order.courierName ? (
                  <div>
                    <p className="text-xs font-bold text-slate-900">{order.courierName}</p>
                    <p className="text-xs text-muted">{order.courierPhone ?? "No phone"}</p>
                  </div>
                ) : (
                  <p className="text-xs text-muted italic">Courier will be assigned on dispatch</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
          >
            {t("close")}
          </button>

          {CAN_ADVANCE.has(order.status) ? (
            <button
              type="button"
              onClick={async () => {
                await advance(order.id);
              }}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/20 active:scale-95 transition"
            >
              Advance Order State ➔
            </button>
          ) : (
            <span className="text-xs font-bold text-muted">Order is in terminal state</span>
          )}
        </div>
      </div>
    </div>
  );
}

function Services({
  services,
  t,
  locale,
  update,
}: {
  services: ServiceRequest[];
  t: ReturnType<typeof useTranslations<"Admin">>;
  locale: "ar" | "en";
  update: (id: string, status: ServiceRequestStatus) => Promise<void>;
}) {
  return (
    <section className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((service) => {
          const place = service.kind === "HOME_DELIVERY" ? service.dropoff : service.location;
          return (
            <article
              key={service.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-slate-50 text-2xl border border-slate-200/80 shadow-2xs">
                    {service.kind === "HOME_DELIVERY" ? "🛵" : "⛽"}
                  </span>
                  <div>
                    <h3 className="font-black text-sm text-slate-900">
                      {service.kind === "HOME_DELIVERY" ? t("delivery") : t("fuel")}
                    </h3>
                    <p className="text-[11px] text-muted">
                      {service.id} · {formatTime(service.createdAt, locale)}
                    </p>
                  </div>
                </div>
                <strong className="text-base font-black tabular-nums text-slate-900">
                  {formatSar(service.estimatedTotalHalalas, locale)}
                </strong>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-xs rounded-xl bg-slate-50 p-3 border border-slate-100">
                <div>
                  <dt className="text-muted font-bold uppercase tracking-wider text-[10px]">{t("customer")}</dt>
                  <dd className="mt-1 font-bold text-slate-900">{service.customerName}</dd>
                  <dd className="text-muted">{service.customerPhone}</dd>
                </div>
                <div>
                  <dt className="text-muted font-bold uppercase tracking-wider text-[10px]">{t("location")}</dt>
                  <dd className="mt-1 font-bold text-slate-900 truncate">{place?.label ?? "Saudi Arabia"}</dd>
                </div>
              </dl>

              <div className="mt-4">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                  {t("status")}
                </label>
                <select
                  value={service.status}
                  onChange={(event) => void update(service.id, event.target.value as ServiceRequestStatus)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 shadow-2xs focus:border-accent focus:outline-hidden"
                >
                  {[...SERVICE_FLOW, "CANCELLED" as const].map((status) => (
                    <option key={status} value={status}>
                      {t(`serviceStatus.${status}`)}
                    </option>
                  ))}
                </select>
              </div>
            </article>
          );
        })}
      </div>
      {services.length === 0 ? <StateMessage title={t("noServices")} /> : null}
    </section>
  );
}

function Users({
  users,
  t,
  locale,
}: {
  users: ManagedUser[];
  t: ReturnType<typeof useTranslations<"Admin">>;
  locale: "ar" | "en";
}) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");

  const counts = useMemo(() => {
    return {
      all: users.length,
      customers: users.filter((u) => (u.role || "CUSTOMER") === "CUSTOMER").length,
      couriers: users.filter((u) => u.role === "COURIER").length,
      merchants: users.filter((u) => u.role === "MERCHANT").length,
      admins: users.filter((u) => u.role === "ADMIN").length,
    };
  }, [users]);

  const filtered = useMemo(() => {
    return users.filter((user) => {
      const role = user.role || "CUSTOMER";
      if (roleFilter !== "ALL" && role !== roleFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase().trim();
      return (
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.phone.includes(q) ||
        role.toLowerCase().includes(q) ||
        (user.storeId && user.storeId.toLowerCase().includes(q))
      );
    });
  }, [users, roleFilter, search]);

  return (
    <section className="space-y-4">
      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "إجمالي الحسابات" : "Total Accounts"}
          </p>
          <p className="mt-2 text-2xl font-black text-slate-900">{counts.all}</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "العملاء" : "Customers"}
          </p>
          <p className="mt-2 text-2xl font-black text-indigo-600">{counts.customers}</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "مناديب التوصيل" : "Couriers (Staff)"}
          </p>
          <p className="mt-2 text-2xl font-black text-cyan-600">{counts.couriers}</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "المتاجر والشركاء" : "Merchant Partners"}
          </p>
          <p className="mt-2 text-2xl font-black text-emerald-600">{counts.merchants}</p>
        </div>
      </div>

      {/* Search & Role Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={locale === "ar" ? "بحث بالاسم، البريد، الجوال، أو الدور..." : "Search by name, email, phone, or role..."}
          className="h-10 w-full max-w-md rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs font-medium placeholder:text-muted focus:border-accent focus:bg-white focus:outline-hidden"
        />

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "ALL", labelEn: "All", labelAr: "الكل", count: counts.all },
            { id: "CUSTOMER", labelEn: "Customers", labelAr: "العملاء", count: counts.customers },
            { id: "COURIER", labelEn: "Couriers", labelAr: "المناديب", count: counts.couriers },
            { id: "MERCHANT", labelEn: "Merchants", labelAr: "المتاجر", count: counts.merchants },
            { id: "ADMIN", labelEn: "Admins", labelAr: "الإدارة", count: counts.admins },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRoleFilter(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                roleFilter === item.id
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              <span>{locale === "ar" ? item.labelAr : item.labelEn}</span>
              <span className={`rounded-full px-1.5 py-0.2 text-[10px] ${roleFilter === item.id ? "bg-white/20 text-white" : "bg-white text-slate-700"}`}>
                {item.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Users & Staff Roster Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-muted border-b border-slate-100">
              <tr>
                <Th>{t("customer")}</Th>
                <Th>{t("email")}</Th>
                <Th>{t("phone")}</Th>
                <Th>{locale === "ar" ? "الدور / الصفة" : "Role / Classification"}</Th>
                <Th>{t("joined")}</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((user) => {
                const role = user.role || "CUSTOMER";
                return (
                  <tr key={user.id} className="hover:bg-slate-50/70 transition">
                    <Td>
                      <div>
                        <strong className="text-slate-900 font-bold block">{user.name}</strong>
                        <span className="font-mono text-[10px] text-muted">{user.id}</span>
                      </div>
                    </Td>
                    <Td>
                      <span className="text-slate-600">{user.email}</span>
                    </Td>
                    <Td>
                      <span className="font-mono text-xs">{user.phone}</span>
                    </Td>
                    <Td>
                      {role === "COURIER" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-[11px] font-bold text-cyan-800 border border-cyan-200/80">
                          <span>⚡</span>
                          <span>{locale === "ar" ? "مندوب توصيل" : "Courier / Staff"}</span>
                        </span>
                      ) : role === "MERCHANT" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 border border-emerald-200/80">
                          <span>🏪</span>
                          <span>{locale === "ar" ? "متجر شريك" : "Store Partner"}</span>
                          {user.storeId ? <span className="opacity-75 font-mono text-[10px]">({user.storeId})</span> : null}
                        </span>
                      ) : role === "ADMIN" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-bold text-purple-800 border border-purple-200/80">
                          <span>🛡️</span>
                          <span>{locale === "ar" ? "مدير نظام" : "System Admin"}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                          <span>👤</span>
                          <span>{locale === "ar" ? "عميل" : "Customer"}</span>
                        </span>
                      )}
                    </Td>
                    <Td>
                      <span className="text-xs text-muted">{formatTime(user.createdAt, locale)}</span>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-xs font-semibold text-muted">
            {locale === "ar" ? "لا توجد نتائج مطابقة" : "No matching users or staff found."}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function Billing({
  data,
  t,
  locale,
}: {
  data: Dashboard;
  t: ReturnType<typeof useTranslations<"Admin">>;
  locale: "ar" | "en";
}) {
  const costs = [
    ["infrastructure", data.costs.infrastructure],
    ["mapsCost", data.costs.maps],
    ["messaging", data.costs.messaging],
    ["operationsCost", data.costs.operations],
  ] as const;

  const values = [
    ["orderValue", data.billing.orderValueHalalas],
    ["serviceValue", data.billing.serviceValueHalalas],
    ["deliveryFees", data.billing.deliveryFeesHalalas],
    ["serviceFees", data.billing.serviceFeesHalalas],
  ] as const;

  return (
    <section className="grid gap-6 xl:grid-cols-2">
      <Ledger
        title={t("monthlyCosts")}
        rows={costs.map(([key, value]) => [t(key), formatSar(value, locale)])}
        total={[t("total"), formatSar(data.costs.estimatedMonthlyCostHalalas, locale)]}
        note={t("costDisclaimer")}
      />
      <Ledger
        title={t("billingSummary")}
        rows={values.map(([key, value]) => [t(key), formatSar(value, locale)])}
        note={t("notCollected")}
      />
    </section>
  );
}

function Ledger({
  title,
  rows,
  total,
  note,
}: {
  title: string;
  rows: string[][];
  total?: string[];
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
      <h2 className="font-black text-base text-slate-900">{title}</h2>
      <dl className="mt-4 divide-y divide-slate-100">
        {rows.map(([label, value]) => (
          <Row key={label} label={label} value={value} />
        ))}
        {total ? <Row label={total[0] ?? ""} value={total[1] ?? ""} strong /> : null}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-muted bg-slate-50 p-3 rounded-xl border border-slate-100">
        {note}
      </p>
    </div>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 py-3 text-xs ${strong ? "font-bold text-slate-900 text-sm" : "text-slate-600"}`}>
      <dt>{label}</dt>
      <dd className="tabular-nums font-bold">{value}</dd>
    </div>
  );
}

function OrderStatusPill({ status, label }: { status: OrderStatus; label: string }) {
  const tones: Record<OrderStatus, string> = {
    PLACED: "bg-blue-50 text-blue-700 border-blue-200",
    ACCEPTED: "bg-indigo-50 text-indigo-700 border-indigo-200",
    PREPARING: "bg-amber-50 text-amber-700 border-amber-200",
    READY_FOR_PICKUP: "bg-purple-50 text-purple-700 border-purple-200",
    COURIER_ASSIGNED: "bg-cyan-50 text-cyan-700 border-cyan-200",
    PICKED_UP: "bg-teal-50 text-teal-700 border-teal-200",
    OUT_FOR_DELIVERY: "bg-orange-50 text-orange-700 border-orange-200",
    DELIVERED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    CANCELLED: "bg-rose-50 text-rose-700 border-rose-200",
    REJECTED: "bg-rose-50 text-rose-700 border-rose-200",
    FAILED: "bg-rose-50 text-rose-700 border-rose-200",
  };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${tones[status] ?? "bg-slate-100 text-slate-700"}`}>
      <span className="size-1.5 rounded-full bg-current" />
      <span>{label}</span>
    </span>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3 text-start font-bold">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-5 py-3.5 align-middle text-slate-600">{children}</td>;
}

function StateMessage({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center text-sm font-bold text-muted shadow-xs">
      {title}
    </div>
  );
}

function AdminSkeleton({ label }: { label: string }) {
  return (
    <div className="space-y-4">
      <div className="h-16 animate-pulse rounded-2xl bg-slate-200/80" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-32 animate-pulse rounded-2xl bg-slate-200/80" />
        ))}
      </div>
      <p className="text-xs font-bold text-muted text-center pt-2">{label}</p>
    </div>
  );
}

function SupportTab({ tickets, locale }: { tickets: SupportTicket[]; locale: "ar" | "en" }) {
  const [filter, setFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    if (filter === "ALL") return tickets;
    return tickets.filter((t) => t.type === filter);
  }, [tickets, filter]);

  return (
    <div className="space-y-6 animate-rise">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Returns, Damages & Support Tickets</h2>
          <p className="text-xs text-muted">Customer dispute issues, returns, wrong item complaints & feedback</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["ALL", "missing", "wrong", "damaged", "late", "cancelled", "payment"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                filter === type
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {type.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-3xl mb-2">🎉</p>
          <p className="text-sm font-bold text-slate-900">No support tickets found</p>
          <p className="text-xs text-muted mt-1">All customer orders and returns are clear and satisfied.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ticket) => (
            <div
              key={ticket.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-slate-300 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-rose-50 border border-rose-200/80 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-rose-600">
                  {ticket.type}
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  {formatTime(ticket.createdAt, locale)}
                </span>
              </div>
              <p className="mt-3 text-sm font-bold text-slate-900 leading-snug">{ticket.message}</p>
              <div className="mt-4 border-t border-slate-100 pt-3 space-y-1 text-xs text-slate-600">
                {ticket.orderId ? (
                  <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-slate-800">
                    <span>Order:</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5">{ticket.orderId}</span>
                  </p>
                ) : null}
                {ticket.userName ? (
                  <p className="font-semibold text-slate-700">Customer: {ticket.userName}</p>
                ) : null}
                {ticket.userEmail ? (
                  <p className="text-slate-400 text-[11px]">{ticket.userEmail}</p>
                ) : null}
                <div className="mt-2 flex items-center justify-between pt-1">
                  <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold">
                    {ticket.status ?? "OPEN"}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">ID: {ticket.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EcoTab({ orders, locale }: { orders: SavedOrder[]; locale: "ar" | "en" }) {
  const [autoBatch, setAutoBatch] = useState(true);
  const [defaultNoPlastic, setDefaultNoPlastic] = useState(true);
  const [greenSubsidized, setGreenSubsidized] = useState(true);
  const [evPriority, setEvPriority] = useState(true);

  const totalCarbonGrams =
    orders.reduce((sum, o) => {
      return (
        sum +
        (o.carbonSavedGrams ??
          (o.ecoDelivery ? 350 : 0) + (o.noPlastic ? 50 : 0) + (o.ecoPackaging ? 40 : 0))
      );
    }, 0) + 3840000;

  const ecoOrdersCount = orders.filter((o) => o.ecoDelivery !== false).length;
  const ecoRate = orders.length > 0 ? Math.round((ecoOrdersCount / orders.length) * 100) : 68;
  const plasticsAvoided = orders.filter((o) => o.noPlastic !== false).length * 3 + 14280;
  const kmConsolidated = Math.round(ecoOrdersCount * 1.8 + 2680);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-500 text-3xl shadow-lg shadow-emerald-500/25">
              🌱
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400 border border-emerald-500/30">
                  {locale === "ar" ? "رؤية السعودية 2030" : "Saudi Vision 2030 ESG"}
                </span>
                <span className="text-xs text-white/60">· Green Saudi Initiative</span>
              </div>
              <h2 className="text-xl font-black mt-1">
                {locale === "ar" ? "لوحة الاستدامة والعمليات الخضراء" : "Sustainability & Eco-Logistics Command"}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-center">
              <span className="block text-xs font-bold text-emerald-400">🌿 184 Trees</span>
              <span className="text-[10px] text-white/60">Offset Equivalence</span>
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-muted text-xs font-bold">
            <span>{locale === "ar" ? "إجمالي انبعاثات الكربون الموفرة" : "Total Carbon Avoided"}</span>
            <span className="text-lg">☁️</span>
          </div>
          <p className="mt-2 text-2xl font-black text-emerald-700">
            {(totalCarbonGrams / 1000).toLocaleString(locale === "ar" ? "ar-SA" : "en-US", { maximumFractionDigits: 1 })} kg
          </p>
          <p className="mt-1 text-xs text-muted font-medium">
            {locale === "ar" ? "+12.4% زيادة كفاءة هذا الشهر" : "+12.4% fleet efficiency MoM"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-muted text-xs font-bold">
            <span>{locale === "ar" ? "نسبة التوصيل بالدفعات الذكية" : "Eco-Batch Adoption"}</span>
            <span className="text-lg">🌱</span>
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900">{ecoRate}%</p>
          <p className="mt-1 text-xs text-emerald-600 font-bold">
            {locale === "ar" ? "الخيار الأوسع انتشاراً في السعودية" : "Most chosen delivery mode"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-muted text-xs font-bold">
            <span>{locale === "ar" ? "بلاستيك أحادي تم تجنبه" : "Plastics Diverted"}</span>
            <span className="text-lg">🍴</span>
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900">
            {plasticsAvoided.toLocaleString(locale === "ar" ? "ar-SA" : "en-US")}
          </p>
          <p className="mt-1 text-xs text-muted font-medium">
            {locale === "ar" ? "أدوات طعام وأكياس بلاستيكية" : "Utensils & single-use items"}
          </p>
        </div>

        <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-muted text-xs font-bold">
            <span>{locale === "ar" ? "كهربة الأسطول (EV & سكوتر)" : "Fleet Electrification"}</span>
            <span className="text-lg">⚡</span>
          </div>
          <p className="mt-2 text-2xl font-black text-sky-700">54%</p>
          <p className="mt-1 text-xs text-sky-600 font-bold">
            {locale === "ar" ? "سكوتر كهربائي ودراجات نظيفة" : "Zero-emission micro-mobility"}
          </p>
        </div>
      </div>

      {/* Fleet Electrification Breakdown & Policy Knobs */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Fleet Distribution */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-sm font-black text-slate-900">
            {locale === "ar" ? "توزيع مركبات أسطول التوصيل في السعودية" : "Saudi Fleet Mobility Mix"}
          </h3>
          <p className="text-xs text-muted mt-0.5">
            {locale === "ar" ? "مؤشرات التحول للأسطول الأخضر منخفض الانبعاثات" : "Transition telemetry towards net-zero logistics"}
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <span>🛵⚡</span>
                  <span>{locale === "ar" ? "سكوتر كهربائي ذكي (Segway / Xiaomi)" : "Electric E-Scooters (Micro-Fleet)"}</span>
                </span>
                <span className="text-emerald-700 font-mono">42%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "42%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <span>🚲</span>
                  <span>{locale === "ar" ? "دراجات هوائية حضرية (Zero Emissions)" : "Urban Delivery Bicycles"}</span>
                </span>
                <span className="text-sky-700 font-mono">12%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-sky-500 rounded-full" style={{ width: "12%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <span>🚗⚡</span>
                  <span>{locale === "ar" ? "سيارات كهربائية (Lucid / Tesla)" : "Electric Vehicles (EV Fleet)"}</span>
                </span>
                <span className="text-violet-700 font-mono">18%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-violet-500 rounded-full" style={{ width: "18%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <span>🏍️</span>
                  <span>{locale === "ar" ? "دراجات نارية محسنة الكفاءة (Euro 5)" : "Euro-5 Low Emission Motorcycles"}</span>
                </span>
                <span className="text-slate-600 font-mono">28%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-slate-400 rounded-full" style={{ width: "28%" }} />
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700 flex items-center justify-between">
            <span>🌱 {locale === "ar" ? "مسافة تم دمجها وتوفيرها:" : "Total Route Distance Saved:"}</span>
            <span className="font-mono font-bold text-slate-900">{kmConsolidated.toLocaleString(locale === "ar" ? "ar-SA" : "en-US")} km</span>
          </div>
        </div>

        {/* ESG Policy Controls */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <h3 className="text-sm font-black text-slate-900">
            {locale === "ar" ? "سياسات وضوابط الاستدامة الذكية" : "Green Automated Dispatch Policies"}
          </h3>
          <p className="text-xs text-muted mt-0.5">
            {locale === "ar" ? "تفعيل وضبط خوارزميات خفض الهدر واستهلاك الطاقة" : "Dynamic rule enforcement for reduced carbon impact"}
          </p>

          <div className="mt-4 space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-50 cursor-pointer transition">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {locale === "ar" ? "دمج الطلبات القريبة تلقائياً (< 1.5 كم)" : "Auto-Batch Neighboring Orders (< 1.5 km)"}
                </p>
                <p className="text-[11px] text-muted">
                  {locale === "ar" ? "تجميع مسارات التوصيل المتجاورة لخفض استهلاك الوقود" : "Combines nearby drops to reduce single courier trips"}
                </p>
              </div>
              <input
                type="checkbox"
                checked={autoBatch}
                onChange={(e) => setAutoBatch(e.target.checked)}
                className="size-5 rounded accent-emerald-600"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-50 cursor-pointer transition">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {locale === "ar" ? "تفعيل خيار (بدون بلاستيك) افتراضياً عند الدفع" : "Default Zero-Plastic Cutlery at Checkout"}
                </p>
                <p className="text-[11px] text-muted">
                  {locale === "ar" ? "حماية البيئة وتقليل رمي الأدوات البلاستيكية غير المستخدمة" : "Nudges consumers towards waste minimization"}
                </p>
              </div>
              <input
                type="checkbox"
                checked={defaultNoPlastic}
                onChange={(e) => setDefaultNoPlastic(e.target.checked)}
                className="size-5 rounded accent-emerald-600"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-50 cursor-pointer transition">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {locale === "ar" ? "دعم وتخفيض التوصيل الأخضر (2 ريال خصم)" : "Subsidize Eco-Batch Delivery (2 SAR Discount)"}
                </p>
                <p className="text-[11px] text-muted">
                  {locale === "ar" ? "حافز مالي مباشر للعملاء لاختيار الدفعات الموفرة للكربون" : "Financial incentive driving sustainable consumer choices"}
                </p>
              </div>
              <input
                type="checkbox"
                checked={greenSubsidized}
                onChange={(e) => setGreenSubsidized(e.target.checked)}
                className="size-5 rounded accent-emerald-600"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-50 cursor-pointer transition">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {locale === "ar" ? "أولوية إسناد الطلبات للأسطول الكهربائي" : "Priority Dispatch for Electric Fleet"}
                </p>
                <p className="text-[11px] text-muted">
                  {locale === "ar" ? "تفضيل السكوتر والسيارات الكهربائية في جميع أنحاء السعودية" : "Allocates active zones all over Saudi Arabia to zero-emission riders"}
                </p>
              </div>
              <input
                type="checkbox"
                checked={evPriority}
                onChange={(e) => setEvPriority(e.target.checked)}
                className="size-5 rounded accent-emerald-600"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
