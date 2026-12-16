import type { PriceVerificationStatus, Product } from "@/lib/types";

export const HALALAS_PER_SAR = 100;

/** Standard delivery fee when below free-delivery threshold: 800 halalas = 8.00 SAR. */
export const DELIVERY_FEE_HALALAS = 800;

/** Cart subtotal threshold in halalas for free standard delivery: 7500 halalas = 75.00 SAR. */
export const FREE_DELIVERY_THRESHOLD_HALALAS = 7500;

/** Eco-delivery fee reduction in halalas: 200 halalas = 2.00 SAR. */
export const ECO_DELIVERY_DISCOUNT_HALALAS = 200;

export function formatSar(halalas: number, locale: "ar" | "en"): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-SA" : "en-SA", {
    style: "currency",
    currency: "SAR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(halalas / HALALAS_PER_SAR);
}

export function lineTotal(priceHalalas: number, quantity: number): number {
  return priceHalalas * quantity;
}

export function calculateDeliveryFee(
  subtotalHalalas: number,
  options?: { ecoDelivery?: boolean },
): number {
  if (subtotalHalalas <= 0) return 0;
  const base = subtotalHalalas >= FREE_DELIVERY_THRESHOLD_HALALAS ? 0 : DELIVERY_FEE_HALALAS;
  if (!options?.ecoDelivery) return base;
  return Math.max(0, base - ECO_DELIVERY_DISCOUNT_HALALAS);
}

export function effectivePriceStatus(
  product: Pick<Product, "priceStatus" | "priceHalalas" | "sourceUrl">,
): PriceVerificationStatus {
  if (product.priceStatus) return product.priceStatus;
  if (product.priceHalalas <= 0) return "UNAVAILABLE";
  return product.sourceUrl ? "VERIFIED" : "UNVERIFIED";
}

export function isProductPurchasable(
  product: Pick<Product, "stock" | "priceHalalas" | "priceStatus">,
): boolean {
  return (
    product.stock !== "OUT_OF_STOCK" &&
    product.priceStatus !== "UNAVAILABLE" &&
    product.priceHalalas > 0
  );
}

export function productDiscount(product: Pick<Product, "priceHalalas" | "originalPriceHalalas" | "priceStatus">) {
  const { priceHalalas, originalPriceHalalas } = product;
  if (
    originalPriceHalalas === undefined ||
    !Number.isFinite(originalPriceHalalas) ||
    !Number.isFinite(priceHalalas) ||
    priceHalalas <= 0 ||
    product.priceStatus === "UNAVAILABLE" ||
    originalPriceHalalas <= priceHalalas
  ) return null;

  return {
    originalPriceHalalas,
    discountPercent: Math.floor((100 * (originalPriceHalalas - priceHalalas)) / originalPriceHalalas),
  };
}
