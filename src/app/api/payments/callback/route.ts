import { appOrigin } from "@/lib/mail";
import { isMoyasarConfigured, verifyMoyasarPayment } from "@/lib/moyasar";
import { getPaymentRecord, updateOrderPayment, updatePaymentRecord } from "@/lib/records";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = process.env.APP_URL?.trim() ? appOrigin() : url.origin;
  const paymentId = url.searchParams.get("id");
  const orderId = url.searchParams.get("orderId");
  const message = url.searchParams.get("message");

  if (!paymentId) {
    return Response.redirect(`${origin}/checkout?error=missing_payment_id`);
  }

  const payment = await getPaymentRecord(paymentId);
  const targetOrderId = orderId || payment?.orderId;

  // Always verify payment status directly via Moyasar REST API (never trust ?status=paid query params)
  const verified = await verifyMoyasarPayment(payment?.moyasarId || paymentId);
  const moyasarLive = isMoyasarConfigured();
  const isPaid = moyasarLive
    ? Boolean(
        verified &&
          verified.status === "paid" &&
          verified.currency?.toUpperCase() === "SAR" &&
          (!payment || verified.amount === payment.amountHalalas),
      )
    : Boolean(payment && payment.gateway === "MOCK" && verified?.status === "paid");

  if (isPaid) {
    await updatePaymentRecord(paymentId, {
      status: "PAID",
      paidAt: Date.now(),
      feeHalalas: verified?.fee,
    });

    if (targetOrderId && targetOrderId !== "PENDING" && targetOrderId !== "CLAIMING") {
      await updateOrderPayment(targetOrderId, {
        paymentStatus: "PAID",
        paymentId,
        paidAt: Date.now(),
      });
      return Response.redirect(`${origin}/orders/${targetOrderId}?payment=success`);
    }

    return Response.redirect(`${origin}/checkout?paymentId=${encodeURIComponent(paymentId)}&payment=verified`);
  }

  await updatePaymentRecord(paymentId, {
    status: "FAILED",
    failedAt: Date.now(),
    failReason: message || verified?.source?.message || "3D-Secure authentication failed",
  });

  return Response.redirect(
    `${origin}/checkout?error=payment_failed&reason=${encodeURIComponent(message || "Declined")}`,
  );
}
