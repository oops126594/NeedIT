import { checkDatabaseHealth } from "@/lib/records";
import { checkSessionHealth } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const [db, auth] = await Promise.all([checkDatabaseHealth(), checkSessionHealth()]);
  const ok = db.ok && auth;
  const headers = new Headers({ "Cache-Control": "no-store" });
  const deploymentId = process.env.VERCEL_DEPLOYMENT_ID;
  if (deploymentId) headers.set("X-NeedIT-Deployment-Id", deploymentId);
  return Response.json(
    {
      ok,
      mode: db.mode,
      checks: { database: db.ok, auth },
      timestamp: new Date().toISOString(),
    },
    { status: ok ? 200 : 503, headers },
  );
}
