import { summarizeCod } from "@/lib/payments";
import { currentUser } from "@/lib/current-user";
import { listAllServiceRequests, listAllUsers, listCustomers, listOrders, listSupportTickets, readCatalog } from "@/lib/records";

function cost(name: string, fallback: number) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value >= 0 ? Math.round(value) : fallback;
}

export async function GET() {
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") return Response.json({ error: "forbidden" }, { status: 403 });
  const [orders, services, customers, allUsers, catalog, tickets] = await Promise.all([
    listOrders({}), listAllServiceRequests(), listCustomers(), listAllUsers(), readCatalog(), listSupportTickets(),
  ]);
  const terminal = new Set(["DELIVERED", "CANCELLED", "REJECTED", "FAILED"]);
  const serviceTerminal = new Set(["COMPLETED", "CANCELLED"]);
  const costs = {
    infrastructure: cost("MONTHLY_INFRA_COST_HALALAS", 45000),
    maps: cost("MONTHLY_MAPS_COST_HALALAS", 15000),
    messaging: cost("MONTHLY_MESSAGING_COST_HALALAS", 10000),
    operations: cost("MONTHLY_OPERATIONS_COST_HALALAS", 30000),
  };
  const estimatedMonthlyCostHalalas = Object.values(costs).reduce((sum, value) => sum + value, 0);
  const orderValueHalalas = orders.reduce((sum, order) => sum + order.totalHalalas, 0);
  const serviceValueHalalas = services.reduce((sum, request) => sum + request.estimatedTotalHalalas, 0);
  const deliveryFeesHalalas = orders.reduce((sum, order) => sum + order.deliveryFeeHalalas, 0);
  const serviceFeesHalalas = services.reduce((sum, request) => sum + request.serviceFeeHalalas, 0);
  return Response.json({
    orders,
    services,
    customers,
    users: allUsers,
    stores: catalog.stores.map((store) => ({ id: store.id, name: store.name })),
    tickets,
    summary: {
      orders: orders.length,
      openOrders: orders.filter((order) => !terminal.has(order.status)).length,
      services: services.length,
      openServices: services.filter((request) => !serviceTerminal.has(request.status)).length,
      customers: customers.length,
      totalUsers: allUsers.length,
      couriers: allUsers.filter((u) => u.role === "COURIER").length,
      merchants: allUsers.filter((u) => u.role === "MERCHANT").length,
      tickets: tickets.length,
      openTickets: tickets.filter((t) => t.status === "OPEN" || t.status === "INVESTIGATING").length,
      stores: catalog.stores.length,
      products: catalog.products.length,
    },
    billing: { ...summarizeCod(orders), orderValueHalalas, serviceValueHalalas, deliveryFeesHalalas, serviceFeesHalalas },
    costs: { ...costs, estimatedMonthlyCostHalalas },
  });
}
