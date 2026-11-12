import { currentUser } from "@/lib/current-user";
import { createSavedOrder, hideEmail, listOrders } from "@/lib/records";
import { isSaudiMobile } from "@/lib/validate";
import { z } from "zod";

const bodySchema = z.object({
  lines: z.array(z.object({ productId: z.string(), quantity: z.number().int().min(1).max(8) })).min(1),
  address: z.object({
    recipient: z.string().trim().min(2),
    phone: z.string().trim().refine(isSaudiMobile),
    district: z.string().trim().min(2),
    line: z.string().trim().min(4),
    instructions: z.string().trim().max(200),
    lat: z.number().gte(-90).lte(90).optional(),
    lng: z.number().gte(-180).lte(180).optional(),
  }),
  paymentMethod: z.enum(["COD", "CARD", "MADA", "APPLE_PAY", "STC_PAY"]),
  cardLast4: z.string().regex(/^\d{4}$/).optional(),
  paymentId: z.string().optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]).optional(),
  paymentCardBrand: z.enum(["mada", "visa", "mastercard", "applepay", "stcpay"]).optional(),
  tipHalalas: z.number().int().nonnegative().optional(),
  ecoDelivery: z.boolean().optional(),
  noPlastic: z.boolean().optional(),
  ecoPackaging: z.boolean().optional(),
  digitalReceiptOnly: z.boolean().optional(),
  carbonSavedGrams: z.number().int().nonnegative().optional(),
});

export async function GET() {
  const user = await currentUser();
  if (!user) return Response.json({ error: "auth" }, { status: 401 });
  const orders = await listOrders({ customerId: user.id });
  return Response.json({ orders: orders.map(hideEmail) });
}

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user || user.role !== "CUSTOMER") return Response.json({ error: "auth" }, { status: 401 });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });
  if (["CARD", "MADA"].includes(parsed.data.paymentMethod) && !parsed.data.cardLast4) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const result = await createSavedOrder({
    customer: user,
    lines: parsed.data.lines,
    address: parsed.data.address,
    paymentMethod: parsed.data.paymentMethod,
    paymentId: parsed.data.paymentId,
    paymentStatus: parsed.data.paymentStatus,
    paymentCardBrand: parsed.data.paymentCardBrand,
    cardLast4: parsed.data.cardLast4,
    tipHalalas: parsed.data.tipHalalas,
    ecoDelivery: parsed.data.ecoDelivery,
    noPlastic: parsed.data.noPlastic,
    ecoPackaging: parsed.data.ecoPackaging,
    digitalReceiptOnly: parsed.data.digitalReceiptOnly,
    carbonSavedGrams: parsed.data.carbonSavedGrams,
  });
  if (!result.ok) return Response.json({ error: result.reason }, { status: 409 });
  return Response.json({ order: hideEmail(result.order) });
}
