import { useId, type ReactNode } from "react";
import type { CategoryId } from "@/lib/types";

function Svg3D({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className ?? "size-6"}
      fill="none"
    >
      {children}
    </svg>
  );
}

/**
 * Refined Executive 3D Satin Shape: physical elevation + multi-stop gradient + crisp rim glint.
 */
function VolumePath({
  d,
  fill,
  stroke,
  shadowOpacity = 0.2,
  strokeWidth = 1.35,
}: {
  d: string;
  fill: string;
  stroke: string;
  shadowOpacity?: number;
  strokeWidth?: number;
}) {
  return (
    <>
      <path
        d={d}
        transform="translate(0.65 1.25)"
        fill="#0F172A"
        fillOpacity={shadowOpacity}
        stroke="#0F172A"
        strokeOpacity={shadowOpacity * 0.65}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

export function MicIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-cap`} x1="8" y1="3" x2="16" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <path d="M7.5 11.2a4.5 4.5 0 0 0 9 0" transform="translate(0 0.9)" stroke="#0F172A" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <rect x="8.5" y="4.1" width="7" height="10" rx="3.5" fill="#0F172A" fillOpacity="0.18" />
      <rect x="8.5" y="3" width="7" height="10" rx="3.5" fill={`url(#${id}-cap)`} stroke="#14532D" strokeWidth="1.25" />
      <path d="M10.4 5.2v3.6" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M6.8 11a5.2 5.2 0 0 0 10.4 0M12 16.2v3.3M8.8 19.5h6.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </Svg3D>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <radialGradient id={`${id}-glass`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="4" y1="4" x2="18" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#166534" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <circle cx="10.8" cy="11.5" r="6.1" fill="#0F172A" fillOpacity="0.16" />
      <path d="m15.5 16.2 4.3 4.3" stroke="#0F172A" strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
      <path d="m15.2 15.2 4.3 4.3" stroke="#14532D" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="10.5" cy="10.5" r="5.9" fill={`url(#${id}-glass)`} stroke={`url(#${id}-rim)`} strokeWidth="1.75" />
      <path d="M7.7 8.3a3.6 3.6 0 0 1 4-1" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.35" strokeLinecap="round" />
    </Svg3D>
  );
}

export function CartIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-body`} x1="5" y1="7" x2="19" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="50%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <path d="M5.5 7.5h13l-1.2 10.6a1.4 1.4 0 0 1-1.4 1.2H8.1a1.4 1.4 0 0 1-1.4-1.2L5.5 7.5Z" transform="translate(0.55 1.15)" fill="#0F172A" fillOpacity="0.2" />
      <path d="M5.5 7h13l-1.2 10.5a1.5 1.5 0 0 1-1.5 1.3H8.2a1.5 1.5 0 0 1-1.5-1.3L5.5 7Z" fill={`url(#${id}-body)`} stroke="#0F3F22" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M9 7V5.8a3 3 0 0 1 6 0V7" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 9.8h8" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="9.2" cy="20.2" r="1.35" fill="#14532D" stroke="#FFFFFF" strokeWidth="0.65" />
      <circle cx="15.2" cy="20.2" r="1.35" fill="#14532D" stroke="#FFFFFF" strokeWidth="0.65" />
    </Svg3D>
  );
}

export function BellIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-bell`} x1="6" y1="4" x2="18" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="19.4" r="2" fill="#92400E" />
      <VolumePath
        d="M6.2 16V11a5.8 5.8 0 1 1 11.6 0v5l1.5 2H4.7L6.2 16Z"
        fill={`url(#${id}-bell)`}
        stroke="#78350F"
      />
      <path d="M8.8 8.7a3.3 3.3 0 0 1 2.7-1.9" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.25" strokeLinecap="round" />
    </Svg3D>
  );
}

