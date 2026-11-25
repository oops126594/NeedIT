import { isMoyasarConfigured, verifyMoyasarPayment } from "@/lib/moyasar";
import { getPaymentRecord, updateOrderPayment, updatePaymentRecord } from "@/lib/records";
import { timingSafeEqual } from "node:crypto";

function secretsMatch(provided: string | null | undefined, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Moyasar server-to-server webhook endpoint for asynchronous 3DS, refund, and failure reconciliation.
 * Set MOYASAR_WEBHOOK_SECRET in your environment and configure the same secret token in Moyasar Dashboard.
 */
export async function POST(request: Request) {
  const configuredSecret = process.env.MOYASAR_WEBHOOK_SECRET?.trim();
  if (isMoyasarConfigured() && !configuredSecret) {
    return Response.json({ error: "webhook_not_configured" }, { status: 503 });
  }

  const payload = (await request.json().catch(() => null)) as {
    secret_token?: string;
    type?: string;
    data?: { id?: string; status?: string };
  } | null;

  if (!payload) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  if (configuredSecret) {
    const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
    const headerToken = request.headers.get("x-moyasar-secret")?.trim() || bearer;
    const valid =
      secretsMatch(payload.secret_token, configuredSecret) ||
      secretsMatch(headerToken, configuredSecret);
    if (!valid) {
      return Response.json({ error: "unauthorized" }, { status: 401 });
    }
  }

  const moyasarId = payload.data?.id;
  if (!moyasarId) {
    return Response.json({ ok: true });
  }

  const verified = await verifyMoyasarPayment(moyasarId);
  const existing = await getPaymentRecord(moyasarId);
  if (!verified || !existing) {
    return Response.json({ ok: true });
  }

  if (
    verified.status === "paid" &&
    verified.currency?.toUpperCase() === "SAR" &&
    (!isMoyasarConfigured() || verified.amount === existing.amountHalalas)
  ) {
    await updatePaymentRecord(existing.id, {
      status: "PAID",
      paidAt: Date.now(),
      feeHalalas: verified.fee,
    });
    if (existing.orderId && existing.orderId !== "PENDING" && existing.orderId !== "CLAIMING") {
      await updateOrderPayment(existing.orderId, {
        paymentStatus: "PAID",
        paymentId: existing.id,
        paidAt: Date.now(),
      });
    }
  } else if (verified.status === "failed") {
    await updatePaymentRecord(existing.id, {
      status: "FAILED",
      failedAt: Date.now(),
      failReason: verified.source?.message || "Payment failed",
    });
  } else if (verified.status === "refunded") {
    await updatePaymentRecord(existing.id, { status: "REFUNDED" });
    if (existing.orderId && existing.orderId !== "PENDING" && existing.orderId !== "CLAIMING") {
      await updateOrderPayment(existing.orderId, {
        paymentStatus: "REFUNDED",
        paymentId: existing.id,
      });
    }
  }

  return Response.json({ ok: true });
}
