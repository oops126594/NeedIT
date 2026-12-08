import type { Product } from "@/lib/types";

/**
 * Deprecated: synthetic tier/placeholder expansion removed so NeedIT serves only
 * retailer-verified products with authentic imagery and pricing.
 */
export function buildCatalogExpansion(_inventoryUpdatedAt: string): Product[] {
  return [];
}

export const EXPANSION_PRODUCT_COUNT = 0;
