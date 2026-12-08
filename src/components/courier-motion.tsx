"use client";

import { CheckIcon, LightningIcon, PinIcon, SparklesIcon, StoreIcon } from "@/components/icons";
import type { OrderStatus } from "@/lib/types";
import { useEffect, useId, useRef, useState } from "react";

const RADAR_BLIP_POSITIONS = [
  { cx: 78, cy: 36, delay: "0ms" },
  { cx: 34, cy: 74, delay: "400ms" },
  { cx: 82, cy: 80, delay: "800ms" },
  { cx: 40, cy: 34, delay: "1200ms" },
] as const;

export function RadarSweepGraphic({
  online,
  openCount,
  activeCount,
  sharing,
  liveLabel,
  pausedLabel,
}: {
  online: boolean;
  openCount: number;
  activeCount: number;
  sharing: "gps" | "route" | "off";
  liveLabel: string;
  pausedLabel: string;
}) {
  const uid = useId().replace(/:/g, "");
  const sweepGradId = `radar-sweep-${uid}`;
  const coreGlowId = `radar-core-${uid}`;
  const visibleBlips = RADAR_BLIP_POSITIONS.slice(0, Math.min(openCount, RADAR_BLIP_POSITIONS.length));

  return (
    <div className="relative flex shrink-0 flex-col items-center justify-center rounded-2xl border border-white/12 bg-black/25 px-2.5 py-2 backdrop-blur-md sm:px-3 sm:py-2.5">
      <div className="relative size-16 sm:size-26">
        <svg viewBox="0 0 120 120" className="size-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id={sweepGradId} x1="50%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={coreGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="60" cy="60" r="54" fill={`url(#${coreGlowId})`} />

          {/* Concentric telemetry rings */}
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <circle cx="60" cy="60" r="36" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="60" cy="60" r="20" fill="none" stroke="rgba(134,239,172,0.22)" strokeWidth="1" />

          {/* Crosshairs */}
          <line x1="6" y1="60" x2="114" y2="60" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="60" y1="6" x2="60" y2="114" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

          {/* Sweeping radar sector */}
          {online ? (
            <g className="origin-center animate-courier-radar" style={{ transformOrigin: "60px 60px" }}>
              <path d="M60 60 L60 8 A52 52 0 0 1 108 42 Z" fill={`url(#${sweepGradId})`} />
              <line x1="60" y1="60" x2="60" y2="8" stroke="#86EFAC" strokeWidth="1.5" strokeOpacity="0.85" />
            </g>
          ) : null}

          {/* Available job blips */}
          {online
            ? visibleBlips.map((blip, idx) => (
                <g key={idx}>
                  <circle
                    cx={blip.cx}
                    cy={blip.cy}
                    r="5.5"
                    fill="#22C55E"
                    fillOpacity="0.25"
                    className="animate-pulse"
                    style={{ animationDelay: blip.delay }}
                  />
                  <circle cx={blip.cx} cy={blip.cy} r="2.6" fill="#86EFAC" />
                </g>
              ))
            : null}

          {/* Active dispatch amber beacon */}
          {activeCount > 0 ? (
            <g>
              <circle cx="88" cy="54" r="6" fill="#FDE68A" fillOpacity="0.3" className="animate-ping" />
              <circle cx="88" cy="54" r="3.2" fill="#FDE68A" stroke="#092114" strokeWidth="1" />
            </g>
          ) : null}

          {/* Rider center GPS core */}
          <circle
            cx="60"
            cy="60"
            r="7"
            fill={online ? "#22C55E" : "#94A3B8"}
            fillOpacity="0.3"
            className={online ? "animate-ping" : ""}
          />
          <circle
            cx="60"
            cy="60"
            r="4.5"
            fill={sharing === "gps" || online ? "#22C55E" : "#FDE68A"}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-100">
        <span
          className={`size-1.5 rounded-full ${
            online ? "bg-[#22C55E] animate-pulse" : "bg-[#FDE68A]"
          }`}
        />
        <span>{online ? liveLabel : pausedLabel}</span>
      </span>
    </div>
  );
}

export function ShiftProgressRing({
  completed,
  label,
}: {
  completed: number;
  label: string;
}) {
  const goal = Math.max(5, Math.ceil((completed + 1) / 5) * 5);
  const pct = Math.min(1, completed / goal);
  const r = 18;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct);

  return (
    <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-xs">
      <div className="relative flex size-10 items-center justify-center">
        <svg viewBox="0 0 44 44" className="size-full -rotate-90" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="4"
          />
          <circle
            cx="22"
            cy="22"
            r={r}
            fill="none"
            stroke="#22C55E"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <span className="absolute text-[10px] font-black tabular-nums text-white">
          {completed}/{goal}
        </span>
      </div>
      <div className="hidden text-start sm:block">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">{label}</p>
        <p className="text-[11px] font-semibold text-emerald-100/90">
          {Math.round(pct * 100)}%
        </p>
      </div>
    </div>
  );
}