export function PinIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-pin`} x1="6" y1="3" x2="17" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="48%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <ellipse cx="12" cy="21" rx="4" ry="1.2" fill="#0F172A" fillOpacity="0.18" />
      <VolumePath
        d="M12 20.4s5.8-5 5.8-9.6a5.8 5.8 0 1 0-11.6 0c0 4.6 5.8 9.6 5.8 9.6Z"
        fill={`url(#${id}-pin)`}
        stroke="#0F3F22"
      />
      <circle cx="12" cy="10.4" r="2.2" fill="#FFFFFF" stroke="#14532D" strokeWidth="0.9" />
    </Svg3D>
  );
}

export function UserIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-u`} x1="6" y1="4" x2="18" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="55%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="8.4" r="3.3" fill="#0F172A" fillOpacity="0.18" transform="translate(0.45 0.85)" />
      <path d="M5.6 19.7c1.1-3 3.2-4.5 6.4-4.5s5.3 1.5 6.4 4.5" transform="translate(0.45 0.85)" fill="#0F172A" fillOpacity="0.18" />
      <circle cx="12" cy="7.8" r="3.3" fill={`url(#${id}-u)`} stroke="#1E293B" strokeWidth="1.25" />
      <path d="M5.6 19.4c1.1-3 3.2-4.5 6.4-4.5s5.3 1.5 6.4 4.5Z" fill={`url(#${id}-u)`} stroke="#1E293B" strokeWidth="1.25" strokeLinejoin="round" />
      <circle cx="11" cy="6.6" r="0.8" fill="#FFFFFF" fillOpacity="0.8" />
    </Svg3D>
  );
}

export function HomeIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-roof`} x1="4" y1="4" x2="20" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <linearGradient id={`${id}-wall`} x1="6" y1="10" x2="18" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      <path d="M6.5 10.5V19.4h11v-8.9" transform="translate(0.55 0.9)" fill="#0F172A" fillOpacity="0.18" />
      <path d="M6.5 10V19.2h11V10L12 5.4 6.5 10Z" fill={`url(#${id}-wall)`} stroke="#14532D" strokeWidth="1.25" strokeLinejoin="round" />
      <rect x="10.4" y="13.8" width="3.2" height="5.4" rx="0.8" fill="#FDE68A" stroke="#14532D" strokeWidth="1" />
      <path d="M3.6 11.3 12 4.4l8.4 6.9" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 0.85)" />
      <path d="M3.6 11.1 12 4.2l8.4 6.9" stroke={`url(#${id}-roof)`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </Svg3D>
  );
}

export function BagIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-bag`} x1="6" y1="7" x2="18" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="55%" stopColor="#166534" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M6.2 8h11.6l-.9 11.2a1.2 1.2 0 0 1-1.2 1.1H8.3a1.2 1.2 0 0 1-1.2-1.1L6.2 8Z"
        fill={`url(#${id}-bag)`}
        stroke="#0F3F22"
      />
      <path d="M9.2 8V6.8a2.8 2.8 0 0 1 5.6 0V8" stroke="#CBD5E1" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M8.6 11h6.8" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
    </Svg3D>
  );
}

export function HelpIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <radialGradient id={`${id}-help`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="65%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </radialGradient>
      </defs>
      <circle cx="12.45" cy="12.8" r="8" fill="#0F172A" fillOpacity="0.18" />
      <circle cx="12" cy="12" r="8" fill={`url(#${id}-help)`} stroke="#334155" strokeWidth="1.25" />
      <path d="M9.6 9.6a2.4 2.4 0 1 1 3.1 2.3c-.7.3-1.1.9-1.1 1.6v.5" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="11.7" cy="16.8" r="1.05" fill="#14532D" />
    </Svg3D>
  );
}

export function StarIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-star`} x1="6" y1="4" x2="18" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
      </defs>
      <VolumePath
        d="m12 3.6 2.1 4.8 5.1.7-3.7 3.6.9 5.1-4.4-2.4-4.4 2.4.9-5.1-3.7-3.6 5.1-.7L12 3.6Z"
        fill={`url(#${id}-star)`}
        stroke="#854D0E"
        strokeWidth={1.15}
      />
      <path d="M12 5.4 13.1 8" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1" strokeLinecap="round" />
    </Svg3D>
  );
}

