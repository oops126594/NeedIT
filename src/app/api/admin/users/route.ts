import { currentUser } from "@/lib/current-user";
import { createStaffUser, listAllUsers } from "@/lib/records";
import { isSaudiMobile } from "@/lib/validate";
import { z } from "zod";

const createStaffSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().refine(isSaudiMobile),
  password: z.string().min(8),
  role: z.enum(["CUSTOMER", "COURIER", "MERCHANT", "ADMIN"]),
  storeId: z.string().trim().min(1).optional(),
});

export async function GET() {
  const admin = await currentUser();
  if (!admin || admin.role !== "ADMIN") return Response.json({ error: "forbidden" }, { status: 403 });
  const users = await listAllUsers();
  return Response.json({ users });
}

export async function POST(request: Request) {
  const admin = await currentUser();
  if (!admin || admin.role !== "ADMIN") return Response.json({ error: "forbidden" }, { status: 403 });

  const parsed = createStaffSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid", issues: parsed.error.flatten() }, { status: 400 });
  if (parsed.data.role === "MERCHANT" && !parsed.data.storeId) {
    return Response.json({ error: "store-required" }, { status: 400 });
  }

  const created = await createStaffUser(parsed.data);
  if (created === "exists") return Response.json({ error: "exists" }, { status: 409 });
  if (created === "store-missing") return Response.json({ error: "store-missing" }, { status: 409 });
  return Response.json({ user: created }, { status: 201 });
}
