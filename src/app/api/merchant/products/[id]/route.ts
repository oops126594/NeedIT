import { currentUser } from "@/lib/current-user";
import { updateMerchantProduct } from "@/lib/records";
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

const bodySchema = z
  .object({
    stock: z.enum(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"]).optional(),
    imageUrl: z.union([validImageUrl, z.null()]).optional(),
    priceHalalas: z.number().int().min(0).max(10_000_000).optional(),
    originalPriceHalalas: z.union([z.number().int().min(50).max(10_000_000), z.null()]).optional(),
    sourceUrl: z.union([z.string().trim().url().max(500), z.literal(""), z.null()]).optional(),
    variant: z.union([z.object({ en: z.string().trim().max(120), ar: z.string().trim().max(120) }), z.null()]).optional(),
    priceStatus: z.enum(["VERIFIED", "UNVERIFIED", "UNAVAILABLE"]).optional(),
  })
  .strict()
  .refine(
    (data) =>
      data.stock !== undefined ||
      data.imageUrl !== undefined ||
      data.priceHalalas !== undefined ||
      data.originalPriceHalalas !== undefined ||
      data.sourceUrl !== undefined ||
      data.variant !== undefined ||
      data.priceStatus !== undefined,
    "At least one field is required",
  );

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await currentUser();
  if (!user || user.role !== "MERCHANT" || !user.storeId) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });
  const { id } = await context.params;
  const product = await updateMerchantProduct(user.storeId, id, parsed.data);
  if (!product) return Response.json({ error: "missing" }, { status: 404 });
  return Response.json({ product });
}