export function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="m6 9.4 6 6 6-6" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m6 8.8 6 6 6-6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="m9 18.5 6-6-6-6" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="M20 6.7 9.2 17.5 4.2 12.5" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 6 9.2 16.8 4.2 11.8" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="M12 5.5v14M5 12.5h14" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
    </svg>
  );
}

export function MinusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="M5 12.5h14" stroke="#0F172A" strokeOpacity="0.18" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
    </svg>
  );
}

export function ClockIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <radialGradient id={`${id}-clk`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </radialGradient>
      </defs>
      <circle cx="12.45" cy="12.8" r="8.5" fill="#0F172A" fillOpacity="0.18" />
      <circle cx="12" cy="12" r="8.5" fill={`url(#${id}-clk)`} stroke="#14532D" strokeWidth="1.6" />
      <path d="M12 7.3v4.9l3.5 1.9" stroke="#14532D" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.05" fill="#16A34A" />
    </Svg3D>
  );
}

export function LightningIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-bolt`} x1="7" y1="2" x2="17" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M13.2 2.2 3.8 13.6h7.4l-1.1 8.2 10.1-12h-7.5l.5-7.6Z"
        fill={`url(#${id}-bolt)`}
        stroke="#92400E"
        strokeWidth={1.15}
      />
      <path d="m11.5 5.3-4.6 6.1" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />
    </Svg3D>
  );
}

export function ShieldCheckIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-sh`} x1="5" y1="3" x2="19" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="55%" stopColor="#166534" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M12 21.5s7.8-3.8 7.8-9.8V5L12 2.2 4.2 5v6.7c0 6 7.8 9.8 7.8 9.8Z"
        fill={`url(#${id}-sh)`}
        stroke="#0F3F22"
      />
      <path d="m8.8 12 2.1 2.1 4.4-4.4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg3D>
  );
}

export function SparklesIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-sp`} x1="5" y1="3" x2="19" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="60%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
      </defs>
      <VolumePath
        d="m11.5 2.8 1.9 4.8 4.8 1.9-4.8 1.9-1.9 4.8-1.9-4.8-4.8-1.9 4.8-1.9 1.9-4.8Z"
        fill={`url(#${id}-sp)`}
        stroke="#78350F"
        strokeWidth={1.1}
      />
      <path d="m18.5 14.8.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="#22C55E" stroke="#14532D" strokeWidth="0.9" />
    </Svg3D>
  );
}

export function LeafIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-lf`} x1="5" y1="4" x2="19" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M11 20A7 7 0 0 1 4 13C4 7 9 3 19 3c1 10-3 15-9 17Z"
        fill={`url(#${id}-lf)`}
        stroke="#0F3F22"
      />
      <path d="M10.5 19.5c.3-3.8 2.2-7.2 6.2-10.2" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.5" strokeLinecap="round" />
    </Svg3D>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="M5 12.6h14M12.3 5.6l7 7-7 7" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 12h14M12.3 5l7 7-7 7" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-5"} fill="none">
      <path d="M18 6.6 6 18.6M6 6.6l12 12" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function EyeIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <radialGradient id={`${id}-pupil`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>
      </defs>
      <VolumePath
        d="M2.2 12s3.5-6.5 9.8-6.5 9.8 6.5 9.8 6.5-3.5 6.5-9.8 6.5S2.2 12 2.2 12Z"
        fill="#FFFFFF"
        stroke="#14532D"
      />
      <circle cx="12" cy="12" r="3.1" fill={`url(#${id}-pupil)`} />
      <circle cx="11" cy="11" r="0.85" fill="#FFFFFF" />
    </Svg3D>
  );
}

export function FlameIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-fl`} x1="12" y1="3" x2="12" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M12.4 2.5C9.2 6 6.8 8.8 6.8 12.7a5.2 5.2 0 1 0 10.4 0c0-2.7-1.6-4.5-2.6-6.2-.4 1.6-1.2 2.4-2.2 2.4-1.1 0-1.6-.9-1.6-2 0-1.4.8-2.8 1.6-4.4Z"
        fill={`url(#${id}-fl)`}
        stroke="#7C2D12"
        strokeWidth={1.15}
      />
      <path d="M12 16.5a2.1 2.1 0 0 1-2.1-2.1c0-1.2.8-2 1.7-3 .7.9 1.5 1.7 1.5 3a2.1 2.1 0 0 1-1.1 2.1Z" fill="#FEF3C7" />
    </Svg3D>
  );
}

