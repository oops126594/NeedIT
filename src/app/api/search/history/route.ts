import { currentUser } from "@/lib/current-user";
import { getRecentSearchQueries, recordSearchQuery } from "@/lib/records";

export async function GET() {
  const user = await currentUser();
  const recentSearches = await getRecentSearchQueries(user?.id);
  return Response.json({ recentSearches });
}

export async function POST(request: Request) {
  try {
    const user = await currentUser();
    const body = (await request.json()) as { query?: string };
    const query = typeof body?.query === "string" ? body.query.trim() : "";
    if (!query) {
      return Response.json({ error: "Query is required" }, { status: 400 });
    }
    await recordSearchQuery(query, user?.id);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Failed to record search" }, { status: 500 });
  }
}
