import { currentUser } from "@/lib/current-user";
import { checkRateLimit } from "@/lib/rate-limit";
import { createSupportTicket, listSupportTickets } from "@/lib/records";
import type { SupportIssue } from "@/lib/types";
import { z } from "zod";

const bodySchema = z.object({
  orderId: z.string().optional(),
  type: z.enum([
    "missing",
    "wrong",
    "damaged",
    "late",
    "cancelled",
    "payment",
    "merchant",
    "other",
  ] as const),
  message: z.string().trim().min(5),
});

export async function GET() {
  const user = await currentUser();
  if (!user || user.role !== "ADMIN") return Response.json({ error: "forbidden" }, { status: 403 });
  const tickets = await listSupportTickets();
  return Response.json({ tickets });
}

export async function POST(request: Request) {
  const limited = checkRateLimit(request, "support:create", 10, 15 * 60_000);
  if (limited) return limited;
  const user = await currentUser();
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });

  const ticket = await createSupportTicket({
    userId: user?.id,
    userName: user?.name,
    userEmail: user?.email,
    orderId: parsed.data.orderId,
    type: parsed.data.type as SupportIssue,
    message: parsed.data.message,
  });

  return Response.json({ ticket }, { status: 201 });
}