export function FilterIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-flt`} x1="4" y1="6" x2="20" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <path d="M4 6.6h16M7 12.6h10M10 18.6h4" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M4 6h16M7 12h10M10 18h4" stroke={`url(#${id}-flt)`} strokeWidth="2.2" strokeLinecap="round" />
    </Svg3D>
  );
}

const CATEGORY_PATHS: Record<CategoryId, ReactNode> = {
  school: (
    <>
      <path d="M4 8.5 12 5l8 3.5L12 12 4 8.5Z" />
      <path d="M8 10.5v4.2c0 .8 1.8 2.3 4 2.3s4-1.5 4-2.3v-4.2" />
    </>
  ),
  home: (
    <>
      <path d="M4 11.5 12 5l8 6.5" />
      <path d="M7 10.5V19h10v-8.5" />
    </>
  ),
  tech: (
    <>
      <rect x="8" y="3.5" width="8" height="17" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  car: (
    <>
      <path d="M4 14h16l-1.2-4.2a2 2 0 0 0-1.9-1.3H7.1a2 2 0 0 0-1.9 1.3L4 14Z" />
      <path d="M6 14v2.5M18 14v2.5" />
      <circle cx="7.5" cy="16.5" r="1.2" />
      <circle cx="16.5" cy="16.5" r="1.2" />
    </>
  ),
  gifts: (
    <>
      <rect x="4" y="10" width="16" height="9" rx="1.5" />
      <path d="M4 13.5h16M12 10v9" />
      <path d="M12 10c-2 0-3.2-2.2-2-3.2S12 8 12 10c0-2 1.2-3.4 2.4-2.2S14 10 12 10Z" />
    </>
  ),
  party: (
    <>
      <path d="M12 14c2.8 0 4-2.2 4-4.2C16 6.5 13.5 4 12 4S8 6.5 8 9.8C8 11.8 9.2 14 12 14Z" />
      <path d="M12 14c.4 2.2-.2 4.2-1.5 6" />
    </>
  ),
  pets: (
    <>
      <circle cx="7" cy="8" r="1.6" />
      <circle cx="12" cy="6.5" r="1.6" />
      <circle cx="17" cy="8" r="1.6" />
      <path d="M8.2 14.5c.8-2 2.2-3 3.8-3s3 .9 3.8 3c.6 1.6-.4 3.5-3.8 3.5s-4.4-1.9-3.8-3.5Z" />
    </>
  ),
  stationery: (
    <>
      <path d="M14.5 5.5 18.5 9.5 9 19l-4.5 1 1-4.5 9-10Z" />
      <path d="M13 7 17 11" />
    </>
  ),
  groceries: (<><path d="M5 8h14l-1 11H6L5 8Z" /><path d="M8 8a4 4 0 0 1 8 0M9 12h6" /></>),
  pharmacy: (<><path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5V4Z" /></>),
  beauty: (<><path d="M9 3h6v4H9zM7 7h10v13H7z" /><path d="M10 11h4" /></>),
  cleaning: (<><path d="M8 5h8l2 4v11H6V9l2-4Z" /><path d="M9 12h6M10 5V3h4" /></>),
  baby: (<><circle cx="12" cy="12" r="7" /><path d="M9 11h.01M15 11h.01M9.5 15c1.5 1.2 3.5 1.2 5 0M12 5c0-1.5 1-2.5 2.5-2.5" /></>),
  sports: (<><circle cx="12" cy="12" r="8" /><path d="M7 6.5c3 2 7 2 10 0M7 17.5c3-2 7-2 10 0M4 12h16" /></>),
  kitchen: (<><path d="M7 3v7M4 3v4c0 2 1.3 3 3 3s3-1 3-3V3M7 10v11M16 3v18M16 3c3 2 4 5 4 8h-4" /></>),
  travel: (<><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" /><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7v13M15 7v13" /></>),
  bakery: (<><path d="M7 20c-2-4-1-9 2-12 2-2 4-3 6-2 3 2 3 7 1 10-2 3-5 5-9 4Z" /><path d="m8 16 7-7M10 12l-2-1M13 9l-1-2M12 15l2 1" /></>),
  beverages: (<><path d="M7 4h10l-1 16H8L7 4Z" /><path d="M9 8h7M14 4l3-2" /></>),
  snacks: (<><path d="M7 4h10l2 16H5L7 4Z" /><path d="M8 9c2 1 6 1 8 0M9 14h6" /></>),
  fashion: (<><path d="M9 5 5 7l2 5 2-1v9h6v-9l2 1 2-5-4-2c-.5 1-1.5 2-3 2S9.5 6 9 5Z" /></>),
  books: (<><path d="M4 5.5C7 4 10 5 12 7v13c-2-2-5-3-8-1.5v-13ZM20 5.5C17 4 14 5 12 7v13c2-2 5-3 8-1.5v-13Z" /></>),
  gardening: (<><path d="M12 20v-8M12 14c-4 0-6-2-6-6 4 0 6 2 6 6ZM12 11c4 0 6-2 6-6-4 0-6 2-6 6Z" /></>),
  tools: (<><path d="m5 19 8-8M14 10l4-4M12 5l7 7M5 16l3 3" /><circle cx="6" cy="18" r="2" /></>),
  office: (<><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M9 7V4h6v3M4 12h16M10 12v2h4v-2" /></>),
  gaming: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="5" />
      <path d="M7 12h4M9 10v4" />
      <circle cx="15.5" cy="10.5" r="1" fill="currentColor" />
      <circle cx="17.5" cy="12.5" r="1" fill="currentColor" />
    </>
  ),
  coffee: (
    <>
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M4 8h14v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
      <path d="M6 3v2M10 3v2M14 3v2" />
    </>
  ),
  wellness: (
    <>
      <path d="M12 3a9 9 0 0 0-9 9c0 5 4 9 9 9s9-4 9-9a9 9 0 0 0-9-9Z" />
      <path d="M12 7c-2 2-3 4-3 6a3 3 0 0 0 6 0c0-2-1-4-3-6Z" />
    </>
  ),
  outdoors: (
    <>
      <path d="m3 19 6.5-11 4.5 7.5L16 12l5 7H3Z" />
      <circle cx="18" cy="7" r="2" />
    </>
  ),
  "smart-home": (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9v11h14V9" />
      <path d="M9 15a3 3 0 0 1 6 0" />
      <circle cx="12" cy="15" r="1" fill="currentColor" />
    </>
  ),
  art: (
    <>
      <path d="M12 3C6.5 3 2 7.5 2 13c0 3 2.5 5 5 5 1.5 0 2-.8 3-1 1-.2 1.5.5 2 1.5.6 1.3 1.8 2.5 4 2.5 4.5 0 8-3.5 8-8 0-5.5-5.4-10-12-10Z" />
      <circle cx="7.5" cy="10.5" r="1.5" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1.5" fill="currentColor" />
      <circle cx="16.5" cy="9.5" r="1.5" fill="currentColor" />
    </>
  ),
  perfume: (
    <>
      <rect x="6" y="9" width="12" height="12" rx="3" />
      <path d="M10 9V5h4v4" />
      <path d="M9 3h6" />
      <circle cx="12" cy="15" r="2" />
    </>
  ),
  watches: (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M12 10v2.5l1.5 1.5" />
      <path d="M9 6V2h6v4M9 18v4h6v-4" />
    </>
  ),
  audio: (
    <>
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </>
  ),
  sweets: (
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M8.5 8.5 4 4M15.5 15.5 20 20M15.5 8.5 20 4M8.5 15.5 4 20" />
    </>
  ),
  supplements: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="4" />
      <path d="M5 12h14" />
      <path d="M12 8v8" />
    </>
  ),
  boardgames: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
      <circle cx="7" cy="7" r="1" fill="currentColor" />
      <circle cx="15.5" cy="15.5" r="0.8" fill="currentColor" />
      <circle cx="18.5" cy="18.5" r="0.8" fill="currentColor" />
    </>
  ),
  eyewear: (
    <>
      <circle cx="6" cy="12" r="3.5" />
      <circle cx="18" cy="12" r="3.5" />
      <path d="M9.5 12h5" />
      <path d="M2.5 12 2 8M21.5 12 22 8" />
    </>
  ),
  footwear: (
    <>
      <path d="M3 17h18l-1.5-5.5a4 4 0 0 0-3.8-2.5H10L6.5 13 3 17Z" />
      <path d="M3 17v2h18v-2" />
    </>
  ),
  hospitality: (
    <>
      <path d="M6 18h12l-2-10H8L6 18Z" />
      <path d="M10 8V5a2 2 0 0 1 4 0v3" />
      <path d="M6 13h-3a1 1 0 0 1-1-1V9l3 2" />
    </>
  ),
  "mobile-accessories": (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <circle cx="12" cy="11" r="3.5" />
      <path d="M11 18h2" />
    </>
  ),
};

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  const uid = useId();
  const baseColor = CATEGORY_COLOR[id] ?? "#14532D";
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-6"}>
      <defs>
        <linearGradient id={`${uid}-cat`} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="32%" stopColor={baseColor} stopOpacity="0.72" />
          <stop offset="100%" stopColor={baseColor} stopOpacity="1" />
        </linearGradient>
      </defs>
      <g
        transform="translate(0.65 1.25)"
        fill="#0F172A"
        fillOpacity="0.18"
        stroke="#0F172A"
        strokeOpacity="0.22"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {CATEGORY_PATHS[id]}
      </g>
      <g
        fill={`url(#${uid}-cat)`}
        stroke={baseColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {CATEGORY_PATHS[id]}
      </g>
      <g
        transform="translate(-0.3 -0.35)"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.52"
        strokeWidth="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {CATEGORY_PATHS[id]}
      </g>
    </svg>
  );
}

