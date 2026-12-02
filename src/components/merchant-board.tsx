"use client";

import { formatSar } from "@/lib/money";
import { formatTime } from "@/lib/format";
import { ProductImage } from "@/components/product-image";
import { textOf } from "@/lib/text";
import type { OrderStatus, PaymentMethod, Product, StockStatus } from "@/lib/types";
import { primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

type MerchantOrder = {
  id: string;
  storeId: string;
  status: OrderStatus;
  storeName: { ar: string; en: string };
  lines: { productId: string; name: { ar: string; en: string }; quantity: number; priceHalalas: number }[];
  totalHalalas: number;
  subtotalHalalas?: number;
  deliveryFeeHalalas?: number;
  paymentMethod?: PaymentMethod;
  cardLast4?: string;
  createdAt?: number;
  updatedAt?: number;
  address: { recipient: string; phone: string; district: string; line: string };
};

const ACTIONS: Partial<Record<OrderStatus, { action: "accept" | "reject" | "preparing" | "ready"; label: "accept" | "reject" | "preparing" | "ready" }[]>> = {
  PLACED: [
    { action: "accept", label: "accept" },
    { action: "reject", label: "reject" },
  ],
  ACCEPTED: [{ action: "preparing", label: "preparing" }],
  PREPARING: [{ action: "ready", label: "ready" }],
};

type ViewTab = "orders" | "payments" | "inventory";

export function MerchantBoard() {
  const t = useTranslations("Merchant");
  const tOrder = useTranslations("Order");
  const tStock = useTranslations("Common");
  const locale = useAppLocale();
  const [orders, setOrders] = useState<MerchantOrder[] | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [imageDraft, setImageDraft] = useState("");
  const [priceDraft, setPriceDraft] = useState("");
  const [originalPriceDraft, setOriginalPriceDraft] = useState("");
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ViewTab>("orders");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  async function load() {
    const [orderResponse, catalogResponse] = await Promise.all([
      fetch("/api/merchant/orders"),
      fetch("/api/catalog"),
    ]);
    if (orderResponse.status === 403) {
      setForbidden(true);
      setOrders([]);
      return;
    }
    const orderData = (await orderResponse.json()) as { orders: MerchantOrder[]; storeId: string };
    setOrders(orderData.orders);
    setStoreId(orderData.storeId);
    if (catalogResponse.ok) {
      const catalog = (await catalogResponse.json()) as { products: Product[] };
      setProducts(catalog.products.filter((product) => product.storeId === orderData.storeId));
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    const interval = window.setInterval(() => void load(), 5000);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, []);

  async function move(id: string, action: string) {
    const response = await fetch(`/api/merchant/orders/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (response.ok) await load();
  }

  async function setStock(id: string, stock: StockStatus) {
    const response = await fetch(`/api/merchant/products/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ stock }),
    });
    if (response.ok) {
      setNotice(t("saved"));
      await load();
    }
  }

  function startEditMedia(product: Product) {
    setEditingProductId(product.id);
    setImageDraft(product.imageUrl ?? "");
    setPriceDraft((product.priceHalalas / 100).toFixed(2));
    setOriginalPriceDraft(
      product.originalPriceHalalas ? (product.originalPriceHalalas / 100).toFixed(2) : "",
    );
  }

  async function saveProductMedia(product: Product) {
    const priceHalalas = Math.round(Number(priceDraft) * 100);
    const trimmedOrig = originalPriceDraft.trim();
    const originalPriceHalalas = trimmedOrig ? Math.round(Number(trimmedOrig) * 100) : null;
    if (!Number.isFinite(priceHalalas) || priceHalalas < 50) {
      setNotice(locale === "ar" ? "السعر غير صالح" : "Invalid price");
      return;
    }
    if (originalPriceHalalas !== null && (!Number.isFinite(originalPriceHalalas) || originalPriceHalalas <= priceHalalas)) {
      setNotice(
        locale === "ar"
          ? "السعر قبل الخصم يجب أن يكون أعلى من السعر الحالي"
          : "Original price must be higher than current price",
      );
      return;
    }

    const response = await fetch(`/api/merchant/products/${product.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        imageUrl: imageDraft.trim() || null,
        priceHalalas,
        originalPriceHalalas,
      }),
    });
    if (response.ok) {
      setNotice(t("saved"));
      setEditingProductId(null);
      await load();
    } else {
      setNotice(
        locale === "ar"
          ? "الرابط غير صالح (استخدم https:// أو صورة مرفوعة)"
          : "Invalid image URL (use https:// or an uploaded photo)",
      );
    }
  }

  async function uploadProductPhoto(productId: string, file: File) {
    setUploadingId(productId);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const up = await fetch("/api/uploads/product-image", {
        method: "POST",
        body: formData,
      });
      if (!up.ok) {
        setNotice(locale === "ar" ? "تعذر رفع الصورة" : "Failed to upload photo");
        return;
      }
      const uploaded = (await up.json()) as { imageUrl?: string; url?: string };
      const imageUrl = uploaded.imageUrl ?? uploaded.url;
      if (!imageUrl) {
        setNotice(locale === "ar" ? "تعذر رفع الصورة" : "Failed to upload photo");
        return;
      }
      const patch = await fetch(`/api/merchant/products/${productId}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ imageUrl }),
      });
      if (patch.ok) {
        if (editingProductId === productId) setImageDraft(imageUrl);
        setNotice(t("saved"));
        await load();
      }
    } finally {
      setUploadingId(null);
    }
  }

  async function clearProductPhoto(productId: string) {
    const patch = await fetch(`/api/merchant/products/${productId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ imageUrl: null }),
    });
    if (patch.ok) {
      if (editingProductId === productId) setImageDraft("");
      setNotice(t("saved"));
      await load();
    }
  }

  const financials = useMemo(() => {
    if (!orders) return { gmvHalalas: 0, deliveredHalalas: 0, netPayoutHalalas: 0, codHalalas: 0, cardHalalas: 0, deliveredCount: 0, activeCount: 0 };
    const delivered = orders.filter((o) => o.status === "DELIVERED");
    const active = orders.filter((o) => !["DELIVERED", "CANCELLED", "REJECTED", "FAILED"].includes(o.status));
    const gmvHalalas = orders.reduce((sum, o) => sum + (o.subtotalHalalas ?? o.totalHalalas), 0);
    const deliveredHalalas = delivered.reduce((sum, o) => sum + (o.subtotalHalalas ?? o.totalHalalas), 0);
    // Platform takes 10% fee, merchant keeps 90%
    const netPayoutHalalas = Math.round(deliveredHalalas * 0.9);
    const codHalalas = delivered.filter((o) => o.paymentMethod === "COD").reduce((sum, o) => sum + (o.subtotalHalalas ?? o.totalHalalas), 0);
    const cardHalalas = delivered.filter((o) => o.paymentMethod !== "COD").reduce((sum, o) => sum + (o.subtotalHalalas ?? o.totalHalalas), 0);

    return {
      gmvHalalas,
      deliveredHalalas,
      netPayoutHalalas,
      codHalalas,
      cardHalalas,
      deliveredCount: delivered.length,
      activeCount: active.length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    if (statusFilter === "ALL") return orders;
    if (statusFilter === "PENDING") {
      return orders.filter((o) => ["PLACED", "ACCEPTED", "PREPARING"].includes(o.status));
    }
    if (statusFilter === "TRANSIT") {
      return orders.filter((o) => ["READY_FOR_PICKUP", "COURIER_ASSIGNED", "PICKED_UP", "OUT_FOR_DELIVERY"].includes(o.status));
    }
    if (statusFilter === "DELIVERED") {
      return orders.filter((o) => o.status === "DELIVERED");
    }
    if (statusFilter === "CLOSED") {
      return orders.filter((o) => ["CANCELLED", "REJECTED", "FAILED"].includes(o.status));
    }
    return orders;
  }, [orders, statusFilter]);

  if (forbidden) return <p className="px-4 py-8 text-sm">{t("forbidden")}</p>;
  if (!orders) return <p className="px-4 py-8 text-sm text-muted">{t("title")}</p>;

  const visibleProducts = products?.filter((product) => product.storeId === storeId) ?? [];

  return (
    <div className="flex flex-col gap-6 px-4 py-6 max-w-6xl mx-auto">
      {/* Top Header */}
      <header className="flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {locale === "ar" ? "بوابة الشركاء والمتاجر · بث مباشر" : "Merchant Partner Console · Live 5s"}
            </p>
          </div>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900">{t("title")}</h1>
          <p className="mt-0.5 text-xs font-medium text-muted">{t("intro")}</p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 font-mono text-xs font-bold text-emerald-800">
            {storeId ? `Store: ${storeId}` : "Partner"}
          </span>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-xl border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 transition"
          >
            ↻ {locale === "ar" ? "تحديث" : "Refresh"}
          </button>
        </div>
      </header>

      {/* 4 Financial & Operating Pulse Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "المستحقات المؤكدة (المسلمة)" : "Settled Revenue"}
          </p>
          <p className="mt-2 text-2xl font-black tabular-nums text-slate-900">
            {formatSar(financials.deliveredHalalas, locale)}
          </p>
          <p className="mt-1 text-[11px] text-muted">
            {financials.deliveredCount} {locale === "ar" ? "طلبات مكتملة" : "Delivered Orders"}
          </p>
        </article>

        <article className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            {locale === "ar" ? "صافي أرباح المتجر (٩٠٪)" : "Net Merchant Payout (90%)"}
          </p>
          <p className="mt-2 text-2xl font-black tabular-nums text-emerald-700">
            {formatSar(financials.netPayoutHalalas, locale)}
          </p>
          <p className="mt-1 text-[11px] text-emerald-600/90">
            {locale === "ar" ? "بعد خصم عمولة المنصة ١٠٪" : "After 10% platform fee"}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "الطلبات النشطة الآن" : "Active Orders in Flow"}
          </p>
          <p className="mt-2 text-2xl font-black tabular-nums text-indigo-600">
            {financials.activeCount}
          </p>
          <p className="mt-1 text-[11px] text-muted">
            {locale === "ar" ? "قيد التجهيز أو في الطريق" : "Preparing or on dispatch"}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {locale === "ar" ? "إجمالي حجم المبيعات" : "Gross Order Volume"}
          </p>
          <p className="mt-2 text-2xl font-black tabular-nums text-slate-700">
            {formatSar(financials.gmvHalalas, locale)}
          </p>
          <p className="mt-1 text-[11px] text-muted">
            {orders.length} {locale === "ar" ? "إجمالي الطلبات" : "Lifetime Orders"}
          </p>
        </article>
      </section>

      {/* Main Tabs Navigation */}
      <nav className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={`rounded-2xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "orders" ? "bg-slate-900 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          📦 {locale === "ar" ? "الطلبات والتنفيذ" : "Orders & Fulfillment"} ({orders.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("payments")}
          className={`rounded-2xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "payments" ? "bg-slate-900 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          💳 {locale === "ar" ? "المدفوعات والمستحقات" : "Payments & Settlement"}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("inventory")}
          className={`rounded-2xl px-4 py-2 text-xs font-bold transition ${
            activeTab === "inventory" ? "bg-slate-900 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          🏷️ {t("products")} ({visibleProducts.length})
        </button>
      </nav>

      {/* TAB 1: ORDERS & FULFILLMENT */}
      {activeTab === "orders" ? (
        <section className="space-y-4">
          {/* Order Status Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "ALL", labelEn: "All Orders", labelAr: "كل الطلبات" },
              { id: "PENDING", labelEn: "Action Required", labelAr: "يتطلب إجراء" },
              { id: "TRANSIT", labelEn: "Ready / In Transit", labelAr: "جاهز / مع المندوب" },
              { id: "DELIVERED", labelEn: "Delivered", labelAr: "تم التوصيل" },
              { id: "CLOSED", labelEn: "Cancelled / Rejected", labelAr: "ملغي / مرفوض" },
            ].map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setStatusFilter(filter.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  statusFilter === filter.id
                    ? "bg-rose-50 text-accent-text border border-rose-200"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50"
                }`}
              >
                {locale === "ar" ? filter.labelAr : filter.labelEn}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="rounded-2xl border border-line bg-white p-8 text-center text-sm text-muted">
              {t("empty")}
            </div>
          ) : null}

          <ul className="flex flex-col gap-4">
            {filteredOrders.map((order) => (
              <li key={order.id} className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-mono text-sm font-black text-slate-900">{order.id}</p>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {order.paymentMethod === "MADA"
                          ? "🇸🇦 Mada"
                          : order.paymentMethod === "APPLE_PAY"
                            ? " Apple Pay"
                            : order.paymentMethod === "STC_PAY"
                              ? "📱 STC Pay"
                              : order.paymentMethod === "CARD"
                                ? "💳 Card"
                                : "💵 COD"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-accent-text">{tOrder(`status.${order.status}`)}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-lg font-black tabular-nums text-slate-900">{formatSar(order.totalHalalas, locale)}</p>
                    {order.createdAt ? (
                      <p className="text-[11px] text-muted">{formatTime(order.createdAt, locale)}</p>
                    ) : null}
                  </div>
                </div>

                <ul className="my-3 flex flex-col gap-2.5">
                  {order.lines.map((line) => (
                    <li key={line.productId} className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1">
                        <ProductImage productId={line.productId} compact alt={textOf(line.name, locale)} />
                      </span>
                      <div className="flex flex-1 items-center justify-between text-xs">
                        <span className="font-bold text-slate-800">{textOf(line.name, locale)}</span>
                        <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono font-black text-slate-900">
                          ×{line.quantity}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl bg-slate-50 p-3 text-xs text-slate-700">
                  <p className="font-bold text-slate-900">{order.address.recipient} · {order.address.phone}</p>
                  <p className="text-muted mt-0.5">{order.address.line}, {order.address.district}</p>
                </div>

                {ACTIONS[order.status]?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(ACTIONS[order.status] ?? []).map((item) => (
                      <button
                        key={item.action}
                        type="button"
                        className={item.action === "reject" ? secondaryButtonClass : primaryButtonClass}
                        onClick={() => void move(order.id, item.action)}
                      >
                        {t(item.label)}
                      </button>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* TAB 2: PAYMENTS & SETTLEMENT */}
      {activeTab === "payments" ? (
        <section className="space-y-4">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              {locale === "ar" ? "سجل التسويات والمدفوعات المالية" : "Financial Settlements & Payout Ledger"}
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              {locale === "ar"
                ? "يتم احتساب المستحقات من الطلبات المسلمة بنجاح مع إيداع دوري أسبوعي إلى الحساب البنكي المسجل."
                : "Payouts are reconciled on delivered orders with automatic weekly transfers to your registered IBAN."}
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[700px] text-xs">
                <thead className="border-b border-slate-100 bg-slate-50 font-bold uppercase tracking-wider text-muted">
                  <tr>
                    <th className="p-3 text-start">{locale === "ar" ? "رقم الطلب" : "Order ID"}</th>
                    <th className="p-3 text-start">{locale === "ar" ? "التاريخ" : "Date"}</th>
                    <th className="p-3 text-start">{locale === "ar" ? "وسيلة الدفع" : "Method"}</th>
                    <th className="p-3 text-start">{locale === "ar" ? "إجمالي الطلب" : "Gross Total"}</th>
                    <th className="p-3 text-start">{locale === "ar" ? "عمولة المنصة (١٠٪)" : "Platform Fee"}</th>
                    <th className="p-3 text-start">{locale === "ar" ? "صافي المستحق (٩٠٪)" : "Net Merchant Share"}</th>
                    <th className="p-3 text-start">{locale === "ar" ? "حالة التسوية" : "Settlement Status"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => {
                    const gross = order.subtotalHalalas ?? order.totalHalalas;
                    const fee = Math.round(gross * 0.1);
                    const net = gross - fee;
                    const isSettled = order.status === "DELIVERED";
                    return (
                      <tr key={order.id} className="hover:bg-slate-50/70 transition">
                        <td className="p-3 font-mono font-bold text-slate-900">{order.id}</td>
                        <td className="p-3 text-muted">{order.createdAt ? formatTime(order.createdAt, locale) : "—"}</td>
                        <td className="p-3">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                            {order.paymentMethod === "MADA"
                              ? `🇸🇦 Mada ···· ${order.cardLast4 ?? ""}`
                              : order.paymentMethod === "APPLE_PAY"
                                ? " Apple Pay"
                                : order.paymentMethod === "STC_PAY"
                                  ? "📱 STC Pay"
                                  : order.paymentMethod === "CARD"
                                    ? `💳 Card ···· ${order.cardLast4 ?? ""}`
                                    : "💵 COD (Cash)"}
                          </span>
                        </td>
                        <td className="p-3 font-bold tabular-nums text-slate-900">{formatSar(gross, locale)}</td>
                        <td className="p-3 text-slate-500 tabular-nums">-{formatSar(fee, locale)}</td>
                        <td className="p-3 font-black tabular-nums text-emerald-700">{formatSar(net, locale)}</td>
                        <td className="p-3">
                          {isSettled ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-800 border border-emerald-200">
                              <span>✓</span>
                              <span>{locale === "ar" ? "مسوى ومتاح للسحب" : "Settled / Payable"}</span>
                            </span>
                          ) : order.status === "CANCELLED" || order.status === "REJECTED" ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-500">
                              <span>✕</span>
                              <span>{locale === "ar" ? "ملغي" : "Void / Cancelled"}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-bold text-amber-800 border border-amber-200">
                              <span>⏳</span>
                              <span>{locale === "ar" ? "قيد التسليم" : "Pending Delivery"}</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {/* TAB 3: INVENTORY MANAGEMENT */}
      {activeTab === "inventory" ? (
        <section className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">{t("products")}</h2>
              <p className="text-xs text-muted">
                {locale === "ar" ? "تحديث حالة المخزون المباشرة لمنتجات المتجر في تطبيق العميل." : "Live stock toggles reflect instantly in the customer store."}
              </p>
            </div>
            {notice ? <p className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5">{notice}</p> : null}
          </div>

          <ul className="flex flex-col gap-3">
            {visibleProducts.map((product) => {
              const isEditing = editingProductId === product.id;
              return (
                <li key={product.id} className="rounded-2xl border border-slate-200/80 p-3.5 hover:bg-slate-50/40 transition">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1">
                        <ProductImage
                          productId={product.id}
                          categoryId={product.categoryId}
                          imageUrl={product.imageUrl}
                          compact
                          alt={textOf(product.name, locale)}
                        />
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 block truncate">
                          {textOf(product.name, locale)}
                        </span>
                        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                          <span className="tabular-nums text-[#14532D] font-bold">
                            {formatSar(product.priceHalalas, locale)}
                          </span>
                          {product.originalPriceHalalas && product.originalPriceHalalas > product.priceHalalas ? (
                            <span className="line-through tabular-nums text-slate-400">
                              {formatSar(product.originalPriceHalalas, locale)}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:border-[#14532D] hover:text-[#14532D] transition">
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="sr-only"
                          disabled={uploadingId === product.id}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) void uploadProductPhoto(product.id, file);
                            e.currentTarget.value = "";
                          }}
                        />
                        <span>
                          {uploadingId === product.id
                            ? (locale === "ar" ? "جاري الرفع..." : "Uploading...")
                            : (locale === "ar" ? "رفع صورة" : "Upload Photo")}
                        </span>
                      </label>

                      <button
                        type="button"
                        onClick={() => (isEditing ? setEditingProductId(null) : startEditMedia(product))}
                        className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                      >
                        {isEditing
                          ? (locale === "ar" ? "إغلاق" : "Close")
                          : (locale === "ar" ? "تعديل السعر / الرابط" : "Edit Price & URL")}
                      </button>

                      <select
                        className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-800 focus:border-[#14532D] focus:outline-hidden"
                        value={product.stock}
                        aria-label={textOf(product.name, locale)}
                        onChange={(event) => void setStock(product.id, event.target.value as StockStatus)}
                      >
                        <option value="IN_STOCK">{tStock("inStock")}</option>
                        <option value="LOW_STOCK">{tStock("lowStock")}</option>
                        <option value="OUT_OF_STOCK">{tStock("outOfStock")}</option>
                      </select>
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="mt-3 grid gap-2.5 rounded-xl border border-slate-200 bg-[#F5F7F5] p-3 sm:grid-cols-12">
                      <div className="sm:col-span-6">
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          {locale === "ar" ? "رابط صورة المنتج الرسمية (HTTPS)" : "Official Product Image URL (HTTPS)"}
                        </label>
                        <input
                          type="text"
                          value={imageDraft}
                          onChange={(e) => setImageDraft(e.target.value)}
                          placeholder="https://..."
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs outline-hidden focus:border-[#14532D]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          {locale === "ar" ? "السعر (ر.س)" : "Price (SAR)"}
                        </label>
                        <input
                          type="number"
                          min="0.5"
                          step="0.01"
                          value={priceDraft}
                          onChange={(e) => setPriceDraft(e.target.value)}
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs outline-hidden focus:border-[#14532D]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          {locale === "ar" ? "السعر السابق (اختياري)" : "Was (optional)"}
                        </label>
                        <input
                          type="number"
                          min="0.5"
                          step="0.01"
                          value={originalPriceDraft}
                          onChange={(e) => setOriginalPriceDraft(e.target.value)}
                          placeholder="--"
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs outline-hidden focus:border-[#14532D]"
                        />
                      </div>
                      <div className="flex items-end gap-1.5 sm:col-span-2">
                        <button
                          type="button"
                          onClick={() => void saveProductMedia(product)}
                          className="h-9 flex-1 rounded-lg bg-[#14532D] px-3 text-xs font-bold text-white hover:bg-[#0F3F22] transition"
                        >
                          {locale === "ar" ? "حفظ" : "Save"}
                        </button>
                        {product.imageUrl ? (
                          <button
                            type="button"
                            onClick={() => void clearProductPhoto(product.id)}
                            className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                            title={locale === "ar" ? "إزالة الصورة المخصصة" : "Clear custom photo"}
                          >
                            ✕
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
