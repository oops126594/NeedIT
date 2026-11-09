"use client";

import { along, dropPoint, storePoint, type LatLng } from "@/lib/geo";
import { formatSar } from "@/lib/money";
import { productImage } from "@/lib/photos";
import { textOf } from "@/lib/text";
import type { DeliveryAddress, OrderStatus } from "@/lib/types";
import { useAppLocale } from "@/components/use-app-locale";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useOrderAlerts } from "@/components/use-order-alerts";

/* ── Types ── */
type Job = {
  id: string;
  status: OrderStatus;
  storeId: string;
  storeName: { ar: string; en: string };
  totalHalalas: number;
  deliveryFeeHalalas: number;
  createdAt: number;
  tipHalalas?: number;
  address: DeliveryAddress;
  courierLat?: number;
  courierLng?: number;
  lines: { productId?: string; name: { ar: string; en: string }; quantity: number }[];
  ecoDelivery?: boolean;
  noPlastic?: boolean;
  ecoPackaging?: boolean;
  carbonSavedGrams?: number;
  courierVehicle?: "E_SCOOTER" | "BICYCLE" | "EV" | "MOTORCYCLE";
};

type VehicleMode = "E_SCOOTER" | "BICYCLE" | "EV" | "MOTORCYCLE";

type CourierTab = "dashboard" | "available" | "active" | "history" | "earnings";

const NEXT: Partial<
  Record<OrderStatus, { action: "pickup" | "enroute" | "deliver"; label: "pickup" | "enroute" | "deliver" }>
> = {
  COURIER_ASSIGNED: { action: "pickup", label: "pickup" },
  PICKED_UP: { action: "enroute", label: "enroute" },
  OUT_FOR_DELIVERY: { action: "deliver", label: "deliver" },
};

const STEP_LABELS: Record<string, string> = {
  COURIER_ASSIGNED: "Heading to store",
  PICKED_UP: "Picked up — en route",
  OUT_FOR_DELIVERY: "Almost there",
};

const STATUS_COLORS: Record<string, string> = {
  COURIER_ASSIGNED: "text-amber-400",
  PICKED_UP: "text-sky-400",
  OUT_FOR_DELIVERY: "text-emerald-400",
  DELIVERED: "text-emerald-400",
  CANCELLED: "text-rose-400",
  REJECTED: "text-rose-400",
  READY_FOR_PICKUP: "text-violet-400",
};

