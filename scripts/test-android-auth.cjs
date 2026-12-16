// Offline tests only: synthetic input and mocked responses, no actual login attempts.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const path = require("node:path");
const user = { id: "fixture", name: "Fixture", email: "fixture@example.test", role: "CUSTOMER" };
function load(file, overrides = {}) {
  const mod = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText;
  vm.runInNewContext(code, { module: mod, exports: mod.exports, require, URL, Response, AbortSignal, ...overrides });
  return mod.exports;
}

test("Capacitor defaults to production when local APP_URL is configured", () => {
  const config = load("capacitor.config.ts", {
    process: { env: { APP_URL: "http://localhost:3000" }, cwd: () => process.cwd() },
    require: name => name === "node:fs" ? { existsSync: () => false } : require(name),
  }).default;
  assert.equal(config.server.url, "https://need-it-iota.vercel.app");
  assert.equal(config.server.cleartext, false);
  assert.equal(config.android.allowMixedContent, false);
});

test("Explicit Android server overrides still support development", () => {
  const config = load("capacitor.config.ts", {
    process: { env: { CAPACITOR_SERVER_URL: "http://10.0.2.2:3000" }, cwd: () => process.cwd() },
    require: name => name === "node:fs" ? { existsSync: () => false } : require(name),
  }).default;
  assert.equal(config.server.url, "http://10.0.2.2:3000");
  assert.equal(config.server.cleartext, true);
});

test("Android packaging rejects missing, insecure or credential-bearing server configuration", async () => {
  const code = fs.readFileSync("scripts/verify-android-server.mjs", "utf8")
    .replace('import fs from "node:fs";', 'const fs = fakeFs;')
    .replace('import path from "node:path";', 'const path = fakePath;')
    .replace("export function verifyAndroidServer", "function verifyAndroidServer") + "\nmodule.exports = { verifyAndroidServer };";
  let serverUrl;
  const mod = { exports: {} };
  vm.runInNewContext(code, { module: mod, URL, console: { log() {} }, process: { env: {}, cwd: () => "fixture" },
    fakePath: path, fakeFs: { readFileSync: () => JSON.stringify({ server: { url: serverUrl } }) } });
  const verify = mod.exports.verifyAndroidServer;
  for (serverUrl of [undefined, "http://example.test", "https://localhost", "https://user:password@example.test", "https://example.test?token=fixture", "javascript:alert(1)"]) {
    assert.throws(() => verify("fixture", false));
  }
  serverUrl = "https://need-it-iota.vercel.app"; assert.doesNotThrow(() => verify("fixture", false));
  serverUrl = "http://10.0.2.2:3000"; assert.doesNotThrow(() => verify("fixture", true));
});

test("Successful login verifies that the browser sends its session back before redirecting", async () => {
  const calls = [];
  const { submitAuthentication } = load("src/lib/auth-client.ts", { fetch: async (url, options) => {
    calls.push({ url, options }); return Response.json({ user });
  } });
  const result = await submitAuthentication("login", { email: user.email, password: "synthetic-input" });
  assert.equal(result.ok, true);
  assert.equal(result.user.id, user.id);
  assert.equal(calls[0].url, "/api/auth/login"); assert.equal(calls[1].url, "/api/auth/me");
  assert.ok(calls.every(call => call.options.credentials === "same-origin"));
  assert.equal(calls[1].options.cache, "no-store");
});

test("Wrong-password, rate-limit and server responses have distinct messages", async () => {
  for (const [status, expected] of [[400,"invalid"],[401,"invalid"],[409,"exists"],[429,"rateLimited"],[403,"serviceUnavailable"],[500,"serviceUnavailable"]]) {
    const { submitAuthentication } = load("src/lib/auth-client.ts", { fetch: async () => new Response("", { status }) });
    const result = await submitAuthentication("login", { email: user.email, password: "synthetic-input" });
    assert.equal(result.error, expected);
  }
});

test("A missing or mismatched session is reported as a session issue, not a bad password", async () => {
  for (const response of [new Response("", {status:401}), Response.json({user:{...user,id:"different"}})]) {
    const { submitAuthentication } = load("src/lib/auth-client.ts", { fetch: async url => url.endsWith("/me") ? response : Response.json({ user }) });
    assert.equal((await submitAuthentication("login", { email: user.email, password: "synthetic-input" })).error, "sessionUnavailable");
  }
});

test("Network failures and non-JSON success responses are handled without throwing", async () => {
  const offline = load("src/lib/auth-client.ts", { fetch: async () => { throw Error("offline"); } });
  assert.equal((await offline.submitAuthentication("login", {email:user.email,password:"synthetic-input"})).error,"connectionError");
  const html = load("src/lib/auth-client.ts", { fetch: async () => new Response("<html>not an API response</html>") });
  assert.equal((await html.submitAuthentication("login", {email:user.email,password:"synthetic-input"})).error,"serviceUnavailable");
});

test("Production session readiness rejects missing secrets and insecure cookie configuration", async () => {
  const env = { NODE_ENV: "production", VERCEL_ENV: "production", APP_URL: "https://example.test" };
  const { checkSessionHealth } = load("src/lib/session.ts", {
    process: { env },
    TextEncoder,
    require: name => name === "next/headers" ? { cookies() { throw new Error("probe must not access cookies"); } } : require(name),
  });
  assert.equal(await checkSessionHealth(), false);
  env.AUTH_SECRET = "   ";
  assert.equal(await checkSessionHealth(), false);
  env.AUTH_SECRET = "synthetic-test-secret-for-session-signing";
  assert.equal(await checkSessionHealth(), true);
  env.APP_URL = "http://example.test";
  assert.equal(await checkSessionHealth(), false);
});

test("Health reports failure when either MongoDB or session signing is unavailable", async () => {
  let database = true;
  let auth = true;
  const { GET } = load("src/app/api/health/route.ts", {
    process: { env: { VERCEL_DEPLOYMENT_ID: "dpl_test" } },
    Headers,
    require(name) {
      if (name === "@/lib/records") return { checkDatabaseHealth: async () => ({ ok: database, mode: "mongo" }) };
      if (name === "@/lib/session") return { checkSessionHealth: async () => auth };
      return require(name);
    },
  });

  for (const [databaseReady, authReady] of [[true, true], [true, false], [false, true], [false, false]]) {
    database = databaseReady;
    auth = authReady;
    const response = await GET();
    assert.equal(response.status, database && auth ? 200 : 503);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("x-needit-deployment-id"), "dpl_test");
    const body = await response.json();
    assert.equal(body.ok, database && auth);
    assert.equal(body.mode, "mongo");
    assert.deepEqual(body.checks, { database, auth });
  }
});
