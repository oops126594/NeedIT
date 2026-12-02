import { BackButton } from "@/components/back-button";
import { BagIcon, CheckIcon, LightningIcon, PinIcon, StarIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ViewBeacon } from "@/components/view-beacon";
import { isAppLocale } from "@/i18n/routing";
import { readCatalog } from "@/lib/records";
import { stockRank } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import { storeCoverImage } from "@/lib/store-photos";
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

  return (
    <div className="flex flex-col gap-6 px-4 py-5">
      <ViewBeacon event="store_viewed" id={store.id} />
      <BackButton />

      {/* Flagship Store Profile Header */}
      <section className="relative overflow-hidden rounded-3xl border border-[#EAEFEA] bg-white shadow-[0_2px_10px_rgba(20,83,45,0.03)]">
        {/* Flagship Store Cover Photography */}
        <div className="relative h-44 w-full overflow-hidden bg-[#14532D] sm:h-52">
          <img
            src={storeCoverImage(store.id)}
            alt=""
            className="size-full object-cover opacity-80 brightness-90 transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F3F22]/85 via-[#14532D]/30 to-transparent" />
          <div className="awning-scallops absolute inset-x-0 bottom-0 h-3" aria-hidden="true" />
        </div>

        <div className="relative -mt-12 px-6 pb-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            {/* Store Photo Emblem & Titles */}
            <div className="flex items-end gap-4">
              <div className="size-24 shrink-0 overflow-hidden rounded-full border-4 border-white bg-[#FDEBC8] shadow-lg sm:size-28">
                <img
                  src={storeCoverImage(store.id)}
                  alt={textOf(store.name, locale)}
                  className="size-full object-cover"
                />
              </div>
              <div className="min-w-0 pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-[#0F2320] sm:text-3xl">
                    {textOf(store.name, locale)}
                  </h1>
                  <span
                    className="flex size-5 items-center justify-center rounded-full bg-[#14532D] text-[#FDE68A] shadow-xs"
                    title="Verified Partner"
                  >
                    <CheckIcon className="size-3" />
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-[#5C6B67]">
                  {textOf(store.area, locale)} · Riyadh
                </p>
              </div>
            </div>

            {/* Status & Rating Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  store.isOpen
                    ? "bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                <span className={`size-2 rounded-full ${store.isOpen ? "bg-[#16A34A] animate-pulse" : "bg-red-500"}`} />
                <span>{store.isOpen ? t("open") : t("closed")}</span>
              </span>

              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                <StarIcon className="size-3.5 fill-amber-400 text-amber-500" />
                <span>{formatNumber(store.rating, locale, 1)}</span>
                <span className="text-amber-600/70 font-normal">
                  ({formatNumber(store.reviewCount, locale)})
                </span>
              </span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#EAEFEA] pt-4 text-xs font-bold text-[#0F2320]">
            <span className="flex items-center gap-1.5 rounded-full bg-[#F5F7F5] px-3.5 py-1.5 border border-[#E5E7EB]">
              <LightningIcon className="size-3.5 text-[#14532D]" />
              <span>
                {t("deliveryWindow", {
                  min: formatNumber(store.deliveryMinMinutes, locale),
                  max: formatNumber(store.deliveryMaxMinutes, locale),
                })}
              </span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-[#F5F7F5] px-3.5 py-1.5 border border-[#E5E7EB]">
              <PinIcon className="size-3.5 text-[#16A34A]" />
              <span>{t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}</span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-[#F5F7F5] px-3.5 py-1.5 border border-[#E5E7EB]">
              <BagIcon className="size-3.5 text-[#14532D]" />
              <span>{products.length} {locale === "ar" ? "منتج" : "Products"}</span>
            </span>
          </div>

          {/* Category Tags */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {store.categories.map((category) => (
              <li
                key={category}
                className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#5C6B67]"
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
          <h2 className="text-xl font-extrabold text-[#0F2320]">{tStore("products")}</h2>
          <span className="rounded-full bg-[#F2F4F3] px-3 py-1 text-xs font-bold text-[#5C6B67]">
            {products.length} {products.length === 1 ? "item" : "items"}
          </span>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-[#EAEFEA] bg-white p-8 text-center">
            <p className="font-bold text-[#0F2320]">{tStore("empty")}</p>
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
