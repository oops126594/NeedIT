import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

async function checkProduction() {
  let base;
  try {
    base = new URL(process.argv[2] || "https://need-it-iota.vercel.app");
  } catch {
    throw new Error("Invalid smoke-check origin.");
  }
  const localhost = base.hostname === "localhost" || base.hostname === "127.0.0.1";
  if (base.username || base.password || (base.protocol !== "https:" && !(localhost && base.protocol === "http:"))) {
    throw new Error("Use an HTTPS origin for the smoke check, or HTTP on localhost.");
  }

  const expectedDeployment = process.env.NEEDIT_EXPECTED_DEPLOYMENT;
  const email = process.env.NEEDIT_SMOKE_EMAIL;
  const password = process.env.NEEDIT_SMOKE_PASSWORD;
  if (Boolean(email) !== Boolean(password)) {
    throw new Error("Set both smoke account credentials, or leave both unset.");
  }
  const useTestAccount = Boolean(email && password);

  async function request(path, options) {
    try {
      return await fetch(new URL(path, base.origin), {
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(15_000),
        ...options,
      });
    } catch {
      throw new Error(`${path} could not be reached.`);
    }
  }

  async function checkHealth() {
    const response = await request("/api/health");
    const health = await response.json().catch(() => null);
    if (expectedDeployment && response.headers.get("x-needit-deployment-id") !== expectedDeployment) {
      throw new Error("Production is not serving the expected Vercel deployment.");
    }
    if (!health?.checks) throw new Error(`Readiness checks are missing from /api/health (HTTP ${response.status}).`);
    if (health.mode !== "mongo" || health.checks.database !== true) throw new Error("MongoDB readiness check failed.");
    if (health.checks.auth !== true) throw new Error("Session readiness check failed. Verify AUTH_SECRET and HTTPS configuration.");
    if (response.status !== 200 || health.ok !== true) throw new Error(`/api/health returned HTTP ${response.status} without a ready status.`);
  }

  for (let attempt = 1; ; attempt += 1) {
    try {
      await checkHealth();
      break;
    } catch (error) {
      if (!expectedDeployment || attempt === 6) throw error;
      await delay(5_000);
    }
  }
  console.log("MongoDB and session readiness passed.");

  const login = await request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(useTestAccount ? { email, password } : {
      email: `needit-smoke-${randomUUID()}@example.invalid`,
      password: randomUUID(),
    }),
  });
  const loginBody = await login.json().catch(() => null);
  const sessionCookie = login.headers.getSetCookie().find((cookie) => cookie.startsWith("needit_session="));

  if (!useTestAccount) {
    if (login.status !== 401 || loginBody?.error !== "invalid" || sessionCookie) {
      throw new Error(`The login endpoint did not correctly reject an unknown account (HTTP ${login.status}).`);
    }
    console.log("Unknown-account rejection passed. Configured customer credentials are required to test successful login and cookie round-trip.");
    return;
  }

  if (login.status !== 200 || !loginBody?.user?.id || loginBody.user.role !== "CUSTOMER") {
    throw new Error(`The dedicated customer smoke account could not sign in (HTTP ${login.status}).`);
  }
  const [cookie, ...attributes] = (sessionCookie ?? "").split(";");
  const cookieAttributes = attributes.map((attribute) => attribute.trim().toLowerCase());
  const requiredAttributes = ["httponly", "samesite=lax", "path=/"];
  if (base.protocol === "https:") requiredAttributes.push("secure");
  const hasRequiredAttributes = requiredAttributes.every((attribute) => cookieAttributes.includes(attribute));
  const isHostOnly = !cookieAttributes.some((attribute) => attribute.startsWith("domain="));
  const hasLifetime = cookieAttributes.some((attribute) => /^max-age=[1-9]\d*$/.test(attribute));
  if (!/^needit_session=[\w.-]+$/.test(cookie) || !hasRequiredAttributes || !isHostOnly || !hasLifetime) {
    throw new Error("Sign-in did not set the expected session cookie attributes.");
  }

  const me = await request("/api/auth/me", { headers: { Cookie: cookie } });
  const session = await me.json().catch(() => null);
  if (me.status !== 200 || session?.user?.id !== loginBody.user.id || session.user.role !== "CUSTOMER") {
    throw new Error(`The session cookie did not restore the smoke account (HTTP ${me.status}).`);
  }
  console.log("Customer sign-in and session cookie round-trip passed.");
}

await checkProduction().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
