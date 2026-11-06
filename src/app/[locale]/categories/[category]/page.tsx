import { BackButton } from "@/components/back-button";
import { ProductCard } from "@/components/product-card";
import { isAppLocale } from "@/i18n/routing";
import { CATEGORY_IDS, isCategoryId, stockRank } from "@/lib/catalog";
import { categoryImage } from "@/lib/photos";
import { readCatalog } from "@/lib/records";
import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isAppLocale(locale) || !isCategoryId(category)) return { title: "NEEDIT" };
  const t = await getTranslations({ locale, namespace: "Categories" });
  return { title: t(category) };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category } = await params;
  if (!isAppLocale(locale) || !isCategoryId(category)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Categories");
  const tSearch = await getTranslations("Search");
  const catalog = await readCatalog();
  const items = catalog.products
    .filter((product) => product.categoryId === category)
    .flatMap((product) => {
      const store = catalog.stores.find((item) => item.id === product.storeId);
      return store ? [{ product, store }] : [];
    })
    .sort(
      (a, b) => stockRank(a.product.stock) - stockRank(b.product.stock) || a.store.distanceKm - b.store.distanceKm,
    );

  return (
    <div className="flex flex-col gap-6 px-4 py-5">
      <BackButton />

      {/* Category Hero Banner */}
      <div className="relative overflow-hidden rounded-[2.25rem] border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <span className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50 shadow-md sm:size-24">
              <img
                src={categoryImage(category)}
                alt=""
                className="size-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-0.5 text-xs font-bold text-accent-text">
                <span>⚡</span> Riyadh Instant Category
              </span>
              <h1 className="mt-1 text-2xl font-black text-slate-900 sm:text-4xl">
                {t(category)}
              </h1>
              <p className="mt-1 text-xs font-semibold text-muted sm:text-sm">
                {items.length} {items.length === 1 ? "Product" : "Products"} available from local Riyadh shops
              </p>
            </div>
          </div>
        </div>

        {/* Quick sibling category pills */}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORY_IDS.map((catId) => (
              <Link
                key={catId}
                href={`/categories/${catId}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  catId === category
                    ? "bg-accent text-white shadow-xs"
                    : "border border-slate-200/80 bg-slate-50 text-slate-700 hover:bg-white hover:border-slate-300"
                }`}
              >
                <span>{t(catId)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {items.length === 0 ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-xs">
          <p className="text-lg font-bold text-slate-800">{tSearch("empty")}</p>
          <p className="mt-1 text-xs text-muted">{tSearch("emptyHint")}</p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((item) => (
            <li key={item.product.id}>
              <ProductCard product={item.product} store={item.store} layout="shelf" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