export const CATEGORY_COLOR: Record<CategoryId, string> = {
  school: "#1E3A5F",
  home: "#4B5563",
  tech: "#0F766E",
  car: "#334155",
  gifts: "#881337",
  party: "#92400E",
  pets: "#5B21B6",
  stationery: "#1D4ED8",
  groceries: "#14532D",
  pharmacy: "#9F1239",
  beauty: "#86198F",
  cleaning: "#0E7490",
  baby: "#9D174D",
  sports: "#9A3412",
  kitchen: "#57534E",
  travel: "#1E40AF",
  bakery: "#78350F",
  beverages: "#0369A1",
  snacks: "#92400E",
  fashion: "#701A75",
  books: "#3730A3",
  gardening: "#15803D",
  tools: "#475569",
  office: "#4338CA",
  gaming: "#4C1D95",
  coffee: "#78350F",
  wellness: "#065F46",
  outdoors: "#9A3412",
  "smart-home": "#0369A1",
  art: "#831843",
  perfume: "#6B21A8",
  watches: "#854D0E",
  audio: "#1E40AF",
  sweets: "#881337",
  supplements: "#166534",
  boardgames: "#9F1239",
  eyewear: "#155E75",
  footwear: "#92400E",
  hospitality: "#78350F",
  "mobile-accessories": "#312E81",
};

