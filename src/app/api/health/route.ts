import { checkDatabaseHealth } from "@/lib/records";

export async function GET() {
  const db = await checkDatabaseHealth();
  return Response.json(
    {
      ok: db.ok,
      mode: db.mode,
      timestamp: new Date().toISOString(),
    },
    { status: db.ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