export function AnimatedMetricValue({
  value,
  format,
  className = "",
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const [shown, setShown] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const startVal = prevRef.current;
    const endVal = value;
    prevRef.current = value;
    if (startVal === endVal) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => setShown(endVal));
      return () => window.cancelAnimationFrame(id);
    }

    let frame = 0;
    const duration = 480;
    const startTime = performance.now();

    function step(now: number) {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setShown(startVal + (endVal - startVal) * eased);
      if (elapsed < 1) {
        frame = window.requestAnimationFrame(step);
      } else {
        setShown(endVal);
      }
    }

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return <span className={className}>{format(shown)}</span>;
}

export function RouteMotionTrack({
  status,
  distKm,
  etaMins,
  storeLabel,
  dropLabel,
  pickupCaption,
  dropCaption,
}: {
  status: OrderStatus;
  distKm: number;
  etaMins: number;
  storeLabel: string;
  dropLabel: string;
  pickupCaption: string;
  dropCaption: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `route-beam-${uid}`;
  const pct =
    status === "DELIVERED"
      ? 96
      : status === "OUT_FOR_DELIVERY"
        ? 76
        : status === "PICKED_UP"
          ? 52
          : 24;

  const courierX = 24 + (pct / 100) * 272;
  const t = pct / 100;
  // Approximate quadratic Bezier point P(t) between (24,36), control (160,12), end (296,36)
  const courierY = (1 - t) * (1 - t) * 36 + 2 * (1 - t) * t * 12 + t * t * 36;

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#14532D]/20 bg-gradient-to-r from-[#0A2517] via-[#103823] to-[#0A2517] px-3.5 py-3 text-white shadow-inner">
      <div className="mb-1 flex items-center justify-between gap-2 text-[10px]">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-white/15 text-[#FDE68A]">
            <StoreIcon className="size-3" />
          </span>
          <div className="min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-200/70">
              {pickupCaption}
            </span>
            <span className="block truncate font-bold text-white">{storeLabel}</span>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#22C55E]/40 bg-[#22C55E]/20 px-2.5 py-0.5 text-[10px] font-extrabold tabular-nums text-[#86EFAC]">
          <span className="size-1.5 rounded-full bg-[#22C55E] animate-pulse" />
          <span>
            {etaMins}m · {distKm} km
          </span>
        </span>

        <div className="flex min-w-0 items-center justify-end gap-1.5 text-end">
          <div className="min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-emerald-200/70">
              {dropCaption}
            </span>
            <span className="block truncate font-bold text-white">{dropLabel}</span>
          </div>
          <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-[#22C55E]/20 text-[#86EFAC]">
            <PinIcon className="size-3" />
          </span>
        </div>
      </div>

      {/* Animated SVG Flight / Street Route Arc */}
      <div className="relative h-12 w-full">
        <svg viewBox="0 0 320 48" preserveAspectRatio="none" className="size-full overflow-visible rtl:-scale-x-100" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>

          {/* Base curved corridor */}
          <path
            d="M24 36 Q160 12 296 36"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Flowing dashed live route pulse */}
          <path
            d="M24 36 Q160 12 296 36"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            className="animate-courier-dash"
          />

          {/* Pickup Node */}
          <circle cx="24" cy="36" r="4" fill="#FDE68A" />

          {/* Destination Node */}
          <circle cx="296" cy="36" r="4" fill="#86EFAC" />

          {/* Traveling Courier Sonar Core */}
          <g style={{ transform: `translate(${courierX}px, ${courierY}px)`, transition: "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)" }}>
            <circle cx="0" cy="0" r="10" fill="#22C55E" fillOpacity="0.3" className="animate-ping" />
            <circle cx="0" cy="0" r="5.5" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function EmptyRadarState({
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1]/70 bg-white px-6 py-12 text-center shadow-2xs">
      <div className="relative mx-auto flex size-24 items-center justify-center">
        <span className="absolute inset-2 rounded-full border border-[#22C55E]/30 animate-courier-sonar" />
        <span
          className="absolute inset-2 rounded-full border border-[#22C55E]/25 animate-courier-sonar"
          style={{ animationDelay: "900ms" }}
        />
        <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D] shadow-xs">
          <LightningIcon className="size-7 animate-pulse" />
        </span>
      </div>
      <p className="mt-3 text-sm font-extrabold text-[#0F2320]">{title}</p>
      <p className="mx-auto mt-1 max-w-xs text-xs text-[#5C6B67]">{subtitle}</p>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="courier-cta-shimmer mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-[#22C55E] px-5 text-xs font-extrabold text-[#14532D] shadow-xs transition hover:bg-[#16A34A]"
        >
          <span>{actionLabel}</span>
        </button>
      ) : null}
    </div>
  );
}