export function CategoryMark({
  id,
  className,
  iconClassName,
}: {
  id: CategoryId;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-gradient-to-b from-white via-[#F8FAFC] to-[#EEF2EF] shadow-[0_6px_14px_-4px_rgba(15,23,42,0.14),inset_0_1.5px_1.5px_rgba(255,255,255,0.95)] ${className ?? "size-12"}`}
    >
      <CategoryIcon id={id} className={iconClassName ?? "size-6"} />
    </span>
  );
}

export function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "size-6"} fill="none">
      <path d="M4 7.6h16M4 12.6h16M4 17.6h16" stroke="#0F172A" strokeOpacity="0.16" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HeartIcon({ className }: { className?: string }) {
  const id = useId();
  const isActive = Boolean(className?.includes("fill-red"));
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-hrt`} x1="6" y1="4" x2="18" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isActive ? "#FB7185" : "#FFFFFF"} />
          <stop offset="55%" stopColor={isActive ? "#DC2626" : "#E2E8F0"} />
          <stop offset="100%" stopColor={isActive ? "#991B1B" : "#94A3B8"} />
        </linearGradient>
      </defs>
      <VolumePath
        d="M12 20.5s-7-4.4-9-8.8C1.4 8.2 3.8 4.5 7.4 4.5c2 0 3.6 1 4.6 2.5 1-1.5 2.6-2.5 4.6-2.5 3.6 0 6 3.7 4.4 7.2-2 4.4-9 8.8-9 8.8Z"
        fill={`url(#${id}-hrt)`}
        stroke={isActive ? "#7F1D1D" : "#475569"}
        strokeWidth={1.25}
      />
      <path d="M6.4 8.3c.6-1 1.6-1.5 2.6-1.4" stroke="#FFFFFF" strokeOpacity="0.78" strokeWidth="1.15" strokeLinecap="round" />
    </Svg3D>
  );
}

