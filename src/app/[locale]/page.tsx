import { categoryImage } from "@/lib/photos";
import { RecentSearches } from "@/components/recent-searches";
import { Link } from "@/i18n/navigation";
import { CATEGORY_IDS } from "@/lib/catalog";
import { readCatalog } from "@/lib/records";
import { resolveLocale } from "@/lib/locale";
import { ArrowRightIcon, SparklesIcon } from "@/components/icons";
import { getTranslations } from "next-intl/server";
import { FlashDeals, type FlashDealItem } from "@/components/flash-deals";
import { StorefrontShelf } from "@/components/storefront-shelf";
import { MARKETPLACE_CATEGORIES } from "@/lib/commercial-marketplace-catalog";

const PROMOS = [
  {
    href: "/search?q=iPhone%20charger",
    title: "promoTechTitle",
    body: "promoTechBody",
    tag: "TECH DEALS",
    gradient: "from-[#0f766e] via-[#0d9488] to-[#14b8a6]",
    image: "/products/wall-charger.jpg",
  },
  {
    href: "/search?q=birthday%20balloons",
    title: "promoPartyTitle",
    body: "promoPartyBody",
    tag: "PARTY ESSENTIALS",
    gradient: "from-[#b45309] via-[#d97706] to-[#f59e0b]",
    image: "/products/balloons.jpg",
  },
  {
    href: "/categories/home",
    title: "promoHomeTitle",
    body: "promoHomeBody",
    tag: "HOME FAVORITES",
    gradient: "from-[#4338ca] via-[#6366f1] to-[#818cf8]",
    image: "/products/drawer.jpg",
  },
] as const;

