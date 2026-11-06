"use client";

import { useEffect, useRef } from "react";

export function PointerGlow() {
  const spotlight = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const onMouseEnter = () => {
      spotlight.current?.classList.add("is-visible");
    };

    const onMouseLeave = () => {
      spotlight.current?.classList.remove("is-visible");
    };

    const tick = () => {
      // Smooth lerp easing for silky movement
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;

      if (spotlight.current) {
        spotlight.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseenter", onMouseEnter);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    spotlight.current?.classList.add("is-visible");
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <span ref={spotlight} className="pointer-spotlight" aria-hidden="true" />;
}
