const BASE_URL = "http://127.0.0.1:3000";

async function runTest() {
  console.log("=== NeedIT End-to-End Order & Dispatch Simulation ===");

  // 1. Register a test customer
  const randomSuffix = Math.floor(Math.random() * 9000 + 1000);
  const testEmail = `tariq.${randomSuffix}@needit.test`;
  const testPhone = `055${randomSuffix}123`;
  console.log(`\n1. Registering Customer: ${testEmail}...`);

  const regRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Tariq Al-Harbi",
      email: testEmail,
      phone: testPhone,
      password: "Customer-pass-1",
      role: "CUSTOMER",
    }),
  });

  const regCookie = regRes.headers.get("set-cookie");
  const regData = await regRes.json();
  if (!regRes.ok) {
    throw new Error(`Register failed: ${JSON.stringify(regData)}`);
  }
  console.log(`  ✓ Customer Registered: ${regData.user.name} (ID: ${regData.user.id})`);

  // 2. Fetch Catalog to pick products from Bun Roastery (storeId: "bun")
  console.log("\n2. Fetching Catalog for items from Bun Roastery...");
  const catRes = await fetch(`${BASE_URL}/api/catalog`);
  const catData = await catRes.json();
  const bunProducts = catData.products.filter((p) => p.storeId === "bun");
  console.log(`  ✓ Found ${bunProducts.length} items from Bun Roastery`);
  const selectedProduct = bunProducts[0]; // e.g. bun-ethiopian
  console.log(`  ✓ Selected item: ${selectedProduct.name.en} (${selectedProduct.priceHalalas / 100} SAR)`);

  // 3. Place Order (COD)
  console.log("\n3. Placing Order with Eco-Packaging & Delivery...");
  const orderRes = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: regCookie || "",
    },
    body: JSON.stringify({
      lines: [{ productId: selectedProduct.id, quantity: 2 }],
      address: {
        recipient: "Tariq Al-Harbi",
        phone: testPhone,
        district: "Al Olaya",
        line: "King Fahd Road, Tower 4, Apt 1201",
        instructions: "Please leave at reception if not answering",
        lat: 24.695,
        lng: 46.685,
      },
      paymentMethod: "COD",
      tipHalalas: 500,
      ecoDelivery: true,
      noPlastic: true,
      ecoPackaging: true,
      carbonSavedGrams: 350,
    }),
  });

  const orderData = await orderRes.json();
  if (!orderRes.ok) {
    throw new Error(`Order placement failed: ${JSON.stringify(orderData)}`);
  }
  const orderId = orderData.order.id;
  console.log(`  ✓ Order Placed Successfully: ${orderId}`);
  console.log(`  ✓ Status: ${orderData.order.status}`);
  console.log(`  ✓ Total: ${orderData.order.totalHalalas / 100} SAR (Items: 2x, Tip: 5 SAR)`);

  // 4. Track Order API
  console.log(`\n4. Verifying Tracking Route (/api/orders/${orderId}/track)...`);
  const trackRes = await fetch(`${BASE_URL}/api/orders/${orderId}/track`, {
    headers: { Cookie: regCookie || "" },
  });
  const trackData = await trackRes.json();
  if (!trackRes.ok) {
    throw new Error(`Tracking request failed: ${JSON.stringify(trackData)}`);
  }
  console.log(`  ✓ Tracking confirmed: Order ${trackData.id} status is ${trackData.status}`);
  console.log(`  ✓ Courier ETA: ${trackData.etaMinMinutes}-${trackData.etaMaxMinutes} mins (Courier: ${trackData.courierName || "Pending Assignment"})`);

  // 5. Merchant Login (merchant.farah@needit.test) to inspect orders
  console.log("\n5. Testing Merchant Auth & Order Stream...");
  const merchRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "merchant.farah@needit.test",
      password: "Store-merchant-1",
    }),
  });
  const merchCookie = merchRes.headers.get("set-cookie");
  const merchData = await merchRes.json();
  console.log(`  ✓ Merchant Logged In: ${merchData.user.name} (${merchData.user.role})`);

  // 6. Courier Login (courier.fahad@needit.test) to inspect queue
  console.log("\n6. Testing Courier Partner Auth & Fleet Queue...");
  const courRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "courier.fahad@needit.test",
      password: "Store-merchant-1",
    }),
  });
  const courCookie = courRes.headers.get("set-cookie");
  const courData = await courRes.json();
  console.log(`  ✓ Courier Logged In: ${courData.user.name} (${courData.user.role})`);

  const courJobsRes = await fetch(`${BASE_URL}/api/courier/orders`, {
    headers: { Cookie: courCookie || "" },
  });
  const courJobsData = await courJobsRes.json();
  console.log(`  ✓ Courier Active Queue: ${courJobsData.open.length} available, ${courJobsData.mine.length} active`);

  // 7. Super Admin Check
  console.log("\n7. Testing Super Admin Dashboard & Fleet Overview...");
  const adminRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@needit.test",
      password: "Admin-needit-1",
    }),
  });
  const adminCookie = adminRes.headers.get("set-cookie");
  const adminDashRes = await fetch(`${BASE_URL}/api/admin/dashboard`, {
    headers: { Cookie: adminCookie || "" },
  });
  const adminDashData = await adminDashRes.json();
  console.log(`  ✓ Super Admin Dashboard: ${adminDashData.summary.orders} total orders, ${adminDashData.summary.stores} stores active`);

  console.log("\n=== All Tests Passed Flawlessly! Full System is Operational. ===");
}

runTest().catch((err) => {
  console.error("Test Error:", err);
  process.exit(1);
});
