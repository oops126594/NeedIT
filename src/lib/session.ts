import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "needit_session";

export type SessionRole = "CUSTOMER" | "MERCHANT" | "ADMIN" | "COURIER";

export type SessionClaims = {
  sub: string;
  role: SessionRole;
  storeId?: string;
};

function secret(): Uint8Array {
  const value = process.env.AUTH_SECRET;
  if (!value?.trim()) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(value);
}

export async function signSession(claims: SessionClaims): Promise<string> {
  return new SignJWT({ role: claims.role, storeId: claims.storeId ?? null })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(claims.sub)
    .setIssuedAt()
    .setExpirationTime("14d")
    .sign(secret());
}

async function verifySession(token: string): Promise<SessionClaims | null> {
  try {
    const { payload } = await jwtVerify(token, secret());
    const role = payload.role;
    if (role !== "CUSTOMER" && role !== "MERCHANT" && role !== "ADMIN" && role !== "COURIER") return null;
    if (!payload.sub) return null;
    const storeId = typeof payload.storeId === "string" ? payload.storeId : undefined;
    return { sub: payload.sub, role, storeId };
  } catch {
    return null;
  }
}

export async function readSession(): Promise<SessionClaims | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  return token ? verifySession(token) : null;
}

function isSessionCookieSecure(): boolean {
  const appUrl = (process.env.APP_URL || "").trim();
  return appUrl.startsWith("https://") || (process.env.NODE_ENV === "production" && !appUrl.startsWith("http://"));
}

export async function checkSessionHealth(): Promise<boolean> {
  if (process.env.VERCEL_ENV === "production" && !isSessionCookieSecure()) return false;

  try {
    const probe: SessionClaims = { sub: "needit-health-check", role: "CUSTOMER" };
    const verified = await verifySession(await signSession(probe));
    return verified?.sub === probe.sub && verified.role === probe.role;
  } catch {
    return false;
  }
}

export async function writeSessionCookie(token: string): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSessionCookieSecure(),
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}