const SERVICES = [
  {
    href: "/services/delivery",
    icon: "🛵",
    title: "deliveryTitle",
    body: "deliveryBody",
    tone: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  {
    href: "/services/fuel",
    icon: "⛽",
    title: "fuelTitle",
    body: "fuelBody",
    tone: "bg-amber-50 text-amber-700 border-amber-100",
  },
  {
    href: "/support",
    icon: "🧰",
    title: "homeHelpTitle",
    body: "homeHelpBody",
    tone: "bg-indigo-50 text-indigo-700 border-indigo-100",
  },
  {
    href: "/support",
    icon: "✨",
    title: "moreTitle",
    body: "moreBody",
    tone: "bg-rose-50 text-rose-700 border-rose-100",
  },
] as const;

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

  // Featured flash deals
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
    const remaining = available.slice(0, 6);
    remaining.forEach((item, index) => {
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
    <div className="flex flex-col gap-10">
      {/* Hero Showcase Section */}
      <section className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-[#ff385c] via-[#ff4d42] to-[#f97316] text-white shadow-[0_24px_60px_-12px_rgba(255,71,66,0.35)]">
        {/* Ambient Glow Orbs */}
        <div className="animate-float pointer-events-none absolute -end-16 -top-20 size-72 rounded-full bg-white/20 blur-3xl" />
        <div className="animate-float-delayed pointer-events-none absolute -bottom-24 start-1/4 size-64 rounded-full bg-amber-300/25 blur-3xl" />

        <div className="relative flex flex-col gap-6 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-xl">
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-bold text-white shadow-xs backdrop-blur-md">
              <span className="relative flex size-2 items-center justify-center">
                <span className="animate-ping absolute size-full rounded-full bg-emerald-300 opacity-80" />
                <span className="relative size-1.5 rounded-full bg-emerald-400" />
              </span>
              <span>{t("tagline")}</span>
              <span className="text-white/40">·</span>
              <span className="text-white/90">⚡ 15–25m</span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl sm:leading-[1.12]">
              {t("headline")}
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
              {t("bannerBody")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/instant"
                className="group inline-flex h-12 items-center gap-2 rounded-2xl bg-slate-950 px-6 text-sm font-black text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-900 active:scale-95"
              >
                <span>⚡ Instant Mart</span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold text-emerald-400">
                  15 MIN
                </span>
                <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/search?q=phone%20charger"
                className="group inline-flex h-12 items-center gap-2 rounded-2xl bg-white px-5 text-sm font-black text-[#ff4742] shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] active:scale-95"
              >
                <span>{t("findIt")}</span>
              </Link>
              <Link
                href="/services/delivery"
                className="inline-flex h-12 items-center rounded-2xl border border-white/35 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20 active:scale-95"
              >
                {t("servicesTitle")}
              </Link>
            </div>

            {/* Quick Feature Chips */}
            <div className="mt-8 flex flex-wrap gap-4 text-xs font-semibold text-white/80">
              <span className="flex items-center gap-1.5">
                <span className="text-amber-300">⚡</span> {t("statsSpeed")}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-300">🏪</span> {t("statsStores")}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-cyan-300">📦</span> {t("statsProducts")}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-amber-300">★</span> {t("statsRating")}
              </span>
            </div>

            {/* Popular Search Tags */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-white/70 font-medium">{t("popularTags")}</span>
              {[
                { q: "iPhone charger", label: "iPhone charger" },
                { q: "V60", label: "Specialty V60" },
                { q: "oud", label: "Royal Oud" },
                { q: "keyboard", label: "Gaming Keyboard" },
                { q: "dates", label: "Sweets & Dates" },
              ].map((item) => (
                <Link
                  key={item.q}
                  href={`/search?q=${encodeURIComponent(item.q)}`}
                  className="rounded-full bg-white/15 px-3 py-1 font-semibold text-white/95 backdrop-blur-sm transition hover:bg-white/30 hover:scale-105 active:scale-95"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Floating Showcase Element */}
          <div className="relative mt-4 flex shrink-0 justify-center lg:mt-0">
            <div className="relative flex items-center justify-center">
              {/* Main Brand Hub Card */}
              <div className="group relative flex flex-col items-center justify-center rounded-3xl border border-white/25 bg-white/15 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
                <img
                  src="/logo.png"
                  alt="NEEDIT"
                  className="h-20 w-auto drop-shadow-2xl transition-transform duration-500 group-hover:scale-105 sm:h-28 pointer-events-none"
                />

                {/* Floating micro badges */}
                <div className="animate-float absolute -bottom-3 -start-4 flex items-center gap-1.5 rounded-2xl border border-white/40 bg-white/95 px-3.5 py-2 text-xs font-black text-slate-900 shadow-xl backdrop-blur-md">
                  <span className="text-amber-500 text-sm">★</span>
                  <span>4.9</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{isAr ? "(٢,٤٠٠+ تقييم)" : "(2.4k+ reviews)"}</span>
                </div>

                <div className="animate-float-delayed absolute -end-4 -top-3 flex items-center gap-1.5 rounded-2xl border border-white/40 bg-white/95 px-3 py-1.5 text-xs font-black text-slate-900 shadow-xl backdrop-blur-md">
                  <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-emerald-700 font-bold">{isAr ? "٤٠ متجراً نشطاً" : "40 Stores Live"}</span>
                </div>
              </div>

              {/* Orbiting Satellite Packshots */}
              <div className="hidden sm:block absolute -top-8 -start-14 animate-float">
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/95 p-1.5 pe-3.5 shadow-xl backdrop-blur-md">
                  <div className="size-10 rounded-xl img-stage p-1 product-shadow flex items-center justify-center">
                    <img src="/products/forn-croissant.jpg" alt="" className="size-full object-contain" />
                  </div>
                  <div className="text-start">
                    <p className="text-[10px] font-black text-slate-900 leading-tight">{isAr ? "كرواسون فرنسي" : "French Croissant"}</p>
                    <p className="text-[9px] font-bold text-emerald-600">⚡ 12m</p>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-6 -end-10 animate-float-delayed">
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/95 p-1.5 pe-3.5 shadow-xl backdrop-blur-md">
                  <div className="size-10 rounded-xl img-stage p-1 product-shadow flex items-center justify-center">
                    <img src="/products/wall-charger.jpg" alt="" className="size-full object-contain" />
                  </div>
                  <div className="text-start">
                    <p className="text-[10px] font-black text-slate-900 leading-tight">{isAr ? "شاحن سريع" : "Fast Charger"}</p>
                    <p className="text-[9px] font-bold text-emerald-600">⚡ 15m</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Riyadh Chooses NEEDIT Section */}
      <section className="rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/60 p-6 shadow-xs sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-accent-text">
            ⚡ NEEDIT EXPERIENCE
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {t("whyTitle")}
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            {t("whySubtitle")}
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-md">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-50 text-2xl text-accent-text">
              🔍
            </span>
            <div>
              <h3 className="font-extrabold text-slate-900">{t("whyStep1Title")}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{t("whyStep1Body")}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-md">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 text-2xl text-amber-600">
              📦
            </span>
            <div>
              <h3 className="font-extrabold text-slate-900">{t("whyStep2Title")}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{t("whyStep2Body")}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-md">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-emerald-600">
              🛵
            </span>
            <div>
              <h3 className="font-extrabold text-slate-900">{t("whyStep3Title")}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{t("whyStep3Body")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-text">
              <SparklesIcon className="size-3.5" />
              <span>{t("servicesEyebrow")}</span>
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
              {t("servicesTitle")}
            </h2>
          </div>
          <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-bold text-muted shadow-xs">
            {t("servicesSoon")}
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <Link
                href={service.href}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4.5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_16px_36px_-8px_rgba(15,23,42,0.08)] sm:p-5"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex size-12 items-center justify-center rounded-2xl border text-2xl shadow-xs transition-transform duration-300 group-hover:scale-110 ${service.tone}`}
                    aria-hidden="true"
                  >
                    {service.icon}
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-slate-100/70 text-slate-400 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5">
                    <ArrowRightIcon className="size-3.5" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-extrabold text-slate-900 transition-colors group-hover:text-accent-text">
                    {t(service.title)}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                    {t(service.body)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 20 Commercial Instant Aisles (Blinkit / Instacart Standard) */}
      <section className="rounded-3xl border border-[#EFECE6] bg-white p-5 shadow-xs">
        <div className="mb-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-100 text-base">⚡</span>
            <div>
              <h2 className="text-base font-black text-slate-900">
                {isAr ? "أروقة الماركت الفوري (توصيل 10-15 دقيقة)" : "Instant Mart Aisles (10-15m Delivery)"}
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                {isAr ? "20 فئة متخصصة منتقاة من السوبرماركت السحابي" : "20 curated supermarket aisles across Riyadh"}
              </p>
            </div>
          </div>
          <Link
            href="/instant"
            className="inline-flex items-center gap-1 text-xs font-black text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            <span>{isAr ? "دخول الماركت ➔" : "Enter Mart ➔"}</span>
          </Link>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
          {MARKETPLACE_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/instant?category=${cat.id}`}
              style={{ backgroundColor: cat.bgTint, borderColor: cat.borderTint }}
              className="group shrink-0 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border text-xs font-bold text-slate-800 transition-all duration-200 hover:scale-105 hover:shadow-xs active:scale-95"
            >
              <span className="text-lg">{cat.icon}</span>
              <span>{isAr ? cat.name_ar : cat.name_en}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full font-bold bg-white/80 text-slate-600">
                {cat.itemCount}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Horizontal Carousel */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900">{t("categories")}</h2>
          <span className="text-xs font-bold text-muted uppercase tracking-wider">
            {CATEGORY_IDS.length} Categories
          </span>
        </div>
        <ul className="flex gap-3 overflow-x-auto pb-3 pt-1 no-scrollbar sm:grid sm:grid-cols-8 sm:overflow-visible lg:grid-cols-12">
          {CATEGORY_IDS.map((id) => (
            <li key={id} className="w-18 shrink-0 sm:w-auto">
              <Link
                href={`/categories/${id}`}
                className="group flex flex-col items-center gap-2 text-center"
              >
                <span className="flex size-18 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1 shadow-xs transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-accent/40 group-hover:shadow-[0_12px_24px_-4px_rgba(255,71,66,0.22)]">
                  <img
                    src={categoryImage(id)}
                    alt=""
                    className="size-full rounded-xl object-cover transition duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="text-xs font-semibold leading-tight text-slate-700 transition-colors group-hover:text-accent-text">
                  {categories(id)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Live Flash Deals Shelf */}
      <FlashDeals deals={flashDeals} />

      {/* Campaign Promos Grid */}
      <section className="grid gap-3.5 md:grid-cols-3">
        {PROMOS.map((promo) => (
          <Link
            key={promo.title}
            href={promo.href}
            className={`group relative flex min-h-44 items-end justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${promo.gradient} p-5 text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-6px_rgba(0,0,0,0.22)]`}
          >
            <div className="relative z-10 flex flex-col justify-between self-stretch">
              <span className="inline-flex w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                {promo.tag}
              </span>
              <div>
                <span className="block text-lg font-black leading-tight">{t(promo.title)}</span>
                <span className="mt-1 block text-xs text-white/85 leading-snug">{t(promo.body)}</span>
                <span className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-black text-slate-900 shadow-sm transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                  <span>{t("findIt")}</span>
                  <ArrowRightIcon className="size-3 rtl:rotate-180" />
                </span>
              </div>
            </div>
            <div className="relative z-10 size-24 shrink-0 rounded-2xl img-stage p-2 product-shadow transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2 border border-white/20">
              <img
                src={promo.image}
                alt=""
                className="size-full object-contain"
              />
            </div>
          </Link>
        ))}
      </section>

      <RecentSearches />

      {/* Interactive Storefront Shelf with Live Category Filters & Sorting */}
      <StorefrontShelf items={available} categories={CATEGORY_IDS} />

      <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 text-center text-xs text-muted backdrop-blur">
        {t("serviceArea")}
      </div>
    </div>
  );
}
