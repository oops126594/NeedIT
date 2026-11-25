import { currentUser } from "@/lib/current-user";
import { checkRateLimit } from "@/lib/rate-limit";
import { listPayments } from "@/lib/records";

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

  return Response.json(
    {
      error: "online_payments_disabled",
      message: "Only Payment on Delivery (COD) is currently enabled.",
    },
    { status: 410 },
  );
}
