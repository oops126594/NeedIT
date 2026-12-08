import { AddToCart } from "@/components/add-to-cart";
import { BackButton } from "@/components/back-button";
import { CheckIcon, ClockIcon, ShieldCheckIcon, StarIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ProductImageGallery } from "@/components/product-image-gallery";
import { ViewBeacon } from "@/components/view-beacon";
import { Link } from "@/i18n/navigation";
import { formatNumber, freshness } from "@/lib/format";
import { effectivePriceStatus, formatSar } from "@/lib/money";
import { photoCredit } from "@/lib/photos";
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
    <div className="flex flex-col gap-7 py-4">
      <ViewBeacon event="product_viewed" id={product.id} />
      <BackButton />

      {/* 3-Column Commercial PDP & COD Buy Box */}
      <main className="grid gap-6 lg:grid-cols-[minmax(300px,1.05fr)_minmax(300px,1fr)_330px] lg:items-start">
        <div>
          <ProductImageGallery
            productId={product.id}
            categoryId={product.categoryId}
            imageUrl={product.imageUrl}
            productName={textOf(product.name, locale)}
            deliveryMinutes={store.deliveryMinMinutes}
            locale={locale}
          />
          {photoCredit(product.id, locale) ? <p className="mt-2 text-xs text-slate-500">{photoCredit(product.id, locale)}</p> : null}
        </div>

        <section className="flex flex-col gap-4 rounded-2xl border border-[#EAEFEA] bg-white p-5 shadow-[0_2px_10px_rgba(20,83,45,0.03)] sm:p-6">
          <div>
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-[#ECFDF3] px-3 py-0.5 font-bold text-[#14532D]">
                {categories(product.categoryId)}
              </span>
              <span className="font-semibold text-[#5C6B67]">
                {textOf(product.brand, locale)}
              </span>
            </div>

            <h1 className="mt-2.5 text-xl font-extrabold leading-snug tracking-tight text-[#0F2320] sm:text-2xl">
              {textOf(product.name, locale)}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 border-b border-[#EAEFEA] pb-3.5 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-[#0F2320]">
                <StarIcon className="size-3.5 fill-amber-400 text-amber-500" />
                {formatNumber(store.rating, locale, 1)}
              </span>
              <Link href={`/stores/${store.id}`} className="font-bold text-[#14532D] hover:underline">
                {tp("viewStore")} · {textOf(store.name, locale)}
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            {effectivePriceStatus(product) === "UNAVAILABLE" || product.priceHalalas <= 0 ? (
              <p className="text-2xl font-extrabold text-slate-500">
                {locale === "ar" ? "السعر غير متوفر حالياً" : "Price unavailable"}
              </p>
            ) : (
              <>
                <p className="text-3xl font-extrabold tabular-nums text-[#0F2320]">
                  {formatSar(product.priceHalalas, locale)}
                </p>
                {product.originalPriceHalalas && product.originalPriceHalalas > product.priceHalalas ? (
                  <p className="text-base font-medium text-slate-400 line-through tabular-nums">
                    {formatSar(product.originalPriceHalalas, locale)}
                  </p>
                ) : null}
              </>
            )}
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                product.stock === "OUT_OF_STOCK"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : product.stock === "LOW_STOCK"
                    ? "border-amber-200 bg-amber-50 text-amber-700"
                    : "border-[#BBF7D0] bg-[#ECFDF3] text-[#14532D]"
              }`}
            >
              {t(stockKey)}
            </span>
          </div>
          <p className="text-xs text-[#5C6B67]">{t(`freshness.${fresh}`)} · VAT included</p>

          <div className="border-t border-[#EAEFEA] pt-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2320]">{tp("aboutItem")}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C6B67]">{textOf(product.description, locale)}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              {product.variant ? (
                <span className="rounded-lg border border-[#EAEFEA] bg-[#F8FAF8] px-2.5 py-1 font-semibold text-[#0F2320]">
                  {locale === "ar" ? "المقاس / الفئة:" : "Variant:"} {textOf(product.variant, locale)}
                </span>
              ) : null}
              {product.sku ? (
                <span className="rounded-lg border border-[#EAEFEA] bg-[#F8FAF8] px-2.5 py-1 font-mono text-[11px] text-[#5C6B67]">
                  SKU: {product.sku}
                </span>
              ) : null}
              {effectivePriceStatus(product) === "VERIFIED" ? (
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800">
                  {locale === "ar" ? "سعر موثق بالريال السعودي (SAR)" : "Verified Saudi Retailer Price (SAR)"}
                </span>
              ) : effectivePriceStatus(product) === "UNAVAILABLE" ? (
                <span className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 font-semibold text-red-700">
                  {locale === "ar" ? "السعر غير متوفر — يتعذر الطلب حالياً" : "Price unavailable — ordering disabled"}
                </span>
              ) : (
                <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800">
                  {locale === "ar" ? "سعر مضاف يدوياً — غير مرتبط بمصدر متجر موثق" : "Unverified price — not linked to a verified store listing"}
                </span>
              )}
              {product.sourceUrl ? (
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[#14532D]/20 bg-[#ECFDF3] px-2.5 py-1 font-bold text-[#14532D] hover:bg-[#14532D] hover:text-white transition"
                >
                  {locale === "ar" ? `التحقق في ${product.retailer?.domain ?? "موقع المتجر"} ↗` : `Verify at ${product.retailer?.domain ?? "retailer"} ↗`}
                </a>
              ) : null}
            </div>
          </div>

          <Link
            href={`/stores/${store.id}`}
            className="mt-1 group flex items-center justify-between rounded-2xl border border-[#EAEFEA] bg-[#F5F7F5] p-3.5 transition hover:border-[#14532D]"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#14532D] text-sm font-extrabold text-[#FDE68A]">
                {initialLetter}
              </span>
              <div>
                <p className="text-sm font-bold text-[#0F2320] group-hover:text-[#14532D]">
                  {textOf(store.name, locale)}
                </p>
                <p className="text-xs text-[#5C6B67]">
                  {textOf(store.area, locale)} · {t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#C2410C] group-hover:underline">
              {tp("viewStore")} →
            </span>
          </Link>
        </section>

        {/* Sticky Commercial Buy Box */}
        <aside className="rounded-2xl border border-[#EAEFEA] bg-white p-5 shadow-[0_2px_10px_rgba(20,83,45,0.03)] lg:sticky lg:top-20">
          {effectivePriceStatus(product) === "UNAVAILABLE" || product.priceHalalas <= 0 ? (
            <p className="text-xl font-extrabold text-slate-500">
              {locale === "ar" ? "السعر غير متوفر" : "Price unavailable"}
            </p>
          ) : (
            <div className="flex flex-wrap items-baseline gap-2">
              <p className="text-2xl font-extrabold tabular-nums text-[#0F2320]">
                {formatSar(product.priceHalalas, locale)}
              </p>
              {product.originalPriceHalalas && product.originalPriceHalalas > product.priceHalalas ? (
                <p className="text-sm font-medium text-slate-400 line-through tabular-nums">
                  {formatSar(product.originalPriceHalalas, locale)}
                </p>
              ) : null}
            </div>
          )}
          <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#14532D]">
            <ClockIcon className="size-3.5" />
            <span>{t("deliveryWindow", { min: formatNumber(store.deliveryMinMinutes, locale), max: formatNumber(store.deliveryMaxMinutes, locale) })}</span>
          </p>
          <p className="mt-1 text-xs text-[#5C6B67]">
            {textOf(store.area, locale)} · {t("distance", { distance: formatNumber(store.distanceKm, locale, 1) })}
          </p>

          <div className="mt-4">
            <AddToCart productId={product.id} withQuantity />
          </div>

          <ul className="mt-5 space-y-2 border-t border-[#EAEFEA] pt-4 text-xs font-medium text-[#0F2320]">
            <li className="flex items-center gap-2">
              <CheckIcon className="size-3.5 shrink-0 text-[#16A34A]" />
              <span>{tp("secureCheckout")}</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheckIcon className="size-3.5 shrink-0 text-[#14532D]" />
              <span>{tp("liveInventory")}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckIcon className="size-3.5 shrink-0 text-[#16A34A]" />
              <span>{tp("localDelivery")}</span>
            </li>
          </ul>

          <div className="mt-4 border-t border-[#EAEFEA] pt-3 text-[11px] text-[#5C6B67]">
            {tp("soldBy", { store: textOf(store.name, locale) })}
          </div>
        </aside>
      </main>

      {related.length > 0 ? (
        <section className="border-t border-[#EAEFEA] pt-7">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-[#0F2320]">{tp("similar")}</h2>
            <p className="mt-0.5 text-xs text-[#5C6B67]">{tp("similarHelp")}</p>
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