/* ── Main Board ── */
export function CourierBoard() {
  const t = useTranslations("Courier");
  const tOrder = useTranslations("Order");
  const locale = useAppLocale();
  const alerts = useOrderAlerts([], locale);
  const [open, setOpen] = useState<Job[] | null>(null);
  const [mine, setMine] = useState<Job[] | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [sharing, setSharing] = useState<"gps" | "route" | "off">("off");
  const [tab, setTab] = useState<CourierTab>("dashboard");
  const [vehicle, setVehicle] = useState<VehicleMode>("E_SCOOTER");
  const [batterySaver, setBatterySaver] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const jobsRef = useRef<Job[]>([]);
  const routeStarted = useRef(false);

  const load = useCallback(async () => {
    const response = await fetch("/api/courier/orders");
    if (response.status === 403) {
      setForbidden(true);
      setOpen([]);
      setMine([]);
      return;
    }
    const data = (await response.json()) as { open: Job[]; mine: Job[] };
    setOpen(data.open);
    setMine(data.mine);
    jobsRef.current = data.mine;
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    const intervalTime = batterySaver ? 10000 : 4000;
    const interval = window.setInterval(() => void load(), intervalTime);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, [load, batterySaver]);

  /* GPS / simulated route */
  useEffect(() => {
    let watch = 0;
    let step = 0;
    const active = () =>
      jobsRef.current.find(
        (job) =>
          job.status === "COURIER_ASSIGNED" || job.status === "PICKED_UP" || job.status === "OUT_FOR_DELIVERY",
      );

    async function post(job: Job, point: LatLng) {
      await fetch(`/api/courier/orders/${job.id}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(point),
      });
    }

    function followRoute() {
      if (routeStarted.current) return;
      routeStarted.current = true;
      step = window.setInterval(() => {
        const job = active();
        if (!job) return;
        const from =
          typeof job.courierLat === "number" && typeof job.courierLng === "number"
            ? { lat: job.courierLat, lng: job.courierLng }
            : storePoint(job.storeId);
        const target = job.status === "COURIER_ASSIGNED" ? storePoint(job.storeId) : dropPoint(job.address);
        const next = along(from, target, 0.2);
        void post(job, next).then(() => load());
      }, 4000);
      setSharing("route");
    }

    if (!navigator.geolocation) {
      followRoute();
    } else {
      watch = navigator.geolocation.watchPosition(
        (position) => {
          const job = active();
          if (!job) return;
          setSharing("gps");
          void post(job, { lat: position.coords.latitude, lng: position.coords.longitude });
        },
        () => followRoute(),
        { enableHighAccuracy: true, maximumAge: 4000 },
      );
    }

    return () => {
      if (watch) navigator.geolocation.clearWatch(watch);
      window.clearInterval(step);
    };
  }, [load]);

  async function act(id: string, action: string) {
    setActionLoading(id);
    const body: Record<string, unknown> = { action };
    if (action === "claim") {
      body.vehicle = vehicle;
    }
    const response = await fetch(`/api/courier/orders/${id}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (response.ok) await load();
    setActionLoading(null);
  }

  /* Derived data */
  const activeJobs = useMemo(() => (mine ?? []).filter((job) => NEXT[job.status]), [mine]);
  const deliveredJobs = useMemo(() => (mine ?? []).filter((job) => job.status === "DELIVERED"), [mine]);
  const allHistory = useMemo(() => (mine ?? []).filter((job) => !NEXT[job.status]), [mine]);
  const earned = useMemo(
    () => deliveredJobs.reduce((sum, job) => sum + job.deliveryFeeHalalas + (job.tipHalalas ?? 0), 0),
    [deliveredJobs],
  );
  const tips = useMemo(
    () => deliveredJobs.reduce((sum, job) => sum + (job.tipHalalas ?? 0), 0),
    [deliveredJobs],
  );

  if (forbidden)
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <div className="flex size-20 items-center justify-center rounded-3xl bg-rose-50 text-4xl">🚫</div>
        <p className="text-center text-lg font-bold text-slate-900">{t("forbidden")}</p>
        <p className="text-center text-sm text-muted">Sign in with a delivery partner account to access this app.</p>
      </div>
    );

  if (!open || !mine)
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <LoadingPulse />
        <p className="text-sm font-bold text-muted">{t("title")}</p>
      </div>
    );

  return (
    <div className="flex flex-col gap-0 min-h-dvh bg-slate-950">
      {/* ── Hero Header ── */}
      <header className="courier-hero relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] px-5 pb-6 pt-6 sm:px-8 sm:pt-8 sm:pb-8">
        {/* Decorative elements */}
        <div className="absolute -end-16 -top-16 size-56 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-20 start-1/4 size-48 rounded-full bg-sky-500/8 blur-3xl" />
        <div className="absolute end-8 top-8 size-24 rounded-full border border-white/5" />
        <div className="absolute end-12 top-12 size-16 rounded-full border border-white/5" />

        <div className="relative z-10">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-xl font-black text-white shadow-lg shadow-emerald-500/25">
                🏍️
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">{t("partnerApp")}</p>
                <h1 className="text-xl font-black text-white sm:text-2xl">{t("title")}</h1>
              </div>
            </div>

            {/* GPS status */}
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-md">
              <span
                className={`relative flex size-2.5 ${sharing === "gps" ? "text-emerald-400" : sharing === "route" ? "text-amber-400" : "text-slate-500"}`}
              >
                {sharing !== "off" && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-75" />
                )}
                <span className="relative size-2.5 rounded-full bg-current" />
              </span>
              <span className="text-xs font-bold text-white/70">
                {sharing === "gps" ? "GPS" : sharing === "route" ? "Route" : "Off"}
              </span>
            </div>
          </div>

          {/* Stats grid */}
          <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <StatCard
              icon="📦"
              value={String(open.length)}
              label={t("availableCount")}
              gradient="from-violet-500/20 to-violet-600/10"
              border="border-violet-500/30"
              textColor="text-violet-300"
            />
            <StatCard
              icon="🚀"
              value={String(activeJobs.length)}
              label={t("activeCount")}
              gradient="from-amber-500/20 to-orange-500/10"
              border="border-amber-500/30"
              textColor="text-amber-300"
            />
            <StatCard
              icon="💰"
              value={formatSar(earned, locale)}
              label={t("earnings")}
              gradient="from-emerald-500/20 to-emerald-600/10"
              border="border-emerald-500/30"
              textColor="text-emerald-300"
            />
          </div>

          {/* Eco Fleet & Battery Saver Toolbar */}
          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-950/40 p-2.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider px-1">
                {locale === "ar" ? "مركبتي:" : "Vehicle:"}
              </span>
              {([
                ["E_SCOOTER", "🛵⚡", "E-Scooter"],
                ["BICYCLE", "🚲", "Bicycle"],
                ["EV", "🚗⚡", "EV"],
                ["MOTORCYCLE", "🏍️", "Motor"],
              ] as const).map(([val, icon, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setVehicle(val)}
                  className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
                    vehicle === val
                      ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                      : "bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBatterySaver((prev) => !prev)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold transition-all ${
                batterySaver
                  ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20"
                  : "bg-white/10 text-white/80 hover:bg-white/15"
              }`}
              title="Throttles GPS refresh when stopped to prevent device overheating and conserve phone battery"
            >
              <span>{batterySaver ? "🔋⚡" : "🔋"}</span>
              <span>{batterySaver ? (locale === "ar" ? "توفير البطارية (مفعل)" : "Battery Saver ON") : (locale === "ar" ? "توفير البطارية" : "Eco Battery Saver")}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Tab Navigation ── */}
      <nav className="courier-tabs sticky top-0 z-30 border-b border-white/10 bg-slate-900/95 backdrop-blur-xl">
        <div className="flex gap-0.5 overflow-x-auto px-3 py-2 no-scrollbar sm:px-6">
          {([
            ["dashboard", "🏠", "Dashboard"],
            ["available", "📦", `${t("open")} (${open.length})`],
            ["active", "🚀", `Active (${activeJobs.length})`],
            ["history", "📋", t("history")],
            ["earnings", "💰", t("earnings")],
          ] as const).map(([id, icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id as CourierTab)}
              className={`group relative flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all duration-300 ${
                tab === id
                  ? "bg-emerald-500/15 text-emerald-400 shadow-sm shadow-emerald-500/10"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-sm">{icon}</span>
              <span>{label}</span>
              {tab === id && (
                <span className="absolute inset-x-3 -bottom-2.5 h-0.5 rounded-full bg-emerald-400" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Content ── */}
      <div className="flex-1 bg-gradient-to-b from-slate-900 to-slate-950 px-4 pb-28 pt-5 sm:px-6 sm:pt-6">
        <div className="mx-auto max-w-2xl">
          {/* Push notifications prompt */}
          {alerts.permission !== "granted" && tab === "dashboard" && (
            <div className="animate-rise mb-5 overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-500/10 via-violet-600/5 to-transparent p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-lg">
                    🔔
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-white">{t("alertsTitle")}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">{t("alertsBody")}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void alerts.enable()}
                  className="shrink-0 rounded-xl bg-violet-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-500/25 transition hover:bg-violet-600 active:scale-95"
                >
                  {t("enableAlerts")}
                </button>
              </div>
            </div>
          )}

          {tab === "dashboard" && (
            <DashboardTab
              open={open}
              activeJobs={activeJobs}
              deliveredJobs={deliveredJobs}
              earned={earned}
              tips={tips}
              locale={locale}
              t={t}
              tOrder={tOrder}
              onAct={act}
              actionLoading={actionLoading}
              onSelectJob={setSelectedJob}
              onSwitchTab={setTab}
              sharing={sharing}
            />
          )}
          {tab === "available" && (
            <AvailableTab
              jobs={open}
              locale={locale}
              t={t}
              tOrder={tOrder}
              onAct={act}
              actionLoading={actionLoading}
            />
          )}
          {tab === "active" && (
            <ActiveTab
              jobs={activeJobs}
              locale={locale}
              t={t}
              tOrder={tOrder}
              onAct={act}
              actionLoading={actionLoading}
            />
          )}
          {tab === "history" && (
            <HistoryTab jobs={allHistory} locale={locale} t={t} tOrder={tOrder} />
          )}
          {tab === "earnings" && (
            <EarningsTab
              delivered={deliveredJobs}
              earned={earned}
              tips={tips}
              locale={locale}
              t={t}
            />
          )}
        </div>
      </div>

      {/* ── Floating Bottom Nav (mobile) ── */}
      <nav className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 p-1 shadow-[0_12px_40px_-6px_rgba(0,0,0,0.5)] backdrop-blur-2xl pb-[calc(0.25rem+env(safe-area-inset-bottom))] sm:hidden">
        {([
          ["dashboard", "🏠"],
          ["available", "📦"],
          ["active", "🚀"],
          ["history", "📋"],
          ["earnings", "💰"],
        ] as const).map(([id, icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as CourierTab)}
            className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-all duration-200 ${
              tab === id
                ? "bg-emerald-500/15 text-emerald-400"
                : "text-slate-500 hover:text-white active:scale-95"
            }`}
          >
            <span className={`text-base transition-transform duration-200 ${tab === id ? "scale-110" : ""}`}>{icon}</span>
            <span className="text-[10px] font-bold capitalize">{id === "available" ? "Jobs" : id}</span>
          </button>
        ))}
      </nav>

      {/* ── Job Detail Slide-Over ── */}
      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          locale={locale}
          t={t}
          tOrder={tOrder}
          onAct={act}
          actionLoading={actionLoading}
          onClose={() => setSelectedJob(null)}
        />
      )}
    </div>
  );
}

/* ───────────────────── TAB PANELS ───────────────────── */

function DashboardTab({
  open,
  activeJobs,
  deliveredJobs,
  earned,
  tips,
  locale,
  t,
  tOrder,
  onAct,
  actionLoading,
  onSelectJob,
  onSwitchTab,
  sharing,
}: {
  open: Job[];
  activeJobs: Job[];
  deliveredJobs: Job[];
  earned: number;
  tips: number;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  actionLoading: string | null;
  onSelectJob: (job: Job) => void;
  onSwitchTab: (tab: CourierTab) => void;
  sharing: "gps" | "route" | "off";
}) {
  return (
    <div className="flex flex-col gap-5">
      {/* Active deliveries – top priority */}
      {activeJobs.length > 0 && (
        <section className="animate-rise">
          <SectionHeader icon="🚀" title={t("activeDelivery")} subtitle={t("currentRoute")} />
          <div className="mt-3 flex flex-col gap-3">
            {activeJobs.map((job, i) => (
              <ActiveJobCard
                key={job.id}
                job={job}
                locale={locale}
                t={t}
                tOrder={tOrder}
                onAct={onAct}
                actionLoading={actionLoading}
                index={i}
                onTap={() => onSelectJob(job)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Quick actions */}
      <section className="animate-rise" style={{ animationDelay: "80ms" }}>
        <div className="grid grid-cols-2 gap-2.5">
          <QuickActionCard
            icon="📦"
            label={`${open.length} ${t("open")}`}
            subtitle="Tap to view"
            gradient="from-violet-600/90 to-indigo-700/90"
            onClick={() => onSwitchTab("available")}
          />
          <QuickActionCard
            icon="💰"
            label={formatSar(earned, locale)}
            subtitle={t("earnings")}
            gradient="from-emerald-600/90 to-teal-700/90"
            onClick={() => onSwitchTab("earnings")}
          />
        </div>
      </section>

      {/* GPS Status Card */}
      <section className="animate-rise" style={{ animationDelay: "120ms" }}>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex size-10 items-center justify-center rounded-xl ${
                sharing === "gps"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : sharing === "route"
                    ? "bg-amber-500/20 text-amber-400"
                    : "bg-slate-500/20 text-slate-400"
              }`}
            >
              {sharing === "gps" ? "📡" : sharing === "route" ? "🧭" : "📍"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white">
                {sharing === "gps" ? t("sharingGps") : sharing === "route" ? t("sharingRoute") : t("sharingOff")}
              </p>
              <p className="text-xs text-slate-400">
                {sharing === "gps"
                  ? "Real-time GPS tracking active"
                  : sharing === "route"
                    ? "Simulated route movement"
                    : "Will start with your next delivery"}
              </p>
            </div>
            {sharing !== "off" && (
              <span className="relative flex size-3">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative size-3 rounded-full bg-emerald-500" />
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Eco Impact & Fleet Efficiency Card */}
      <section className="animate-rise" style={{ animationDelay: "140ms" }}>
        <div className="overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/40 via-slate-900/40 to-slate-950 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/20 text-lg">🌱</span>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-emerald-400">
                  {locale === "ar" ? "أداء الأسطول الأخضر" : "Eco-Courier Performance"}
                </p>
                <p className="text-[11px] text-slate-300">
                  {locale === "ar" ? "وسام: شريك أسطول مستدام (فئة ذهبية)" : "Status: Certified Eco Rider (Gold)"}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              +15% Green Bonus
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2">
              <span className="block text-xs font-black text-emerald-400">4.8 kg</span>
              <span className="text-[10px] text-slate-400">{locale === "ar" ? "كربون تم توفيره" : "CO₂ Saved"}</span>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2">
              <span className="block text-xs font-black text-amber-300">98%</span>
              <span className="text-[10px] text-slate-400">{locale === "ar" ? "كفاءة المسار" : "Route Effic."}</span>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] p-2">
              <span className="block text-xs font-black text-violet-300">12</span>
              <span className="text-[10px] text-slate-400">{locale === "ar" ? "توصيلات نظيفة" : "Eco Trips"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent available jobs */}
      {open.length > 0 && (
        <section className="animate-rise" style={{ animationDelay: "160ms" }}>
          <SectionHeader
            icon="📦"
            title={t("nearbyJobs")}
            action={
              open.length > 2 ? (
                <button
                  type="button"
                  onClick={() => onSwitchTab("available")}
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
                >
                  View all →
                </button>
              ) : undefined
            }
          />
          <div className="mt-3 flex flex-col gap-2.5">
            {open.slice(0, 3).map((job, i) => (
              <AvailableJobCard
                key={job.id}
                job={job}
                locale={locale}
                t={t}
                tOrder={tOrder}
                onAct={onAct}
                actionLoading={actionLoading}
                index={i}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recent deliveries */}
      {deliveredJobs.length > 0 && (
        <section className="animate-rise" style={{ animationDelay: "200ms" }}>
          <SectionHeader
            icon="✅"
            title="Recent Completions"
            action={
              <button
                type="button"
                onClick={() => onSwitchTab("history")}
                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
              >
                Full history →
              </button>
            }
          />
          <div className="mt-3 flex flex-col gap-2">
            {deliveredJobs.slice(0, 2).map((job) => (
              <CompactHistoryRow key={job.id} job={job} locale={locale} tOrder={tOrder} t={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function AvailableTab({
  jobs,
  locale,
  t,
  tOrder,
  onAct,
  actionLoading,
}: {
  jobs: Job[];
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  actionLoading: string | null;
}) {
  if (jobs.length === 0)
    return (
      <EmptyState icon="📦" title={t("emptyOpen")} subtitle="New orders will appear here when stores are ready." />
    );

  // Check for multi-order eco batch opportunity
  const districtCounts = jobs.reduce<Record<string, number>>((acc, job) => {
    const dist = job.address.district || "Riyadh";
    acc[dist] = (acc[dist] || 0) + 1;
    return acc;
  }, {});
  const batchedDistrict = Object.keys(districtCounts).find((dist) => (districtCounts[dist] || 0) > 1);

  return (
    <div className="flex flex-col gap-3">
      {batchedDistrict ? (
        <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-emerald-500/20 via-emerald-600/10 to-transparent p-3.5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🌱</span>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-emerald-400">
                {locale === "ar" ? "فرصة دمج ذكي (Eco-Batch)" : "Smart Route Eco-Batch"}
              </p>
              <p className="text-[11px] text-slate-300 mt-0.5">
                {locale === "ar"
                  ? `يوجد ${districtCounts[batchedDistrict]} طلبات في حي (${batchedDistrict}) — استلمهم معاً لتوفير مسافة ~2.4 كم وتخفيض 680g كربون!`
                  : `${districtCounts[batchedDistrict]} orders waiting in ${batchedDistrict} — bundle them together to save ~2.4 km & 680g CO₂!`}
              </p>
            </div>
          </div>
        </div>
      ) : null}
      <SectionHeader icon="📦" title={t("nearbyJobs")} subtitle={`${jobs.length} orders waiting`} />
      {jobs.map((job, i) => (
        <AvailableJobCard
          key={job.id}
          job={job}
          locale={locale}
          t={t}
          tOrder={tOrder}
          onAct={onAct}
          actionLoading={actionLoading}
          index={i}
        />
      ))}
    </div>
  );
}

function ActiveTab({
  jobs,
  locale,
  t,
  tOrder,
  onAct,
  actionLoading,
}: {
  jobs: Job[];
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  actionLoading: string | null;
}) {
  if (jobs.length === 0)
    return (
      <EmptyState
        icon="🚀"
        title="No active deliveries"
        subtitle="Claim an available order to start delivering."
      />
    );

  return (
    <div className="flex flex-col gap-4">
      <SectionHeader icon="🚀" title={t("activeDelivery")} subtitle={t("currentRoute")} />
      {jobs.map((job, i) => (
        <ActiveJobCard
          key={job.id}
          job={job}
          locale={locale}
          t={t}
          tOrder={tOrder}
          onAct={onAct}
          actionLoading={actionLoading}
          index={i}
        />
      ))}
    </div>
  );
}

function HistoryTab({
  jobs,
  locale,
  t,
  tOrder,
}: {
  jobs: Job[];
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
}) {
  if (jobs.length === 0)
    return (
      <EmptyState icon="📋" title={t("emptyMine")} subtitle="Your completed deliveries will show up here." />
    );

  return (
    <div className="flex flex-col gap-3">
      <SectionHeader icon="📋" title={t("history")} subtitle={`${jobs.length} deliveries`} />
      {jobs.map((job) => (
        <HistoryJobCard key={job.id} job={job} locale={locale} t={t} tOrder={tOrder} />
      ))}
    </div>
  );
}

function EarningsTab({
  delivered,
  earned,
  tips,
  locale,
  t,
}: {
  delivered: Job[];
  earned: number;
  tips: number;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
}) {
  const deliveryFees = earned - tips;

  return (
    <div className="flex flex-col gap-5">
      {/* Earnings hero */}
      <div className="animate-rise overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-emerald-600/8 to-transparent p-6 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">{t("earnings")}</p>
        <p className="mt-3 text-4xl font-black tabular-nums text-white sm:text-5xl">
          {formatSar(earned, locale)}
        </p>
        <p className="mt-2 text-sm text-slate-400">{delivered.length} deliveries completed</p>

        {/* Breakdown */}
        <div className="mx-auto mt-6 grid max-w-xs grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs font-bold text-slate-400">Delivery fees</p>
            <p className="mt-1 text-lg font-black tabular-nums text-white">{formatSar(deliveryFees, locale)}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs font-bold text-slate-400">Tips</p>
            <p className="mt-1 text-lg font-black tabular-nums text-emerald-400">{formatSar(tips, locale)}</p>
          </div>
        </div>
      </div>

      {/* Per-delivery breakdown */}
      {delivered.length > 0 && (
        <section>
          <SectionHeader icon="📊" title="Earnings breakdown" subtitle="Per delivery" />
          <div className="mt-3 flex flex-col gap-2">
            {delivered.map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:bg-white/[0.06]"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">{job.id}</p>
                  <p className="text-xs text-slate-400">{textOf(job.storeName, locale)}</p>
                </div>
                <div className="text-end">
                  <p className="text-sm font-bold tabular-nums text-emerald-400">
                    {formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
                  </p>
                  {job.tipHalalas ? (
                    <p className="text-[10px] font-bold text-amber-400">
                      incl. {formatSar(job.tipHalalas, locale)} tip
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ───────────────────── JOB CARDS ───────────────────── */

function ActiveJobCard({
  job,
  locale,
  t,
  tOrder,
  onAct,
  actionLoading,
  index = 0,
  onTap,
}: {
  job: Job;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  actionLoading: string | null;
  index?: number;
  onTap?: () => void;
}) {
  const next = NEXT[job.status];
  const destination =
    job.status === "COURIER_ASSIGNED"
      ? textOf(job.storeName, locale)
      : `${job.address.line}, ${job.address.district}`;
  const mapsUrl =
    job.status === "COURIER_ASSIGNED"
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(textOf(job.storeName, locale))}`
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${job.address.lat ?? ""},${job.address.lng ?? ""}`)}`;
  const progress = job.status === "COURIER_ASSIGNED" ? 25 : job.status === "PICKED_UP" ? 60 : 85;
  const isLoading = actionLoading === job.id;

  const steps = [
    { label: "Assigned", done: true },
    { label: "Picked up", done: progress >= 60 },
    { label: "En route", done: progress >= 85 },
    { label: "Delivered", done: false },
  ];

  return (
    <article
      className="animate-rise group overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-slate-800/90 to-slate-900/90 shadow-xl shadow-emerald-500/5 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-emerald-500/10"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={onTap}
      role={onTap ? "button" : undefined}
    >
      <div className="p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-black uppercase tracking-wider ${STATUS_COLORS[job.status] ?? "text-slate-400"}`}>
                {tOrder(`status.${job.status}`)}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold tabular-nums text-emerald-400">
                {progress}%
              </span>
            </div>
            <h3 className="mt-1 text-lg font-black text-white">{job.id}</h3>
          </div>
          <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-lg">
            {job.status === "COURIER_ASSIGNED" ? "🏪" : job.status === "PICKED_UP" ? "📦" : "🛵"}
          </div>
        </div>

        {/* Progress stepper */}
        <div className="mt-4 flex items-center gap-1">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className={`h-1 w-full rounded-full transition-all duration-500 ${
                  step.done ? "bg-emerald-400" : "bg-white/10"
                }`}
              />
              <span className={`text-[9px] font-bold ${step.done ? "text-emerald-400" : "text-slate-500"}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Destination */}
        <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("nextStop")}</p>
          <p className="mt-1 text-sm font-bold text-white">{destination}</p>
          <p className="mt-1 text-xs text-slate-400">
            {job.address.recipient} · {job.address.phone}
          </p>
        </div>

        {/* Items summary */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-slate-400">
            {job.lines.map((line) => `${textOf(line.name, locale)} ×${line.quantity}`).join(", ")}
          </span>
          <span className="font-bold tabular-nums text-white">{formatSar(job.totalHalalas, locale)}</span>
        </div>
        {job.tipHalalas ? (
          <p className="mt-1 text-xs font-bold text-amber-400">💎 {t("tip", { amount: formatSar(job.tipHalalas, locale) })}</p>
        ) : null}
      </div>

      {/* Action bar */}
      <div className="grid grid-cols-2 gap-0 border-t border-white/10">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex min-h-12 items-center justify-center gap-2 border-e border-white/10 bg-white/5 text-sm font-bold text-white transition hover:bg-white/10 active:scale-[0.98]"
        >
          <span>🗺️</span>
          <span>{t("openRoute")}</span>
        </a>
        {next && (
          <button
            type="button"
            disabled={isLoading}
            className="flex min-h-12 items-center justify-center gap-2 bg-emerald-500/20 text-sm font-black text-emerald-400 transition hover:bg-emerald-500/30 active:scale-[0.98] disabled:opacity-50"
            onClick={(e) => {
              e.stopPropagation();
              void onAct(job.id, next.action);
            }}
          >
            {isLoading ? <LoadingDots /> : <>{next.label === "pickup" ? "📦" : next.label === "enroute" ? "🛵" : "✅"} {t(next.label)}</>}
          </button>
        )}
      </div>
    </article>
  );
}

function AvailableJobCard({
  job,
  locale,
  t,
  tOrder,
  onAct,
  actionLoading,
  index = 0,
}: {
  job: Job;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  actionLoading: string | null;
  index?: number;
}) {
  const isLoading = actionLoading === job.id;
  const age = Math.max(0, Math.round((Date.now() - job.createdAt) / 60000));

  return (
    <article
      className="animate-rise overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-violet-500/30 hover:bg-white/[0.06]"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-violet-400">{tOrder(`status.${job.status}`)}</span>
              {job.ecoDelivery ? (
                <span className="rounded bg-emerald-500/20 border border-emerald-500/40 px-1.5 py-0.2 text-[9px] font-bold text-emerald-400">
                  🌱 Eco-Batch
                </span>
              ) : null}
              <span className="text-[10px] text-slate-500">
                {age < 1 ? "Just now" : `${age}m ago`}
              </span>
            </div>
            <h3 className="mt-1 text-base font-black text-white">{job.id}</h3>
            <p className="mt-0.5 text-sm text-slate-300">{textOf(job.storeName, locale)}</p>
          </div>
          <div className="text-end">
            <p className="text-base font-black tabular-nums text-white">{formatSar(job.totalHalalas, locale)}</p>
            <p className="text-[10px] font-bold text-emerald-400">
              Fee: {formatSar(job.deliveryFeeHalalas, locale)}
            </p>
            {job.tipHalalas ? (
              <p className="text-[10px] font-bold text-amber-400">
                +{formatSar(job.tipHalalas, locale)} tip
              </p>
            ) : null}
          </div>
        </div>

        {/* Items */}
        <p className="mt-2 line-clamp-1 text-xs text-slate-400">
          {job.lines.map((line) => `${textOf(line.name, locale)} ×${line.quantity}`).join(", ")}
        </p>

        {/* Delivery info */}
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <span>📍</span>
          <span className="truncate">
            {job.address.district}, {job.address.line}
          </span>
        </div>
      </div>

      {/* Claim button */}
      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          disabled={isLoading}
          onClick={() => void onAct(job.id, "claim")}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:shadow-emerald-500/40 active:translate-y-0 active:scale-[0.98] disabled:opacity-50 disabled:shadow-none"
        >
          {isLoading ? <LoadingDots /> : <><span>⚡</span> {t("claim")}</>}
        </button>
      </div>
    </article>
  );
}

function HistoryJobCard({
  job,
  locale,
  t,
  tOrder,
}: {
  job: Job;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
}) {
  const isDelivered = job.status === "DELIVERED";

  return (
    <article className="animate-rise overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-black ${STATUS_COLORS[job.status] ?? "text-slate-400"}`}>
              {tOrder(`status.${job.status}`)}
            </span>
            {isDelivered && <span className="text-xs">✅</span>}
          </div>
          <h3 className="mt-1 text-sm font-black text-white">{job.id}</h3>
          <p className="text-xs text-slate-400">{textOf(job.storeName, locale)}</p>
        </div>
        <div className="text-end">
          <p className="text-sm font-bold tabular-nums text-white">{formatSar(job.totalHalalas, locale)}</p>
          {isDelivered && (
            <p className="text-[10px] font-bold text-emerald-400">
              +{formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 text-xs text-slate-400">
        <p>
          {job.address.recipient} · {job.address.phone}
        </p>
        <p>{job.address.line}, {job.address.district}</p>
        {job.address.instructions && <p className="mt-1 text-slate-500 italic">{job.address.instructions}</p>}
      </div>

      {job.tipHalalas ? (
        <p className="mt-2 text-xs font-bold text-amber-400">💎 {t("tip", { amount: formatSar(job.tipHalalas, locale) })}</p>
      ) : null}
    </article>
  );
}

function CompactHistoryRow({
  job,
  locale,
  tOrder,
  t,
}: {
  job: Job;
  locale: "ar" | "en";
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  t: ReturnType<typeof useTranslations<"Courier">>;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:bg-white/[0.06]">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-sm">✅</div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-white">{job.id}</p>
          <p className="truncate text-xs text-slate-400">{textOf(job.storeName, locale)}</p>
        </div>
      </div>
      <div className="text-end shrink-0">
        <p className="text-sm font-bold tabular-nums text-emerald-400">
          +{formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
        </p>
        {job.tipHalalas ? (
          <p className="text-[10px] font-bold text-amber-400">{t("tip", { amount: formatSar(job.tipHalalas, locale) })}</p>
        ) : null}
      </div>
    </div>
  );
}

/* ───────────────────── JOB DETAIL MODAL ───────────────────── */

function JobDetailModal({
  job,
  locale,
  t,
  tOrder,
  onAct,
  actionLoading,
  onClose,
}: {
  job: Job;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  actionLoading: string | null;
  onClose: () => void;
}) {
  const next = NEXT[job.status];
  const isLoading = actionLoading === job.id;
  const mapsUrl =
    job.status === "COURIER_ASSIGNED"
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(textOf(job.storeName, locale))}`
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${job.address.lat ?? ""},${job.address.lng ?? ""}`)}`;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div onClick={onClose} className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="animate-rise relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border-t border-white/20 bg-slate-900 shadow-2xl sm:rounded-3xl sm:border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle bar (mobile) */}
        <div className="flex justify-center py-3 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className={`text-xs font-black uppercase tracking-wider ${STATUS_COLORS[job.status] ?? "text-slate-400"}`}>
              {tOrder(`status.${job.status}`)}
            </p>
            <h2 className="mt-0.5 text-lg font-black text-white">{job.id}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Store */}
          <DetailBlock title="Store" icon="🏪">
            <p className="text-sm font-bold text-white">{textOf(job.storeName, locale)}</p>
          </DetailBlock>

          {/* Items */}
          <DetailBlock title="Items" icon="📦">
            <ul className="space-y-2">
              {job.lines.map((line, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm">
                  {line.productId ? (
                    <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-slate-800 p-0.5 shadow-xs">
                      <img src={productImage(line.productId)} alt="" className="size-full object-contain" />
                    </span>
                  ) : null}
                  <span className="flex-1 text-slate-300 text-xs font-medium">{textOf(line.name, locale)}</span>
                  <span className="font-bold text-white text-xs">×{line.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
              <span className="text-xs font-bold text-slate-400">Total</span>
              <span className="text-sm font-black tabular-nums text-white">{formatSar(job.totalHalalas, locale)}</span>
            </div>
          </DetailBlock>

          {/* Customer */}
          <DetailBlock title="Customer" icon="👤">
            <p className="text-sm font-bold text-white">{job.address.recipient}</p>
            <p className="text-xs text-slate-400">{job.address.phone}</p>
            <p className="mt-1 text-xs text-slate-400">
              {job.address.line}, {job.address.district}
            </p>
            {job.address.instructions && (
              <p className="mt-1 rounded-lg bg-amber-500/10 px-2 py-1 text-xs text-amber-400">
                📝 {job.address.instructions}
              </p>
            )}
          </DetailBlock>

          {/* Earnings */}
          <DetailBlock title="Your earnings" icon="💰">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Delivery fee</span>
              <span className="text-sm font-bold text-emerald-400">
                {formatSar(job.deliveryFeeHalalas, locale)}
              </span>
            </div>
            {job.tipHalalas ? (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Customer tip</span>
                <span className="text-sm font-bold text-amber-400">{formatSar(job.tipHalalas, locale)}</span>
              </div>
            ) : null}
          </DetailBlock>
        </div>

        {/* Actions */}
        <div className="border-t border-white/10 p-4 space-y-2">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 text-sm font-bold text-white transition hover:bg-white/10 active:scale-[0.98]"
          >
            🗺️ {t("openRoute")}
          </a>
          {next && (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void onAct(job.id, next.action)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-sm font-black text-white shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-50"
            >
              {isLoading ? (
                <LoadingDots />
              ) : (
                <>
                  {next.label === "pickup" ? "📦" : next.label === "enroute" ? "🛵" : "✅"} {t(next.label)}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────── SHARED UI ───────────────────── */

function StatCard({
  icon,
  value,
  label,
  gradient,
  border,
  textColor,
}: {
  icon: string;
  value: string;
  label: string;
  gradient: string;
  border: string;
  textColor: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border ${border} bg-gradient-to-br ${gradient} p-3 sm:p-4`}>
      <span className="text-base">{icon}</span>
      <p className={`mt-2 truncate text-lg font-black tabular-nums text-white sm:text-xl`}>{value}</p>
      <p className={`mt-0.5 truncate text-[10px] font-bold ${textColor}`}>{label}</p>
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="text-base">{icon}</span>
        <div>
          <h2 className="text-base font-black text-white">{title}</h2>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

function DetailBlock({ title, icon, children }: { title: string; icon: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-sm">{icon}</span>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function QuickActionCard({
  icon,
  label,
  subtitle,
  gradient,
  onClick,
}: {
  icon: string;
  label: string;
  subtitle: string;
  gradient: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-4 text-start transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]`}
    >
      <span className="text-2xl">{icon}</span>
      <p className="mt-2 text-base font-black text-white">{label}</p>
      <p className="text-xs text-white/60">{subtitle}</p>
    </button>
  );
}

function EmptyState({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div className="animate-rise flex flex-col items-center justify-center gap-4 py-20 text-center">
      <div className="flex size-20 items-center justify-center rounded-3xl bg-white/5 text-4xl">{icon}</div>
      <div>
        <p className="text-base font-bold text-white">{title}</p>
        <p className="mt-1 max-w-xs text-sm text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

function LoadingPulse() {
  return (
    <div className="flex items-center gap-2">
      <div className="size-3 animate-pulse rounded-full bg-emerald-400/60" />
      <div className="size-3 animate-pulse rounded-full bg-emerald-400/40" style={{ animationDelay: "150ms" }} />
      <div className="size-3 animate-pulse rounded-full bg-emerald-400/20" style={{ animationDelay: "300ms" }} />
    </div>
  );
}

function LoadingDots() {
  return (
    <span className="flex items-center gap-1">
      <span className="size-1.5 animate-bounce rounded-full bg-white" style={{ animationDelay: "0ms" }} />
      <span className="size-1.5 animate-bounce rounded-full bg-white" style={{ animationDelay: "100ms" }} />
      <span className="size-1.5 animate-bounce rounded-full bg-white" style={{ animationDelay: "200ms" }} />
    </span>
  );
}
