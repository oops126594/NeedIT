export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "MERCHANT" | "ADMIN" | "COURIER";
  storeId?: string;
};

type AuthError = "invalid" | "exists" | "rateLimited" | "serviceUnavailable" | "connectionError" | "sessionUnavailable";

/** Keep login and cookies on the origin loaded by the browser/WebView. Never log credentials. */
export async function submitAuthentication(
  mode: "login" | "register",
  payload: { email: string; password: string; name?: string; phone?: string },
): Promise<{ ok: true; user: SessionUser } | { ok: false; error: AuthError }> {
  try {
    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      if (response.status === 429) return { ok: false, error: "rateLimited" };
      if (response.status === 409) return { ok: false, error: "exists" };
      if (response.status === 400 || response.status === 401) return { ok: false, error: "invalid" };
      return { ok: false, error: "serviceUnavailable" };
    }
    const body = await response.json().catch(() => null) as { user?: SessionUser } | null;
    if (!body?.user?.id) return { ok: false, error: "serviceUnavailable" };
    // A successful password check is not enough: confirm the WebView sends the session cookie back.
    const session = await fetch("/api/auth/me", {
      credentials: "same-origin", cache: "no-store", signal: AbortSignal.timeout(15000),
    });
    if (!session.ok) return { ok: false, error: session.status === 401 ? "sessionUnavailable" : "serviceUnavailable" };
    const current = await session.json().catch(() => null) as { user?: SessionUser } | null;
    if (current?.user?.id !== body.user.id) return { ok: false, error: "sessionUnavailable" };
    return { ok: true, user: current.user };
  } catch {
    return { ok: false, error: "connectionError" };
  }
}
