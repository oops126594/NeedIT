import { AddToCart } from "@/components/add-to-cart";
import { BackButton } from "@/components/back-button";
import { StarIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ViewBeacon } from "@/components/view-beacon";
import { Link } from "@/i18n/navigation";
import { currentUser } from "@/lib/current-user";
import { formatNumber } from "@/lib/format";
import { resolveLocale } from "@/lib/locale";
import { formatSar, isProductPurchasable, productDiscount } from "@/lib/money";
import { storefrontCampaign } from "@/lib/offer-calendar";
import { ProductImage } from "@/components/product-image";
import { readCatalog, recordSearchQuery } from "@/lib/records";
import { searchCatalog } from "@/lib/search";
import { textOf } from "@/lib/text";
import type { CategoryId } from "@/lib/types";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

const COLLECTION_RULES: Record<
  string,
  { en: string; ar: string; categories?: CategoryId[]; maxHalalas?: number }
> = {
  deals: { en: "Current deals", ar: "العروض الحالية" },
  essentials: {
    en: "Everyday Essentials",
    ar: "الأساسيات اليومية",
    categories: ["groceries", "bakery", "beverages", "cleaning", "snacks"],
  },
  home: {
    en: "Home Upgrade",
    ar: "تطوير المنزل والمطبخ",
    categories: ["home", "kitchen", "smart-home", "tools", "gardening"],
  },
  beauty: {
    en: "Beauty & Self-Care",
    ar: "الجمال والعناية الشخصية",
    categories: ["beauty", "perfume", "wellness", "pharmacy"],
  },
  electronics: {
    en: "Electronics & Gadgets",
    ar: "الإلكترونيات والتقنية",
    categories: ["tech", "gaming", "audio", "mobile-accessories", "watches"],
  },
};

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
  searchParams: Promise<{ q?: string | string[]; collection?: string | string[]; maxPrice?: string | string[] }>;
}) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("Search");
  const tCommon = await getTranslations("Common");
  const categories = await getTranslations("Categories");
  const sp = await searchParams;
  const query = typeof sp.q === "string" ? sp.q : "";
  const collectionKey = typeof sp.collection === "string" ? sp.collection : "";
  const maxPriceNum = typeof sp.maxPrice === "string" ? Number(sp.maxPrice) : NaN;
  const maxHalalas = Number.isFinite(maxPriceNum) && maxPriceNum > 0 ? Math.round(maxPriceNum * 100) : null;
  const activeCollection = COLLECTION_RULES[collectionKey];
  const dealsOnly = collectionKey === "deals";
  const winterDeals = dealsOnly && Boolean(storefrontCampaign());

  const [catalog, user] = await Promise.all([readCatalog(), currentUser()]);
  if (query.trim()) {
    void recordSearchQuery(query.trim(), user?.id);
  }

  let baseProducts = catalog.products.filter((p) => p.stock !== "OUT_OF_STOCK");
  const stores = dealsOnly ? catalog.stores.filter((store) => store.isOpen) : catalog.stores;
  if (dealsOnly) {
    baseProducts = baseProducts.filter((product) => isProductPurchasable(product) && productDiscount(product) !== null);
  }
  if (activeCollection?.categories?.length) {
    const allowed = new Set(activeCollection.categories);
    baseProducts = baseProducts.filter((p) => allowed.has(p.categoryId));
  }
  if (maxHalalas !== null) {
    baseProducts = baseProducts.filter((p) => p.priceHalalas <= maxHalalas);
  }

  const hasFilterMode = Boolean(activeCollection || maxHalalas !== null);
  const result = query.trim()
    ? searchCatalog(query, baseProducts, stores)
    : hasFilterMode
      ? {
          query: "",
          hits: baseProducts
            .flatMap((product) => {
              const store = stores.find((s) => s.id === product.storeId);
              return store?.isOpen ? [{ product, store }] : [];
            })
            .sort((a, b) => a.product.priceHalalas - b.product.priceHalalas)
            .slice(0, 60),
        }
      : searchCatalog("", catalog.products, catalog.stores);
  const best = dealsOnly ? null : result.hits[0];
  const shelfHits = best ? result.hits.slice(1) : result.hits;

  const filterTitle =
    maxHalalas !== null
      ? locale === "ar"
        ? `منتجات بأقل من ${maxPriceNum} ر.س`
        : `Everything Under SAR ${maxPriceNum}`
      : activeCollection
        ? activeCollection[locale]
        : null;

  return (
    <div className="flex flex-col gap-4 px-4 py-5">
      <BackButton />
      <div data-winter={winterDeals ? "deals" : undefined} className={`flex flex-wrap items-center justify-between gap-3${winterDeals ? " rounded-2xl border p-4 sm:p-5" : ""}`}>
        <h1 className="text-[1.75rem] font-semibold tracking-tight text-[#0F2320]">
          {filterTitle && !query.trim()
            ? filterTitle
            : result.hits.length > 0
              ? t("found")
              : result.query
                ? t("resultsFor", { query: result.query })
                : t("prompt")}
        </h1>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/search?maxPrice=25"
            className={`rounded-full px-3 py-1 text-xs font-bold border transition ${
              maxPriceNum === 25
                ? "border-[#14532D] bg-[#14532D] text-white"
                : "border-[#E5E7EB] bg-white text-[#14532D] hover:bg-[#ECFDF3]"
            }`}
          >
            {locale === "ar" ? "أقل من ٢٥ ر.س" : "Under SAR 25"}
          </Link>
          <Link
            href="/search?maxPrice=50"
            className={`rounded-full px-3 py-1 text-xs font-bold border transition ${
              maxPriceNum === 50
                ? "border-[#14532D] bg-[#14532D] text-white"
                : "border-[#E5E7EB] bg-white text-[#14532D] hover:bg-[#ECFDF3]"
            }`}
          >
            {locale === "ar" ? "أقل من ٥٠ ر.س" : "Under SAR 50"}
          </Link>
          {Object.entries(COLLECTION_RULES).map(([slug, col]) => (
            <Link
              key={slug}
              href={`/search?collection=${slug}`}
              aria-current={collectionKey === slug ? "page" : undefined}
              className={`rounded-full px-3 py-1 text-xs font-bold border transition ${
                collectionKey === slug
                  ? "border-[#14532D] bg-[#14532D] text-white"
                  : "border-[#E5E7EB] bg-white text-[#0F2320] hover:border-[#22C55E]"
              }`}
            >
              {col[locale]}
            </Link>
          ))}
        </div>
      </div>
      {result.query ? <ViewBeacon event="search_completed" id={result.query} count={result.hits.length} /> : null}
      {(result.query || hasFilterMode) && result.hits.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white px-5 py-8 text-center">
          <p className="font-bold text-[#0F2320]">{t(dealsOnly ? "noDeals" : "empty")}</p>
          {dealsOnly ? (
            <Link href="/instant" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#14532D] underline">
              {t("browseMarketplace")}
            </Link>
          ) : <p className="mt-1 text-sm text-[#5C6B67]">{t("emptyHint")}</p>}
        </div>
      ) : null}
      {best ? (
        <>
          <section className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-[0_12px_32px_-12px_rgba(20,83,45,0.12)] sm:p-7">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#14532D] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
              <StarIcon className="size-3.5 fill-amber-400" />
              <span>{t("bestMatch")}</span>
            </div>
            <div className="grid gap-6 md:grid-cols-[minmax(240px,.85fr)_1.15fr] md:items-center">
              <Link
                href={`/products/${best.product.id}`}
                className="group relative flex aspect-square max-h-80 items-center justify-center overflow-hidden rounded-2xl bg-[#F8FAF8] p-6 border border-[#EAEFEA]"
              >
                <ProductImage
                  productId={best.product.id}
                  categoryId={best.product.categoryId}
                  imageUrl={best.product.imageUrl}
                  alt={textOf(best.product.name, locale)}
                  loading="eager"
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
        </>
      ) : null}
      {shelfHits.length > 0 && (
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {shelfHits.map((hit) => (
            <li key={hit.product.id}>
              <ProductCard product={hit.product} store={hit.store} layout="shelf" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
