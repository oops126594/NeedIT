import { hasVerifiedProductImage, categoryImage } from "@/lib/photos";
import { RecentSearches } from "@/components/recent-searches";
import { Link } from "@/i18n/navigation";
import { CATEGORY_IDS } from "@/lib/catalog";
import { readCatalog } from "@/lib/records";
import { resolveLocale } from "@/lib/locale";
import { textOf } from "@/lib/text";
import { formatSar, isProductPurchasable, productDiscount } from "@/lib/money";
import { storefrontCampaign } from "@/lib/offer-calendar";
import {
  ArrowRightIcon,
  BagIcon,
  CategoryIcon,
  CategoryMark,
  GridIcon,
  LightningIcon,
  PinIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StoreIcon,
} from "@/components/icons";
import { getTranslations } from "next-intl/server";
import { connection } from "next/server";
import { FlashDeals, type FlashDealItem } from "@/components/flash-deals";
import { StorefrontShelf } from "@/components/storefront-shelf";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { StoreCard } from "@/components/store-card";
import { MARKETPLACE_CATEGORIES } from "@/lib/commercial-marketplace-catalog";
import type { CategoryId } from "@/lib/types";

const FEATURED_CATEGORIES: Array<{
  id: CategoryId;
  subEn: string;
  subAr: string;
}> = [
  { id: "sweets", subEn: "Dates & Chocolate", subAr: "تمور وشوكولاتة" },
  { id: "coffee", subEn: "Specialty V60", subAr: "قهوة مختصة" },
  { id: "groceries", subEn: "Honey & Olive Oil", subAr: "عسل وزيت زيتون" },
  { id: "mobile-accessories", subEn: "Chargers & Power", subAr: "شواحن وبطاريات" },
  { id: "gaming", subEn: "PC Peripherals", subAr: "ملحقات قيمنق" },
  { id: "tech", subEn: "Monitors & Gear", subAr: "شاشات وتقنية" },
  { id: "pharmacy", subEn: "Daily Care", subAr: "مستلزمات صيدلية" },
  { id: "supplements", subEn: "Vitamins & Omega", subAr: "فيتامينات ومكملات" },
  { id: "beauty", subEn: "Skin & Hair Care", subAr: "العناية والجمال" },
  { id: "home", subEn: "Clocks & Home", subAr: "المنزل والديكور" },
  { id: "kitchen", subEn: "Kitchen & Storage", subAr: "المطبخ والمائدة" },
  { id: "perfume", subEn: "Oud & Fragrance", subAr: "عود وعطور" },
  { id: "sports", subEn: "Fitness Gear", subAr: "رياضة ولياقة" },
  { id: "pets", subEn: "Pet Nutrition", subAr: "مستلزمات الحيوانات" },
];

const SERVICES = [
  {
    href: "/services/delivery",
    icon: "lightning",
    title: "deliveryTitle",
    body: "deliveryBody",
  },
  {
    href: "/services/fuel",
    icon: "pin",
    title: "fuelTitle",
    body: "fuelBody",
  },
  {
    href: "/support",
    icon: "shield",
    title: "homeHelpTitle",
    body: "homeHelpBody",
  },
  {
    href: "/stores",
    icon: "bag",
    title: "moreTitle",
    body: "moreBody",
  },
] as const;

