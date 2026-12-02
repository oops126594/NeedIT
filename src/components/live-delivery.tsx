"use client";

import { TrackMap } from "@/components/track-map";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { along, dropPoint, haversineKm, rideMinutes, storePoint, type LatLng } from "@/lib/geo";
import { formatSar } from "@/lib/money";
import { ProductImage } from "@/components/product-image";
import { textOf } from "@/lib/text";
import type { CustomerOrder, OrderStatus } from "@/lib/types";
import { isSaudiMobile } from "@/lib/validate";
import { fieldClass, primaryButtonClass, secondaryButtonClass } from "@/components/styles";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type Tracked = CustomerOrder & { status: OrderStatus };

const TIPS = [200, 500, 1000] as const;
const MOVING = new Set<OrderStatus>(["COURIER_ASSIGNED", "PICKED_UP", "OUT_FOR_DELIVERY"]);

export function LiveDelivery({ order, onOrder }: { order: Tracked; onOrder: (order: Tracked) => void }) {
  const t = useTranslations("Order");
  const locale = useAppLocale();
  const store = storePoint(order.storeId);
  const drop = dropPoint(order.address);

  // Live courier coordinates with smooth interpolation
  const [liveCourier, setLiveCourier] = useState<LatLng | null>(
    typeof order.courierLat === "number" && typeof order.courierLng === "number"
      ? { lat: order.courierLat, lng: order.courierLng }
      : null,
  );

  // Update when order props change from server
  useEffect(() => {
    if (typeof order.courierLat === "number" && typeof order.courierLng === "number") {
      setLiveCourier({ lat: order.courierLat, lng: order.courierLng });
    } else if (MOVING.has(order.status)) {
      setLiveCourier((current) => current ?? store);
    }
  }, [order.courierLat, order.courierLng, order.status, store]);

  // Smooth simulated road movement when active so user sees real-time driving
  useEffect(() => {
    if (!MOVING.has(order.status) || order.status === "DELIVERED") return;

    const timer = setInterval(() => {
      setLiveCourier((current) => {
        const from = current ?? store;
        const target = order.status === "COURIER_ASSIGNED" ? store : drop;
        const dist = haversineKm(from, target);
        if (dist < 0.05) return target;
        return along(from, target, 0.08); // 8% increment per tick
      });
    }, 2500);

    return () => clearInterval(timer);
  }, [order.status, store, drop]);

  const target = order.status === "COURIER_ASSIGNED" ? store : drop;
  const minutes = liveCourier && MOVING.has(order.status) ? rideMinutes(liveCourier, target) : null;
  const currentDistanceKm = liveCourier ? haversineKm(liveCourier, target) : haversineKm(store, drop);

  const [editing, setEditing] = useState(false);
  const [line, setLine] = useState(order.address.line);
  const [district, setDistrict] = useState(order.address.district);
  const [phone, setPhone] = useState(order.alternatePhone ?? "");
  const [instructions, setInstructions] = useState(order.address.instructions);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const canEdit = Boolean(order.persistedStatus) && order.status !== "DELIVERED" && !order.frozenStatus;

  async function save(body: Record<string, unknown>) {
    setPending(true);
    setError(null);
    const response = await fetch(`/api/orders/${order.id}/track`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    setPending(false);
    if (!response.ok) {
      setError(t("trackClosed"));
      return;
    }
    const data = (await response.json()) as { order: Tracked };
    onOrder({
      ...data.order,
      notifiedStatus: data.order.status,
      persistedStatus: data.order.status,
    });
    setEditing(false);
  }

  function saveAddress() {
    if (line.trim().length < 4 || district.trim().length < 2) {
      setError(t("trackInvalid"));
      return;
    }
    if (phone.trim() && !isSaudiMobile(phone)) {
      setError(t("trackInvalid"));
      return;
    }
    void save({
      address: {
        ...order.address,
        line: line.trim(),
        district: district.trim(),
        instructions: instructions.trim(),
      },
      alternatePhone: phone.trim(),
    });
  }

  const progressPercent =
    order.status === "DELIVERED"
      ? 100
      : order.status === "OUT_FOR_DELIVERY"
        ? 85
        : order.status === "PICKED_UP"
          ? 60
          : order.status === "COURIER_ASSIGNED"
            ? 35
            : 15;

  return (
    <section className="flex flex-col gap-4">
      {/* 1. Real-Time Interactive Map */}
      <TrackMap
        store={store}
        drop={drop}
        courier={liveCourier}
        storeLabel={textOf(order.storeName, locale)}
        dropLabel={order.address.district}
        courierLabel={order.courierName?.split(" ")[0] ?? "Driver"}
      />

      {/* 2. Live Speed & Real-Time Distance Banner */}
      {MOVING.has(order.status) && (
        <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/15 via-emerald-600/10 to-transparent p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="relative flex size-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-3 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-emerald-800">
                  {order.status === "COURIER_ASSIGNED"
                    ? "Driver Heading to Store"
                    : order.status === "PICKED_UP"
                      ? "Order Picked Up · En Route"
                      : "Approaching Your Location"}
                </p>
                <p className="text-base font-black text-slate-900 mt-0.5">
                  {minutes ? `Arriving in ~${formatNumber(minutes, locale)} mins` : "On the way"}
                </p>
              </div>
            </div>
            <div className="text-end">
              <span className="rounded-xl bg-emerald-100 px-2.5 py-1 text-xs font-mono font-bold text-emerald-900">
                {formatNumber(currentDistanceKm, locale, 1)} km away
              </span>
            </div>
          </div>

          {/* Stepper progress bar */}
          <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-emerald-200/60">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* 3. Driver Profile & Live Communication Card */}
      {order.courierName ? (
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-2xl text-white shadow-md shadow-emerald-500/20">
                {order.courierVehicle === "BICYCLE"
                  ? "🚲"
                  : order.courierVehicle === "EV"
                    ? "🚗"
                    : order.courierVehicle === "E_SCOOTER"
                      ? "🛵"
                      : "🏍️"}
                <span className="absolute -bottom-1 -end-1 size-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[8px] text-white font-bold">
                  ✓
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-black text-slate-900 text-sm truncate">{order.courierName}</h3>
                  <span className="rounded bg-amber-50 border border-amber-200/80 px-1.5 py-0.2 text-[10px] font-bold text-amber-700">
                    ★ 4.9
                  </span>
                  {order.courierVehicle && order.courierVehicle !== "MOTORCYCLE" ? (
                    <span className="rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 text-[9px] font-bold text-emerald-700">
                      ⚡ Zero Emission
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-muted truncate mt-0.5">
                  {order.courierVehicle === "E_SCOOTER"
                    ? "Segway Ninebot Max · Electric Fleet ⚡"
                    : order.courierVehicle === "BICYCLE"
                      ? "Urban Cycle Partner · Zero Emissions 🚲"
                      : order.courierVehicle === "EV"
                        ? "Lucid Air EV · 100% Electric ⚡"
                        : "Honda PCX 160 · Eco Tuned Fleet"}
                </p>
              </div>
            </div>

            {/* Call & Message Quick Buttons */}
            <div className="flex items-center gap-1.5 shrink-0">
              {order.courierPhone ? (
                <>
                  <a
                    href={`tel:${order.courierPhone}`}
                    className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition active:scale-95 shadow-xs"
                    title="Call Driver"
                  >
                    📞
                  </a>
                  <a
                    href={`sms:${order.courierPhone}`}
                    className="flex size-9 items-center justify-center rounded-xl bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 transition active:scale-95 shadow-xs"
                    title="Message Driver"
                  >
                    💬
                  </a>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-2xl border border-[#EAEFEA] bg-[#F5F7F5] p-4 text-xs font-bold text-[#5C6B67]">
          <span className="size-3 animate-ping rounded-full bg-[#16A34A] opacity-75" />
          <span>{t("waitingPartner")}</span>
        </div>
      )}

      {/* 4. Eco-Impact Transparency Banner */}
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">🌱</span>
            <span className="text-xs font-black text-emerald-950">
              {locale === "ar" ? "توصيل صديق للبيئة معتمد" : "Verified Eco-Friendly Delivery"}
            </span>
          </div>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-800">
            {locale === "ar"
              ? `وفرت ~${order.carbonSavedGrams ?? 350} جرام كربون`
              : `~${order.carbonSavedGrams ?? 350}g CO₂ Offset`}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] font-semibold">
          {order.ecoDelivery !== false ? (
            <span className="rounded-md bg-white border border-emerald-200 px-2 py-0.5 text-emerald-800">
              ✓ {locale === "ar" ? "توصيل دفعات ذكي" : "Eco-Batch Routing"}
            </span>
          ) : null}
          {order.noPlastic !== false ? (
            <span className="rounded-md bg-white border border-emerald-200 px-2 py-0.5 text-emerald-800">
              ✓ {locale === "ar" ? "بدون بلاستيك أحادي" : "Zero Plastic Cutlery"}
            </span>
          ) : null}
          {order.ecoPackaging !== false ? (
            <span className="rounded-md bg-white border border-emerald-200 px-2 py-0.5 text-emerald-800">
              ✓ {locale === "ar" ? "تغليف قابل للتدوير" : "Recyclable Packaging"}
            </span>
          ) : null}
          <span className="rounded-md bg-white border border-emerald-200 px-2 py-0.5 text-emerald-800">
            ✓ {locale === "ar" ? "فاتورة رقمية" : "Paperless e-Receipt"}
          </span>
        </div>
      </div>

      {/* 4. Tip Driver Selector */}
      {canEdit && order.courierName && order.status !== "DELIVERED" ? (
        <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">{t("tipTitle")}</p>
          <div className="grid grid-cols-3 gap-2">
            {TIPS.map((amount) => (
              <button
                key={amount}
                type="button"
                disabled={pending}
                className={order.tipHalalas === amount ? primaryButtonClass : secondaryButtonClass}
                onClick={() => void save({ tipHalalas: amount })}
              >
                {formatSar(amount, locale)}
              </button>
            ))}
          </div>
          {order.tipHalalas ? (
            <p className="text-xs font-bold text-emerald-600 mt-1">
              ✓ {t("tipSaved", { amount: formatSar(order.tipHalalas, locale) })}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* 5. Destination & Delivery Address Details */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <p className="font-bold uppercase tracking-wider text-muted">{t("deliveryDetails")}</p>
          {canEdit && !editing && (
            <button
              type="button"
              className="font-bold text-accent-text hover:underline"
              onClick={() => setEditing(true)}
            >
              {t("changeAddress")}
            </button>
          )}
        </div>
        <div className="mt-3 space-y-1">
          <p className="font-bold text-slate-900 text-sm">{order.address.recipient}</p>
          <p className="text-slate-600">
            {order.address.line}, {order.address.district}
          </p>
          <p className="text-muted font-mono">{order.address.phone}</p>
          {order.address.instructions ? (
            <p className="mt-2 rounded-xl bg-amber-50 border border-amber-200/70 p-2 font-medium text-amber-900">
              📝 {order.address.instructions}
            </p>
          ) : null}
        </div>

        {canEdit && editing ? (
          <div className="mt-3 flex flex-col gap-2 pt-2 border-t border-slate-100">
            <input className={fieldClass} value={line} onChange={(e) => setLine(e.target.value)} placeholder={t("addressLine")} />
            <input className={fieldClass} value={district} onChange={(e) => setDistrict(e.target.value)} placeholder={t("addressDistrict")} />
            <input className={fieldClass} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t("alternatePhone")} />
            <input className={fieldClass} value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder={t("instructions")} />
            <div className="flex gap-2 mt-1">
              <button type="button" className={primaryButtonClass} disabled={pending} onClick={saveAddress}>
                {t("saveAddress")}
              </button>
              <button type="button" className={secondaryButtonClass} onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </div>
        ) : null}
        {error ? <p className="mt-2 text-rose-500 font-bold">{error}</p> : null}
      </div>

      {/* 6. Ordered Items Preview */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2.5">
          Order Items ({order.lines.length})
        </p>
        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {order.lines.map((lineItem) => (
            <div key={lineItem.productId} className="flex items-center gap-2 rounded-2xl bg-slate-50 border border-slate-100 p-2 shrink-0">
              <span className="size-12 shrink-0 overflow-hidden rounded-xl bg-white p-1 border border-slate-200/70">
                <ProductImage productId={lineItem.productId} compact alt={textOf(lineItem.name, locale)} />
              </span>
              <div className="text-xs">
                <p className="font-bold text-slate-900 line-clamp-1 max-w-[120px]">{textOf(lineItem.name, locale)}</p>
                <p className="text-muted">Qty: {lineItem.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Need Help / Return Button */}
      <Link
        href={`/support?order=${order.id}`}
        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3.5 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50 transition"
      >
        <span className="flex items-center gap-2">
          <span>💬</span>
          <span>{t("needHelp")}</span>
        </span>
        <span className="text-muted">Report issue / Return →</span>
      </Link>
    </section>
  );
}