export function StoreIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-st`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="55%" stopColor="#166534" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <path d="M4.2 10.5v9.2h15.6v-9.2" transform="translate(0.5 0.9)" fill="#0F172A" fillOpacity="0.18" />
      <rect x="4.5" y="9.5" width="15" height="9.5" rx="1.2" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.3" />
      <rect x="9.5" y="13.5" width="5" height="5.5" rx="0.8" fill="#FDE68A" stroke="#14532D" strokeWidth="1" />
      <path d="M3 9 4.7 4.5h14.6L21 9c0 1.4-1.3 2.4-3 2.4S15 10.4 15 9c0 1.4-1.3 2.4-3 2.4S9 10.4 9 9c0 1.4-1.3 2.4-3 2.4S3 10.4 3 9Z" fill={`url(#${id}-st)`} stroke="#0F3F22" strokeWidth="1.25" strokeLinejoin="round" />
    </Svg3D>
  );
}

export function GridIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-gd1`} x1="3" y1="3" x2="11" y2="11" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <linearGradient id={`${id}-gd2`} x1="13" y1="3" x2="21" y2="11" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <rect x="3.5" y="4.2" width="7.2" height="7.2" rx="1.6" fill="#0F172A" fillOpacity="0.16" />
      <rect x="13.5" y="4.2" width="7.2" height="7.2" rx="1.6" fill="#0F172A" fillOpacity="0.16" />
      <rect x="13.5" y="14.2" width="7.2" height="7.2" rx="1.6" fill="#0F172A" fillOpacity="0.16" />
      <rect x="3.5" y="14.2" width="7.2" height="7.2" rx="1.6" fill="#0F172A" fillOpacity="0.16" />
      <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="1.6" fill={`url(#${id}-gd1)`} stroke="#0F3F22" strokeWidth="1.15" />
      <rect x="13.5" y="3.5" width="7.2" height="7.2" rx="1.6" fill={`url(#${id}-gd2)`} stroke="#14532D" strokeWidth="1.15" />
      <rect x="13.5" y="13.5" width="7.2" height="7.2" rx="1.6" fill={`url(#${id}-gd1)`} stroke="#0F3F22" strokeWidth="1.15" />
      <rect x="3.5" y="13.5" width="7.2" height="7.2" rx="1.6" fill={`url(#${id}-gd2)`} stroke="#14532D" strokeWidth="1.15" />
    </Svg3D>
  );
}

export function TrashIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-tr`} x1="6" y1="6" x2="18" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M6.2 7.5h11.6l-.9 11.7a1.8 1.8 0 0 1-1.8 1.6H8.9a1.8 1.8 0 0 1-1.8-1.6L6.2 7.5Z"
        fill={`url(#${id}-tr)`}
        stroke="#7F1D1D"
      />
      <path d="M4 7.2h16M9.2 7.2V4.5h5.6v2.7" stroke="#7F1D1D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 11.2v5.5M14 11.2v5.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    </Svg3D>
  );
}

