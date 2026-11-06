import { AddToCart } from "@/components/add-to-cart";
import { BackButton } from "@/components/back-button";
import { StarIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ViewBeacon } from "@/components/view-beacon";
import { Link } from "@/i18n/navigation";
import { formatNumber, freshness } from "@/lib/format";
import { formatSar } from "@/lib/money";
import { photoCredit, productImage } from "@/lib/photos";
import { readCatalog } from "@/lib/records";
import { textOf } from "@/lib/text";
import { isAppLocale } from "@/i18n/routing";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params;
  const catalog = await readCatalog();
  const product = catalog.products.find((item) => item.id === id);
  if (!isAppLocale(locale) || !product) return { title: "NEEDIT" };
  return { title: product.name[locale] };
}

export default async function ProductPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!isAppLocale(locale)) notFound();
  setRequestLocale(locale);
  const catalog = await readCatalog();
  const product = catalog.products.find((item) => item.id === id);
  const store = product ? catalog.stores.find((item) => item.id === product.storeId) : undefined;
  if (!product || !store) notFound();

  const t = await getTranslations("Common");
  const tp = await getTranslations("Product");
  const categories = await getTranslations("Categories");
  const fresh = freshness(product.inventoryUpdatedAt);
  const stockKey = product.stock === "IN_STOCK" ? "inStock" : product.stock === "LOW_STOCK" ? "lowStock" : "outOfStock";
  const related = catalog.products.flatMap((item) => {
    if (item.id === product.id || item.categoryId !== product.categoryId || item.stock === "OUT_OF_STOCK") return [];
    const itemStore = catalog.stores.find((candidate) => candidate.id === item.storeId);
    return itemStore?.isOpen ? [{ product: item, store: itemStore }] : [];
  }).slice(0, 5);

  const initialLetter = textOf(store.name, locale).charAt(0).toUpperCase();

  return (
    <div className="flex flex-col gap-8 px-4 py-5">
      <ViewBeacon event="product_viewed" id={product.id} />
      <BackButton />

      <main className="grid gap-8 lg:grid-cols-[minmax(320px,1.1fr)_minmax(300px,1fr)_320px] lg:items-start">
        {/* Left Column: Product Image Showcase */}
        <div>
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-gradient-to-b from-[#faf9f6] via-[#f7f6f2] to-[#f0efe9] p-8 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04]">
            <span className="absolute bottom-8 left-1/4 h-8 w-1/2 rounded-full bg-slate-900/10 blur-2xl transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
            <img
              src={productImage(product.id, product.categoryId)}
              alt={textOf(product.name, locale)}
              className="relative aspect-square w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-108"
            />
            {/* Top-end Delivery Time Badge */}
            <span className="absolute end-4 top-4 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-xs font-black text-slate-800 shadow-xs backdrop-blur-md">
              ⚡ {formatNumber(store.deliveryMinMinutes, locale)}m delivery
            </span>
          </div>
          {photoCredit(product.id, locale) ? <p className="mt-2 text-xs text-muted">{photoCredit(product.id, locale)}</p> : null}
        </div>

        {/* Center Column: Product Details */}
        <section className="flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent-text">
                {categories(product.categoryId)}
              </span>
              <span className="text-xs font-bold text-muted">
                {textOf(product.brand, locale)}
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl">
              {textOf(product.name, locale)}
            </h1>

            {/* Store Link & Rating Row */}
            <div className="mt-3 flex flex-wrap items-center gap-3 border-b border-slate-100 pb-4">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800">
                <StarIcon className="size-3.5 fill-amber-400 text-amber-500" />
                {formatNumber(store.rating, locale, 1)}
              </span>
              <Link href={`/stores/${store.id}`} className="text-xs font-bold text-accent-text hover:underline">
                {tp("viewStore")} · {textOf(store.name, locale)}
              </Link>
            </div>
          </div>

          {/* Price & Stock */}
          <div className="flex items-baseline gap-3">
            <p className="text-3xl font-black tabular-nums text-slate-900 sm:text-4xl">
              {formatSar(product.priceHalalas, locale)}
            </p>
            <span
              className={`rounded-md border px-2.5 py-1 text-xs font-bold ${
                product.stock === "OUT_OF_STOCK"
                  ? "border-rose-200 bg-rose-50 text-rose-600"
                  : product.stock === "LOW_STOCK"
                    ? "border-amber-200 bg-amber-50 text-amber-700"
                    : "border-emerald-200 bg-emerald-50 text-emerald-600"
              }`}
            >
              {t(stockKey)}
            </span>
          </div>
          <p className="text-xs text-muted">{t(`freshness.${fresh}`)}</p>

          {/* Description Card */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs">
            <h2 className="font-extrabold text-slate-900">{tp("aboutItem")}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{textOf(product.description, locale)}</p>
          </div>

          {/* Store Partner Card */}
          <Link
            href={`/stores/${store.id}`}
            className="group flex items-center justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-2xs transition hover:border-accent/40 hover:shadow-sm"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-accent to-[#ff7563] text-lg font-black text-white shadow-xs">
                {initialLetter}
              </span>
              <div>
                <p className="font-extrabold text-slate-900 group-hover:text-accent-text transition-colors">
                  {textOf(store.name, locale)}
                </p>
                <p className="text-xs text-muted">
                  {textOf(store.area, locale)} · {t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-accent-text group-hover:underline">
              {tp("viewStore")} →
            </span>
          </Link>
        </section>

        {/* Right Column: Sticky Checkout Box */}
        <aside className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:sticky lg:top-24">
          <p className="text-3xl font-black tabular-nums text-slate-900">
            {formatSar(product.priceHalalas, locale)}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
            <span>⚡</span>
            <span>{t("deliveryWindow", { min: formatNumber(store.deliveryMinMinutes, locale), max: formatNumber(store.deliveryMaxMinutes, locale) })}</span>
          </p>
          <p className="mt-1 text-xs text-muted">
            {textOf(store.area, locale)} · {t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}
          </p>

          <div className="mt-5">
            <AddToCart productId={product.id} withQuantity />
          </div>

          <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-xs font-semibold text-slate-600">
            <li className="flex items-center gap-2">
              <span className="flex size-4.5 items-center justify-center rounded-full bg-emerald-100 text-[10px] text-emerald-700 font-bold">✓</span>
              <span>{tp("secureCheckout")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="flex size-4.5 items-center justify-center rounded-full bg-emerald-100 text-[10px] text-emerald-700 font-bold">✓</span>
              <span>{tp("liveInventory")}</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="flex size-4.5 items-center justify-center rounded-full bg-emerald-100 text-[10px] text-emerald-700 font-bold">✓</span>
              <span>{tp("localDelivery")}</span>
            </li>
          </ul>

          <p className="mt-4 text-[11px] text-muted">
            {tp("soldBy", { store: textOf(store.name, locale) })}
          </p>
        </aside>
      </main>

      {/* Similar Products */}
      {related.length > 0 ? (
        <section className="border-t border-slate-200/80 pt-8">
          <div className="mb-4">
            <h2 className="text-2xl font-black text-slate-900">{tp("similar")}</h2>
            <p className="mt-0.5 text-xs text-muted">{tp("similarHelp")}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((item) => (
              <li key={item.product.id}>
                <ProductCard product={item.product} store={item.store} layout="shelf" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
