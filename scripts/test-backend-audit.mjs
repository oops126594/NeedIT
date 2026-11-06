import assert from "node:assert";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";

let passed = 0;
let failed = 0;

async function check(name, fn) {
  process.stdout.write(`⏳ Probing: ${name}... `);
  try {
    await fn();
    console.log("✅ OK");
    passed++;
  } catch (err) {
    console.log(`❌ FAILED: ${err.message}`);
    failed++;
  }
}

function parseCookie(res) {
  const setCookie = res.headers.get("set-cookie");
  if (!setCookie) return "";
  return setCookie.split(";")[0];
}

async function run() {
  console.log("=======================================================");
  console.log(`🔍 PROBING 100% OF BACKEND APIS & SERVICES`);
  console.log(`Target: ${BASE_URL}`);
  console.log("=======================================================\n");

  let customerCookie = "";
  let merchantCookie = "";
  let adminCookie = "";
  let courierCookie = "";
  let testOrderId = "";
  let testServiceId = "";

  // 1. PUBLIC ENDPOINTS
  await check("1.1 Catalog API (GET /api/catalog)", async () => {
    const res = await fetch(`${BASE_URL}/api/catalog`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.products), "Products array missing");
    assert.ok(Array.isArray(data.stores), "Stores array missing");
    assert.ok(data.products.length > 0, "No products found");
  });

  await check("1.2 Web Push Public Key (GET /api/push/key)", async () => {
    const res = await fetch(`${BASE_URL}/api/push/key`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.publicKey === null || typeof data.publicKey === "string");
  });

  // 2. AUTHENTICATION & MULTI-ROLE SESSIONS
  const ts = Date.now();
  await check("2.1 Customer Registration (POST /api/auth/register)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: `Audit Customer ${ts}`,
        email: `audit.cust.${ts}@needit.test`,
        phone: "0509998877",
        password: "Customer-pass-1",
        role: "CUSTOMER",
      }),
    });
    assert.strictEqual(res.status, 200);
    customerCookie = parseCookie(res);
    assert.ok(customerCookie.includes("needit_session"), "Session cookie missing");
  });

  await check("2.2 Customer Session Self-Check (GET /api/auth/me)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/me`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.user.role, "CUSTOMER");
  });

  await check("2.3 Merchant Login (POST /api/auth/login)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "merchant.farah@needit.test",
        password: "Store-merchant-1",
      }),
    });
    assert.strictEqual(res.status, 200);
    merchantCookie = parseCookie(res);
    assert.ok(merchantCookie.includes("needit_session"));
  });

  await check("2.4 Admin Login (POST /api/auth/login)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "admin@needit.test",
        password: "Admin-needit-1",
      }),
    });
    assert.strictEqual(res.status, 200);
    adminCookie = parseCookie(res);
  });

  await check("2.5 Courier Login (POST /api/auth/login)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "courier.bayan@needit.test",
        password: "Store-merchant-1",
      }),
    });
    assert.strictEqual(res.status, 200);
    courierCookie = parseCookie(res);
  });

  // 3. CART LIFECYCLE
  await check("3.1 Customer Cart Read & Update (PUT & GET /api/cart)", async () => {
    const putRes = await fetch(`${BASE_URL}/api/cart`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        lines: [{ productId: "tamr-sukari", quantity: 2 }],
      }),
    });
    assert.strictEqual(putRes.status, 200);

    const getRes = await fetch(`${BASE_URL}/api/cart`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(getRes.status, 200);
    const data = await getRes.json();
    assert.ok(data.cart);
    assert.strictEqual(data.cart.lines.length, 1);
    assert.strictEqual(data.cart.lines[0].quantity, 2);
  });

  // 4. ORDER CREATION WITH ECO OPTIONS
  await check("4.1 Place Order with Eco-Batch & Zero-Plastic (POST /api/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        lines: [{ productId: "tamr-sukari", quantity: 2 }],
        address: {
          recipient: "Audit User",
          phone: "0509998877",
          district: "Al Olaya",
          line: "King Fahd Rd 10",
          instructions: "Ring bell",
          lat: 24.7136,
          lng: 46.6753,
        },
        paymentMethod: "COD",
        tipHalalas: 200,
        ecoDelivery: true,
        noPlastic: true,
        ecoPackaging: true,
      }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.order.id);
    assert.strictEqual(data.order.ecoDelivery, true);
    assert.ok(data.order.carbonSavedGrams > 0);
    testOrderId = data.order.id;
  });

  await check("4.2 Read Customer Orders (GET /api/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.orders.some((o) => o.id === testOrderId));
  });

  await check("4.3 Read Specific Order (GET /api/orders/[id])", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${testOrderId}`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.id, testOrderId);
  });

  await check("4.4 Customer Live Tracking (GET /api/orders/[id]/track)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${testOrderId}/track`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.status);
    assert.strictEqual(data.id, testOrderId);
  });

  // 5. MERCHANT FULFILLMENT
  await check("5.1 Merchant Store Orders (GET /api/merchant/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/merchant/orders`, {
      headers: { Cookie: merchantCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.orders));
  });

  // 6. ADMIN ORDER PROGRESSION
  await check("6.1 Admin Advances Order: PLACED -> READY_FOR_PICKUP (PATCH /api/admin/orders/[id])", async () => {
    // 3 steps: ACCEPTED, PREPARING, READY_FOR_PICKUP
    for (let i = 0; i < 3; i++) {
      const res = await fetch(`${BASE_URL}/api/admin/orders/${testOrderId}`, {
        method: "PATCH",
        headers: { Cookie: adminCookie },
      });
      assert.strictEqual(res.status, 200);
    }
  });

  // 7. COURIER CLAIM, GPS & DELIVERY
  await check("7.1 Courier Open Jobs (GET /api/courier/orders)", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders`, {
      headers: { Cookie: courierCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.open.some((j) => j.id === testOrderId), `Order ${testOrderId} not in open jobs`);
  });

  await check("7.2 Courier Claims Job with EV Vehicle (POST /api/courier/orders/[id])", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${testOrderId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "claim", vehicle: "E_SCOOTER" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "COURIER_ASSIGNED");
    assert.strictEqual(data.order.courierVehicle, "E_SCOOTER");
  });

  await check("7.3 Courier Pick Up (action: pickup)", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${testOrderId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "pickup" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "PICKED_UP");
  });

  await check("7.4 Courier GPS Ping Location Update ({ lat, lng })", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${testOrderId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ lat: 24.715, lng: 46.677 }),
    });
    assert.strictEqual(res.status, 200);
  });

  await check("7.5 Courier En Route (action: enroute)", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${testOrderId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "enroute" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "OUT_FOR_DELIVERY");
  });

  await check("7.6 Courier Deliver (action: deliver)", async () => {
    const res = await fetch(`${BASE_URL}/api/courier/orders/${testOrderId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: courierCookie },
      body: JSON.stringify({ action: "deliver" }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.status, "DELIVERED");
  });

  // 8. RATING & REVIEWS
  await check("8.1 Customer Submits 5-Star Rating (POST /api/orders/[id]/rate)", async () => {
    const res = await fetch(`${BASE_URL}/api/orders/${testOrderId}/rate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({ rating: 5 }),
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.order.rating, 5);
  });

  // 9. SUPPORT & RETURN DISPUTES
  await check("9.1 Customer Files Support/Return Ticket (POST /api/support)", async () => {
    const res = await fetch(`${BASE_URL}/api/support`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        orderId: testOrderId,
        type: "damaged",
        message: "Damaged box during transit, request refund",
      }),
    });
    assert.ok(res.status === 201 || res.status === 200, `Unexpected status: ${res.status}`);
    const data = await res.json();
    assert.ok(data.ticket.id);
  });

  await check("9.2 List Support Tickets (GET /api/support)", async () => {
    const res = await fetch(`${BASE_URL}/api/support`, {
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.tickets));
    assert.ok(data.tickets.some((t) => t.orderId === testOrderId));
  });

  // 10. ON-DEMAND SERVICES (HOME HELP & FUEL REFILL)
  await check("10.1 Customer Books Home Service (POST /api/services)", async () => {
    const res = await fetch(`${BASE_URL}/api/services`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: customerCookie },
      body: JSON.stringify({
        kind: "HOME_DELIVERY",
        subtype: "PARCEL",
        pickup: {
          label: "King Fahd Library, Riyadh",
          district: "Al Olaya",
          lat: 24.6881,
          lng: 46.6853,
        },
        dropoff: {
          label: "Apartment 4B, Salahuddin St",
          district: "Al Malaz",
          lat: 24.6642,
          lng: 46.7291,
        },
        recipientName: "Audit Recipient",
        recipientPhone: "0501234567",
        itemDescription: "Deliver boxed fragile electronic accessory",
      }),
    });
    assert.ok(res.status === 201 || res.status === 200, `Status: ${res.status}`);
    const data = await res.json();
    assert.ok(data.request.id);
    testServiceId = data.request.id;
  });

  await check("10.2 List Customer Services (GET /api/services)", async () => {
    const res = await fetch(`${BASE_URL}/api/services`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.requests.some((s) => s.id === testServiceId));
  });

  await check("10.3 Admin Advances Service Status (PATCH /api/admin/services/[id])", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/services/${testServiceId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Cookie: adminCookie },
      body: JSON.stringify({ status: "CONFIRMED" }),
    });
    assert.strictEqual(res.status, 200);
  });

  // 11. ADMIN DASHBOARD & ESG TELEMETRY
  await check("11.1 Admin Real-Time Operations & Metrics (GET /api/admin/dashboard)", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/dashboard`, {
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.summary.orders > 0);
    assert.ok(data.billing.orderValueHalalas > 0);
    assert.ok(Array.isArray(data.orders));
    assert.ok(Array.isArray(data.services));
    assert.ok(Array.isArray(data.customers));
  });

  await check("11.2 Admin Product Manager Catalog (GET /api/admin/products)", async () => {
    const res = await fetch(`${BASE_URL}/api/admin/products`, {
      headers: { Cookie: adminCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.products));
  });

  // 12. NOTIFICATIONS
  await check("12.1 Customer Notification Inbox (GET /api/notifications)", async () => {
    const res = await fetch(`${BASE_URL}/api/notifications`, {
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.notifications));
  });

  // 13. LOGOUT & SECURITY
  await check("13.1 Customer Logout & Session Termination (POST /api/auth/logout)", async () => {
    const res = await fetch(`${BASE_URL}/api/auth/logout`, {
      method: "POST",
      headers: { Cookie: customerCookie },
    });
    assert.strictEqual(res.status, 200);
  });

  console.log("\n=======================================================");
  console.log(`📊 AUDIT SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log("=======================================================");

  if (failed > 0) process.exit(1);
}

run().catch((err) => {
  console.error("FATAL ERROR IN AUDIT SCRIPT:", err);
  process.exit(1);
});
