import { currentUser } from "@/lib/current-user";
import { getPaymentRecord } from "@/lib/records";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await currentUser();
  if (!user) return Response.json({ error: "auth" }, { status: 401 });

  const { id } = await params;
  const payment = await getPaymentRecord(id);

  if (!payment) {
    return Response.json({ error: "not_found" }, { status: 404 });
  }

  // Ensure customer can only view their own payment (unless admin)
  if (user.role !== "ADMIN" && payment.customerId !== user.id) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  return Response.json({ payment });
}
