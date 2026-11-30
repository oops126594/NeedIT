import { categoryImage, productImage } from "@/lib/photos";
import { RecentSearches } from "@/components/recent-searches";
import { Link } from "@/i18n/navigation";
import { CATEGORY_IDS } from "@/lib/catalog";
import { readCatalog } from "@/lib/records";
import { resolveLocale } from "@/lib/locale";
import {
  ArrowRightIcon,
  BagIcon,
  LightningIcon,
  PinIcon,
  ShieldCheckIcon,
  StoreIcon,
} from "@/components/icons";
import { getTranslations } from "next-intl/server";
import { FlashDeals, type FlashDealItem } from "@/components/flash-deals";
import { StorefrontShelf } from "@/components/storefront-shelf";
import { ProductCard } from "@/components/product-card";
import { StoreCard } from "@/components/store-card";
import { MARKETPLACE_CATEGORIES } from "@/lib/commercial-marketplace-catalog";
import type { CategoryId } from "@/lib/types";

const HERO_CATEGORIES: Array<{
  id: CategoryId;
  subEn: string;
  subAr: string;
}> = [
  { id: "groceries", subEn: "Local market", subAr: "بقالة محلية" },
  { id: "bakery", subEn: "Fresh daily", subAr: "مخبز طازج" },
  { id: "coffee", subEn: "Specialty V60", subAr: "قهوة مختصة" },
  { id: "tech", subEn: "15m dispatch", subAr: "توصيل ١٥ د" },
  { id: "perfume", subEn: "Oud & gifts", subAr: "عود وهدايا" },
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
  if (kind === "lightning") return <LightningIcon className="size-5" />;
  if (kind === "pin") return <PinIcon className="size-5" />;
  if (kind === "shield") return <ShieldCheckIcon className="size-5" />;
  return <BagIcon className="size-5" />;
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  await resolveLocale(params);
  const { locale } = await params;
  const isAr = locale === "ar";
  const t = await getTranslations("Home");
  const categories = await getTranslations("Categories");
  const catalog = await readCatalog();

  const available = catalog.products.flatMap((product) => {
    const store = catalog.stores.find((item) => item.id === product.storeId);
    if (!store || !store.isOpen || product.stock === "OUT_OF_STOCK") return [];
    return [{ product, store }];
  });

  // Curate 10 diverse items across categories for "You might need"
  const featuredPicks: typeof available = [];
  const seenCategories = new Set<string>();
  for (const entry of available) {
    if (featuredPicks.length >= 10) break;
    if (!seenCategories.has(entry.product.categoryId)) {
      seenCategories.add(entry.product.categoryId);
      featuredPicks.push(entry);
    }
  }
  for (const entry of available) {
    if (featuredPicks.length >= 10) break;
    if (!featuredPicks.some((pick) => pick.product.id === entry.product.id)) {
      featuredPicks.push(entry);
    }
  }

  const featuredStores = (
    catalog.stores.filter((store) => store.isOpen).length >= 4
      ? catalog.stores.filter((store) => store.isOpen)
      : catalog.stores
  ).slice(0, 4);

  const flashTargetIds = [
    "taib-royal-oud",
    "pixel-keyboard",
    "miqyas-chronograph",
    "bun-v60",
    "sawt-anc-earbuds",
    "tamr-chocolates",
    "quwa-whey",
    "athir-bulb",
  ];
  const discounts = [35, 40, 30, 25, 45, 30, 35, 20];
  const claimedRates = [84, 91, 78, 65, 89, 72, 88, 62];

  const flashDeals: FlashDealItem[] = flashTargetIds
    .map((targetId, index) => {
      const match = available.find(({ product }) => product.id === targetId);
      if (!match) return null;
      const discountPercent = discounts[index % discounts.length];
      const originalPriceHalalas = Math.round(
        match.product.priceHalalas / (1 - discountPercent / 100),
      );
      return {
        product: match.product,
        store: match.store,
        discountPercent,
        originalPriceHalalas,
        claimedPercent: claimedRates[index % claimedRates.length],
      };
    })
    .filter((item): item is FlashDealItem => Boolean(item));

  if (flashDeals.length < 4) {
    available.slice(0, 6).forEach((item, index) => {
      if (flashDeals.length >= 6) return;
      if (flashDeals.some((d) => d.product.id === item.product.id)) return;
      const discountPercent = discounts[index % discounts.length];
      flashDeals.push({
        product: item.product,
        store: item.store,
        discountPercent,
        originalPriceHalalas: Math.round(item.product.priceHalalas / (1 - discountPercent / 100)),
        claimedPercent: claimedRates[index % claimedRates.length],
      });
    });
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* Mobile Curved Forest Category Strip (Matches Mobile Reference Mockup) */}
      <section className="-mx-4 -mt-4 md:hidden">
        <div className="relative bg-[#0B3B36] pt-3 pb-11">
          {/* Convex light dome rising at the bottom edge */}
          <svg
            viewBox="0 0 390 46"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-11 w-full fill-[#F5F7F5]"
          >
            <path d="M0,44 Q195,0 390,44 L390,46 L0,46 Z" />
          </svg>
        </div>

        <div className="relative z-10 -mt-14 grid grid-cols-4 gap-2 px-3">
          {HERO_CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.id}`}
              className="group flex flex-col items-center text-center"
            >
              <span className="flex size-16 items-center justify-center rounded-full border-4 border-[#F5F7F5] bg-[#FDEBC8] p-1.5 shadow-sm transition-transform group-active:scale-95">
                <img
                  src={categoryImage(cat.id)}
                  alt=""
                  className="size-full rounded-full object-cover"
                />
              </span>
              <span className="mt-1.5 line-clamp-1 text-[11px] font-bold text-[#0F2320]">
                {categories(cat.id)}
              </span>
            </Link>
          ))}
        </div>

        {/* Indicator + Quick Links */}
        <div className="mt-2.5 flex items-center justify-center gap-1.5">
          <span className="h-1 w-4 rounded-full bg-[#CBD5E1]" />
          <span className="size-1.5 rounded-full bg-[#C2410C]" />
          <span className="h-1 w-4 rounded-full bg-[#CBD5E1]" />
        </div>
      </section>

      {/* Desktop Gromuse Dark Forest Curved Hero */}
      <section className="hidden md:block relative overflow-hidden rounded-[26px] bg-[#0B3B36] text-white shadow-sm">
        {/* Subtle translucent outline background texture */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 340"
          className="pointer-events-none absolute inset-0 size-full opacity-[0.07]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="90" cy="60" r="48" />
          <circle cx="820" cy="70" r="62" />
          <path d="M220 280 C250 220, 320 220, 350 280" />
          <path d="M510 50 Q550 110 590 50 T670 50" />
          <rect x="640" y="210" width="76" height="90" rx="18" transform="rotate(-12 640 210)" />
        </svg>

        <div className="relative z-10 grid items-center gap-8 px-10 pt-10 pb-16 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="max-w-lg text-3xl font-extrabold tracking-tight text-white lg:text-[42px] lg:leading-[1.12]">
              {isAr
                ? "نوصّل المتاجر المحلية إلى باب بيتك"
                : "We bring the store to your door"}
            </h1>

            <p className="max-w-md text-sm leading-relaxed text-white/75">
              {t("bannerBody")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/instant"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#A5E838] px-7 text-sm font-extrabold text-[#0B3B36] shadow-xs transition hover:bg-[#97DC28] active:scale-95"
              >
                <span>{isAr ? "تسوق الآن" : "Shop now"}</span>
                <ArrowRightIcon className="size-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/stores"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-xs font-bold text-white transition hover:bg-white/15"
              >
                <StoreIcon className="size-4 text-[#A5E838]" />
                <span>{isAr ? "استكشف المتاجر" : "Explore stores"}</span>
              </Link>
            </div>
          </div>

          {/* Right Bag / Essential Picks Visual Composition */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex w-full max-w-[330px] flex-col items-center">
              {/* Popping Essentials Above Bag Rim */}
              <div className="relative z-0 -mb-6 flex items-end justify-center gap-2 px-4">
                <div className="size-20 -rotate-12 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-lg">
                  <img
                    src="/products/salla-milk.jpg"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
                <div className="size-24 -translate-y-2 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-xl">
                  <img
                    src="/products/forn-croissant.jpg"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
                <div className="size-20 rotate-12 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-lg">
                  <img
                    src="/products/salla-bananas.jpg"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
              </div>

              {/* Signature Emerald Tote Bag Body */}
              <div className="relative z-10 flex w-64 flex-col items-center rounded-b-3xl rounded-t-xl border border-white/15 bg-gradient-to-b from-[#166534] to-[#0E4A2C] px-5 pt-5 pb-6 shadow-2xl">
                <div className="mb-3 h-2 w-16 rounded-full bg-white/20" />
                <div className="flex items-center gap-2 rounded-full bg-[#0B3B36]/80 px-4 py-1.5 border border-[#A5E838]/30">
                  <span className="size-2 rounded-full bg-[#A5E838]" />
                  <span className="text-xs font-extrabold tracking-wide text-white">
                    NeedIT Express
                  </span>
                </div>
                <p className="mt-2.5 text-[11px] font-semibold text-[#A5E838]">
                  {isAr ? "توصيل ١٥–٢٥ دقيقة · الدفع عند الاستلام" : "15-25 min delivery · Cash on delivery"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Concave Curve Into Light Page Canvas */}
        <svg
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full fill-[#F5F7F5]"
        >
          <path d="M0,18 Q720,44 1440,18 L1440,42 L0,42 Z" />
        </svg>
      </section>

      {/* Desktop Category Cards + Bright Lime "See all" Tile */}
      <section className="hidden md:grid grid-cols-6 gap-3.5">
        {HERO_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/categories/${cat.id}`}
            className="group relative flex h-28 flex-col justify-between overflow-hidden rounded-2xl border border-[#EAEFEA] bg-white p-3.5 shadow-[0_2px_8px_rgba(11,59,54,0.03)] transition hover:-translate-y-0.5 hover:border-[#B9D4CA] hover:shadow-md"
          >
            <div>
              <h2 className="line-clamp-1 text-sm font-extrabold text-[#0F2320] group-hover:text-[#14532D]">
                {categories(cat.id)}
              </h2>
              <p className="text-[11px] font-medium text-[#5C6B67]">
                {isAr ? cat.subAr : cat.subEn}
              </p>
            </div>
            <div className="ms-auto size-12 overflow-hidden rounded-xl bg-[#F5F7F5]">
              <img
                src={categoryImage(cat.id)}
                alt=""
                className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </Link>
        ))}

        {/* Vertical Bright Lime "See all" Card */}
        <Link
          href="/categories"
          className="group flex h-28 flex-col items-center justify-center gap-2 rounded-2xl bg-[#A5E838] p-3 text-center text-[#0B3B36] shadow-xs transition hover:bg-[#97DC28] active:scale-95"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-white text-[#0B3B36] shadow-xs transition-transform group-hover:translate-x-0.5">
            <ArrowRightIcon className="size-4 rtl:rotate-180" />
          </span>
          <span className="text-xs font-extrabold tracking-tight">
            {isAr ? "عرض الكل" : "See all"}
          </span>
        </Link>
      </section>

      {/* "You might need" 5-Column Product Shelf */}
      <section>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-[#0F2320] sm:text-2xl">
            {isAr ? "قد تحتاج أيضاً" : "You might need"}
          </h2>
          <Link
            href="/instant"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C] hover:underline sm:text-sm"
          >
            <span>{isAr ? "المزيد" : "See more"}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {featuredPicks.map(({ product, store }) => (
            <li key={product.id}>
              <ProductCard product={product} store={store} layout="shelf" />
            </li>
          ))}
        </ul>
      </section>

      {/* Dual Pastel Promotional Cards (Gromuse Beige & Rose Split) */}
      <section className="grid gap-4 md:grid-cols-2">
        <Link
          href="/categories/groceries"
          className="group flex items-center justify-between overflow-hidden rounded-2xl bg-[#FBE7C6] p-5 shadow-xs transition hover:shadow-md sm:p-6"
        >
          <div className="space-y-1.5 pe-3">
            <h3 className="text-xl font-extrabold tracking-tight text-[#0F2320]">
              {isAr ? "السوبرماركت والمخبز" : "Grocery & Bakery"}
            </h3>
            <p className="text-xs font-semibold text-[#5C4A2D]">
              {isAr ? "توصيل خلال ١٥ دقيقة" : "Delivered in 15–20 mins"}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-[#14532D]">
              {isAr ? "توصيل مجاني لأول طلب" : "Free first delivery"}
            </span>
          </div>
          <div className="size-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-sm sm:size-28">
            <img
              src={productImage("forn-croissant", "bakery")}
              alt=""
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        <Link
          href="/instant"
          className="group flex items-center justify-between overflow-hidden rounded-2xl bg-[#FECDD3] p-5 shadow-xs transition hover:shadow-md sm:p-6"
        >
          <div className="space-y-1.5 pe-3">
            <h3 className="text-xl font-extrabold tracking-tight text-[#0F2320]">
              {isAr ? "الماركت الفوري والجملة" : "Express & Bundles"}
            </h3>
            <p className="text-xs font-semibold text-[#7F1D1D]">
              {isAr ? "٢٠ قسماً جاهزاً بالرياض" : "20 Riyadh aisles live"}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-[#9A3412]">
              {isAr ? "الدفع عند الاستلام" : "Pay on delivery"}
            </span>
          </div>
          <div className="size-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-sm sm:size-28">
            <img
              src="/products/tech-keyboard.jpg"
              alt=""
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>
      </section>

      {/* "Featured stores" Section with Scalloped Shop Awnings */}
      <section>
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-extrabold tracking-tight text-[#0F2320] sm:text-2xl">
            {isAr ? "المتاجر المميزة" : "Featured stores"}
          </h2>
          <Link
            href="/stores"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C] hover:underline sm:text-sm"
          >
            <span>{isAr ? "عرض الكل" : "See all"}</span>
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

      {/* Live Flash Deals */}
      <FlashDeals deals={flashDeals} />

      {/* Express Hub 20 Aisles */}
      <section className="rounded-3xl border border-[#EAEFEA] bg-white p-5 shadow-[0_2px_10px_rgba(11,59,54,0.03)]">
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#0B3B36] text-[#A5E838]">
              <LightningIcon className="size-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#0F2320]">
                {isAr ? "أقسام الماركت الفوري (توصيل ١٠-١٥ دقيقة)" : "Express Hub Aisles (10-15m Dispatch)"}
              </h2>
              <p className="text-xs text-[#5C6B67]">
                {isAr ? "٢٠ قسماً متخصصاً عبر مستودعات الرياض" : "20 specialized aisles stocked across Riyadh hubs"}
              </p>
            </div>
          </div>
          <Link
            href="/instant"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#C2410C] hover:underline"
          >
            <span>{isAr ? "عرض الكل" : "Open Express Hub"}</span>
            <ArrowRightIcon className="size-3.5 rtl:rotate-180" />
          </Link>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {MARKETPLACE_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/instant?category=${cat.id}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F7F5] px-3.5 py-2 text-xs font-bold text-[#0F2320] transition hover:border-[#0B3B36] hover:bg-[#ECFDF3] hover:text-[#14532D]"
            >
              <span>{isAr ? cat.name_ar : cat.name_en}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#5C6B67] border border-[#E5E7EB]">
                {cat.itemCount}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Services Strip */}
      <section>
        <div className="mb-3.5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#14532D]">
              {t("servicesEyebrow")}
            </p>
            <h2 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#0F2320]">
              {t("servicesTitle")}
            </h2>
          </div>
          <span className="rounded-full border border-[#EAEFEA] bg-white px-3 py-1 text-xs font-bold text-[#14532D]">
            {t("servicesSoon")}
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <Link
                href={service.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#EAEFEA] bg-white p-4 shadow-[0_2px_8px_rgba(11,59,54,0.03)] transition hover:border-[#0B3B36] hover:shadow-md sm:p-5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]">
                    <ServiceGlyph kind={service.icon} />
                  </span>
                  <ArrowRightIcon className="size-4 text-[#5C6B67] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0B3B36] rtl:rotate-180" />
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

      {/* Full Interactive Storefront Catalog Shelf */}
      <StorefrontShelf items={available} categories={CATEGORY_IDS} />

      <div className="rounded-2xl border border-[#EAEFEA] bg-white p-4 text-center text-xs font-medium text-[#5C6B67]">
        {t("serviceArea")}
      </div>
    </div>
  );
}
