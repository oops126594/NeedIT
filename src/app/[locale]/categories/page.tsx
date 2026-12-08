import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BackButton } from "@/components/back-button";
import { ArrowRightIcon, CategoryIcon, GridIcon, LightningIcon } from "@/components/icons";
import { isAppLocale } from "@/i18n/routing";
import { CATEGORY_IDS } from "@/lib/catalog";
import { resolveLocale } from "@/lib/locale";
import { categoryImage } from "@/lib/photos";
import { readCatalog } from "@/lib/records";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return { title: "NEEDIT" };
  return {
    title: locale === "ar" ? "جميع الأقسام | NeedIT" : "All Categories | NeedIT",
  };
}

export default async function CategoriesDirectoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await resolveLocale(params);
  const { locale } = await params;
  setRequestLocale(locale);
  const isAr = locale === "ar";
  const tHome = await getTranslations("Home");
  const categories = await getTranslations("Categories");
  const catalog = await readCatalog();

  const countByCategory = new Map<string, number>();
  for (const product of catalog.products) {
    countByCategory.set(product.categoryId, (countByCategory.get(product.categoryId) ?? 0) + 1);
  }
  const activeCategoryIds = CATEGORY_IDS.filter((id) => (countByCategory.get(id) ?? 0) > 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <BackButton />
        <Link
          href="/instant"
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#14532D] px-4 text-xs font-bold text-white transition hover:bg-[#166534]"
        >
          <LightningIcon className="size-3.5" />
          <span>{isAr ? "الماركت الفوري · ١٥ د" : "Express Hub · 15m"}</span>
        </Link>
      </div>

      {/* Primary Green Header Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#14532D] px-6 py-7 text-white shadow-sm sm:px-9 sm:py-9">
        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE68A] px-3 py-1 text-[11px] font-extrabold text-[#14532D]">
              <GridIcon className="size-3.5" />
              <span>
                {activeCategoryIds.length} {isAr ? "قسماً نشطاً" : "Departments"}
              </span>
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {tHome("categories")}
            </h1>
            <p className="mt-1.5 max-w-xl text-xs text-white/80 sm:text-sm">
              {isAr
                ? "استكشف جميع الأقسام المتاحة للتوصيل السريع من المتاجر في جميع أنحاء السعودية مع الدفع عند الاستلام."
                : "Browse all instant-commerce departments stocked all over Saudi Arabia by verified local stores with cash on delivery."}
            </p>
          </div>
          <p className="text-xs font-semibold text-[#FDE68A]">
            {catalog.products.length} {isAr ? "منتج متاح" : "catalog products"}
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {activeCategoryIds.map((id) => {
          const count = countByCategory.get(id) ?? 0;
          const catSrc = categoryImage(id);
          return (
            <li key={id}>
              <Link
                href={`/categories/${id}`}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-1">
                    {catSrc ? (
                      <img
                        src={catSrc}
                        alt=""
                        className="size-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <CategoryIcon id={id} className="size-7 text-[#14532D]" />
                    )}
                  </div>
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#F5F7F5] text-[#5C6B67] transition group-hover:bg-[#22C55E] group-hover:text-white">
                    <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                  </span>
                </div>

                <div className="mt-3.5">
                  <h2 className="line-clamp-1 text-sm font-extrabold text-[#0F2320] group-hover:text-[#14532D]">
                    {categories(id)}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#5C6B67]">
                    {count > 0
                      ? isAr
                        ? `${count} منتج`
                        : `${count} ${count === 1 ? "item" : "items"}`
                      : isAr
                        ? "اطلبه الآن"
                        : "Request on demand"}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
