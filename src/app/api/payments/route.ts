import { currentUser } from "@/lib/current-user";
import {
  calculateMoyasarFee,
  detectCardBrand,
  isMoyasarConfigured,
  processMoyasarPayment,
} from "@/lib/moyasar";
import { checkRateLimit } from "@/lib/rate-limit";
import { createPaymentRecord, listPayments, updateOrderPayment } from "@/lib/records";
import type { PaymentRecord } from "@/lib/types";
import { randomUUID } from "crypto";
import { z } from "zod";

const chargeSchema = z.object({
  amountHalalas: z.number().int().positive(),
  orderId: z.string().optional(),
  method: z.enum(["MADA", "CARD", "APPLE_PAY", "STC_PAY", "COD"]),
  description: z.string().optional(),
  card: z
    .object({
      name: z.string().trim().min(2),
      number: z.string().trim().min(12).max(19),
      month: z.string().trim().min(1).max(2),
      year: z.string().trim().min(2).max(4),
      cvc: z.string().trim().min(3).max(4),
    })
    .optional(),
  applePayToken: z.string().optional(),
  stcPayMobile: z.string().optional(),
});

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "auth" }, { status: 401 });

  const url = new URL(request.url);
  const orderId = url.searchParams.get("orderId") || undefined;

  const payments = await listPayments({
    customerId: user.role === "ADMIN" ? undefined : user.id,
    orderId,
  });

  return Response.json({ payments });
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "payments:charge", 25, 5 * 60_000);
  if (limited) return limited;
  const user = await currentUser();
  if (!user || user.role !== "CUSTOMER") return Response.json({ error: "auth" }, { status: 401 });

  const parsed = chargeSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "invalid", details: parsed.error.issues }, { status: 400 });
  }

  const { amountHalalas, orderId, method, description, card, applePayToken, stcPayMobile } =
    parsed.data;

  // 1. Cash on Delivery (Immediate confirmation without gateway charge)
  if (method === "COD") {
    const paymentId = `cod_${randomUUID().slice(0, 12)}`;
    const codRecord: PaymentRecord = {
      id: paymentId,
      orderId: orderId || "PENDING",
      customerId: user.id,
      amountHalalas,
      currency: "SAR",
      status: "PENDING",
      gateway: "COD",
      method: "COD",
      createdAt: Date.now(),
      description: description || "Cash on Delivery",
    };
    await createPaymentRecord(codRecord);
    return Response.json({ ok: true, payment: codRecord });
  }

  // 2. Online Payment (Mada, Apple Pay, Visa/MC, STC Pay) via Moyasar
  const reqUrl = new URL(request.url);
  const callbackUrl = `${reqUrl.origin}/api/payments/callback?orderId=${orderId || ""}`;

  const brand = applePayToken
    ? "applepay"
    : stcPayMobile
      ? "stcpay"
      : card
        ? detectCardBrand(card.number)
        : "mada";

  const cardLast4 = card ? card.number.replace(/\D/g, "").slice(-4) : undefined;

  const chargeResult = await processMoyasarPayment({
    amountHalalas,
    orderId: orderId || "PENDING",
    description: description || `NeedIT Order ${orderId || ""}`,
    callbackUrl,
    card,
    applePayToken,
    stcPayMobile,
    ip: request.headers.get("x-forwarded-for") || "127.0.0.1",
  });

  const paymentId = chargeResult.payment?.id || `pay_${randomUUID().slice(0, 16)}`;
  const fee = chargeResult.payment?.fee ?? calculateMoyasarFee(amountHalalas, brand);

  const paymentRecord: PaymentRecord = {
    id: paymentId,
    orderId: orderId || "PENDING",
    customerId: user.id,
    amountHalalas,
    currency: "SAR",
    status: chargeResult.status,
    gateway: isMoyasarConfigured() ? "MOYASAR" : "MOCK",
    method,
    cardBrand: brand === "unknown" ? "mada" : brand,
    cardLast4,
    cardHolder: card?.name,
    feeHalalas: fee,
    transactionUrl: chargeResult.transactionUrl,
    moyasarId: chargeResult.payment?.id,
    description: description || "NeedIT Checkout",
    createdAt: Date.now(),
    paidAt: chargeResult.status === "PAID" ? Date.now() : undefined,
    failedAt: chargeResult.status === "FAILED" ? Date.now() : undefined,
    failReason: chargeResult.error,
  };

  // Persist record into Database
  await createPaymentRecord(paymentRecord);

  // If order is already created and payment succeeded, update order record
  if (orderId && chargeResult.status === "PAID") {
    await updateOrderPayment(orderId, {
      paymentStatus: "PAID",
      paymentId: paymentRecord.id,
      paymentMethod: method,
      paymentCardBrand: paymentRecord.cardBrand,
      cardLast4: paymentRecord.cardLast4,
      paidAt: paymentRecord.paidAt,
    });
  }

  if (!chargeResult.ok && chargeResult.status === "FAILED") {
    return Response.json(
      {
        ok: false,
        error: chargeResult.error || "Payment was not authorized by the issuing bank",
        payment: paymentRecord,
      },
      { status: 402 },
    );
  }

  return Response.json({
    ok: true,
    payment: paymentRecord,
    transactionUrl: chargeResult.transactionUrl,
  });
}
