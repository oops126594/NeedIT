import { BackButton } from "@/components/back-button";
import { CategoryProductBrowser } from "@/components/category-product-browser";
import { CategoryIcon } from "@/components/icons";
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

  const catImg = categoryImage(category);

  return (
    <div className="flex flex-col gap-6 px-4 py-5">
      <BackButton />

      {/* Category Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_10px_rgba(20,83,45,0.04)] sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <span className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FDE68A]/50 p-1.5 shadow-sm sm:size-24">
              {catImg ? (
                <img
                  src={catImg}
                  alt=""
                  className="size-full rounded-xl object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <CategoryIcon id={category} className="size-10 text-[#14532D]" />
              )}
            </span>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-0.5 text-xs font-extrabold text-[#14532D]">
                {locale === "ar" ? "قسم التوصيل الفوري" : "Saudi Instant Category"}
              </span>
              <h1 className="mt-1.5 text-2xl font-extrabold text-[#0F2320] sm:text-4xl">
                {t(category)}
              </h1>
              <p className="mt-1 text-xs font-semibold text-[#5C6B67] sm:text-sm">
                {items.length} {items.length === 1 ? "Product" : "Products"} available from verified shops all over Saudi Arabia
              </p>
            </div>
          </div>
          <Link
            href="/categories"
            className="inline-flex h-9 w-fit items-center rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-4 text-xs font-bold text-[#14532D] hover:bg-[#DCFCE7]"
          >
            {locale === "ar" ? "جميع الأقسام" : "All categories"}
          </Link>
        </div>

        {/* Quick sibling category pills */}
        <div className="mt-6 border-t border-[#EAEFEA] pt-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORY_IDS.map((catId) => (
              <Link
                key={catId}
                href={`/categories/${catId}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  catId === category
                    ? "bg-[#14532D] text-[#FDE68A] shadow-xs"
                    : "border border-[#E5E7EB] bg-[#F5F7F5] text-[#0F2320] hover:bg-white hover:border-[#14532D]"
                }`}
              >
                <span>{t(catId)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Subcategory Filter & Products Browser */}
      <CategoryProductBrowser categoryId={category} items={items} />
    </div>
  );
}
