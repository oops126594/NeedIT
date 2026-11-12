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
        <div className="rounded-2xl border border-line px-4 py-6">
          <p className="font-semibold">{t("empty")}</p>
          <p className="mt-1 text-sm text-muted">{t("emptyHint")}</p>
        </div>
      ) : null}
      {best ? (
        <>
          <section className="overflow-hidden rounded-[2.25rem] border border-rose-200/70 bg-gradient-to-br from-white via-white to-rose-50/50 p-5 shadow-[0_16px_40px_-10px_rgba(255,71,66,0.12)] sm:p-7">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-[#ff6657] px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white shadow-xs">
              <span>★</span>
              <span>{t("bestMatch")}</span>
            </div>
            <div className="grid gap-6 md:grid-cols-[minmax(240px,.85fr)_1.15fr] md:items-center">
              <Link
                href={`/products/${best.product.id}`}
                className="group relative flex aspect-square max-h-80 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#faf9f6] via-[#f7f6f2] to-[#f0efe9] p-6 ring-1 ring-black/[0.04]"
              >
                <span className="absolute bottom-4 h-6 w-2/3 rounded-full bg-slate-900/10 blur-xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <img
                  src={productImage(best.product.id, best.product.categoryId)}
                  alt={textOf(best.product.name, locale)}
                  className="relative size-full object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </Link>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent-text">
                  {categories(best.product.categoryId)} · {textOf(best.product.brand, locale)}
                </p>
                <Link
                  href={`/products/${best.product.id}`}
                  className="mt-1.5 block text-2xl font-black tracking-tight text-slate-900 transition-colors hover:text-accent-text sm:text-3xl"
                >
                  {textOf(best.product.name, locale)}
                </Link>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {textOf(best.product.description, locale)}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <strong className="text-2xl font-black tabular-nums text-slate-900">
                    {formatSar(best.product.priceHalalas, locale)}
                  </strong>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                    <StarIcon className="size-3.5 fill-amber-400 text-amber-500" />
                    <span>{formatNumber(best.store.rating, locale, 1)}</span>
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-muted">
                  {textOf(best.store.name, locale)} · {tCommon("deliveryWindow", { min: formatNumber(best.store.deliveryMinMinutes, locale), max: formatNumber(best.store.deliveryMaxMinutes, locale) })}
                </p>
                <div className="mt-5 max-w-xs">
                  <AddToCart productId={best.product.id} />
                </div>
              </div>
            </div>
          </section>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
            <h2 className="text-xl font-extrabold text-slate-900">
              {result.hits.length > 1 ? t("moreMatches") : t("resultCount", { count: 1 })}
            </h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-muted">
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
