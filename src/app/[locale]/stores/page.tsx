import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { BackButton } from "@/components/back-button";
import { StoreIcon } from "@/components/icons";
import { StoresDirectory } from "@/components/stores-directory";
import { isAppLocale } from "@/i18n/routing";
import { resolveLocale } from "@/lib/locale";
import { readCatalog } from "@/lib/records";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isAppLocale(locale)) return { title: "NEEDIT" };
  return {
    title: locale === "ar" ? "المتاجر والشركاء | NeedIT" : "Stores & Merchants | NeedIT",
  };
}

export default async function StoresDirectoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await resolveLocale(params);
  const { locale } = await params;
  setRequestLocale(locale);
  const isAr = locale === "ar";
  const catalog = await readCatalog();

  const productCounts: Record<string, number> = {};
  for (const product of catalog.products) {
    productCounts[product.storeId] = (productCounts[product.storeId] ?? 0) + 1;
  }

  const openCount = catalog.stores.filter((s) => s.isOpen).length;

  return (
    <div className="flex flex-col gap-6">
      <BackButton />

      <section className="relative overflow-hidden rounded-3xl bg-[#14532D] px-6 py-7 text-white shadow-sm sm:px-9 sm:py-9">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-3 py-1 text-[11px] font-extrabold text-[#14532D]">
              <StoreIcon className="size-3.5" />
              <span>{isAr ? "شركاء المملكة" : "Saudi Merchants"}</span>
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {isAr ? "المتاجر والمحلات المعتمدة" : "Featured Stores & Local Merchants"}
            </h1>
            <p className="mt-1.5 max-w-xl text-xs text-white/75 sm:text-sm">
              {isAr
                ? "تسوق مباشرة من المتاجر المعتمدة في جميع أنحاء السعودية مع توصيل فوري ودفع عند الاستلام."
                : "Shop directly from verified stores all over Saudi Arabia with live open status, fast delivery estimates, and cash on delivery."}
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-[#FDE68A]">
              {openCount} {isAr ? "مفتوح الآن" : "open now"}
            </span>
            <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-white/85">
              {catalog.stores.length} {isAr ? "إجمالي المتاجر" : "total stores"}
            </span>
          </div>
        </div>
      </section>

      <StoresDirectory stores={catalog.stores} productCounts={productCounts} />
    </div>
  );
}
