import assert from "node:assert";

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

async function run() {
  console.log("=== Testing Saudi Arabia Payment Gateway (Moyasar + Mada) ===\n");

  // 1. Register test user
  const email = `test.payment.${Date.now()}@needit.test`;
  const regRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Sami Al-Otaibi",
      email,
      phone: "0559988776",
      password: "Saudi-Password-123",
    }),
  });
  const cookie = regRes.headers.get("set-cookie");
  assert.ok(regRes.ok, "Registration must succeed");
  console.log("1. Customer authenticated for payments ✅");

  // 2. Test Mada Card Charge (458838... Al Rajhi Bank BIN)
  console.log("2. Charging Saudi Mada card (458838...)...");
  const madaRes = await fetch(`${BASE_URL}/api/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookie || "",
    },
    body: JSON.stringify({
      amountHalalas: 7500, // 75.00 SAR
      method: "MADA",
      description: "NeedIT Riyadh Mada Order",
      card: {
        name: "Sami Al-Otaibi",
        number: "4588 3800 0000 0001",
        month: "12",
        year: "28",
        cvc: "123",
      },
    }),
  });
  const madaData = await madaRes.json();
  assert.ok(madaRes.ok, `Mada charge failed: ${JSON.stringify(madaData)}`);
  assert.strictEqual(madaData.ok, true);
  assert.strictEqual(madaData.payment.cardBrand, "mada");
  assert.strictEqual(madaData.payment.status, "PAID");
  console.log(`  ✓ Mada payment successful! ID: ${madaData.payment.id}`);
  console.log(`  ✓ Card Brand: ${madaData.payment.cardBrand.toUpperCase()} (SAMA Interchange Fee: ${madaData.payment.feeHalalas} halalas)`);

  // 3. Test Apple Pay Web Charge
  console.log("\n3. Charging via Apple Pay...");
  const appleRes = await fetch(`${BASE_URL}/api/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookie || "",
    },
    body: JSON.stringify({
      amountHalalas: 12000, // 120.00 SAR
      method: "APPLE_PAY",
      description: "NeedIT Apple Pay Order",
      applePayToken: "simulated_apple_pay_device_token",
    }),
  });
  const appleData = await appleRes.json();
  assert.ok(appleRes.ok, "Apple Pay charge must succeed");
  assert.strictEqual(appleData.payment.cardBrand, "applepay");
  assert.strictEqual(appleData.payment.status, "PAID");
  console.log(`  ✓ Apple Pay approved! ID: ${appleData.payment.id}`);

  // 4. Test STC Pay Wallet Charge
  console.log("\n4. Charging via STC Pay...");
  const stcRes = await fetch(`${BASE_URL}/api/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookie || "",
    },
    body: JSON.stringify({
      amountHalalas: 5000, // 50.00 SAR
      method: "STC_PAY",
      description: "NeedIT STC Pay Order",
      stcPayMobile: "0559988776",
    }),
  });
  const stcData = await stcRes.json();
  assert.ok(stcRes.ok, "STC Pay charge must succeed");
  assert.strictEqual(stcData.payment.cardBrand, "stcpay");
  console.log(`  ✓ STC Pay approved! ID: ${stcData.payment.id}`);

  // 5. Test Payment Verification by ID
  console.log("\n5. Verifying payment status from database (/api/payments/:id)...");
  const verifyRes = await fetch(`${BASE_URL}/api/payments/${madaData.payment.id}`, {
    headers: { Cookie: cookie || "" },
  });
  const verifyData = await verifyRes.json();
  assert.ok(verifyRes.ok, "Payment verification must succeed");
  assert.strictEqual(verifyData.payment.id, madaData.payment.id);
  assert.strictEqual(verifyData.payment.status, "PAID");
  console.log(`  ✓ Database verified payment record: ${verifyData.payment.id} is confirmed PAID`);

  // 6. Test Listing User Payments
  console.log("\n6. Listing customer payment history (/api/payments)...");
  const listRes = await fetch(`${BASE_URL}/api/payments`, {
    headers: { Cookie: cookie || "" },
  });
  const listData = await listRes.json();
  assert.ok(listRes.ok, "Listing payments must succeed");
  assert.ok(listData.payments.length >= 3, "Customer should have at least 3 payments stored");
  console.log(`  ✓ Successfully retrieved ${listData.payments.length} stored payments for customer.`);

  console.log("\n=== ALL SAUDI PAYMENT GATEWAY TESTS PASSED FLAWLESSLY! ===\n");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