export function WalletIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-wl`} x1="3" y1="5" x2="21" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="60%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M3.5 7.5a2 2 0 0 1 2-2h11.5a2 2 0 0 1 2 2v1h1a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-1v1a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2v-10Z"
        fill={`url(#${id}-wl)`}
        stroke="#0F3F22"
      />
      <rect x="14.5" y="10.2" width="6.5" height="4.6" rx="1.2" fill="#FDE68A" stroke="#0F3F22" strokeWidth="1.15" />
      <circle cx="17.2" cy="12.5" r="0.95" fill="#14532D" />
      <path d="M6.2 8.2h7.5" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
    </Svg3D>
  );
}

export function CourierScooterIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-sc`} x1="4" y1="6" x2="20" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="65%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <circle cx="6.5" cy="17.2" r="2.6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.1" />
      <circle cx="17.8" cy="17.2" r="2.6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.1" />
      <path
        d="M4.2 14.5h8.2l1.8-4.5h3l1.6 4.5M14.5 6.5h2.5l.8 3.5"
        transform="translate(0.55 0.9)"
        stroke="#0F172A"
        strokeOpacity="0.16"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 14.5h8.2l1.8-4.5h3l1.6 4.5M14.5 6.5h2.5l.8 3.5"
        stroke="#14532D"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="4" y="9" width="6.2" height="4.8" rx="1.2" fill={`url(#${id}-sc)`} stroke="#0F3F22" strokeWidth="1.2" />
      <path d="M5.5 11.4h3.2" stroke="#FDE68A" strokeWidth="1.3" strokeLinecap="round" />
    </Svg3D>
  );
}

export function BicycleIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-bc`} x1="3" y1="6" x2="21" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <circle cx="6" cy="16.5" r="3.2" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.6" />
      <circle cx="18" cy="16.5" r="3.2" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.6" />
      <path
        d="M6 16.5 10.5 10h4.2l3.3 6.5M10.5 10l-1-2.5H7.8M14.7 10l1.1-2.8h2"
        stroke={`url(#${id}-bc)`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11.5" cy="16.5" r="1.1" fill="#22C55E" />
    </Svg3D>
  );
}

export function NavigationIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-nv`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="60%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M20.2 3.8 3.6 10.7l7.1 2.5 2.5 7.2 7-16.6Z"
        fill={`url(#${id}-nv)`}
        stroke="#0F3F22"
      />
      <path d="M11.6 12.2 17.5 6.4" stroke="#FDE68A" strokeWidth="1.35" strokeLinecap="round" />
    </Svg3D>
  );
}

export function PhoneIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-ph`} x1="5" y1="4" x2="19" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <VolumePath
        d="M6.2 4.5h3.2l1.3 3.6-1.8 1.5a11.5 11.5 0 0 0 5.5 5.5l1.5-1.8 3.6 1.3v3.2a1.8 1.8 0 0 1-1.9 1.8A13.5 13.5 0 0 1 4.4 6.4 1.8 1.8 0 0 1 6.2 4.5Z"
        fill={`url(#${id}-ph)`}
        stroke="#0F3F22"
      />
      <path d="M14.2 6.5a3.8 3.8 0 0 1 3.3 3.3" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" />
    </Svg3D>
  );
}

export function CopyIcon({ className }: { className?: string }) {
  return (
    <Svg3D className={className}>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.2" fill="#ECFDF3" stroke="#14532D" strokeWidth="1.5" />
      <path d="M5.5 15.5H5a1.8 1.8 0 0 1-1.8-1.8V5A1.8 1.8 0 0 1 5 3.2h8.7a1.8 1.8 0 0 1 1.8 1.8v.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </Svg3D>
  );
}

export function BatteryEcoIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <Svg3D className={className}>
      <defs>
        <linearGradient id={`${id}-bt`} x1="3" y1="7" x2="19" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
      </defs>
      <rect x="2.8" y="6.8" width="16.2" height="10.4" rx="2.4" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
      <rect x="5" y="9" width="10" height="6" rx="1.2" fill={`url(#${id}-bt)`} />
      <path d="M20.5 10v4" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
    </Svg3D>
  );
}
