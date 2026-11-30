import { AddToCart } from "@/components/add-to-cart";
import { BackButton } from "@/components/back-button";
import { StarIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ViewBeacon } from "@/components/view-beacon";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@/lib/current-user";
import { formatNumber } from "@/lib/format";
import { resolveLocale } from "@/lib/locale";
import { formatSar } from "@/lib/money";
import { productImage } from "@/lib/photos";
import { readCatalog, recordSearchQuery } from "@/lib/records";
import { searchCatalog } from "@/lib/search";
import { textOf } from "@/lib/text";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Search" });
  return { title: t("title") };
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("Search");
  const tCommon = await getTranslations("Common");
  const categories = await getTranslations("Categories");
  const raw = (await searchParams).q;
  const query = typeof raw === "string" ? raw : "";
  const [catalog, user] = await Promise.all([readCatalog(), currentUser()]);
  if (query.trim()) {
    void recordSearchQuery(query.trim(), user?.id);
  }
  const result = searchCatalog(query, catalog.products, catalog.stores);
  const best = result.hits[0];

  return (
    <div className="flex flex-col gap-4 px-4 py-5">
      <BackButton />
      <h1 className="text-[1.75rem] font-semibold tracking-tight">
        {best ? t("found") : result.query ? t("resultsFor", { query: result.query }) : t("prompt")}
      </h1>
      {result.query ? <ViewBeacon event="search_completed" id={result.query} count={result.hits.length} /> : null}
      {result.query && result.hits.length === 0 ? (
        <div className="rounded-2xl border border-[#EAEFEA] bg-white px-5 py-8 text-center">
          <p className="font-bold text-[#0F2320]">{t("empty")}</p>
          <p className="mt-1 text-sm text-[#5C6B67]">{t("emptyHint")}</p>
        </div>
      ) : null}
      {best ? (
        <>
          <section className="overflow-hidden rounded-3xl border border-[#EAEFEA] bg-white p-5 shadow-[0_12px_32px_-12px_rgba(11,59,54,0.1)] sm:p-7">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#0B3B36] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#A5E838]">
              <StarIcon className="size-3.5 fill-[#A5E838] text-[#A5E838]" />
              <span>{t("bestMatch")}</span>
            </div>
            <div className="grid gap-6 md:grid-cols-[minmax(240px,.85fr)_1.15fr] md:items-center">
              <Link
                href={`/products/${best.product.id}`}
                className="group relative flex aspect-square max-h-80 items-center justify-center overflow-hidden rounded-2xl bg-[#F8FAF8] p-6 border border-[#EAEFEA]"
              >
                <img
                  src={productImage(best.product.id, best.product.categoryId)}
                  alt={textOf(best.product.name, locale)}
                  className="relative size-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#14532D]">
                  {categories(best.product.categoryId)} · {textOf(best.product.brand, locale)}
                </p>
                <Link
                  href={`/products/${best.product.id}`}
                  className="mt-1.5 block text-2xl font-extrabold tracking-tight text-[#0F2320] transition-colors hover:text-[#14532D] sm:text-3xl"
                >
                  {textOf(best.product.name, locale)}
                </Link>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C6B67]">
                  {textOf(best.product.description, locale)}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <strong className="text-2xl font-extrabold tabular-nums text-[#0F2320]">
                    {formatSar(best.product.priceHalalas, locale)}
                  </strong>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                    <StarIcon className="size-3.5 fill-amber-400 text-amber-500" />
                    <span>{formatNumber(best.store.rating, locale, 1)}</span>
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#5C6B67]">
                  {textOf(best.store.name, locale)} · {tCommon("deliveryWindow", { min: formatNumber(best.store.deliveryMinMinutes, locale), max: formatNumber(best.store.deliveryMaxMinutes, locale) })}
                </p>
                <div className="mt-5 max-w-xs">
                  <AddToCart productId={best.product.id} withQuantity />
                </div>
              </div>
            </div>
          </section>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
            <h2 className="text-xl font-extrabold text-[#0F2320]">
              {result.hits.length > 1 ? t("moreMatches") : t("resultCount", { count: 1 })}
            </h2>
            <span className="rounded-full bg-[#F2F4F3] px-3 py-1 text-xs font-bold text-[#5C6B67]">
              {t("resultCount", { count: result.hits.length })}
            </span>
          </div>
          {result.hits.length > 1 ? (
            <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {result.hits.slice(1).map((hit) => (
                <li key={hit.product.id}>
                  <ProductCard product={hit.product} store={hit.store} layout="shelf" />
                </li>
              ))}
            </ul>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
