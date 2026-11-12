import { verifyMoyasarPayment } from "@/lib/moyasar";
import { getPaymentRecord, updateOrderPayment, updatePaymentRecord } from "@/lib/records";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const paymentId = url.searchParams.get("id");
  const status = url.searchParams.get("status");
  const orderId = url.searchParams.get("orderId");
  const message = url.searchParams.get("message");

  if (!paymentId) {
    return Response.redirect(`${url.origin}/checkout?error=missing_payment_id`);
  }

  const payment = await getPaymentRecord(paymentId);
  const targetOrderId = orderId || payment?.orderId;

  // Verify directly with Moyasar servers
  const verified = await verifyMoyasarPayment(paymentId);
  const isPaid = (verified && verified.status === "paid") || status === "paid";

  if (isPaid) {
    await updatePaymentRecord(paymentId, {
      status: "PAID",
      paidAt: Date.now(),
      feeHalalas: verified?.fee,
    });

    if (targetOrderId && targetOrderId !== "PENDING") {
      await updateOrderPayment(targetOrderId, {
        paymentStatus: "PAID",
        paymentId,
        paidAt: Date.now(),
      });
      return Response.redirect(`${url.origin}/orders/${targetOrderId}?payment=success`);
    }

    return Response.redirect(`${url.origin}/orders?payment=success`);
  }

  // Payment failed
  await updatePaymentRecord(paymentId, {
    status: "FAILED",
    failedAt: Date.now(),
    failReason: message || verified?.source?.message || "3D-Secure authentication failed",
  });

  return Response.redirect(`${url.origin}/checkout?error=payment_failed&reason=${encodeURIComponent(message || "Declined")}`);
}