export function DeliverySuccessCelebration({
  jobId,
  headline,
  subline,
  onDismiss,
}: {
  jobId: string;
  headline: string;
  subline: string;
  onDismiss: () => void;
}) {
  return (
    <div
      role="status"
      className="animate-courier-card fixed inset-x-4 bottom-20 z-50 mx-auto flex max-w-md items-center gap-3.5 rounded-2xl border border-[#22C55E]/40 bg-[#0B2919] p-4 text-white shadow-[0_18px_40px_rgba(11,41,25,0.45)] sm:bottom-6"
    >
      <div className="relative flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#22C55E] text-[#0B2919] shadow-md">
        <span className="absolute -inset-1 rounded-xl border border-[#FDE68A]/70 animate-ping" />
        <CheckIcon className="size-6" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <SparklesIcon className="size-3.5 text-[#FDE68A]" />
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">{headline}</p>
        </div>
        <p className="mt-0.5 truncate text-xs font-semibold text-white">
          {jobId} · {subline}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/80 hover:bg-white/20"
      >
        OK
      </button>
    </div>
  );
}

export function EarningsMotionBars({
  items,
  title,
  subtitle,
  formatMoney,
  onSelectId,
}: {
  items: {
    id: string;
    label: string;
    feeHalalas: number;
    tipHalalas: number;
  }[];
  title: string;
  subtitle: string;
  formatMoney: (h: number) => string;
  onSelectId: (id: string) => void;
}) {
  const recent = items.slice(0, 8).reverse();
  const maxVal = Math.max(
    1,
    ...recent.map((item) => item.feeHalalas + item.tipHalalas),
  );

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-[#0F2320]">{title}</h3>
          <p className="text-[11px] text-[#5C6B67]">{subtitle}</p>
        </div>
        <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[10px] font-extrabold text-[#14532D]">
          {recent.length}
        </span>
      </div>

      {recent.length === 0 ? (
        <div className="flex h-28 items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F5F7F5] text-xs font-medium text-[#5C6B67]">
          {subtitle}
        </div>
      ) : (
        <div className="grid h-36 grid-cols-8 items-end gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAF9] px-3 pt-4 pb-2">
          {recent.map((item, idx) => {
            const total = item.feeHalalas + item.tipHalalas;
            const heightPct = Math.max(18, Math.round((total / maxVal) * 100));
            const tipRatio = total > 0 ? Math.round((item.tipHalalas / total) * 100) : 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectId(item.id)}
                title={`${item.label} · ${formatMoney(total)}`}
                className="group flex h-full flex-col items-center justify-end gap-1.5 focus:outline-none"
              >
                <span className="text-[9px] font-extrabold tabular-nums text-[#14532D] opacity-0 transition-opacity group-hover:opacity-100">
                  {formatMoney(total)}
                </span>
                <div
                  className="animate-courier-bar flex w-full max-w-8 flex-col justify-end overflow-hidden rounded-t-lg bg-[#14532D] transition group-hover:bg-[#16A34A]"
                  style={{
                    height: `${heightPct}%`,
                    animationDelay: `${idx * 65}ms`,
                  }}
                >
                  {tipRatio > 0 ? (
                    <div className="w-full bg-[#FDE68A]" style={{ height: `${tipRatio}%` }} />
                  ) : null}
                </div>
                <span className="w-full truncate text-center text-[9px] font-bold text-[#5C6B67]">
                  #{item.id.slice(-3)}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
