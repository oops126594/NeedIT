export type CelebrationKind = "cart" | "checkout";

export function celebrate(kind: CelebrationKind, origin?: { x: number; y: number }) {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.dispatchEvent(new CustomEvent("needit:celebrate", { detail: { kind, ...origin } }));
}
