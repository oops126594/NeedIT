import { CATEGORY_IMAGE } from "@/lib/photos";
import type { CategoryId } from "@/lib/types";

const STORE_CATEGORY: Record<string, CategoryId> = {
  bun: "coffee",
  tamr: "sweets",
  nakheel: "sweets",
  salla: "groceries",
  farah: "sweets",
  watar: "mobile-accessories",
  noor: "mobile-accessories",
  pixel: "gaming",
  shifa: "pharmacy",
  lamsa: "beauty",
  bayt: "home",
  diyafa: "hospitality",
  taib: "perfume",
  qalam: "stationery",
  rafiq: "pets",
  nashat: "sports",
};

const STORE_EMOJI: Record<string, string> = {
  bun: "☕",
  tamr: "🌴",
  nakheel: "🌴",
  salla: "🍯",
  farah: "🍫",
  watar: "🔋",
  noor: "📱",
  pixel: "🎮",
  shifa: "💊",
  lamsa: "✨",
  bayt: "🏠",
  diyafa: "🫖",
  taib: "🪔",
  qalam: "✏️",
  rafiq: "🐾",
  nashat: "🏋️",
};

export function storeCoverImage(storeId: string): string {
  const cat = STORE_CATEGORY[storeId];
  return cat && CATEGORY_IMAGE[cat] ? CATEGORY_IMAGE[cat]! : "/categories/tech.jpg";
}

export function storeEmoji(storeId: string): string {
  return STORE_EMOJI[storeId] ?? "🏪";
}
