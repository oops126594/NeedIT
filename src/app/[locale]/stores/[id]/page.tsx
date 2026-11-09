import { BackButton } from "@/components/back-button";
import { StarIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ViewBeacon } from "@/components/view-beacon";
import { isAppLocale } from "@/i18n/routing";
import { readCatalog } from "@/lib/records";
import { stockRank } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import { storeCoverImage, storeEmoji } from "@/lib/store-photos";
import { textOf } from "@/lib/text";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const store = (await readCatalog()).stores.find((item) => item.id === id);
  if (!isAppLocale(locale) || !store) return { title: "NEEDIT" };
  return { title: store.name[locale] };
}

export default async function StorePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  if (!isAppLocale(locale)) notFound();
  setRequestLocale(locale);
  const catalog = await readCatalog();
  const store = catalog.stores.find((item) => item.id === id);
  if (!store) notFound();
  const t = await getTranslations("Common");
  const tStore = await getTranslations("Store");
  const categories = await getTranslations("Categories");
  const products = catalog.products
    .filter((product) => product.storeId === store.id)
    .sort(
      (a, b) => stockRank(a.stock) - stockRank(b.stock) || a.name[locale].localeCompare(b.name[locale], locale),
    );

  const initialLetter = textOf(store.name, locale).charAt(0).toUpperCase();

  return (
    <div className="flex flex-col gap-6 px-4 py-5">
      <ViewBeacon event="store_viewed" id={store.id} />
      <BackButton />

      {/* Flagship Store Profile Header */}
      <section className="relative overflow-hidden rounded-[2.25rem] border border-slate-200/80 bg-white shadow-xs">
        {/* Flagship Store Cover Photography */}
        <div className="relative h-44 w-full overflow-hidden bg-slate-900 sm:h-52">
          <img
            src={storeCoverImage(store.id)}
            alt=""
            className="size-full object-cover opacity-80 brightness-95 filter transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        </div>

        <div className="relative -mt-12 px-6 pb-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            {/* Store Avatar & Titles */}
            <div className="flex items-end gap-4">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-white text-3xl shadow-xl sm:size-28 sm:text-4xl ring-1 ring-slate-100">
                <span className="text-4xl sm:text-5xl">{storeEmoji(store.id)}</span>
              </div>
              <div className="min-w-0 pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
                    {textOf(store.name, locale)}
                  </h1>
                  <span className="flex size-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white shadow-xs" title="Verified Partner">
                    ✓
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-muted">
                  {textOf(store.area, locale)} · Riyadh
                </p>
              </div>
            </div>

            {/* Status & Rating Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  store.isOpen
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                <span className={`size-2 rounded-full ${store.isOpen ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
                <span>{store.isOpen ? t("open") : t("closed")}</span>
              </span>

              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                <StarIcon className="size-3.5 fill-amber-400 text-amber-400" />
                <span>{formatNumber(store.rating, locale, 1)}</span>
                <span className="text-amber-600/70 font-normal">
                  ({formatNumber(store.reviewCount, locale)})
                </span>
              </span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 border border-slate-200/70">
              <span className="text-accent">⚡</span>
              <span>
                {t("deliveryWindow", {
                  min: formatNumber(store.deliveryMinMinutes, locale),
                  max: formatNumber(store.deliveryMaxMinutes, locale),
                })}
              </span>
            </span>
            <span className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 border border-slate-200/70">
              <span className="text-emerald-500">📍</span>
              <span>{t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 border border-slate-200/70">
              <span className="text-blue-500">📦</span>
              <span>{products.length} Products</span>
            </span>
          </div>

          {/* Category Tags */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {store.categories.map((category) => (
              <li
                key={category}
                className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs"
              >
                {categories(category)}
              </li>
            ))}
          </ul>

          {!store.isOpen ? (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-800">
              {tStore("closedNote")}
            </p>
          ) : null}
        </div>
      </section>

      {/* Store Products Shelf */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">{tStore("products")}</h2>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-muted">
            {products.length} {products.length === 1 ? "item" : "items"}
          </span>
        </div>

        {products.length === 0 ? (
          <div className="rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-xs">
            <p className="font-bold text-slate-800">{tStore("empty")}</p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} store={store} layout="shelf" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
