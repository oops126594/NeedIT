import { CATEGORY_IDS } from "@/lib/catalog";
import { productInputSchema } from "@/lib/admin-products";
import { currentUser } from "@/lib/current-user";
import { createCatalogProduct, readCatalog } from "@/lib/records";

async function admin() {
  const user = await currentUser();
  return user?.role === "ADMIN";
}

export async function GET(request: Request) {
  if (!(await admin())) return Response.json({ error: "forbidden" }, { status: 403 });
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim().toLocaleLowerCase() ?? "";
  const storeId = searchParams.get("store") ?? "";
  const categoryId = searchParams.get("category") ?? "";
  const stock = searchParams.get("stock") ?? "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const limit = Math.min(100, Math.max(10, Number.parseInt(searchParams.get("limit") ?? "25", 10) || 25));
  const catalog = await readCatalog();
  const filtered = catalog.products.filter((product) => {
    if (storeId && product.storeId !== storeId) return false;
    if (categoryId && product.categoryId !== categoryId) return false;
    if (stock && product.stock !== stock) return false;
    if (!q) return true;
    const haystack = [product.id, product.name.en, product.name.ar, product.brand.en, product.brand.ar, ...product.keywords].join(" ").toLocaleLowerCase();
    return haystack.includes(q);
  });
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, pages);
  const products = filtered.slice((safePage - 1) * limit, safePage * limit);
  return Response.json({ products, total, page: safePage, pages, stores: catalog.stores, categories: CATEGORY_IDS });
}

export async function POST(request: Request) {
  if (!(await admin())) return Response.json({ error: "forbidden" }, { status: 403 });
  const parsed = productInputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid", issues: parsed.error.flatten() }, { status: 400 });
  const product = await createCatalogProduct(parsed.data);
  if (product === "store-missing") return Response.json({ error: "store-missing" }, { status: 409 });
  return Response.json({ product }, { status: 201 });
}
