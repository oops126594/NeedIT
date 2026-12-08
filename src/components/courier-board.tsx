"use client";

import { PaymentDetails, CodSummary } from "@/components/payment-details";

import { Link } from "@/i18n/navigation";
import {
  ArrowRightIcon,
  BagIcon,
  BatteryEcoIcon,
  BellIcon,
  BicycleIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  CourierScooterIcon,
  HomeIcon,
  LeafIcon,
  LightningIcon,
  NavigationIcon,
  PhoneIcon,
  PinIcon,
  SearchIcon,
  ShieldCheckIcon,
  StoreIcon,
  WalletIcon,
} from "@/components/icons";
import {
  AnimatedMetricValue,
  DeliverySuccessCelebration,
  EarningsMotionBars,
  EmptyRadarState,
  RadarSweepGraphic,
  RouteMotionTrack,
  ShiftProgressRing,
} from "@/components/courier-motion";
import { ProductImage } from "@/components/product-image";
import { TrackMap } from "@/components/track-map";
import { useAppLocale } from "@/components/use-app-locale";
import { useOrderAlerts } from "@/components/use-order-alerts";
import { along, dropPoint, haversineKm, rideMinutes, storePoint, type LatLng } from "@/lib/geo";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { DeliveryAddress, OrderPaymentAudit, PaymentMethod, PaymentStatus, OrderStatus } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

type Job = OrderPaymentAudit & {
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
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
  courierVehicle?: VehicleMode;
};

type VehicleMode = "E_SCOOTER" | "BICYCLE" | "EV" | "MOTORCYCLE";
type CourierTab = "dashboard" | "available" | "active" | "history" | "earnings";
type AvailableFilter = "all" | "eco" | "tipped";
type AvailableSort = "newest" | "payout";

const NEXT_STEP: Partial<
  Record<OrderStatus, { action: "pickup" | "enroute" | "deliver"; label: "pickup" | "enroute" | "deliver" }>
> = {
  COURIER_ASSIGNED: { action: "pickup", label: "pickup" },
  PICKED_UP: { action: "enroute", label: "enroute" },
  OUT_FOR_DELIVERY: { action: "deliver", label: "deliver" },
};

const STATUS_BADGE: Record<string, string> = {
  COURIER_ASSIGNED: "border-amber-200 bg-amber-50 text-amber-800",
  PICKED_UP: "border-sky-200 bg-sky-50 text-sky-800",
  OUT_FOR_DELIVERY: "border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D]",
  DELIVERED: "border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D]",
  CANCELLED: "border-rose-200 bg-rose-50 text-rose-700",
  REJECTED: "border-rose-200 bg-rose-50 text-rose-700",
  READY_FOR_PICKUP: "border-emerald-200 bg-emerald-50 text-[#14532D]",
};

function jobRouteMetrics(job: Job) {
  const pickup = storePoint(job.storeId);
  const drop = dropPoint(job.address);
  const hasLivePt = typeof job.courierLat === "number" && typeof job.courierLng === "number";
  const rawLive = hasLivePt ? { lat: job.courierLat!, lng: job.courierLng! } : pickup;
  // Keep simulated/display telemetry anchored within the same metro corridor when
  // device GPS comes from a distant city during testing.
  const sameCorridor = haversineKm(rawLive, drop) <= 60;
  const live = sameCorridor ? rawLive : pickup;
  const distKm = Number(haversineKm(live, drop).toFixed(1));
  const etaMins = rideMinutes(live, drop);
  return { pickup, drop, live, distKm, etaMins };
}

function googleMapsHref(job: Job, locale: "ar" | "en") {
  if (job.status === "COURIER_ASSIGNED") {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(textOf(job.storeName, locale))}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${job.address.lat ?? ""},${job.address.lng ?? ""}`)}`;
}

function findBatchOpportunity(jobs: Job[] | null) {
  if (!jobs) return null;
  const counts = new Map<string, number>();
  for (const job of jobs) {
    const dist = job.address.district?.trim();
    if (dist) counts.set(dist, (counts.get(dist) ?? 0) + 1);
  }
  for (const [dist, count] of counts.entries()) {
    if (count > 1) return { district: dist, count };
  }
  return null;
}

