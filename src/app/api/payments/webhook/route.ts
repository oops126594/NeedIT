// Retired online payment endpoint; retained as a safe response for old links/events.
export async function POST() {
  return Response.json({ error: "online_payments_disabled", paymentMethod: "COD" }, { status: 410 });
}
