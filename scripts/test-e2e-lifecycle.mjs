import assert from "node:assert";

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

console.log(`\n=======================================================`);
console.log(`🚀 RUNNING FULL END-TO-END LIFECYCLE TEST SUITE`);
console.log(`Target: ${BASE_URL}`);
console.log(`=======================================================\n`);

function extractCookies(response) {
  const headers = response.headers.getSetCookie
    ? response.headers.getSetCookie()
    : [response.headers.get("set-cookie")].filter(Boolean);
  return headers.map((h) => h.split(";")[0]).join("; ");
}

let testPassed = 0;
let testFailed = 0;

async function step(name, fn) {
  try {
    process.stdout.write(`⏳ Testing: ${name}... `);
    await fn();
    console.log(`✅ PASSED`);
    testPassed++;
  } catch (err) {
    console.log(`❌ FAILED: ${err.message}`);
    testFailed++;
  }
}

async function run() {
  const timestamp = Date.now();
  const customerEmail = `customer_${timestamp}@test.com`;
  const courierEmail = `courier_${timestamp}@test.com`;
  const password = "Password123!";

  let customerCookie = "";
  let courierCookie = "";
  let adminCookie = "";
  let order1Id = "";
  let order2Id = "";

  // --- 1. CUSTOMER SIGNUP & LOGIN ---
  await step("1.1 Customer Registration (/api/auth/register)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Customer",
        email: customerEmail,
        phone: "0501234567",
        password,
        role: "CUSTOMER",
      }),
    });
    assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}`);
    const data = await res.json();
    assert.strictEqual(data.user.role, "CUSTOMER");
    customerCookie = extractCookies(res);
    assert.ok(customerCookie.includes("needit_session"), "Session cookie missing");
  });

  await step("1.2 Customer Login & Auth Me (/api/auth/me)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/me`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.user.email, customerEmail);
  });

  // --- 2. CUSTOMER CART & CHECKOUT ---
  await step("2.1 Customer Cart Operations (PUT /api/cart)", async () => {
    const res = await fetch(`${BASE_URL}/api/cart`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        lines: [{ productId: "tamr-sukari", quantity: 2 }],
      }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.ok, true);
  });

  await step("2.2 Customer Places Order #1 (POST /api/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        lines: [{ productId: "tamr-sukari", quantity: 2 }],
        address: {
          recipient: "Test Customer",
          phone: "0501234567",
          district: "Al Olaya",
          line: "King Fahd Road, Apt 4B",
          instructions: "Leave at front desk",
          lat: 24.7136,
          lng: 46.6753,
        },
        paymentMethod: "COD",
        tipHalalas: 500, // 5 SAR tip
        ecoDelivery: true,
        noPlastic: true,
        ecoPackaging: true,
      }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.order.id, "Order ID missing");
    assert.strictEqual(data.order.status, "PLACED");
    assert.strictEqual(data.order.tipHalalas, 500);
    assert.strictEqual(data.order.ecoDelivery, true);
    assert.ok(data.order.carbonSavedGrams >= 350, "Carbon savings should be recorded");
    order1Id = data.order.id;
  });

  // --- 3. CUSTOMER PAYMENT & ORDER CANCELLATION ---
  await step("3.0 Forged PAID order without paymentId is rejected (POST /api/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        lines: [{ productId: "bun-v60", quantity: 1 }],
        address: {
          recipient: "Test Customer",
          phone: "0501234567",
          district: "Al Malaz",
          line: "Salahuddin St",
          instructions: "",
        },
        paymentMethod: "CARD",
        paymentStatus: "PAID",
        cardLast4: "4242",
      }),
    });
    assert.strictEqual(res.status, 402, `Expected 402 for unverified card order, got ${res.status}`);
  });

  await step("3.1 Customer Pays via /api/payments & Places Order #2", async () => {
    const catRes = await fetch(`${BASE_URL}/api/catalog`);
    const catData = await catRes.json();
    const bun = catData.products.find((p) => p.id === "bun-v60");
    assert.ok(bun, "bun-v60 product missing from catalog");
    const totalHalalas = bun.priceHalalas + 800;

    const payRes = await fetch(`${BASE_URL}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        amountHalalas: totalHalalas,
        method: "CARD",
        description: "Test Card Order #2",
        card: {
          name: "Test Customer",
          number: "4111111111114242",
          month: "12",
          year: "28",
          cvc: "123",
        },
      }),
    });
    assert.strictEqual(payRes.status, 200, `Expected 200 from /api/payments, got ${payRes.status}`);
    const payData = await payRes.json();
    assert.strictEqual(payData.payment.status, "PAID");

    const res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        lines: [{ productId: "bun-v60", quantity: 1 }],
        address: {
          recipient: "Test Customer",
          phone: "0501234567",
          district: "Al Malaz",
          line: "Salahuddin St",
          instructions: "",
        },
        paymentMethod: "CARD",
        paymentId: payData.payment.id,
        cardLast4: "4242",
      }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.order.id, "Order 2 ID missing");
    assert.strictEqual(data.order.paymentStatus, "PAID");
    order2Id = data.order.id;
  });

  await step("3.2 Customer Cancels Order #2 (/api/orders/[id]/cancel)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${order2Id}/cancel`, {
      method: "POST",
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "CANCELLED");
  });

  // --- 4. PUBLIC ROLE ESCALATION BLOCKED & ADMIN COURIER ONBOARDING ---
  await step("4.0 Public COURIER registration blocked (POST /api/auth/register)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Unauthorized Courier",
        email: `blocked_${courierEmail}`,
        phone: "0559876543",
        password,
        role: "COURIER",
      }),
    });
    assert.strictEqual(res.status, 400, `Expected 400 when trying to self-register COURIER, got ${res.status}`);
  });

  await step("5.1 Admin Login (admin@needit.test)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin@needit.test",
        password: "Admin-needit-1",
      }),
    });
    assert.strictEqual(res.status, 200);
    adminCookie = extractCookies(res);
  });

  await step("4.1 Admin Onboards Courier (POST /api/admin/users) & Courier Logs In", async () => {
    const createRes = await fetch(`${BASE_URL}/api/admin/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: adminCookie },
      body: JSON.stringify({
        name: "Captain Mansour",
        email: courierEmail,
        phone: "0559876543",
        password,
        role: "COURIER",
      }),
    });
    assert.strictEqual(createRes.status, 201);
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: courierEmail, password }),
    });
    assert.strictEqual(loginRes.status, 200);
    const data = await loginRes.json();
    assert.strictEqual(data.user.role, "COURIER");
    courierCookie = extractCookies(loginRes);
  });

  await step("5.2 Store/Admin advances Order #1: PLACED -> ACCEPTED -> PREPARING -> READY_FOR_PICKUP", async () => {
    // 1: ACCEPTED
    let res = await fetch(`${BASE_URL}/api/admin/orders/${order1Id}`, {
      method: "POST",
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    let data = await res.json();
    assert.strictEqual(data.order.status, "ACCEPTED");

    // 2: PREPARING
    res = await fetch(`${BASE_URL}/api/admin/orders/${order1Id}`, {
      method: "POST",
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    data = await res.json();
    assert.strictEqual(data.order.status, "PREPARING");

    // 3: READY_FOR_PICKUP
    res = await fetch(`${BASE_URL}/api/admin/orders/${order1Id}`, {
      method: "POST",
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    data = await res.json();
    assert.strictEqual(data.order.status, "READY_FOR_PICKUP");
  });

  // --- 6. COURIER FULFILLMENT LIFECYCLE ---
  await step("6.1 Courier Views Open Available Jobs (/api/courier/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders`, {
      headers: { Cookie: courierCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    const hasOrder = data.open.some((job) => job.id === order1Id);
    assert.ok(hasOrder, `Order ${order1Id} should appear in open jobs`);
  });

  await step("6.2 Courier Claims Order #1 (action: 'claim' with E_SCOOTER vehicle)", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${order1Id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "claim", vehicle: "E_SCOOTER" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "COURIER_ASSIGNED");
    assert.strictEqual(data.order.courierName, "Captain Mansour");
    assert.strictEqual(data.order.courierVehicle, "E_SCOOTER");
  });

  await step("6.3 Courier Picks Up from Store (action: 'pickup')", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${order1Id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "pickup" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "PICKED_UP");
  });

  await step("6.4 Courier Live GPS Location Ping ({ lat, lng })", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${order1Id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ lat: 24.7145, lng: 46.6761 }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.courierLat, 24.7145);
    assert.strictEqual(data.order.courierLng, 46.6761);
  });

  await step("6.5 Customer Live Tracking Check (/api/orders/[id]/track)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${order1Id}/track`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, "PICKED_UP");
    assert.strictEqual(data.courierLat, 24.7145);
    assert.strictEqual(data.courierLng, 46.6761);
  });

  await step("6.6 Courier Departs for Customer (action: 'enroute')", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${order1Id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "enroute" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "OUT_FOR_DELIVERY");
  });

  await step("6.7 Courier Completes Delivery (action: 'deliver')", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${order1Id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "deliver" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "DELIVERED");
  });

  // --- 7. CUSTOMER RATING & RETURN / SUPPORT TICKET ---
  await step("7.1 Customer Submits 5-Star Rating (/api/orders/[id]/rate)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${order1Id}/rate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({ rating: 5 }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.rating, 5);
  });

  await step("7.2 Customer Submits Support / Return Ticket (/api/support)", async () => {
    const res = await fetch(`${BASE_URL}/api/support`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        orderId: order1Id,
        type: "damaged",
        message: "The packaging seal was slightly damaged on arrival, requesting return verification.",
      }),
    });
    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.ok(data.ticket.id, "Ticket ID should be returned");
    assert.strictEqual(data.ticket.type, "damaged");
    assert.strictEqual(data.ticket.status, "OPEN");
  });

  // --- 8. ADMIN OPERATIONS DASHBOARD VERIFICATION ---
  await step("8.1 Admin Dashboard Real-Time Data (/api/admin/dashboard)", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/dashboard`, {
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();

    // Verify order 1 is delivered
    const foundOrder1 = data.orders.find((o) => o.id === order1Id);
    assert.ok(foundOrder1, `Delivered Order ${order1Id} must be in admin orders`);
    assert.strictEqual(foundOrder1.status, "DELIVERED");
    assert.strictEqual(foundOrder1.rating, 5);
    assert.strictEqual(foundOrder1.courierName, "Captain Mansour");

    // Verify order 2 is cancelled
    const foundOrder2 = data.orders.find((o) => o.id === order2Id);
    assert.ok(foundOrder2, `Cancelled Order ${order2Id} must be in admin orders`);
    assert.strictEqual(foundOrder2.status, "CANCELLED");

    // Verify customer and courier are in customers list
    const foundCustomer = data.customers.find((c) => c.email === customerEmail);
    assert.ok(foundCustomer, "Customer must be listed in admin customers directory");

    // Verify support ticket is in tickets list
    assert.ok(Array.isArray(data.tickets), "Tickets list must be in dashboard payload");
    const foundTicket = data.tickets.find((t) => t.orderId === order1Id);
    assert.ok(foundTicket, "Customer support/return ticket must appear in admin dashboard");
    assert.strictEqual(foundTicket.type, "damaged");

    // Verify summary metrics
    assert.ok(data.summary.orders > 0, "Summary order count must be positive");
    assert.ok(data.billing.orderValueHalalas > 0, "GMV must be positive");
  });

  console.log(`\n=======================================================`);
  console.log(`📊 TEST RESULTS: ${testPassed} Passed, ${testFailed} Failed`);
  console.log(`=======================================================\n`);

  if (testFailed > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
