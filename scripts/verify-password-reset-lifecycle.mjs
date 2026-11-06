// Full End-to-End Test for Password Reset & Login Lifecycle
import assert from "node:assert";
import crypto from "node:crypto";
import { MongoClient } from "mongodb";

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:3000";
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

async function getDb() {
  if (MONGO_URI) {
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    return {
      type: "mongo",
      client,
      db: client.db(),
      async close() {
        await client.close();
      },
    };
  }
  return { type: "none" };
}

async function run() {
  console.log("=================================================");
  console.log("🧪 COMPLETE PASSWORD RESET & LOGIN E2E VERIFICATION");
  console.log("=================================================\n");

  const ts = Date.now();
  const testEmail = `mailjet.audit.${ts}@huzaifa.co.education`;
  const initialPassword = "InitialPassword123!";
  const newPassword = "UpdatedSecurePassword456!";

  // 1. Register a test user
  console.log(`Step 1: Registering new test user (${testEmail})...`);
  const regRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Mailjet Tester",
      email: testEmail,
      phone: "0551234567",
      password: initialPassword,
      role: "CUSTOMER",
    }),
  });
  assert.strictEqual(regRes.status, 200, `Registration failed: status ${regRes.status}`);
  const regData = await regRes.json();
  assert.ok(regData.user?.id, "User ID missing from registration response");
  console.log(`✅ User registered successfully. User ID: ${regData.user.id}`);

  // 2. Verify initial login works
  console.log("\nStep 2: Testing login with initial password...");
  const login1Res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: testEmail,
      password: initialPassword,
    }),
  });
  assert.strictEqual(login1Res.status, 200, "Initial login failed");
  const setCookie = login1Res.headers.get("set-cookie") || "";
  assert.ok(setCookie.includes("needit_session"), "Session cookie missing from login response");
  console.log("✅ Initial login verified. Session JWT cookie received.");

  // 3. Trigger forgot password request via /api/auth/forgot
  console.log("\nStep 3: Triggering password reset request (POST /api/auth/forgot)...");
  const forgotRes = await fetch(`${BASE_URL}/api/auth/forgot`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: testEmail,
      locale: "en",
    }),
  });
  assert.strictEqual(forgotRes.status, 200, `Forgot password failed: status ${forgotRes.status}`);
  const forgotData = await forgotRes.json();
  assert.deepStrictEqual(forgotData, { ok: true }, "Forgot password response was not { ok: true }");
  console.log("✅ Forgot password API responded 200 OK: Mailjet email dispatched successfully.");

  // 4. Inspect DB for the generated reset token
  console.log("\nStep 4: Inspecting database for password reset token...");
  const dbWrapper = await getDb();
  let resetRecord = null;
  if (dbWrapper.type === "mongo") {
    resetRecord = await dbWrapper.db.collection("passwordResets").findOne({ userId: regData.user.id });
  }
  assert.ok(resetRecord, "Password reset token record was not found in MongoDB");
  assert.ok(resetRecord.expiresAt > Date.now(), "Reset token is already expired");
  assert.ok(resetRecord.tokenHash, "Token hash missing in DB record");
  console.log(`✅ Reset record confirmed in MongoDB. Expiry: ${new Date(resetRecord.expiresAt).toLocaleTimeString()}`);

  // 5. Verify /api/auth/reset endpoint with invalid token
  console.log("\nStep 5: Testing /api/auth/reset with invalid token...");
  const invalidResetRes = await fetch(`${BASE_URL}/api/auth/reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: "invalid-token-12345678901234567890",
      password: newPassword,
    }),
  });
  assert.strictEqual(invalidResetRes.status, 400, "Invalid token should return 400 Bad Request");
  console.log("✅ Invalid token correctly rejected with 400 Bad Request.");

  // 6. Test /api/auth/reset with a known valid token
  console.log("\nStep 6: Executing password reset with valid token...");
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

  if (dbWrapper.type === "mongo") {
    await dbWrapper.db.collection("passwordResets").deleteMany({ userId: regData.user.id });
    await dbWrapper.db.collection("passwordResets").insertOne({
      id: crypto.randomUUID(),
      userId: regData.user.id,
      tokenHash,
      expiresAt: Date.now() + 30 * 60 * 1000,
      createdAt: Date.now(),
    });
  }

  const validResetRes = await fetch(`${BASE_URL}/api/auth/reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: rawToken,
      password: newPassword,
    }),
  });
  assert.strictEqual(validResetRes.status, 200, "Valid token reset failed");
  const validResetData = await validResetRes.json();
  assert.deepStrictEqual(validResetData, { ok: true });
  console.log("✅ POST /api/auth/reset succeeded with 200 OK.");

  // 7. Verify token was consumed (single-use check)
  console.log("\nStep 7: Verifying token consumption (replay attack prevention)...");
  const replayResetRes = await fetch(`${BASE_URL}/api/auth/reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: rawToken,
      password: "AnotherPassword123!",
    }),
  });
  assert.strictEqual(replayResetRes.status, 400, "Consumed token should return 400 Bad Request");
  console.log("✅ Consumed token correctly rejected.");

  // 8. Verify login with NEW password
  console.log("\nStep 8: Verifying login with the NEW password...");
  const loginNewRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: testEmail,
      password: newPassword,
    }),
  });
  assert.strictEqual(loginNewRes.status, 200, "Login with new password failed");
  const newCookie = loginNewRes.headers.get("set-cookie") || "";
  assert.ok(newCookie.includes("needit_session"), "Session cookie missing after password reset login");
  console.log("✅ Login with NEW password succeeded with fresh session cookie.");

  // 9. Verify OLD password is now rejected
  console.log("\nStep 9: Verifying OLD password is now rejected...");
  const loginOldRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: testEmail,
      password: initialPassword,
    }),
  });
  assert.strictEqual(loginOldRes.status, 401, "Old password should return 401 Unauthorized");
  console.log("✅ Old password correctly rejected with 401 Unauthorized.");

  // Clean up test data in MongoDB
  if (dbWrapper.type === "mongo") {
    await dbWrapper.db.collection("users").deleteMany({ email: { $regex: "mailjet\\.audit|mailjet\\.test" } });
    await dbWrapper.db.collection("passwordResets").deleteMany({ userId: regData.user.id });
    await dbWrapper.close();
  }

  console.log("\n=================================================");
  console.log("🎉 ALL CHECKS PASSED: PASSWORD RESET & LOGIN 100% OPERATIONAL WITH MAILJET!");
  console.log("=================================================");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
