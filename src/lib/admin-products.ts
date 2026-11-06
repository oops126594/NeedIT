import { CATEGORY_IDS } from "@/lib/catalog";
import { z } from "zod";

export const productInputSchema = z.object({
  storeId: z.string().trim().min(1).max(80),
  categoryId: z.enum(CATEGORY_IDS),
  name: z.object({ en: z.string().trim().min(2).max(120), ar: z.string().trim().min(2).max(120) }),
  description: z.object({ en: z.string().trim().min(5).max(600), ar: z.string().trim().min(5).max(600) }),
  brand: z.object({ en: z.string().trim().min(2).max(80), ar: z.string().trim().min(2).max(80) }),
  priceHalalas: z.number().int().min(50).max(10_000_000),
  stock: z.enum(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"]),
  keywords: z.array(z.string().trim().min(1).max(60)).max(30),
}).strict();
