import { CATEGORY_IDS } from "@/lib/catalog";
import { z } from "zod";

const validImageUrl = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("/products/") ||
      val.startsWith("/api/uploads/product-image/") ||
      val.startsWith("https://"),
    "Must be a valid HTTPS URL or uploaded product image path",
  );

export const productInputSchema = z.object({
  storeId: z.string().trim().min(1).max(80),
  categoryId: z.enum(CATEGORY_IDS),
  name: z.object({ en: z.string().trim().min(2).max(160), ar: z.string().trim().min(2).max(160) }),
  description: z.object({ en: z.string().trim().min(5).max(800), ar: z.string().trim().min(5).max(800) }),
  brand: z.object({ en: z.string().trim().min(2).max(80), ar: z.string().trim().min(2).max(80) }),
  priceHalalas: z.number().int().min(0).max(10_000_000),
  originalPriceHalalas: z.number().int().min(50).max(10_000_000).optional(),
  imageUrl: validImageUrl.optional(),
  stock: z.enum(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"]),
  keywords: z.array(z.string().trim().min(1).max(60)).max(30),
  sku: z.string().trim().max(80).optional(),
  variant: z.object({ en: z.string().trim().max(120), ar: z.string().trim().max(120) }).optional(),
  sourceUrl: z.string().trim().url().max(500).optional().or(z.literal("")),
  priceStatus: z.enum(["VERIFIED", "UNVERIFIED", "UNAVAILABLE"]).optional(),
}).strict().refine(
  (val) => val.priceStatus === "UNAVAILABLE" || val.priceHalalas >= 50,
  { message: "Price must be at least 0.50 SAR unless marked unavailable", path: ["priceHalalas"] },
);
