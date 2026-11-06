"use client";

import type { CelebrationKind } from "@/lib/celebrate";
import { useEffect, useState, type CSSProperties } from "react";

type Burst = { id: number; kind: CelebrationKind; x: number; y: number };
const COLORS = [
  "#ff4742", // Primary accent coral-red
  "#f59e0b", // Saffron amber
  "#10b981", // Emerald
  "#6366f1", // Indigo
  "#ec4899", // Rose pink
  "#06b6d4", // Cyan
  "#8b5cf6", // Purple
];

export function CelebrationLayer() {
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    function onCelebrate(event: Event) {
      const detail = (event as CustomEvent<{ kind: CelebrationKind; x?: number; y?: number }>).detail;
      const burst = {
        id: Date.now() + Math.random(),
        kind: detail.kind,
        x: detail.x ?? window.innerWidth / 2,
        y: detail.y ?? window.innerHeight * 0.45,
      };
      setBursts((current) => [...current.slice(-2), burst]);
      window.setTimeout(() => {
        setBursts((current) => current.filter((item) => item.id !== burst.id));
      }, 1600);
    }

    window.addEventListener("needit:celebrate", onCelebrate);
    return () => window.removeEventListener("needit:celebrate", onCelebrate);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      {bursts.map((burst) => (
        <BurstView key={burst.id} burst={burst} />
      ))}
    </div>
  );
}

function BurstView({ burst }: { burst: Burst }) {
  const count = burst.kind === "checkout" ? 64 : 30;

  return (
    <>
      {Array.from({ length: count }, (_, index) => {
        const angle = (index / count) * Math.PI * 2;
        const speed = (burst.kind === "checkout" ? 170 : 100) + (index % 7) * 14;
        const color = COLORS[index % COLORS.length];
        const isCircle = index % 4 === 0;
        const isStrip = index % 4 === 1;

        const style = {
          left: `${burst.x}px`,
          top: `${burst.y}px`,
          backgroundColor: color,
          "--confetti-x": `${Math.cos(angle) * speed}px`,
          "--confetti-y": `${Math.sin(angle) * speed + (burst.kind === "checkout" ? 120 : 80)}px`,
          "--confetti-r": `${(index % 2 ? 1 : -1) * (260 + index * 25)}deg`,
          "--confetti-delay": `${(index % 8) * 12}ms`,
        } as CSSProperties;

        return (
          <span
            key={index}
            className={`confetti-piece ${
              isCircle
                ? "size-2.5 rounded-full"
                : isStrip
                  ? "h-4 w-1.5 rounded-sm"
                  : "size-2 rounded-[2px]"
            }`}
            style={style}
          />
        );
      })}
    </>
  );
}