function ServiceGlyph({ kind }: { kind: (typeof SERVICES)[number]["icon"] }) {
  if (kind === "lightning") return <LightningIcon className="size-6" />;
  if (kind === "pin") return <PinIcon className="size-6" />;
  if (kind === "shield") return <ShieldCheckIcon className="size-6" />;
  return <BagIcon className="size-6" />;
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  await connection();
  const campaign = storefrontCampaign();
  const isAr = locale === "ar";
  const t = await getTranslations("Home");
  const categories = await getTranslations("Categories");
  const catalog = await readCatalog();

  const available = catalog.products.flatMap((product) => {
    const store = catalog.stores.find((item) => item.id === product.storeId);
    if (!store || !store.isOpen || !isProductPurchasable(product)) return [];
    return [{ product, store }];
  });

  const verifiedAvailable = available.filter(({ product }) =>
    hasVerifiedProductImage(product.id, product.imageUrl),
  );

  const categoryCountMap = new Map<CategoryId, number>();
  for (const { product } of available) {
    categoryCountMap.set(product.categoryId, (categoryCountMap.get(product.categoryId) ?? 0) + 1);
  }

  const preferredHeroIds = ["farah-02", "noor-01", "bun-v60", "salla-06", "tamr-sukari"];
  const heroItems = [
    ...preferredHeroIds
      .map((id) => verifiedAvailable.find(({ product }) => product.id === id))
      .filter((x): x is (typeof verifiedAvailable)[number] => Boolean(x)),
    ...verifiedAvailable,
  ]
    .filter((item, idx, arr) => arr.findIndex((x) => x.product.id === item.product.id) === idx)
    .slice(0, 3);

  const groceryFeature =
    verifiedAvailable.find(({ product }) => product.categoryId === "sweets" || product.categoryId === "groceries") ??
    heroItems[0];
  const techFeature =
    verifiedAvailable.find(
      ({ product }) => product.categoryId === "tech" || product.categoryId === "gaming" || product.categoryId === "audio",
    ) ?? heroItems[1];

  const recommendedPool = [...verifiedAvailable, ...available];
  const recommendedPicks: typeof available = [];
  const seenCats = new Set<string>();
  for (const entry of recommendedPool) {
    if (recommendedPicks.length >= 10) break;
    if (!seenCats.has(entry.product.categoryId)) {
      seenCats.add(entry.product.categoryId);
      recommendedPicks.push(entry);
    }
  }
  for (const entry of recommendedPool) {
    if (recommendedPicks.length >= 10) break;
    if (!recommendedPicks.some((pick) => pick.product.id === entry.product.id)) {
      recommendedPicks.push(entry);
    }
  }

  const recIds = new Set(recommendedPicks.map((x) => x.product.id));
  const recentlyUpdated = [...verifiedAvailable, ...available]
    .filter((item, idx, arr) => arr.findIndex((x) => x.product.id === item.product.id) === idx)
    .filter((item) => !recIds.has(item.product.id))
    .sort((a, b) => b.product.inventoryUpdatedAt.localeCompare(a.product.inventoryUpdatedAt))
    .slice(0, 5);

  const featuredStores = (
    catalog.stores.filter((store) => store.isOpen).length >= 4
      ? catalog.stores.filter((store) => store.isOpen)
      : catalog.stores
  ).slice(0, 4);

  const discounted = available.flatMap(({ product, store }) => {
    const discount = productDiscount(product);
    return discount ? [{ product, store, ...discount }] : [];
  }).sort((a, b) => b.discountPercent - a.discountPercent);
  const hasDeals = discounted.length > 0;

  const expressOfferIds = [
    "farah-02",
    "bun-v60",
    "tamr-sukari",
    "watar-04",
    "noor-01",
    "pixel-02",
    "shifa-02",
    "lamsa-06",
  ];

  const flashDeals: FlashDealItem[] = discounted.slice(0, 8);
  for (const id of expressOfferIds) {
    if (flashDeals.length >= 8) break;
    const match = verifiedAvailable.find(({ product }) => product.id === id);
    if (match && !flashDeals.some((d) => d.product.id === match.product.id)) {
      flashDeals.push({ product: match.product, store: match.store });
    }
  }
  for (const item of verifiedAvailable) {
    if (flashDeals.length >= 8) break;
    if (!flashDeals.some((d) => d.product.id === item.product.id)) {
      flashDeals.push({ product: item.product, store: item.store });
    }
  }

  const collections = [
    {
      key: "essentials",
      href: "/search?collection=essentials",
      titleEn: "Everyday Essentials",
      titleAr: "الأساسيات اليومية",
      tagEn: "PANTRY & HOME CARE",
      tagAr: "المقاضي والمنزل",
      topBorder: "border-t-2 border-t-[#14532D]",
      items: verifiedAvailable.filter(({ product }) =>
        ["groceries", "bakery", "beverages", "cleaning", "snacks"].includes(product.categoryId),
      ),
    },
    {
      key: "under25",
      href: "/search?maxPrice=25",
      titleEn: "Curated Under SAR 25",
      titleAr: "مختارات بأقل من ٢٥ ر.س",
      tagEn: "EVERYDAY VALUE",
      tagAr: "قيمة سريعة",
      topBorder: "border-t-2 border-t-[#22C55E]",
      items: verifiedAvailable.filter(({ product }) => product.priceHalalas <= 2500),
    },
    {
      key: "under50",
      href: "/search?maxPrice=50",
      titleEn: "Curated Under SAR 50",
      titleAr: "مختارات بأقل من ٥٠ ر.س",
      tagEn: "POPULAR SELECTION",
      tagAr: "الأكثر طلباً",
      topBorder: "border-t-2 border-t-[#D97706]",
      items: verifiedAvailable.filter(({ product }) => product.priceHalalas <= 5000),
    },
    {
      key: "home",
      href: "/search?collection=home",
      titleEn: "Home Upgrade",
      titleAr: "تطوير المنزل",
      tagEn: "LIVING & SMART HOME",
      tagAr: "مطبخ ومنزل ذكي",
      topBorder: "border-t-2 border-t-[#14532D]",
      items: verifiedAvailable.filter(({ product }) =>
        ["home", "kitchen", "smart-home", "tools", "gardening"].includes(product.categoryId),
      ),
    },
    {
      key: "beauty",
      href: "/search?collection=beauty",
      titleEn: "Beauty & Care",
      titleAr: "الجمال والعناية",
      tagEn: "FRAGRANCE & WELLNESS",
      tagAr: "عطور وعناية",
      topBorder: "border-t-2 border-t-[#22C55E]",
      items: verifiedAvailable.filter(({ product }) =>
        ["beauty", "perfume", "wellness", "pharmacy"].includes(product.categoryId),
      ),
    },
    {
      key: "electronics",
      href: "/search?collection=electronics",
      titleEn: "Electronics & Gear",
      titleAr: "التقنية والأجهزة",
      tagEn: "APPLE, AUDIO & GAMING",
      tagAr: "شواحن، صوتيات وقيمنق",
      topBorder: "border-t-2 border-t-[#D97706]",
      items: verifiedAvailable.filter(({ product }) =>
        ["tech", "gaming", "audio", "mobile-accessories", "watches"].includes(product.categoryId),
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-7 sm:gap-9">
      {/* 1. MOBILE EXECUTIVE BANNER */}
      <section className="md:hidden">
        <div data-winter={campaign ? "hero" : undefined} className="relative isolate overflow-hidden rounded-2xl bg-[#14532D] p-5 text-white shadow-sm">
          {campaign && <div className="winter-snow" aria-hidden="true" />}
          <div className="relative flex items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white/15 border border-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                <LightningIcon className="size-3" />
                <span>{isAr ? "توصيل ١٥–٢٥ دقيقة" : "15–25 min dispatch"}</span>
              </span>
              <h1 className="mt-2 text-lg font-bold leading-snug tracking-tight">
                {isAr ? "متاجر موثقة في جميع أنحاء السعودية، إلى بابك" : "Verified Stores All Over Saudi Arabia, Delivered Rapidly"}
              </h1>
            </div>
            <Link
              href="/instant"
              className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-white px-3.5 text-xs font-bold text-[#14532D] shadow-xs transition-colors hover:bg-[#E9FAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isAr ? "تسوق" : "Explore"}
            </Link>
          </div>
        </div>

      </section>

      {/* 2. DESKTOP ARCHITECTURAL HERO SECTION */}
      <section data-winter={campaign ? "hero" : undefined} className="relative isolate hidden overflow-hidden rounded-2xl bg-gradient-to-br from-[#14532D] via-[#156035] to-[#0F3F22] text-white shadow-sm md:block">
        <div aria-hidden="true" className={campaign ? "winter-snow" : "pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-[#22C55E]/15 blur-3xl"} />

        <div className="relative z-10 grid items-center gap-8 px-10 py-10 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A]">
              <LightningIcon className="size-3.5" />
              <span>{isAr ? "التجارة الفورية في جميع أنحاء السعودية · ١٥–٢٥ دقيقة" : "Saudi Arabia Instant Commerce · 15–25 Min Dispatch"}</span>
            </div>

            <h1 className="max-w-xl text-3xl font-bold tracking-tight text-white lg:text-[40px] lg:leading-[1.14]">
              {isAr
                ? "تسوق من المتاجر المعتمدة في جميع أنحاء السعودية بسرعة ودقة"
                : "Verified retail all over Saudi Arabia, fulfilled at enterprise speed."}
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-emerald-50/85">
              {t("bannerBody")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/instant"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-[#14532D] shadow-xs transition hover:bg-[#FDE68A] active:scale-98"
              >
                <span>{isAr ? "تسوق الماركت الفوري" : "Explore Express Hub"}</span>
                <ArrowRightIcon className="size-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/stores"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <StoreIcon className="size-4" />
                <span>{isAr ? "تصفح المتاجر الشريكة" : "Browse Partner Stores"}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 border-t border-white/15 pt-4 text-xs font-medium text-emerald-50/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon className="size-4" />
                <span>{isAr ? `${catalog.stores.length} متجراً معتمداً` : `${catalog.stores.length} Verified Retailers`}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BagIcon className="size-4" />
                <span>{isAr ? "الدفع عند الاستلام أو مدى" : "Cash & Mada on Delivery"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PinIcon className="size-4" />
                <span>{isAr ? "تتبع حي بالخريطة" : "Live GPS Courier Tracking"}</span>
              </span>
            </div>
          </div>

          {/* Structured 3-Product Catalog Frame */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs">
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-emerald-50/90">
                <span className="uppercase tracking-wider">{isAr ? "منتجات جاهزة للشحن" : "Ready for Immediate Dispatch"}</span>
                <span className="rounded bg-[#FDE68A] px-2 py-0.5 text-[10px] font-bold text-[#14532D]">
                  {available.length}+ SKUs
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {heroItems.map(({ product, store }) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[#0F2320] shadow-xs transition hover:border-[#22C55E]"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#F8FAFC] p-1.5">
                      <ProductImage
                        productId={product.id}
                        categoryId={product.categoryId}
                        imageUrl={product.imageUrl}
                        alt={textOf(product.name, locale)}
                        loading="eager"
                        className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-2">
                      <p className="line-clamp-1 text-[11px] font-semibold text-[#0F2320]">
                        {textOf(product.name, locale)}
                      </p>
                      <p className="mt-0.5 text-[11px] font-bold text-[#14532D] tabular-nums">
                        {formatSar(product.priceHalalas, locale)}
                      </p>
                      <p className="text-[10px] text-[#5C6B67] truncate">
                        {store.deliveryMinMinutes}m ETA
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {campaign && (
        <section data-winter="banner" className="relative isolate overflow-hidden rounded-2xl text-white">
          <div aria-hidden="true" className="winter-snow" />
          <div className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
              {t(hasDeals ? (campaign === "twelve-twelve" ? "twelveTwelveDeals" : "winterDeals") : "winterPicks")}
            </h2>
            <Link
              href={hasDeals ? "/search?collection=deals" : "/instant"}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#E9FAF8] px-4 text-sm font-bold text-[#0C383C] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t(hasDeals ? "shopDeals" : "shopPicks")}
              <ArrowRightIcon className="size-4 rtl:rotate-180" />
            </Link>
          </div>
        </section>
      )}

      <div className="-mt-3 grid grid-cols-4 gap-2 sm:-mt-5 md:hidden">
        {FEATURED_CATEGORIES.slice(0, 4).map((cat) => {
          const catSrc = categoryImage(cat.id);
          return (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="group flex flex-col items-center rounded-xl border border-[#E5E7EB] bg-white p-2 text-center shadow-2xs"
            >
              <span className="flex size-12 items-center justify-center overflow-hidden rounded-lg bg-[#F8FAFC] p-1">
                {catSrc ? (
                  <img src={catSrc} alt="" className="size-full rounded-md object-cover" />
                ) : (
                  <CategoryIcon id={cat.id} className="size-6" />
                )}
              </span>
              <span className="mt-1.5 line-clamp-1 text-[11px] font-semibold text-[#0F2320]">
                {categories(cat.id)}
              </span>
            </Link>
          );
        })}
      </div>

      {/* 3. FEATURED CATEGORIES */}
      <section>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <GridIcon className="size-5 shrink-0" />
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">
                {isAr ? "الأقسام الرئيسية" : "Featured Departments"}
              </h2>
            </div>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline sm:text-sm"
          >
            <span>{isAr ? `جميع الأقسام (${categoryCountMap.size})` : `View all ${categoryCountMap.size} departments`}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {FEATURED_CATEGORIES.map((cat) => {
            const catSrc = categoryImage(cat.id);
            const count = categoryCountMap.get(cat.id) ?? 0;
            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.id}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="line-clamp-1 text-sm font-bold text-[#0F2320] group-hover:text-[#14532D]">
                      {categories(cat.id)}
                    </h3>
                    <p className="text-[11px] font-medium text-[#5C6B67]">
                      {isAr ? cat.subAr : cat.subEn}
                    </p>
                  </div>
                  <CategoryMark id={cat.id} className="size-8 rounded-lg" iconClassName="size-4.5" />
                </div>

                <div className="mt-3 flex items-end justify-between">
                  <span className="rounded-md border border-[#E5E7EB] bg-[#F5F7F5] px-2 py-0.5 text-[10px] font-semibold text-[#14532D]">
                    {count} {isAr ? "منتج" : "items"}
                  </span>
                  <div className="size-11 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC]">
                    {catSrc ? (
                      <img
                        src={catSrc}
                        alt=""
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <CategoryIcon id={cat.id} className="size-6 m-auto mt-2.5" />
                    )}
                  </div>
                </div>
              </Link>
            );
          })}

          <Link
            href="/categories"
            className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-[#14532D] bg-[#14532D] p-4 text-center text-white shadow-xs transition hover:bg-[#0F3F22]"
          >
            <span className="flex size-10 items-center justify-center rounded-lg bg-white text-[#14532D] shadow-xs transition-transform group-hover:translate-x-0.5">
              <ArrowRightIcon className="size-5 rtl:rotate-180" />
            </span>
            <div>
              <span className="block text-sm font-bold text-[#FDE68A]">
                {isAr ? `جميع الأقسام (${categoryCountMap.size})` : `All ${categoryCountMap.size} Departments`}
              </span>
              <span className="text-[11px] font-medium text-emerald-100/80">
                {isAr ? "تصفح الدليل الكامل" : "Full catalog index"}
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. SHOP BY COLLECTION (Formal Amazon-Inspired 2x2 Merchandising Grids) */}
      <section>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <SparklesIcon className="size-5 shrink-0" />
            <h2 className="text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">
              {isAr ? "مجموعات التسوق المختارة" : "Shop by Collection"}
            </h2>
          </div>
          <Link
            href="/search?maxPrice=50"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline sm:text-sm"
          >
            <span>{isAr ? "استعراض الكل" : "Browse collections"}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((col) => {
            const previewItems = col.items.slice(0, 4);
            return (
              <Link
                key={col.key}
                href={col.href}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-[#14532D] hover:shadow-md ${col.topBorder}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#5C6B67]">
                      {isAr ? col.tagAr : col.tagEn}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-[#0F2320] group-hover:text-[#14532D]">
                      {isAr ? col.titleAr : col.titleEn}
                    </h3>
                  </div>
                  <span className="rounded-md border border-[#E5E7EB] bg-[#F5F7F5] px-2 py-0.5 text-[11px] font-bold text-[#14532D]">
                    {col.items.length} {isAr ? "صنف" : "items"}
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {previewItems.map(({ product }) => (
                    <div
                      key={product.id}
                      className="flex flex-col rounded-xl border border-[#E5E7EB]/80 bg-[#F8FAFC] p-2.5"
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-lg bg-white p-1.5">
                        <ProductImage
                          productId={product.id}
                          categoryId={product.categoryId}
                          imageUrl={product.imageUrl}
                          compact
                          alt={textOf(product.name, locale)}
                          className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="mt-1.5 line-clamp-1 text-[11px] font-semibold text-[#0F2320]">
                        {textOf(product.name, locale)}
                      </span>
                      <span className="text-[11px] font-bold text-[#14532D] tabular-nums">
                        {formatSar(product.priceHalalas, locale)}
                      </span>
                    </div>
                  ))}
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#14532D] group-hover:underline">
                  <span>{isAr ? "عرض المجموعة" : "View collection"}</span>
                  <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. FEATURED DEALS & EXPRESS PICKS */}
      <FlashDeals deals={flashDeals} winter={Boolean(campaign)} />

      {/* 6. RECOMMENDED PRODUCTS GRID */}
      <section>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">
              {isAr ? "توصيات مختارة لك" : "Recommended Products"}
            </h2>
            <p className="text-xs text-[#5C6B67]">
              {isAr ? "منتجات متوفرة مباشرة من المتاجر في جميع أنحاء السعودية" : "In-stock selections from open verified merchants all over Saudi Arabia"}
            </p>
          </div>
          <Link
            href="/instant"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline sm:text-sm"
          >
            <span>{isAr ? "عرض المزيد" : "View more"}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {recommendedPicks.map(({ product, store }) => (
            <li key={product.id}>
              <ProductCard product={product} store={store} layout="shelf" />
            </li>
          ))}
        </ul>
      </section>

      {/* 7. EXECUTIVE EDITORIAL PROMOTIONAL BANNERS */}
      <section className="grid gap-4 md:grid-cols-2">
        <Link
          href="/categories/groceries"
          className="group flex items-center justify-between overflow-hidden rounded-2xl border border-[#14532D] bg-[#14532D] p-5 text-white shadow-xs transition hover:bg-[#0F3F22] sm:p-6"
        >
          <div className="space-y-1.5 pe-3">
            <span className="inline-flex rounded-md bg-[#FDE68A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#14532D]">
              {isAr ? "طازج يومياً" : "DAILY FRESH"}
            </span>
            <h3 className="text-xl font-bold tracking-tight text-white">
              {isAr ? "السوبرماركت والمخبوزات" : "Grocery & Artisan Bakery"}
            </h3>
            <p className="text-xs font-medium text-emerald-100/85">
              {isAr ? "توصيل مبرد خلال ١٥–٢٥ دقيقة" : "Temperature-checked delivery in 15–25 minutes"}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
              {isAr ? "توصيل مجاني للطلبات +٧٥ ر.س" : "Complimentary delivery over SAR 75"}
            </span>
          </div>
          {groceryFeature ? (
            <div className="size-24 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white p-2 shadow-sm sm:size-28">
              <ProductImage
                productId={groceryFeature.product.id}
                categoryId={groceryFeature.product.categoryId}
                imageUrl={groceryFeature.product.imageUrl}
                alt={textOf(groceryFeature.product.name, locale)}
                className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ) : null}
        </Link>

        <Link
          href="/search?collection=electronics"
          className="group flex items-center justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-5 text-[#0F2320] shadow-xs transition hover:border-[#14532D] hover:shadow-md sm:p-6"
        >
          <div className="space-y-1.5 pe-3">
            <span className="inline-flex rounded-md border border-[#14532D]/20 bg-[#ECFDF3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#14532D]">
              {isAr ? "إلكترونيات أصلية" : "CERTIFIED TECH"}
            </span>
            <h3 className="text-xl font-bold tracking-tight text-[#0F2320]">
              {isAr ? "الإلكترونيات والصوتيات والقيمنق" : "Chargers, Audio & Pro Accessories"}
            </h3>
            <p className="text-xs font-medium text-[#5C6B67]">
              {isAr ? "منتجات أصلية من موزعين معتمدين في جميع أنحاء السعودية" : "Genuine Apple, Sony & gaming hardware across Saudi Arabia"}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#14532D] px-3 py-1 text-[11px] font-semibold text-white">
              {isAr ? "الدفع عند الاستلام أو مدى" : "Cash or Mada on delivery"}
            </span>
          </div>
          {techFeature ? (
            <div className="size-24 shrink-0 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-2 sm:size-28">
              <ProductImage
                productId={techFeature.product.id}
                categoryId={techFeature.product.categoryId}
                imageUrl={techFeature.product.imageUrl}
                alt={textOf(techFeature.product.name, locale)}
                className="size-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ) : null}
        </Link>
      </section>

      {/* 8. POPULAR NEAR YOU & RECENTLY ADDED */}
      {recentlyUpdated.length > 0 && (
        <section>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">
                {isAr ? "أُضيف حديثاً" : "Recently Added & Trending"}
              </h2>
              <p className="text-xs text-[#5C6B67]">
                {isAr ? "أحدث المنتجات المتوفرة في جميع أنحاء السعودية" : "Latest catalog updates all over Saudi Arabia"}
              </p>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline sm:text-sm"
            >
              <span>{isAr ? "تصفح الكل" : "View all"}</span>
              <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
            </Link>
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {recentlyUpdated.map(({ product, store }) => (
              <li key={product.id}>
                <ProductCard product={product} store={store} layout="shelf" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 9. EXPLORE NEARBY STORES */}
      <section>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <StoreIcon className="size-5 shrink-0" />
            <h2 className="text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">
              {isAr ? "المتاجر القريبة" : "Explore Partner Stores"}
            </h2>
          </div>
          <Link
            href="/stores"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline sm:text-sm"
          >
            <span>{isAr ? "عرض جميع المتاجر" : "All partner stores"}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {featuredStores.map((store, index) => (
            <StoreCard
              key={store.id}
              store={store}
              variant={index % 2 === 0 ? "cream" : "mint"}
            />
          ))}
        </div>
      </section>

      {/* 10. EXPRESS HUB 20 AISLES */}
      <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F5F7F5]">
              <LightningIcon className="size-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-[#0F2320]">
                {isAr ? "أقسام الماركت الفوري (١٠–١٥ دقيقة)" : "Express Hub Aisles (10–15m Dispatch)"}
              </h2>
              <p className="text-xs text-[#5C6B67]">
                {isAr ? "٢٠ قسماً متخصصاً عبر مستودعاتنا في جميع أنحاء السعودية" : "20 specialized departments stocked across Saudi fulfillment hubs"}
              </p>
            </div>
          </div>
          <Link
            href="/instant"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline"
          >
            <span>{isAr ? "افتح الماركت" : "Open Express Hub"}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {MARKETPLACE_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/instant?category=${cat.id}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F2320] transition hover:border-[#14532D] hover:bg-[#ECFDF3] hover:text-[#14532D]"
            >
              <span>{isAr ? cat.name_ar : cat.name_en}</span>
              <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#5C6B67] border border-[#E5E7EB]">
                {cat.itemCount}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. NATIONWIDE SERVICES STRIP */}
      <section>
        <div className="mb-3.5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#14532D]">
              {t("servicesEyebrow")}
            </p>
            <h2 className="mt-0.5 text-lg font-bold tracking-tight text-[#0F2320] sm:text-xl">
              {t("servicesTitle")}
            </h2>
          </div>
          <span className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#14532D]">
            {t("servicesSoon")}
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <Link
                href={service.href}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)] transition hover:border-[#14532D] hover:shadow-md sm:p-5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] shadow-2xs">
                    <ServiceGlyph kind={service.icon} />
                  </span>
                  <ArrowRightIcon className="size-4 text-[#5C6B67] transition-transform group-hover:translate-x-0.5 group-hover:text-[#14532D] rtl:rotate-180" />
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-bold text-[#0F2320] group-hover:text-[#14532D]">
                    {t(service.title)}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C6B67]">
                    {t(service.body)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <RecentSearches />

      {/* 12. FULL INTERACTIVE STOREFRONT CATALOG SHELF */}
      <StorefrontShelf items={available} categories={CATEGORY_IDS} />

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 text-center text-xs font-medium text-[#5C6B67]">
        {t("serviceArea")}
      </div>
    </div>
  );
}
