import { currentUser } from "@/lib/current-user";
import { verifyMoyasarPayment } from "@/lib/moyasar";
import { getPaymentRecord, updatePaymentRecord } from "@/lib/records";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "auth" }, { status: 401 });

  const { id } = await params;
  let payment = await getPaymentRecord(id);

  if (!payment) {
    return Response.json({ error: "not_found" }, { status: 404 });
  }

  // Ensure customer can only view their own payment (unless admin)
  if (user.role !== "ADMIN" && payment.customerId !== user.id) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  // If status is still PENDING, check live Moyasar API status
  if (payment.status === "PENDING" && payment.moyasarId) {
    const verified = await verifyMoyasarPayment(payment.moyasarId);
    if (verified && verified.status === "paid") {
      const updated = await updatePaymentRecord(payment.id, {
        status: "PAID",
        paidAt: Date.now(),
        feeHalalas: verified.fee,
      });
      if (updated) payment = updated;
    } else if (verified && verified.status === "failed") {
      const updated = await updatePaymentRecord(payment.id, {
        status: "FAILED",
        failedAt: Date.now(),
        failReason: verified.source?.message || "Bank declined transaction",
      });
      if (updated) payment = updated;
    }
  }

  return Response.json({ payment });
}
