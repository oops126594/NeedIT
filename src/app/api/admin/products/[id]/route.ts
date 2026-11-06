import { productInputSchema } from "@/lib/admin-products";
import { currentUser } from "@/lib/current-user";
import { deleteCatalogProduct, updateCatalogProduct } from "@/lib/records";

async function admin() {
  const user = await currentUser();
  return user?.role === "ADMIN";
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await admin())) return Response.json({ error: "forbidden" }, { status: 403 });
  const parsed = productInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid", issues: parsed.error.flatten() }, { status: 400 });
  const { id } = await context.params;
  const product = await updateCatalogProduct(id, parsed.data);
  if (product === "store-missing") return Response.json({ error: "store-missing" }, { status: 409 });
  if (!product) return Response.json({ error: "missing" }, { status: 404 });
  return Response.json({ product });
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await admin())) return Response.json({ error: "forbidden" }, { status: 403 });
  const { id } = await context.params;
  const deleted = await deleteCatalogProduct(id);
  return deleted ? new Response(null, { status: 204 }) : Response.json({ error: "missing" }, { status: 404 });
}