export function CourierBoard() {
  const t = useTranslations("Courier");
  const tOrder = useTranslations("Order");
  const locale = useAppLocale();
  const isAr = locale === "ar";
  const alerts = useOrderAlerts([], locale);

  const [open, setOpen] = useState<Job[] | null>(null);
  const [mine, setMine] = useState<Job[] | null>(null);
  const [forbidden, setForbidden] = useState(false);
  const [sharing, setSharing] = useState<"gps" | "route" | "off">("off");
  const [tab, setTab] = useState<CourierTab>("dashboard");
  const [vehicle, setVehicle] = useState<VehicleMode>("E_SCOOTER");
  const [batterySaver, setBatterySaver] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [celebration, setCelebration] = useState<{ id: string; payout: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [availFilter, setAvailFilter] = useState<AvailableFilter>("all");
  const [availSort, setAvailSort] = useState<AvailableSort>("newest");
  const [districtFilter, setDistrictFilter] = useState<string | null>(null);
  const [earningsFilter, setEarningsFilter] = useState<"all" | "tipped">("all");

  const jobsRef = useRef<Job[]>([]);
  const allJobsRef = useRef<Job[]>([]);
  const routeStarted = useRef(false);

  const flashToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const load = useCallback(async () => {
    setSyncing(true);
    try {
      const response = await fetch("/api/courier/orders");
      if (response.status === 403) {
        setForbidden(true);
        setOpen([]);
        setMine([]);
        return;
      }
      if (!response.ok) return;
      const data = (await response.json()) as { open: Job[]; mine: Job[] };
      setOpen(data.open);
      setMine(data.mine);
      jobsRef.current = data.mine;
      allJobsRef.current = [...data.mine, ...data.open];
      setSelectedJob((curr) => {
        if (!curr) return null;
        return [...data.mine, ...data.open].find((j) => j.id === curr.id) ?? curr;
      });
    } catch {
      // Ignore transient network failures during background queue polling.
    } finally {
      setSyncing(false);
    }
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

  /* GPS / simulated route telemetry */
  useEffect(() => {
    let watch = 0;
    let step = 0;
    const active = () =>
      jobsRef.current.find(
        (job) =>
          job.status === "COURIER_ASSIGNED" ||
          job.status === "PICKED_UP" ||
          job.status === "OUT_FOR_DELIVERY",
      );

    async function postLocation(job: Job, point: LatLng) {
      try {
        await fetch(`/api/courier/orders/${job.id}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(point),
        });
      } catch {
        // Ignore transient network errors on background telemetry updates.
      }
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
        void postLocation(job, next).then(() => load());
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
          void postLocation(job, { lat: position.coords.latitude, lng: position.coords.longitude });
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

  const act = useCallback(
    async (id: string, action: string) => {
      setActionLoading(id);
      const targetJob = allJobsRef.current.find((j) => j.id === id);
      if (action === "collect" && (!targetJob || !window.confirm(
        `${locale === "ar" ? "تأكيد استلام النقد" : "Confirm cash received"}: ${formatSar(targetJob.totalHalalas, locale)} · ${id}?`,
      ))) { setActionLoading(null); return; }
      const body: Record<string, unknown> = { action };
      if (action === "collect" && targetJob) { body.amountHalalas = targetJob.totalHalalas; body.confirmed = true; }
      if (action === "claim") body.vehicle = vehicle;
      try {
        const response = await fetch(`/api/courier/orders/${id}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
        });
        if (response.ok) {
          await load();
          if (action === "claim") {
            setSelectedJob(null);
            setTab("active");
          } else if (action === "deliver") {
            setSelectedJob(null);
            const payoutVal = targetJob
              ? formatSar(targetJob.deliveryFeeHalalas + (targetJob.tipHalalas ?? 0), locale)
              : formatSar(0, locale);
            setCelebration({ id, payout: payoutVal });
            window.setTimeout(() => {
              setCelebration((prev) => (prev?.id === id ? null : prev));
            }, 4200);
          }
        } else {
          flashToast(locale === "ar" ? "تعذر تنفيذ العملية. حدّث الطلب وحاول مجدداً." : "Action rejected. Refresh the order and try again.");
          await load();
        }
      } catch {
        flashToast(locale === "ar" ? "تعذر الاتصال. حاول مجدداً." : "Connection failed. Please retry.");
        // Keep spinner reset if network drops mid-action.
      } finally {
        setActionLoading(null);
      }
    },
    [vehicle, load, locale, flashToast],
  );

  const copyText = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        flashToast(`${t("copied")}: ${value}`);
      } catch {
        flashToast(value);
      }
    },
    [flashToast, t],
  );

  /* Derived aggregates */
  const activeJobs = useMemo(() => (mine ? mine.filter((job) => NEXT_STEP[job.status]) : []), [mine]);
  const deliveredJobs = useMemo(() => (mine ? mine.filter((job) => job.status === "DELIVERED") : []), [mine]);
  const allHistory = useMemo(() => (mine ? mine.filter((job) => !NEXT_STEP[job.status]) : []), [mine]);

  const earned = useMemo(
    () => deliveredJobs.reduce((sum, job) => sum + job.deliveryFeeHalalas + (job.tipHalalas ?? 0), 0),
    [deliveredJobs],
  );
  const tips = useMemo(
    () => deliveredJobs.reduce((sum, job) => sum + (job.tipHalalas ?? 0), 0),
    [deliveredJobs],
  );
  const carbonGrams = useMemo(
    () => deliveredJobs.reduce((sum, job) => sum + (job.carbonSavedGrams ?? (job.ecoDelivery ? 140 : 40)), 0),
    [deliveredJobs],
  );

  /* Multi-order eco batch insights from real waiting jobs */
  const batchOpportunity = useMemo(() => findBatchOpportunity(open), [open]);

  const filteredOpen = useMemo(() => {
    if (!open) return [];
    const q = searchQuery.trim().toLowerCase();
    const list = open.filter((job) => {
      if (availFilter === "eco" && !job.ecoDelivery) return false;
      if (availFilter === "tipped" && !(job.tipHalalas && job.tipHalalas > 0)) return false;
      if (districtFilter && job.address.district !== districtFilter) return false;
      if (!q) return true;
      const haystack = [
        job.id,
        job.storeName.en,
        job.storeName.ar,
        job.address.district,
        job.address.line,
        ...job.lines.map((l) => `${l.name.en} ${l.name.ar}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    if (availSort === "payout") {
      return [...list].sort(
        (a, b) =>
          b.deliveryFeeHalalas + (b.tipHalalas ?? 0) - (a.deliveryFeeHalalas + (a.tipHalalas ?? 0)),
      );
    }
    return [...list].sort((a, b) => b.createdAt - a.createdAt);
  }, [open, searchQuery, availFilter, availSort, districtFilter]);

  if (forbidden) {
    return (
      <div className="mx-auto flex min-h-[68vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <div className="animate-courier-card w-full overflow-hidden rounded-3xl border border-[#14532D]/15 bg-white p-7 shadow-[0_20px_50px_rgba(20,83,45,0.08)]">
          <div className="relative mx-auto flex size-24 items-center justify-center">
            <span className="absolute inset-1 rounded-full border border-[#22C55E]/30 animate-courier-sonar" />
            <span className="relative z-10 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B2919] to-[#14532D] text-[#86EFAC] shadow-md">
              <ShieldCheckIcon className="size-8" />
            </span>
          </div>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#14532D]">
            {t("partnerApp")}
          </span>
          <h1 className="mt-3 text-xl font-extrabold text-[#0F2320]">{t("forbidden")}</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#5C6B67]">{t("forbiddenHint")}</p>
          <Link
            href="/account?next=/courier"
            className="courier-cta-shimmer mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-6 text-xs font-extrabold text-[#0B2919] shadow-sm transition hover:bg-[#16A34A]"
          >
            <span>{isAr ? "تسجيل الدخول للشركاء" : "Partner Sign In"}</span>
            <ArrowRightIcon className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (!open || !mine) {
    return (
      <div className="flex min-h-[62vh] flex-col items-center justify-center gap-4">
        <RadarSweepGraphic
          online
          openCount={0}
          activeCount={0}
          sharing="off"
          liveLabel={t("radarLive")}
          pausedLabel={t("radarPaused")}
        />
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#14532D]">
          <LoadingDots />
          <span>{t("title")}</span>
        </div>
      </div>
    );
  }

  const navItems: { id: CourierTab; label: string; icon: ReactNode; badge?: number }[] = [
    { id: "dashboard", label: t("tabOverview"), icon: <HomeIcon className="size-4" /> },
    { id: "available", label: t("tabAvailable"), icon: <BagIcon className="size-4" />, badge: open.length },
    { id: "active", label: t("tabActive"), icon: <NavigationIcon className="size-4" />, badge: activeJobs.length },
    { id: "history", label: t("tabHistory"), icon: <ClockIcon className="size-4" /> },
    { id: "earnings", label: t("tabEarnings"), icon: <WalletIcon className="size-4" /> },
  ];

  const syncSecs = batterySaver ? 10 : 4;

  return (
    <div className="flex flex-col gap-5">
      <CodSummary orders={mine} locale={locale} />
      {mine.filter(job => job.paymentMethod === "COD" && job.paymentStatus !== "PAID" && ["OUT_FOR_DELIVERY", "DELIVERED"].includes(job.status)).map(job => (
        <section key={`cash:${job.id}`} className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm font-bold">{job.id} ? {formatSar(job.totalHalalas, locale)}</p>
          <PaymentDetails order={job} locale={locale} />
          <button type="button" disabled={actionLoading === job.id} onClick={() => void act(job.id, "collect")}
            className="rounded-xl bg-emerald-800 px-4 py-2 text-sm font-bold text-white disabled:opacity-50">
            {isAr ? "تأكيد استلام النقد" : "Confirm cash collection"}
          </button>
        </section>
      ))}
      {/* 1. RIDER TELEMETRY COMMAND HERO */}
      <section className="courier-hero relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#071D12] via-[#0E3920] to-[#14532D] p-5 text-white shadow-[0_22px_50px_-18px_rgba(11,41,25,0.55)] sm:p-6">
        <div aria-hidden="true" className="courier-cockpit-grid pointer-events-none absolute inset-0 opacity-75" />
        <div
          aria-hidden="true"
          className="animate-float pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-[#22C55E]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-delayed pointer-events-none absolute -bottom-20 -start-12 size-56 rounded-full bg-[#FDE68A]/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Top Bar: Identity + Controls (Left) & Live Telemetry Radar (Right) */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 flex-col gap-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                  <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl border border-[#22C55E]/35 bg-white/10 shadow-inner backdrop-blur-sm sm:size-12">
                    {activeJobs.length > 0 || isOnline ? (
                      <span className="absolute -inset-0.5 rounded-2xl border border-[#22C55E]/40 animate-pulse" />
                    ) : null}
                    <CourierScooterIcon
                      className={`size-5 text-[#86EFAC] sm:size-6 ${activeJobs.length > 0 ? "animate-courier-streak" : ""}`}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FDE68A] sm:text-[11px]">
                        {t("partnerApp")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-2 py-0.5 text-[10px] font-bold text-emerald-100">
                        <span
                          className={`size-1.5 rounded-full ${
                            sharing === "gps"
                              ? "bg-[#22C55E] animate-ping"
                              : sharing === "route"
                                ? "bg-[#FDE68A] animate-pulse"
                                : "bg-white/50"
                          }`}
                        />
                        <span>
                          {sharing === "gps"
                            ? t("sharingGps")
                            : sharing === "route"
                              ? t("sharingRoute")
                              : t("sharingOff")}
                        </span>
                      </span>
                      <span className="hidden rounded-full border border-white/10 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-100/80 sm:inline-flex">
                        {t("syncEvery", { secs: syncSecs })}
                      </span>
                    </div>

                    <h1 className="mt-0.5 text-xl font-black tracking-tight text-white sm:text-2xl">
                      {t("title")}
                    </h1>
                    <p className="mt-0.5 hidden max-w-xl text-xs text-emerald-100/75 sm:block">
                      {t("intro")}
                    </p>
                  </div>
                </div>

                <div className="sm:hidden">
                  <RadarSweepGraphic
                    online={isOnline}
                    openCount={open.length}
                    activeCount={activeJobs.length}
                    sharing={sharing}
                    liveLabel={t("radarLive")}
                    pausedLabel={t("radarPaused")}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 sm:flex-wrap">
                <ShiftProgressRing completed={deliveredJobs.length} label={t("shiftGoal")} />

                <button
                  type="button"
                  aria-pressed={isOnline}
                  onClick={() => setIsOnline((v) => !v)}
                  className={`inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-xs font-extrabold transition sm:flex-initial sm:px-3.5 ${
                    isOnline
                      ? "bg-[#22C55E] text-[#071D12] shadow-[0_6px_20px_rgba(34,197,94,0.35)] hover:bg-[#16A34A]"
                      : "border border-white/20 bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  <span
                    className={`size-2 shrink-0 rounded-full ${
                      isOnline ? "bg-[#071D12] animate-pulse" : "bg-[#FDE68A]"
                    }`}
                  />
                  <span>{isOnline ? t("statusOnline") : t("statusPaused")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void load()}
                  aria-label={t("refreshNow")}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95"
                >
                  <LightningIcon className={`size-3.5 text-[#FDE68A] ${syncing ? "animate-spin" : ""}`} />
                  <span className="hidden sm:inline">{t("refreshNow")}</span>
                </button>
              </div>
            </div>

            <div className="hidden shrink-0 sm:block">
              <RadarSweepGraphic
                online={isOnline}
                openCount={open.length}
                activeCount={activeJobs.length}
                sharing={sharing}
                liveLabel={t("radarLive")}
                pausedLabel={t("radarPaused")}
              />
            </div>
          </div>

          {/* 4 Animated KPI Telemetry Cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            <HeroKpi
              icon={<BagIcon className="size-4" />}
              label={t("availableCount")}
              highlight={open.length > 0}
              onClick={() => setTab("available")}
              delayMs={0}
            >
              <AnimatedMetricValue value={open.length} format={(n) => String(Math.round(n))} />
            </HeroKpi>

            <HeroKpi
              icon={<NavigationIcon className="size-4" />}
              label={t("activeCount")}
              highlight={activeJobs.length > 0}
              amberAccent={activeJobs.length > 0}
              onClick={() => setTab("active")}
              delayMs={60}
            >
              <AnimatedMetricValue value={activeJobs.length} format={(n) => String(Math.round(n))} />
            </HeroKpi>

            <HeroKpi
              icon={<WalletIcon className="size-4" />}
              label={t("earnings")}
              onClick={() => setTab("earnings")}
              delayMs={120}
            >
              <AnimatedMetricValue
                value={earned}
                format={(n) => formatSar(Math.round(n), locale)}
              />
            </HeroKpi>

            <HeroKpi
              icon={<LeafIcon className="size-4" />}
              label={t("ecoSaved")}
              onClick={() => setTab("earnings")}
              delayMs={180}
            >
              <AnimatedMetricValue
                value={carbonGrams / 1000}
                format={(n) => `${n.toFixed(1)} kg`}
              />
            </HeroKpi>
          </div>

          {/* Vehicle Mode & Battery Telemetry Strip */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-white/12 bg-black/25 p-3 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:flex-wrap">
              <span className="shrink-0 pe-1 text-[11px] font-bold text-emerald-100/80">
                {t("vehicleLabel")}:
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
                {(
                  [
                    ["E_SCOOTER", t("vehicleScooter"), CourierScooterIcon],
                    ["BICYCLE", t("vehicleBicycle"), BicycleIcon],
                    ["EV", t("vehicleEv"), LightningIcon],
                    ["MOTORCYCLE", t("vehicleMotorcycle"), NavigationIcon],
                  ] as const
                ).map(([val, label, Icon]) => {
                  const selected = vehicle === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVehicle(val)}
                      className={`inline-flex shrink-0 items-center justify-center sm:justify-start gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold transition ${
                        selected
                          ? "bg-white text-[#0B2919] shadow-sm"
                          : "bg-white/10 text-emerald-50 hover:bg-white/20"
                      }`}
                    >
                      <Icon className={`size-3.5 ${selected ? "animate-courier-streak text-[#14532D]" : ""}`} />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              aria-pressed={batterySaver}
              onClick={() => setBatterySaver((v) => !v)}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-[11px] font-extrabold transition ${
                batterySaver
                  ? "bg-[#FDE68A] text-[#0B2919] shadow-xs"
                  : "border border-white/15 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <BatteryEcoIcon className="size-3.5" />
              <span>{batterySaver ? t("batterySaverOn") : t("batterySaver")}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. KINETIC PARTNER NAVIGATION BAR (Desktop & Tablet) */}
      <nav
        aria-label={t("dispatchConsole")}
        className="courier-tabs relative hidden sm:flex items-center gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-sm"
      >
        {navItems.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                active
                  ? "bg-gradient-to-r from-[#0B2919] to-[#14532D] text-white shadow-sm"
                  : "text-[#5C6B67] hover:bg-[#F5F7F5] hover:text-[#0F2320]"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {typeof item.badge === "number" && item.badge > 0 ? (
                <span
                  className={`animate-badge-pop rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                    active ? "bg-[#22C55E] text-[#071D12]" : "bg-[#ECFDF3] text-[#14532D]"
                  }`}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* 3. PUSH ALERTS PROMPT */}
      {alerts.permission !== "granted" && tab === "dashboard" ? (
        <div className="animate-courier-card flex flex-col gap-3 rounded-2xl border border-[#BBF7D0] bg-gradient-to-r from-white to-[#ECFDF3]/60 p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D]">
              <span className="absolute -end-1 -top-1 size-2.5 rounded-full bg-[#22C55E] animate-ping" />
              <BellIcon className="size-5" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#0F2320]">{t("alertsTitle")}</h2>
              <p className="text-xs text-[#5C6B67]">{t("alertsBody")}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void alerts.enable()}
            className="courier-cta-shimmer inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#22C55E] px-4 text-xs font-extrabold text-[#071D12] shadow-xs transition hover:bg-[#16A34A]"
          >
            <BellIcon className="size-3.5" />
            <span>{t("enableAlerts")}</span>
          </button>
        </div>
      ) : null}

      {/* 4. ACTIVE TAB CONTENT */}
      <div key={tab} className="animate-courier-card">
        {tab === "dashboard" && (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Primary Column: Active Dispatches & Animated Route Map */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#14532D]">
                      <NavigationIcon className="size-4.5" />
                    </span>
                    <div>
                      <h2 className="text-base font-extrabold text-[#0F2320]">{t("activeDelivery")}</h2>
                      <p className="text-xs text-[#5C6B67]">{t("currentRoute")}</p>
                    </div>
                  </div>
                  {activeJobs.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setTab("active")}
                      className="text-xs font-bold text-[#14532D] hover:underline"
                    >
                      {t("viewAll")} ({activeJobs.length})
                    </button>
                  ) : null}
                </div>

                {activeJobs.length > 0 ? (
                  <ActiveDispatchCard
                    job={activeJobs[0]}
                    locale={locale}
                    t={t}
                    tOrder={tOrder}
                    onAct={act}
                    onInspect={() => setSelectedJob(activeJobs[0])}
                    onCopy={(val) => void copyText(val)}
                    actionLoading={actionLoading}
                    defaultMapOpen
                  />
                ) : (
                  <EmptyRadarState
                    title={t("emptyActive")}
                    subtitle={t("emptyActiveHint")}
                    actionLabel={`${t("tabAvailable")} (${open.length})`}
                    onAction={() => setTab("available")}
                  />
                )}
              </section>
            </div>

            {/* Secondary Column: Smart Eco Batch, Available Queue & Recent Completions */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {batchOpportunity ? (
                <EcoBatchBanner
                  district={batchOpportunity.district}
                  count={batchOpportunity.count}
                  t={t}
                  onFilterDistrict={() => {
                    setDistrictFilter(batchOpportunity.district);
                    setTab("available");
                  }}
                />
              ) : null}

              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
                <div className="mb-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-[#ECFDF3] text-[#14532D]">
                      <BagIcon className="size-4" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#0F2320]">{t("nearbyJobs")}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab("available")}
                    className="text-xs font-bold text-[#14532D] hover:underline"
                  >
                    {t("viewAll")} ({open.length})
                  </button>
                </div>

                {open.length === 0 ? (
                  <p className="rounded-xl bg-[#F5F7F5] p-4 text-center text-xs text-[#5C6B67]">
                    {t("emptyOpen")}
                  </p>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {open.slice(0, 3).map((job, idx) => (
                      <AvailableJobCard
                        key={job.id}
                        job={job}
                        locale={locale}
                        t={t}
                        tOrder={tOrder}
                        onAct={act}
                        onInspect={() => setSelectedJob(job)}
                        actionLoading={actionLoading}
                        index={idx}
                        compact
                      />
                    ))}
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
                <div className="mb-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-[#ECFDF3] text-[#14532D]">
                      <WalletIcon className="size-4" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[#0F2320]">{t("recentCompletions")}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTab("history")}
                    className="text-xs font-bold text-[#14532D] hover:underline"
                  >
                    {t("fullHistory")}
                  </button>
                </div>

                {deliveredJobs.length === 0 ? (
                  <p className="rounded-xl bg-[#F5F7F5] p-4 text-center text-xs text-[#5C6B67]">
                    {t("emptyMine")}
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {deliveredJobs.slice(0, 3).map((job) => (
                      <button
                        key={job.id}
                        type="button"
                        onClick={() => setSelectedJob(job)}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F5F7F5]/60 p-3 text-start transition hover:-translate-y-0.5 hover:border-[#14532D] hover:bg-white hover:shadow-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#0F2320]">
                            {textOf(job.storeName, locale)}
                          </p>
                          <p className="text-[11px] text-[#5C6B67]">{job.id}</p>
                        </div>
                        <div className="shrink-0 text-end">
                          <p className="text-xs font-extrabold tabular-nums text-[#14532D]">
                            +{formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
                          </p>
                          {job.tipHalalas ? (
                            <p className="text-[10px] font-bold text-amber-700">
                              {t("tip", { amount: formatSar(job.tipHalalas, locale) })}
                            </p>
                          ) : null}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {tab === "available" && (
          <div className="flex flex-col gap-4">
            {batchOpportunity ? (
              <EcoBatchBanner
                district={batchOpportunity.district}
                count={batchOpportunity.count}
                t={t}
                onFilterDistrict={() =>
                  setDistrictFilter((d) => (d === batchOpportunity.district ? null : batchOpportunity.district))
                }
                activeFilter={districtFilter === batchOpportunity.district}
              />
            ) : null}

            {/* Search, Filter & Sort Toolbar */}
            <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <SearchIcon className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#5C6B67]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-[#F5F7F5] ps-9 pe-3 text-xs font-semibold text-[#0F2320] placeholder:text-[#5C6B67] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    ["all", t("filterAll")],
                    ["eco", t("filterEco")],
                    ["tipped", t("filterTipped")],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAvailFilter(key)}
                    className={`h-9 rounded-xl px-3 text-xs font-bold transition ${
                      availFilter === key
                        ? "bg-[#14532D] text-white shadow-xs"
                        : "border border-[#E5E7EB] bg-white text-[#5C6B67] hover:bg-[#F5F7F5]"
                    }`}
                  >
                    {label}
                  </button>
                ))}

                {districtFilter ? (
                  <button
                    type="button"
                    onClick={() => setDistrictFilter(null)}
                    className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#14532D] bg-[#ECFDF3] px-3 text-xs font-bold text-[#14532D]"
                  >
                    <span>{districtFilter}</span>
                    <CloseIcon className="size-3" />
                  </button>
                ) : null}

                <select
                  value={availSort}
                  onChange={(e) => setAvailSort(e.target.value as AvailableSort)}
                  aria-label={t("sortNewest")}
                  className="h-9 rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-bold text-[#0F2320] focus:border-[#14532D] focus:outline-none"
                >
                  <option value="newest">{t("sortNewest")}</option>
                  <option value="payout">{t("sortPayout")}</option>
                </select>
              </div>
            </div>

            {filteredOpen.length === 0 ? (
              <EmptyRadarState title={t("emptyOpen")} subtitle={t("emptyOpenHint")} />
            ) : (
              <div className="grid gap-3.5 md:grid-cols-2">
                {filteredOpen.map((job, idx) => (
                  <AvailableJobCard
                    key={job.id}
                    job={job}
                    locale={locale}
                    t={t}
                    tOrder={tOrder}
                    onAct={act}
                    onInspect={() => setSelectedJob(job)}
                    actionLoading={actionLoading}
                    index={idx}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "active" && (
          <div className="flex flex-col gap-4">
            {activeJobs.length === 0 ? (
              <EmptyRadarState
                title={t("emptyActive")}
                subtitle={t("emptyActiveHint")}
                actionLabel={`${t("tabAvailable")} (${open.length})`}
                onAction={() => setTab("available")}
              />
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {activeJobs.map((job, idx) => (
                  <ActiveDispatchCard
                    key={job.id}
                    job={job}
                    locale={locale}
                    t={t}
                    tOrder={tOrder}
                    onAct={act}
                    onInspect={() => setSelectedJob(job)}
                    onCopy={(val) => void copyText(val)}
                    actionLoading={actionLoading}
                    defaultMapOpen={idx === 0}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "history" && (
          <div className="flex flex-col gap-3">
            {allHistory.length === 0 ? (
              <EmptyRadarState title={t("emptyMine")} subtitle={t("emptyMineHint")} />
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {allHistory.map((job, idx) => (
                  <article
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    style={{ animationDelay: `${Math.min(idx, 10) * 40}ms` }}
                    className="animate-courier-card cursor-pointer rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span
                          className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-bold ${
                            STATUS_BADGE[job.status] ?? "border-[#E5E7EB] bg-[#F5F7F5] text-[#5C6B67]"
                          }`}
                        >
                          {tOrder(`status.${job.status}`)}
                        </span>
                        <h3 className="mt-1.5 text-sm font-extrabold text-[#0F2320]">
                          {textOf(job.storeName, locale)}
                        </h3>
                        <p className="text-[11px] font-medium text-[#5C6B67]">
                          {job.id} · {job.address.district}
                        </p>
                      </div>
                      <div className="text-end">
                        <p className="text-sm font-extrabold tabular-nums text-[#0F2320]">
                          {formatSar(job.totalHalalas, locale)}
                        </p>
                        <PaymentDetails order={job} locale={locale} />
                        {job.status === "DELIVERED" ? (
                          <p className="text-xs font-extrabold tabular-nums text-[#14532D]">
                            +{formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "earnings" && (
          <EarningsSection
            delivered={deliveredJobs}
            earned={earned}
            tips={tips}
            carbonKg={(carbonGrams / 1000).toFixed(1)}
            locale={locale}
            t={t}
            filter={earningsFilter}
            onFilterChange={setEarningsFilter}
            onSelectJob={setSelectedJob}
          />
        )}
      </div>

      {/* 5. FLOATING DARK OBSIDIAN BOTTOM NAVIGATION (Mobile) */}
      <nav
        aria-label={t("dispatchConsole")}
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-around rounded-2xl border border-white/15 bg-[#071D12]/95 p-1.5 text-white shadow-[0_14px_35px_rgba(7,29,18,0.45)] backdrop-blur-xl sm:hidden"
      >
        {navItems.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`relative flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition ${
                active ? "bg-[#22C55E] text-[#071D12] shadow-sm" : "text-emerald-100/80 hover:text-white"
              }`}
            >
              <span className="relative">
                {item.icon}
                {typeof item.badge === "number" && item.badge > 0 ? (
                  <span
                    className={`absolute -end-2.5 -top-1.5 flex size-4 items-center justify-center rounded-full text-[9px] font-extrabold ${
                      active ? "bg-[#071D12] text-[#FDE68A]" : "bg-[#22C55E] text-[#071D12]"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* 6. ORDER DETAIL & LIVE MAP INSPECTOR MODAL */}
      {selectedJob ? (
        <JobDetailModal
          job={selectedJob}
          locale={locale}
          isAr={isAr}
          t={t}
          tOrder={tOrder}
          onAct={act}
          onCopy={(val) => void copyText(val)}
          actionLoading={actionLoading}
          onClose={() => setSelectedJob(null)}
        />
      ) : null}

      {/* 7. DELIVERY COMPLETION CELEBRATION */}
      {celebration ? (
        <DeliverySuccessCelebration
          jobId={celebration.id}
          headline={t("tripCompletedTitle")}
          subline={t("tripPayoutEarned", { amount: celebration.payout })}
          onDismiss={() => setCelebration(null)}
        />
      ) : null}

      {/* 8. COPY / ACTION FEEDBACK TOAST */}
      {toastMsg ? (
        <div
          role="status"
          className="animate-courier-card fixed inset-x-0 bottom-20 z-50 mx-auto flex w-fit items-center gap-2 rounded-full border border-[#22C55E]/30 bg-[#0B2919] px-4 py-2 text-xs font-bold text-[#FDE68A] shadow-lg sm:bottom-6"
        >
          <CheckIcon className="size-3.5 text-[#22C55E]" />
          <span>{toastMsg}</span>
        </div>
      ) : null}
    </div>
  );
}

/* ───────────────────── SUBCOMPONENTS ───────────────────── */

function HeroKpi({
  icon,
  label,
  children,
  highlight = false,
  amberAccent = false,
  delayMs = 0,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  highlight?: boolean;
  amberAccent?: boolean;
  delayMs?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ animationDelay: `${delayMs}ms` }}
      className={`animate-courier-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-start backdrop-blur-sm transition hover:-translate-y-0.5 ${
        amberAccent
          ? "border-[#FDE68A]/50 bg-[#22C55E]/20 shadow-[0_8px_24px_-8px_rgba(34,197,94,0.4)]"
          : highlight
            ? "border-[#22C55E]/40 bg-white/12 hover:bg-white/16"
            : "border-white/15 bg-white/10 hover:bg-white/15"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex size-8 items-center justify-center rounded-xl bg-white text-[#14532D] shadow-2xs transition-transform group-hover:scale-105">
          {icon}
        </span>
        <ArrowRightIcon className="size-3.5 text-white/70 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180" />
      </div>
      <div className="mt-3">
        <p className="truncate text-lg font-black tabular-nums text-white sm:text-xl">{children}</p>
        <p className="truncate text-[11px] font-semibold text-emerald-100/80">{label}</p>
      </div>
    </button>
  );
}

function EcoBatchBanner({
  district,
  count,
  t,
  onFilterDistrict,
  activeFilter = false,
}: {
  district: string;
  count: number;
  t: ReturnType<typeof useTranslations<"Courier">>;
  onFilterDistrict: () => void;
  activeFilter?: boolean;
}) {
  return (
    <div className="animate-courier-card flex flex-col gap-3 rounded-2xl border border-[#86EFAC] bg-gradient-to-r from-[#ECFDF3] via-white to-[#ECFDF3] p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#14532D] text-[#86EFAC] shadow-xs">
          <LeafIcon className="size-5 animate-pulse" />
        </span>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#14532D]">
            {t("ecoBatchTitle")}
          </p>
          <p className="mt-0.5 text-xs text-[#0F2320]">{t("ecoBatchBody", { count, district })}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onFilterDistrict}
        className={`inline-flex h-9 shrink-0 items-center justify-center rounded-xl px-3.5 text-xs font-extrabold transition ${
          activeFilter
            ? "bg-[#14532D] text-white"
            : "border border-[#14532D]/25 bg-white text-[#14532D] hover:bg-[#14532D] hover:text-white"
        }`}
      >
        {t("filterDistrict")}
      </button>
    </div>
  );
}

function ActiveDispatchCard({
  job,
  locale,
  t,
  tOrder,
  onAct,
  onInspect,
  onCopy,
  actionLoading,
  defaultMapOpen = false,
}: {
  job: Job;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  onInspect: () => void;
  onCopy: (val: string) => void;
  actionLoading: string | null;
  defaultMapOpen?: boolean;
}) {
  const [mapOpen, setMapOpen] = useState(defaultMapOpen);
  const next = NEXT_STEP[job.status];
  const isLoading = actionLoading === job.id;
  const { pickup, drop, live, distKm, etaMins } = jobRouteMetrics(job);
  const progress = job.status === "COURIER_ASSIGNED" ? 33 : job.status === "PICKED_UP" ? 66 : 92;

  const steps = [
    { key: "assigned", label: t("stepAssigned"), done: true },
    { key: "pickedup", label: t("stepPickedUp"), done: progress >= 66 },
    { key: "enroute", label: t("stepEnRoute"), done: progress >= 90 },
    { key: "delivered", label: t("stepDelivered"), done: false },
  ];

  const nextStopTitle =
    job.status === "COURIER_ASSIGNED"
      ? `${t("storePickup")}: ${textOf(job.storeName, locale)}`
      : `${t("customerDrop")}: ${job.address.line}, ${job.address.district}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-[#14532D]/20 bg-white shadow-[0_12px_30px_-14px_rgba(20,83,45,0.2)]">
      <div className="border-b border-[#E5E7EB] bg-[#F5F7F5]/75 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${
                  STATUS_BADGE[job.status] ?? "border-[#E5E7EB] bg-white text-[#5C6B67]"
                }`}
              >
                <span className="size-1.5 rounded-full bg-current animate-pulse" />
                {tOrder(`status.${job.status}`)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 text-[11px] font-bold text-[#14532D]">
                <ClockIcon className="size-3" />
                <span>
                  {etaMins} min · {distKm} km
                </span>
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <h3 className="text-base font-black text-[#0F2320]">{job.id}</h3>
              <button
                type="button"
                onClick={() => onCopy(job.id)}
                title={t("copyId")}
                className="inline-flex size-7 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#5C6B67] hover:border-[#14532D] hover:text-[#14532D]"
              >
                <CopyIcon className="size-3.5" />
              </button>
            </div>
          </div>

          <div className="text-end">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B67]">{t("payout")}</p>
            <p className="text-lg font-black tabular-nums text-[#14532D]">
              {formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
            </p>
            {job.tipHalalas ? (
              <p className="text-[11px] font-bold text-amber-700">
                {t("tip", { amount: formatSar(job.tipHalalas, locale) })}
              </p>
            ) : null}
          </div>
        </div>

        {/* Live Animated Route Corridor */}
        <div className="mt-3.5">
          <RouteMotionTrack
            status={job.status}
            distKm={distKm}
            etaMins={etaMins}
            storeLabel={textOf(job.storeName, locale)}
            dropLabel={job.address.district}
            pickupCaption={t("originStore")}
            dropCaption={t("destDrop")}
          />
        </div>

        {/* Interactive 4-Step Progress Bar */}
        <div className="mt-3.5 grid grid-cols-4 gap-2">
          {steps.map((step, i) => {
            const isCurrent =
              (job.status === "COURIER_ASSIGNED" && i === 0) ||
              (job.status === "PICKED_UP" && i === 1) ||
              (job.status === "OUT_FOR_DELIVERY" && i === 2);
            return (
              <div key={step.key} className="flex flex-col gap-1">
                <div
                  className={`h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                    step.done ? "bg-[#22C55E]" : "bg-[#E5E7EB]"
                  }`}
                >
                  {isCurrent ? (
                    <div className="h-full w-full animate-pulse bg-gradient-to-r from-[#22C55E] via-[#FDE68A] to-[#22C55E]" />
                  ) : null}
                </div>
                <span className={`truncate text-[10px] font-bold ${step.done ? "text-[#14532D]" : "text-[#5C6B67]"}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Map Panel Toggle */}
      {mapOpen ? (
        <div className="border-b border-[#E5E7EB] bg-[#F8FAFC] p-3">
          <div className="h-56 overflow-hidden rounded-xl border border-[#E5E7EB] shadow-inner">
            <TrackMap
              key={job.id}
              store={pickup}
              drop={drop}
              courier={live}
              storeLabel={textOf(job.storeName, locale)}
              dropLabel={job.address.district}
              courierLabel={t("partnerApp")}
              interactive
            />
          </div>
        </div>
      ) : null}

      <div className="space-y-3 p-4">
        {/* Next Stop Box */}
        <div className="flex items-start justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F5F7F5]/60 p-3">
          <div className="flex min-w-0 items-start gap-2.5">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#14532D]">
              {job.status === "COURIER_ASSIGNED" ? (
                <StoreIcon className="size-4" />
              ) : (
                <PinIcon className="size-4" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B67]">{t("nextStop")}</p>
              <p className="text-xs font-bold text-[#0F2320]">{nextStopTitle}</p>
              <p className="mt-0.5 text-[11px] text-[#5C6B67]">
                {job.address.recipient} · {job.address.phone}
              </p>
            </div>
          </div>

          <a
            href={`tel:${job.address.phone}`}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-[11px] font-bold text-[#14532D] transition hover:border-[#14532D] hover:bg-[#ECFDF3]"
          >
            <PhoneIcon className="size-3.5" />
            <span className="hidden sm:inline">{t("callCustomer")}</span>
          </a>
        </div>

        {/* Item Previews + COD Cash Reminder */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex -space-x-2">
              {job.lines.slice(0, 3).map((line, i) => (
                <span
                  key={`${line.productId ?? i}`}
                  className="flex size-8 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F5F7F5] p-0.5"
                >
                  {line.productId ? (
                    <ProductImage productId={line.productId} compact alt={textOf(line.name, locale)} />
                  ) : (
                    <BagIcon className="size-4" />
                  )}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={onInspect}
              className="truncate text-xs font-bold text-[#14532D] hover:underline"
            >
              {t("viewDetails")} ({job.lines.reduce((s, l) => s + l.quantity, 0)})
            </button>
          </div>

          <div className="text-end">
            <span className="block text-[10px] font-semibold text-[#5C6B67]">{t("codAmount")}</span>
            <span className="text-xs font-extrabold tabular-nums text-[#0F2320]">
              {formatSar(job.totalHalalas, locale)}
            </span>
          </div>
        </div>

        <PaymentDetails order={job} locale={locale} />
        {/* Interactive Action Footer */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setMapOpen((v) => !v)}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-xs font-bold text-[#0F2320] transition hover:border-[#14532D] hover:bg-[#F5F7F5]"
          >
            <PinIcon className="size-3.5" />
            <span>{mapOpen ? t("hideLiveMap") : t("showLiveMap")}</span>
          </button>

          <a
            href={googleMapsHref(job, locale)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-xs font-bold text-[#14532D] transition hover:border-[#14532D] hover:bg-[#ECFDF3]"
          >
            <NavigationIcon className="size-3.5" />
            <span>{t("openRoute")}</span>
          </a>

          {next ? (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void onAct(job.id, next.action)}
              className="courier-cta-shimmer ms-auto inline-flex h-10 min-w-[160px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-4 text-xs font-extrabold text-[#071D12] shadow-sm transition hover:bg-[#16A34A] active:scale-[0.98] disabled:opacity-50"
            >
              {isLoading ? (
                <LoadingDots />
              ) : (
                <>
                  <CheckIcon className="size-4" />
                  <span>{t(next.label)}</span>
                </>
              )}
            </button>
          ) : null}
        </div>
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
  onInspect,
  actionLoading,
  index = 0,
  compact = false,
}: {
  job: Job;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  onInspect: () => void;
  actionLoading: string | null;
  index?: number;
  compact?: boolean;
}) {
  const isLoading = actionLoading === job.id;
  const { distKm, etaMins } = jobRouteMetrics(job);
  const payoutHalalas = job.deliveryFeeHalalas + (job.tipHalalas ?? 0);

  return (
    <article
      onClick={onInspect}
      style={{ animationDelay: `${Math.min(index, 10) * 45}ms` }}
      className="animate-courier-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#22C55E] via-[#FDE68A] to-[#14532D] opacity-65 transition-opacity group-hover:opacity-100"
      />
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md border border-[#BBF7D0] bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                <span className="size-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                {tOrder(`status.${job.status}`)}
              </span>
              {job.ecoDelivery ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-white px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                  <LeafIcon className="size-3" />
                  <span>{t("filterEco")}</span>
                </span>
              ) : null}
              <span className="text-[11px] font-semibold text-[#5C6B67]">
                {distKm} km · {etaMins}m
              </span>
            </div>

            <h3 className="mt-2 truncate text-sm font-extrabold text-[#0F2320] group-hover:text-[#14532D]">
              {textOf(job.storeName, locale)}
            </h3>
            <p className="mt-0.5 truncate text-xs text-[#5C6B67]">
              {job.id} · {job.address.district}
            </p>
          </div>

          <div className="shrink-0 text-end">
            <p className="text-base font-black tabular-nums text-[#14532D]">
              {formatSar(payoutHalalas, locale)}
            </p>
            <p className="text-[10px] font-semibold text-[#5C6B67]">{t("payout")}</p>
            {job.tipHalalas ? (
              <span className="mt-0.5 inline-flex rounded bg-[#FDE68A] px-1.5 py-0.5 text-[10px] font-extrabold text-[#14532D]">
                +{formatSar(job.tipHalalas, locale)}
              </span>
            ) : null}
          </div>
        </div>

        {!compact ? (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F5F7F5] px-3 py-2 text-xs text-[#5C6B67]">
            <PinIcon className="size-3.5 shrink-0 text-[#14532D]" />
            <span className="truncate">
              {job.address.district}, {job.address.line}
            </span>
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-[#E5E7EB] pt-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect();
          }}
          className="h-9 rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-bold text-[#0F2320] transition hover:bg-[#F5F7F5]"
        >
          {t("viewDetails")}
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={(e) => {
            e.stopPropagation();
            void onAct(job.id, "claim");
          }}
          className="courier-cta-shimmer inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#22C55E] px-4 text-xs font-extrabold text-[#071D12] shadow-xs transition hover:bg-[#16A34A] active:scale-[0.98] disabled:opacity-50"
        >
          {isLoading ? (
            <LoadingDots />
          ) : (
            <>
              <LightningIcon className="size-3.5" />
              <span>{t("claim")}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

function EarningsSection({
  delivered,
  earned,
  tips,
  carbonKg,
  locale,
  t,
  filter,
  onFilterChange,
  onSelectJob,
}: {
  delivered: Job[];
  earned: number;
  tips: number;
  carbonKg: string;
  locale: "ar" | "en";
  t: ReturnType<typeof useTranslations<"Courier">>;
  filter: "all" | "tipped";
  onFilterChange: (next: "all" | "tipped") => void;
  onSelectJob: (job: Job) => void;
}) {
  const deliveryFees = Math.max(0, earned - tips);
  const feePct = earned > 0 ? Math.round((deliveryFees / earned) * 100) : 100;
  const rows =
    filter === "tipped" ? delivered.filter((j) => (j.tipHalalas ?? 0) > 0) : delivered;

  return (
    <div className="flex flex-col gap-5">
      <div className="relative overflow-hidden rounded-2xl border border-[#14532D]/15 bg-gradient-to-br from-[#071D12] via-[#0F3822] to-[#14532D] p-6 text-white shadow-md">
        <div aria-hidden="true" className="courier-cockpit-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">{t("earnings")}</p>
            <p className="mt-2 text-3xl font-black tabular-nums text-white sm:text-4xl">
              <AnimatedMetricValue
                value={earned}
                format={(n) => formatSar(Math.round(n), locale)}
              />
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-100/80">
              {delivered.length} {t("completedTrips")} · {carbonKg} kg {t("ecoSaved")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-[260px]">
            <div className="rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-xs">
              <p className="text-[11px] font-semibold text-emerald-100/80">{t("deliveryFee")}</p>
              <p className="mt-1 text-base font-extrabold tabular-nums text-white">
                {formatSar(deliveryFees, locale)}
              </p>
            </div>
            <div className="rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/20 p-3 backdrop-blur-xs">
              <p className="text-[11px] font-semibold text-[#FDE68A]">{t("tipsEarned")}</p>
              <p className="mt-1 text-base font-extrabold tabular-nums text-white">
                {formatSar(tips, locale)}
              </p>
            </div>
          </div>
        </div>

        {/* Fees vs Tips Ratio Bar */}
        <div className="relative z-10 mt-5">
          <div className="h-2.5 w-full overflow-hidden rounded-full border border-white/15 bg-black/30">
            <div className="flex h-full">
              <div
                className="bg-[#22C55E] transition-[width] duration-700 ease-out"
                style={{ width: `${feePct}%` }}
              />
              <div
                className="bg-[#FDE68A] transition-[width] duration-700 ease-out"
                style={{ width: `${100 - feePct}%` }}
              />
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-emerald-100/85">
            <span>
              {t("deliveryFee")} ({feePct}%)
            </span>
            <span>
              {t("tipsEarned")} ({100 - feePct}%)
            </span>
          </div>
        </div>
      </div>

      {/* Real-Data Animated Earnings Sparkline */}
      <EarningsMotionBars
        items={delivered.map((job) => ({
          id: job.id,
          label: textOf(job.storeName, locale),
          feeHalalas: job.deliveryFeeHalalas,
          tipHalalas: job.tipHalalas ?? 0,
        }))}
        title={t("payoutTrendTitle")}
        subtitle={t("payoutTrendSubtitle")}
        formatMoney={(halalas) => formatSar(halalas, locale)}
        onSelectId={(id) => {
          const match = delivered.find((j) => j.id === id);
          if (match) onSelectJob(match);
        }}
      />

      {/* Ledger */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-[#0F2320]">{t("recentCompletions")}</h2>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => onFilterChange("all")}
              className={`h-8 rounded-lg px-3 text-xs font-bold transition ${
                filter === "all" ? "bg-[#14532D] text-white" : "bg-[#F5F7F5] text-[#5C6B67]"
              }`}
            >
              {t("filterAll")}
            </button>
            <button
              type="button"
              onClick={() => onFilterChange("tipped")}
              className={`h-8 rounded-lg px-3 text-xs font-bold transition ${
                filter === "tipped" ? "bg-[#14532D] text-white" : "bg-[#F5F7F5] text-[#5C6B67]"
              }`}
            >
              {t("filterTipped")}
            </button>
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyRadarState title={t("emptyMine")} subtitle={t("emptyMineHint")} />
        ) : (
          <div className="divide-y divide-[#E5E7EB]">
            {rows.map((job) => (
              <button
                key={job.id}
                type="button"
                onClick={() => onSelectJob(job)}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-3 text-start transition hover:bg-[#F5F7F5]/60"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0F2320]">{textOf(job.storeName, locale)}</p>
                  <p className="text-[11px] text-[#5C6B67]">
                    {job.id} · {job.address.district}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-xs font-extrabold tabular-nums text-[#14532D]">
                    +{formatSar(job.deliveryFeeHalalas + (job.tipHalalas ?? 0), locale)}
                  </p>
                  {job.tipHalalas ? (
                    <p className="text-[10px] font-bold text-amber-700">
                      {t("tip", { amount: formatSar(job.tipHalalas, locale) })}
                    </p>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function JobDetailModal({
  job,
  locale,
  isAr,
  t,
  tOrder,
  onAct,
  onCopy,
  actionLoading,
  onClose,
}: {
  job: Job;
  locale: "ar" | "en";
  isAr: boolean;
  t: ReturnType<typeof useTranslations<"Courier">>;
  tOrder: ReturnType<typeof useTranslations<"Order">>;
  onAct: (id: string, action: string) => Promise<void>;
  onCopy: (val: string) => void;
  actionLoading: string | null;
  onClose: () => void;
}) {
  const next = NEXT_STEP[job.status];
  const canClaim = job.status === "READY_FOR_PICKUP";
  const isLoading = actionLoading === job.id;
  const { pickup, drop, live, distKm, etaMins } = jobRouteMetrics(job);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5">
      <div onClick={onClose} className="fixed inset-0 bg-[#071D12]/60 backdrop-blur-xs" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="courier-job-modal-title"
        className="animate-courier-card relative z-10 flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-[#E5E7EB] bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${
                  STATUS_BADGE[job.status] ?? "border-[#E5E7EB] bg-[#F5F7F5] text-[#5C6B67]"
                }`}
              >
                {tOrder(`status.${job.status}`)}
              </span>
              <span className="text-[11px] font-bold text-[#5C6B67]">
                {distKm} km · {etaMins} min
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <h2 id="courier-job-modal-title" className="text-lg font-extrabold text-[#0F2320]">{job.id}</h2>
              <button
                type="button"
                onClick={() => onCopy(job.id)}
                title={t("copyId")}
                className="inline-flex size-7 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F5F7F5] text-[#5C6B67] hover:text-[#14532D]"
              >
                <CopyIcon className="size-3.5" />
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? "إغلاق" : "Close"}
            className="flex size-9 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F5F7F5] text-[#0F2320] hover:bg-[#E5E7EB]"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Live Animated Route Corridor */}
          <RouteMotionTrack
            status={job.status}
            distKm={distKm}
            etaMins={etaMins}
            storeLabel={textOf(job.storeName, locale)}
            dropLabel={job.address.district}
            pickupCaption={t("originStore")}
            dropCaption={t("destDrop")}
          />

          {/* Interactive Live Route Map */}
          <div className="h-52 overflow-hidden rounded-2xl border border-[#E5E7EB]">
            <TrackMap
              key={`modal-${job.id}`}
              store={pickup}
              drop={drop}
              courier={live}
              storeLabel={textOf(job.storeName, locale)}
              dropLabel={job.address.district}
              courierLabel={t("partnerApp")}
              interactive
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F7F5]/60 p-3.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#5C6B67]">
                <StoreIcon className="size-4" />
                <span>{t("storePickup")}</span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F2320]">{textOf(job.storeName, locale)}</p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F7F5]/60 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5C6B67]">
                  <PinIcon className="size-4 shrink-0" />
                  <span>{t("customerDrop")}</span>
                </span>
                <a
                  href={`tel:${job.address.phone}`}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#BBF7D0] bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-bold text-[#14532D] hover:bg-[#DCFCE7]"
                >
                  <PhoneIcon className="size-3 shrink-0" />
                  <span>{t("callCustomer")}</span>
                </a>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#0F2320]">{job.address.recipient}</p>
              <p className="text-xs text-[#5C6B67]">
                {job.address.line}, {job.address.district}
              </p>
              {job.address.instructions ? (
                <p className="mt-1.5 rounded-lg bg-[#FDE68A]/50 px-2.5 py-1 text-[11px] font-semibold text-[#14532D]">
                  {job.address.instructions}
                </p>
              ) : null}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C6B67]">{t("itemsHeading")}</h3>
            <ul className="mt-2.5 space-y-2">
              {job.lines.map((line, i) => (
                <li key={`${line.productId ?? i}`} className="flex items-center gap-2.5">
                  <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F5F7F5] p-0.5">
                    {line.productId ? (
                      <ProductImage productId={line.productId} compact alt={textOf(line.name, locale)} />
                    ) : (
                      <BagIcon className="size-4" />
                    )}
                  </span>
                  <span className="flex-1 text-xs font-semibold text-[#0F2320]">{textOf(line.name, locale)}</span>
                  <span className="text-xs font-extrabold text-[#14532D]">×{line.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-xs">
              <span className="font-semibold text-[#5C6B67]">{t("totalOrder")}</span>
              <span className="font-extrabold text-[#0F2320]">{formatSar(job.totalHalalas, locale)}</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#BBF7D0] bg-[#ECFDF3] p-3.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#14532D]">{t("deliveryFee")}</span>
              <span className="font-bold text-[#14532D]">{formatSar(job.deliveryFeeHalalas, locale)}</span>
            </div>
            {job.tipHalalas ? (
              <div className="mt-1 flex items-center justify-between">
                <span className="font-semibold text-[#14532D]">{t("tipsEarned")}</span>
                <span className="font-bold text-[#14532D]">{formatSar(job.tipHalalas, locale)}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#E5E7EB] bg-[#F5F7F5] p-4">
          <a
            href={googleMapsHref(job, locale)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 text-xs font-bold text-[#0F2320] transition hover:border-[#14532D]"
          >
            <NavigationIcon className="size-4" />
            <span>{t("openRoute")}</span>
          </a>

          {canClaim ? (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void onAct(job.id, "claim")}
              className="courier-cta-shimmer inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-4 text-xs font-extrabold text-[#071D12] transition hover:bg-[#16A34A] disabled:opacity-50"
            >
              {isLoading ? (
                <LoadingDots />
              ) : (
                <>
                  <LightningIcon className="size-4" />
                  <span>{t("claim")}</span>
                </>
              )}
            </button>
          ) : next ? (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void onAct(job.id, next.action)}
              className="courier-cta-shimmer inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#22C55E] px-4 text-xs font-extrabold text-[#071D12] transition hover:bg-[#16A34A] disabled:opacity-50"
            >
              {isLoading ? (
                <LoadingDots />
              ) : (
                <>
                  <CheckIcon className="size-4" />
                  <span>{t(next.label)}</span>
                </>
              )}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function LoadingDots() {
  return (
    <span className="flex items-center gap-1">
      <span className="size-1.5 animate-bounce rounded-full bg-[#14532D]" style={{ animationDelay: "0ms" }} />
      <span className="size-1.5 animate-bounce rounded-full bg-[#14532D]" style={{ animationDelay: "100ms" }} />
      <span className="size-1.5 animate-bounce rounded-full bg-[#14532D]" style={{ animationDelay: "200ms" }} />
    </span>
  );
}
