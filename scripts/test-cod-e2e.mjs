// Run after npm run build. Starts a LOCAL production server with isolated test data.
// Never targets a deployed site, loads real credentials, or sends email/payment requests.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID, randomBytes } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import webpush from "web-push";

const dataDir = await mkdtemp(path.join(os.tmpdir(), "needit-cod-e2e-"));
const listener = net.createServer();
listener.listen(0, "127.0.0.1");
await once(listener, "listening");
const port = listener.address().port;
await new Promise(resolve => listener.close(resolve));
const origin = `http://127.0.0.1:${port}`;
const password = `Fixture-${randomBytes(18).toString("hex")}`;
const vapid = webpush.generateVAPIDKeys();
const childEnv = {
  ...process.env, NODE_ENV: "production", MONGO_URI: "", AUTH_SECRET: randomBytes(32).toString("hex"),
  NEEDIT_DATA_DIR: dataDir, APP_URL: origin, DISABLE_PILOT_SEED: "false",
  PILOT_ADMIN_EMAIL: "admin@cod-test.example", PILOT_ADMIN_PASSWORD: password, PILOT_PASSWORD: password,
  PILOT_COURIER_BAYAN_EMAIL: "courier-a@cod-test.example", PILOT_COURIER_FAHAD_EMAIL: "courier-b@cod-test.example",
  MAIL_JET_API_KEY: "", MAIL_JET_API_SECRET: "", MAILJET_API_KEY: "", MAILJET_API_SECRET: "", MAILJET_SECRET_KEY: "",
  MAIL_FROM: "", SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "", NEXT_TELEMETRY_DISABLED: "1",
  VAPID_PUBLIC_KEY: vapid.publicKey, VAPID_PRIVATE_KEY: vapid.privateKey, VAPID_SUBJECT: "mailto:fixture@cod-test.example",
};
let server;
let output = "";
async function start() {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: process.cwd(), env: childEnv, windowsHide: true, stdio: ["ignore", "pipe", "pipe"],
  });
  server.stdout.on("data", chunk => { output = (output + chunk).slice(-4000); });
  server.stderr.on("data", chunk => { output = (output + chunk).slice(-4000); });
  let spawnError;
  server.on("error", error => { spawnError = error; });
  for (let attempt = 0; attempt < 120; attempt++) {
    if (spawnError) throw spawnError;
    if (server.exitCode !== null) throw Error(`Local test server exited: ${output}`);
    try { if ((await fetch(`${origin}/api/health`)).ok) return; } catch { /* wait for local startup */ }
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw Error(`Local test server did not start: ${output}`);
}
async function stop() {
  if (server && server.exitCode === null && !server.killed) {
    const exited = once(server, "exit"); server.kill(); await exited;
  }
}
async function request(url, { cookie, method = "GET", body, status = 200 } = {}) {
  const res = await fetch(origin + url, {
    method, headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json();
  assert.equal(res.status, status, `${method} ${url}: ${JSON.stringify(data)}`);
  return { data, cookie: res.headers.getSetCookie().map(value => value.split(";")[0]).join("; ") };
}
async function login(email) { return (await request("/api/auth/login", { method: "POST", body: { email, password } })).cookie; }
let checks = 0;
function passed(message) { checks++; console.log(`PASS ${checks}: ${message}`); }

try {
  await start();
  const catalog = (await request("/api/catalog")).data;
  const product = catalog.products.find(p => p.priceHalalas > 0 && p.priceStatus !== "UNAVAILABLE" && p.stock !== "OUT_OF_STOCK" && catalog.stores.some(s => s.id === p.storeId && s.isOpen));
  assert.ok(product, "A purchasable product from an open store is required");
  const customer = (await request("/api/auth/register", { method: "POST", body: {
    name: "COD Test Customer", email: "customer@cod-test.example", phone: "0501234567", password,
  } })).cookie;
  const stranger = (await request("/api/auth/register", { method: "POST", body: {
    name: "Other Customer", email: "other@cod-test.example", phone: "0501234568", password,
  } })).cookie;
  const admin = await login("admin@cod-test.example");
  const merchant = await login(`merchant.${product.storeId}@needit.test`);
  const courier = await login("courier-a@cod-test.example");
  const otherCourier = await login("courier-b@cod-test.example");
  passed("Real registration, signed sessions and four role logins against the isolated server");
  const payload = {
    lines: [{ productId: product.id, quantity: 1 }], paymentMethod: "COD", checkoutRequestId: randomUUID(),
    address: { recipient: "COD Test Customer", phone: "0501234567", district: "Al Olaya", line: "Test Street, Building 4", instructions: "", lat: 24.7136, lng: 46.6753 },
    paymentStatus: "PAID", paidAt: 1, totalHalalas: 1,
  };
  const created = await request("/api/orders", { cookie: customer, method: "POST", body: payload });
  const order = created.data.order, id = order.id;
  assert.equal(order.paymentMethod, "COD"); assert.equal(order.paymentStatus, "PENDING"); assert.equal(order.paidAt, undefined);
  assert.equal(order.totalHalalas, order.subtotalHalalas + order.deliveryFeeHalalas);
  passed("COD checkout needs no gateway and ignores forged paid status/total");
  const retries = await Promise.all(Array.from({ length: 4 }, () => request("/api/orders", { cookie: customer, method: "POST", body: payload })));
  assert.ok(retries.every(r => r.data.order.id === id));
  assert.equal((await request("/api/orders", { cookie: customer })).data.orders.length, 1);
  await request("/api/orders", { cookie: customer, method: "POST", body: { ...payload, tipHalalas: 100 }, status: 409 });
  passed("Concurrent checkout retries reuse one order; changed payload with reused ID is rejected");
  for (const paymentMethod of ["CARD", "BANK_TRANSFER"]) await request("/api/orders", { cookie: customer, method: "POST", body: { ...payload, paymentMethod }, status: 400 });
  await request("/api/payments", { cookie: customer, method: "POST", body: {}, status: 410 });
  await request("/api/payments/webhook", { method: "POST", body: { status: "paid" }, status: 410 });
  await request("/api/payments/callback?id=anything&status=paid", { status: 410 });
  passed("Bank transfers/online payments are disabled and retired endpoints cannot mark paid");
  const job = `/api/courier/orders/${id}`;
  const collect = { action: "collect", confirmed: true, amountHalalas: order.totalHalalas };
  for (const cookie of [undefined, customer, merchant, admin]) await request(job, { cookie, method: "POST", body: collect, status: 403 });
  await request(job, { cookie: courier, method: "POST", body: collect, status: 409 });
  await request(`/api/orders/${id}`, { cookie: stranger, status: 404 });
  passed("Customers, merchants, admins, anonymous users and premature couriers cannot collect cash");
  for (const action of ["accept", "preparing", "ready"]) {
    const response = await request(`/api/merchant/orders/${id}`, { cookie: merchant, method: "PATCH", body: { action } });
    assert.equal(response.data.order.paymentStatus, "PENDING");
  }
  await request(job, { cookie: courier, method: "POST", body: { action: "claim" } });
  await request(job, { cookie: otherCourier, method: "POST", body: { action: "claim" }, status: 409 });
  for (const action of ["pickup", "enroute"]) await request(job, { cookie: courier, method: "POST", body: { action } });
  await request(job, { cookie: otherCourier, method: "POST", body: collect, status: 409 });
  await request(job, { cookie: courier, method: "POST", body: { ...collect, amountHalalas: 1 }, status: 409 });
  await request(job, { cookie: courier, method: "POST", body: { ...collect, confirmed: false }, status: 400 });
  passed("Merchant fulfillment, exclusive courier claim, pickup and dispatch preserve Pending; collection requires exact amount/confirmation");
  const delivered = (await request(job, { cookie: courier, method: "POST", body: { action: "deliver", paymentStatus: "PAID" } })).data.order;
  assert.equal(delivered.status, "DELIVERED"); assert.equal(delivered.paymentStatus, "PENDING");
  const before = (await request("/api/admin/dashboard", { cookie: admin })).data;
  assert.equal(before.billing.collectedHalalas, 0); assert.equal(before.billing.outstandingHalalas, order.totalHalalas);
  passed("Delivery alone does not mark Paid; admin tracks the outstanding cash");
  const confirmations = await Promise.all(Array.from({ length: 5 }, () => request(job, { cookie: courier, method: "POST", body: collect })));
  assert.ok(confirmations.every(r => r.data.order.paymentStatus === "PAID"));
  const paid = (await request(`/api/orders/${id}`, { cookie: customer })).data.order;
  assert.equal(paid.cashCollectedBy, "courier-bayan"); assert.equal(paid.cashCollectedHalalas, order.totalHalalas);
  assert.ok(paid.cashCollectedAt); assert.equal(paid.paidAt, paid.cashCollectedAt);
  assert.equal(paid.history.filter(event => event.kind === "CASH_COLLECTED").length, 1);
  assert.equal(paid.history.length, 9);
  passed("Concurrent collection confirmations record one Paid transition and one complete cash audit event");
  const merchantOrders = (await request("/api/merchant/orders", { cookie: merchant })).data.orders;
  assert.equal(merchantOrders.find(o => o.id === id).paymentStatus, "PAID");
  const after = (await request("/api/admin/dashboard", { cookie: admin })).data;
  assert.equal(after.billing.collectedHalalas, order.totalHalalas); assert.equal(after.billing.outstandingHalalas, 0);
  passed("Customer, merchant and admin see consistent payment status and collected/outstanding totals");
  // A second order proves collection before delivery and immutable cash totals after collection.
  const second = (await request("/api/orders", { cookie: customer, method: "POST", body: { ...payload, checkoutRequestId: randomUUID() } })).data.order;
  for (const action of ["accept", "preparing", "ready"]) await request(`/api/merchant/orders/${second.id}`, { cookie: merchant, method: "PATCH", body: { action } });
  const secondJob = `/api/courier/orders/${second.id}`;
  for (const action of ["claim", "pickup", "enroute"]) await request(secondJob, { cookie: courier, method: "POST", body: { action } });
  await request(`/api/orders/${second.id}/track`, { cookie: customer, method: "PATCH", body: { tipHalalas: 200 } });
  await request(secondJob, { cookie: courier, method: "POST", body: collect, status: 409 });
  await request(secondJob, { cookie: courier, method: "POST", body: { ...collect, amountHalalas: second.totalHalalas + 200 } });
  await request(`/api/orders/${second.id}/track`, { cookie: customer, method: "PATCH", body: { tipHalalas: 500 }, status: 404 });
  await request(secondJob, { cookie: courier, method: "POST", body: { action: "deliver" } });
  passed("Updated tips change cash due, stale amounts are rejected and collected totals cannot be edited");
  const cancelled = (await request("/api/orders", { cookie: customer, method: "POST", body: { ...payload, checkoutRequestId: randomUUID() } })).data.order;
  await request(`/api/orders/${cancelled.id}/cancel`, { cookie: customer, method: "POST" });
  assert.equal((await request("/api/admin/dashboard", { cookie: admin })).data.billing.outstandingHalalas, 0);
  passed("Cancelled COD orders remain in history and do not inflate outstanding amounts");
  await stop(); await start();
  const persisted = (await request(`/api/orders/${id}`, { cookie: customer })).data.order;
  assert.equal(persisted.paymentStatus, "PAID"); assert.deepEqual(persisted.history, paid.history);
  await request(job, { cookie: courier, method: "POST", body: collect });
  assert.equal((await request(`/api/orders/${id}`, { cookie: customer })).data.order.history.filter(e => e.kind === "CASH_COLLECTED").length, 1);
  passed("Payment/history survive server restart; collection retries remain idempotent");
  console.log(`COD HTTP end-to-end: ${checks} checks passed. Isolated file persistence; no production data or credentials changed.`);
} finally {
  await stop();
  const resolved = path.resolve(dataDir);
  if (path.dirname(resolved) === path.resolve(os.tmpdir()) && path.basename(resolved).startsWith("needit-cod-e2e-")) {
    await rm(resolved, { recursive: true, force: true });
  }
}
