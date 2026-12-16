"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  buildMarketplaceCategories,
  toMarketplaceProduct,
  type MarketplaceProduct,
} from "@/lib/commercial-marketplace-catalog";
import { calculateDeliveryFee } from "@/lib/money";
import { useShop } from "@/components/shop-provider";
import { ProductImage } from "@/components/product-image";
import { useAppLocale } from "@/components/use-app-locale";
import { useRouter, Link } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import {
  CartIcon,
  ClockIcon,
  CloseIcon,
  LightningIcon,
  PinIcon,
  SearchIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/icons";

type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "fastest";

export function CommercialMarketplace({ winter }: { winter: boolean }) {
  const appLocale = useAppLocale();
  const router = useRouter();
  const shop = useShop();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  // Locale State
  const [locale, setLocale] = useState<"en" | "ar">(appLocale === "ar" ? "ar" : "en");
  const isAr = locale === "ar";

  // Category & Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || "all");

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [categoryParam]);
  const [selectedTier, setSelectedTier] = useState<"all" | "Everyday" | "Plus">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  // Drawer & UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [ecoPackaging, setEcoPackaging] = useState<boolean>(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);
  const [_checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isOrderPlaced, setIsOrderPlaced] = useState<boolean>(false);
  const [placedOrderId, setPlacedOrderId] = useState<string>("");

  // Quick View Modal State
  const [quickViewProduct, setQuickViewProduct] = useState<MarketplaceProduct | null>(null);

  const liveProducts = useMemo(
    () => shop.catalogProducts.map((p) => toMarketplaceProduct(p, shop.catalogStores)),
    [shop.catalogProducts, shop.catalogStores],
  );

  const liveCategories = useMemo(
    () => buildMarketplaceCategories(shop.catalogProducts),
    [shop.catalogProducts],
  );

  // Derive cart items from ShopProvider global cart
  const cartItemsList = useMemo(() => {
    const prodMap = new Map(liveProducts.map((p) => [p.id, p]));
    return shop.shop.cart
      .map((line) => {
        const product = prodMap.get(line.productId);
        if (!product) return null;
        return { product, quantity: line.quantity };
      })
      .filter((item): item is { product: MarketplaceProduct; quantity: number } => Boolean(item));
  }, [shop.shop.cart, liveProducts]);

  const totalItemCount = useMemo(() => {
    return cartItemsList.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItemsList]);

  const itemsSubtotal = useMemo(() => {
    return cartItemsList.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cartItemsList]);

  const deliveryFee = calculateDeliveryFee(Math.round(itemsSubtotal * 100)) / 100;
  const finalTotal = itemsSubtotal > 0 ? itemsSubtotal + deliveryFee : 0;

  const getProductQty = (productId: string): number => {
    const found = shop.shop.cart.find((line) => line.productId === productId);
    return found ? found.quantity : 0;
  };

  // Cart operations wired directly to global ShopProvider
  const addToCart = (product: MarketplaceProduct) => {
    const currentQty = getProductQty(product.id);
    if (currentQty === 0) {
      const res = shop.addToCart(product.id, 1);
      if (!res.ok && res.reason === "other-store") {
        shop.replaceCart(product.id, 1);
      }
    } else {
      shop.setQuantity(product.id, currentQty + 1);
    }
  };

  const decrementCart = (productId: string) => {
    const currentQty = getProductQty(productId);
    if (currentQty > 0) {
      shop.setQuantity(productId, currentQty - 1);
    }
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let list = [...liveProducts];

    // Category filter
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // Tier filter
    if (selectedTier !== "all") {
      list = list.filter((p) => p.tier === selectedTier);
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name_en.toLowerCase().includes(q) ||
          p.name_ar.includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "fastest":
        list.sort((a, b) => {
          const aTime = parseInt(a.deliveryTime) || 15;
          const bTime = parseInt(b.deliveryTime) || 15;
          return aTime - bTime;
        });
        break;
      case "recommended":
      default:
        // Prioritize Plus tier first, then rating
        list.sort((a, b) => {
          if (a.tier === "Plus" && b.tier !== "Plus") return -1;
          if (b.tier === "Plus" && a.tier !== "Plus") return 1;
          return b.rating - a.rating;
        });
        break;
    }

    return list;
  }, [liveProducts, selectedCategory, selectedTier, searchQuery, sortBy]);

  const currentCategoryObj = useMemo(() => {
    return liveCategories.find((c) => c.id === selectedCategory);
  }, [liveCategories, selectedCategory]);

  const handleCheckout = async () => {
    if (isPlacingOrder || totalItemCount === 0) return;
    setIsPlacingOrder(true);
    setCheckoutError(null);

    try {
      const recipientName =
        shop.shop.savedAddress?.recipient?.trim() ||
        (isAr ? "عميل التوصيل الفوري" : "Instant Delivery Customer");
      const phone = shop.shop.savedAddress?.phone?.trim() || "0501234567";
      const district =
        shop.shop.place?.district || shop.shop.savedAddress?.district || "Jeddah & All Over Saudi Arabia";
      const line =
        shop.shop.place?.label || shop.shop.savedAddress?.line || "Tahlia Street, Jeddah";

      const res = await shop.placeOrder({
        address: {
          recipient: recipientName,
          phone: phone,
          district: district,
          line: line,
          instructions: isAr
            ? "توصيل سريع في جميع أنحاء السعودية خلال 15-45 دقيقة"
            : "Saudi Arabia Express Delivery (15-45 min)",
          lat: shop.shop.place?.lat || 21.5433,
          lng: shop.shop.place?.lng || 39.1728,
        },
        paymentMethod: "COD",
        ecoPackaging: ecoPackaging,
      });

      if (res.ok) {
        setIsCartOpen(false);
        setPlacedOrderId(res.orderId);
        setIsOrderPlaced(true);
        router.push(`/orders/${res.orderId}`);
      } else {
        router.push("/checkout");
      }
    } catch {
      router.push("/checkout");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  // Close modals on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuickViewProduct(null);
        setIsCartOpen(false);
        setIsOrderPlaced(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-[#F5F7F5] text-[#0F2320] font-sans antialiased selection:bg-[#22C55E]/40 selection:text-[#14532D]"
    >
      {/* 1. TOP ANNOUNCEMENT & LOCATION BAR */}
      <div className="bg-[#0F3F22] text-slate-100 text-xs py-2 px-4 sm:px-6 sticky top-0 z-40 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center justify-center size-5 rounded-full bg-[#22C55E]/20 text-[#FDE68A]">
              <LightningIcon className="size-3" />
            </span>
            <span className="font-bold text-[#FDE047]">
              {isAr ? "توصيل سريع خلال 15–45 دقيقة" : "15–45 min Delivery Across Saudi Arabia"}
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1 text-white/85 truncate">
              <PinIcon className="size-3 text-[#FDE047]" />
              <span>{isAr ? "جدة وجميع أنحاء المملكة العربية السعودية" : "Jeddah & All Over Saudi Arabia"}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Bilingual Switcher */}
            <button
              onClick={() => setLocale(isAr ? "en" : "ar")}
              className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-all border border-white/15 active:scale-95 cursor-pointer"
              title={isAr ? "Switch to English" : "التبديل إلى العربية"}
            >
              {isAr ? "English" : "عربي"}
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN APP HEADER */}
      <header className="bg-[#14532D] text-white border-b border-white/10 px-4 sm:px-6 py-3 sticky top-8 z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Logo & Slogan */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-white flex items-center justify-center text-[#14532D] font-extrabold text-base">
                N
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-extrabold tracking-tight text-white">NEEDIT</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#FDE68A] text-[#14532D] font-bold text-[10px] uppercase tracking-wider">
                    {isAr ? "الماركت الفوري" : "Express Hub"}
                  </span>
                </div>
                <p className="text-[11px] text-white/70 font-medium">
                  {isAr ? "مقاضيك اليومية ومنتجاتك المختارة في دقائق" : "Daily essentials & curated merchandise in minutes"}
                </p>
              </div>
            </div>

            {/* Mobile Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="md:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#22C55E] text-[#052E16] font-extrabold text-xs active:scale-95 transition-all"
            >
              <CartIcon className="size-4" />
              <span>{totalItemCount}</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <div className="relative flex items-center">
              <span className={`absolute ${isAr ? "right-3.5" : "left-3.5"} text-[#5C6B67] pointer-events-none`}>
                <SearchIcon className="size-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? "ابحث عن أكثر من 100 صنف (أفوكادو، حليب، شاحن، قهوة، شوكولاتة...)"
                    : "Search 100+ items (avocado, milk, charger, coffee, matcha...)"
                }
                className={`w-full py-2 ${
                  isAr ? "pr-10 pl-8" : "pl-10 pr-8"
                } rounded-full bg-white border border-transparent focus:border-[#22C55E] focus:outline-hidden text-xs sm:text-sm text-[#0F2320] placeholder-[#5C6B67] transition-all`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className={`absolute ${isAr ? "left-3" : "right-3"} text-[#5C6B67] hover:text-[#0F2320] text-xs font-bold size-5 flex items-center justify-center rounded-full bg-[#F2F4F3]`}
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Desktop Cart Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white hover:bg-[#F2F4F3] text-[#14532D] font-extrabold text-xs shadow-2xs transition-all active:scale-95 cursor-pointer"
            >
              <CartIcon className="size-4" />
              <span>{isAr ? "السلة" : "Cart"}</span>
              <span className="size-5 rounded-full bg-[#22C55E] text-[#052E16] text-xs flex items-center justify-center font-extrabold">
                {totalItemCount}
              </span>
              <span className="text-[#CBD5E1] font-normal">·</span>
              <span className="font-extrabold text-[#14532D] tabular-nums">
                {itemsSubtotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}
              </span>
            </button>
          </div>

        </div>
      </header>

            {/* Hero Quick Commerce Banner */}
      <section className="px-4 sm:px-6 pt-5 pb-2 max-w-7xl mx-auto">
        <div data-winter={winter ? "hero" : undefined} className="relative isolate overflow-hidden rounded-2xl bg-[#14532D] p-6 text-white shadow-sm sm:p-8">
          {winter && <div className="winter-snow" aria-hidden="true" />}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/15 border border-white/20 text-[#FDE68A] text-xs font-bold">
                <LightningIcon className="size-3.5" />
                <span>{isAr ? "مركز التوصيل السريع في جميع أنحاء السعودية" : "Saudi Arabia Express Fulfillment Hub"}</span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
                {isAr ? "كل ما تحتاجه، واصل لبابك في 15 دقيقة" : "Everything You Need, Delivered in 15 Minutes"}
              </h1>
              <p className="text-xs sm:text-sm text-white/75 max-w-2xl">
                {isAr
                  ? `تسوق عبر ${liveCategories.length} أقسام أصلية: القهوة المختصة، التمور والشوكولاتة، التقنية والصيدلية بأسعار موثقة بالريال السعودي.`
                  : `Shop across ${liveCategories.length} categories from verified Saudi retailers with transparent SAR pricing and local delivery.`}
              </p>
              <Link
                href="/search?collection=deals"
                locale={locale}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-4 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <LightningIcon className="size-4 text-[#FDE68A]" />
                {isAr ? "تسوّق العروض" : "Shop deals"}
              </Link>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
              <div className="px-3.5 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-center">
                <span className="block text-lg font-extrabold text-white">{liveCategories.length}</span>
                <span className="text-[10px] text-white/75 uppercase tracking-wider">{isAr ? "أقسام" : "Categories"}</span>
              </div>
              <div className="px-3.5 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-center">
                <span className="block text-lg font-extrabold text-[#FDE68A]">{liveProducts.length}</span>
                <span className="text-[10px] text-white/75 uppercase tracking-wider">{isAr ? "أصناف" : "Items"}</span>
              </div>
              <div className="px-3.5 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-center">
                <span className="block text-lg font-extrabold text-[#FDE047]">15–45m</span>
                <span className="text-[10px] text-white/75 uppercase tracking-wider">{isAr ? "توصيل" : "Delivery"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CATEGORY PILLS */}
      <section className="px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0F2320] tracking-tight">
              {isAr ? "تصفح حسب القسم" : "Explore by Category"}
            </h2>
            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#ECFDF3] text-[#14532D] border border-[#BBF7D0]">
              {liveCategories.length}
            </span>
          </div>

          {selectedCategory !== "all" && (
            <button
              onClick={() => setSelectedCategory("all")}
              className="text-xs font-bold text-[#C2410C] hover:underline cursor-pointer"
            >
              {isAr ? "عرض جميع الأقسام" : "View All Categories"}
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar snap-x">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-150 snap-start cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#14532D] text-[#FDE68A]"
                : "bg-white text-[#0F2320] border border-[#E5E7EB] hover:bg-[#F5F7F5]"
            }`}
          >
            <span>{isAr ? "جميع الأقسام" : "All Categories"}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${selectedCategory === "all" ? "bg-white/15 text-white" : "bg-[#F2F4F3] text-[#5C6B67]"}`}>
              {liveProducts.length}
            </span>
          </button>

          {liveCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-150 snap-start cursor-pointer ${
                  isSelected
                    ? "bg-[#14532D] text-[#FDE68A]"
                    : "bg-white border border-[#E5E7EB] hover:border-[#14532D] text-[#0F2320]"
                }`}
              >
                <span>{isAr ? cat.name_ar : cat.name_en}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isSelected ? "bg-white/15 text-white" : "bg-[#F2F4F3] text-[#5C6B67]"
                  }`}
                >
                  {cat.itemCount}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. TIER SELECTOR & SORT CONTROLS BAR */}
      <section className="px-4 sm:px-6 py-2 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-[#EAEFEA]">
          
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-[#5C6B67] uppercase tracking-wider mx-1">
              {isAr ? "الفئة:" : "Tier:"}
            </span>
            <button
              onClick={() => setSelectedTier("all")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedTier === "all"
                  ? "bg-[#14532D] text-[#FDE68A]"
                  : "bg-[#F2F4F3] text-[#5C6B67] hover:bg-[#E5E7EB]"
              }`}
            >
              {isAr ? "الكل" : "All"}
            </button>
            <button
              onClick={() => setSelectedTier("Everyday")}
              className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedTier === "Everyday"
                  ? "bg-[#14532D] text-[#FDE68A]"
                  : "bg-[#F2F4F3] text-[#5C6B67] hover:bg-[#E5E7EB]"
              }`}
            >
              <span>{isAr ? "المقاضي اليومية" : "Everyday"}</span>
            </button>
            <button
              onClick={() => setSelectedTier("Plus")}
              className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedTier === "Plus"
                  ? "bg-[#14532D] text-[#FDE68A]"
                  : "bg-[#F2F4F3] text-[#5C6B67] hover:bg-[#E5E7EB]"
              }`}
            >
              <span>{isAr ? "المختارات الفاخرة" : "Plus Curated"}</span>
            </button>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs font-bold text-[#5C6B67]">
              {isAr ? `${filteredProducts.length} صنف` : `${filteredProducts.length} items`}
            </span>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[#5C6B67] font-semibold">{isAr ? "ترتيب:" : "Sort:"}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#E5E7EB] rounded-full px-3 py-1.5 text-xs font-bold text-[#0F2320] focus:outline-hidden focus:border-[#14532D] cursor-pointer"
              >
                <option value="recommended">{isAr ? "المقترح (المميز أولاً)" : "Recommended"}</option>
                <option value="fastest">{isAr ? "الأسرع توصيلاً" : "Fastest Delivery"}</option>
                <option value="price-asc">{isAr ? "السعر: من الأقل للأعلى" : "Price: Low to High"}</option>
                <option value="price-desc">{isAr ? "السعر: من الأعلى للأقل" : "Price: High to Low"}</option>
                <option value="rating">{isAr ? "الأعلى تقييماً" : "Highest Rated"}</option>
              </select>
            </div>
          </div>

        </div>
      </section>

      {/* 6. CURRENT FILTER HIGHLIGHT (If specific category selected) */}
      {currentCategoryObj && selectedCategory !== "all" && (
        <section className="px-4 sm:px-6 pt-3 pb-1 max-w-7xl mx-auto">
          <div
            style={{ backgroundColor: currentCategoryObj.bgTint, borderColor: currentCategoryObj.borderTint }}
            className="flex items-center justify-between p-4 rounded-2xl border shadow-2xs"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{currentCategoryObj.icon}</span>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">
                  {isAr ? currentCategoryObj.name_ar : currentCategoryObj.name_en}
                </h3>
                <p className="text-[11px] text-slate-600">
                  {isAr
                    ? `تصفح منتجات ${currentCategoryObj.name_ar} الطازجة والموثوقة والمجهزة للتوصيل الفوري.`
                    : `Browse fresh, authentic items in ${currentCategoryObj.name_en} packed for instant dispatch.`}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedCategory("all")}
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 shadow-2xs border border-[#E5E7EB] active:scale-95 transition-all cursor-pointer"
            >
              <span>{isAr ? "إلغاء الفلتر" : "Clear Filter"}</span>
              <CloseIcon className="size-3" />
            </button>
          </div>
        </section>
      )}

      {/* 7. SHARP 1:1 SQUARE PRODUCT CARDS GRID */}
      <main className="px-4 sm:px-6 py-5 max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E5E7EB] p-8 max-w-md mx-auto space-y-3">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#F5F7F5] border border-[#E5E7EB]">
              <SearchIcon className="size-6" />
            </span>
            <h3 className="font-bold text-lg text-slate-900">
              {isAr ? "لم نجد أي صنف مطابق" : "No matching items found"}
            </h3>
            <p className="text-xs text-slate-500">
              {isAr
                ? "جرب البحث بكلمة مختلفة أو اختر قسماً آخر."
                : "Try a different search keyword or switch to another aisle."}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedTier("all");
              }}
              className="px-4 py-2 rounded-lg bg-[#14532D] text-white font-bold text-xs shadow-sm active:scale-95 transition-all cursor-pointer"
            >
              {isAr ? "إعادة ضبط البحث" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {filteredProducts.map((product) => {
              const qty = getProductQty(product.id);
              const isPlus = product.tier === "Plus";

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col justify-between bg-white rounded-xl border border-[#E5E7EB] hover:border-[#14532D]/50 hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  {/* Top Image Stage (Strict 1:1 Aspect Ratio on Studio Surface) */}
                  <div
                    onClick={() => setQuickViewProduct(product)}
                    className="img-stage relative aspect-square w-full border-b border-slate-100 flex items-center justify-center p-3 overflow-hidden cursor-pointer"
                  >
                    {/* Badge: Tier Indicator */}
                    <div className="absolute top-2.5 start-2.5 z-10 flex flex-col gap-1 items-start">
                      {isPlus ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#14532D] text-[#FDE68A] text-[9px] font-bold uppercase tracking-wider shadow-xs">
                          <StarIcon className="size-2.5" />
                          <span>PLUS</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/95 text-[#14532D] text-[9px] font-bold border border-[#E5E7EB] shadow-2xs">
                          <LightningIcon className="size-2.5" />
                          <span>EVERYDAY</span>
                        </span>
                      )}
                    </div>

                    {/* Delivery Time Pill */}
                    <div className="absolute bottom-2.5 start-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 text-slate-800 text-[9px] font-bold shadow-2xs border border-[#E5E7EB]">
                      <ClockIcon className="size-2.5" />
                      <span>{product.deliveryTime}</span>
                    </div>

                    {/* Rating Pill */}
                    <div className="absolute top-2.5 end-2.5 z-10 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/95 text-slate-800 text-[9px] font-bold shadow-2xs border border-[#E5E7EB]">
                      <StarIcon className="size-2.5" />
                      <span>{product.rating.toFixed(1)}</span>
                    </div>

                    {/* Commercial Product Image */}
                    <ProductImage
                      src={product.image}
                      alt={isAr ? product.name_ar : product.name_en}
                      className="size-full object-contain p-2 product-shadow rounded-xl group-hover:scale-106 transition-transform duration-300 ease-out"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-3 flex flex-col flex-1 justify-between gap-2.5">
                    
                    {/* Unit / Weight & Subcategory */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                        <span className="truncate">{product.subCategory}</span>
                        <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 shrink-0">
                          {product.unit}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        onClick={() => setQuickViewProduct(product)}
                        className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors cursor-pointer"
                        title={isAr ? product.name_ar : product.name_en}
                      >
                        {isAr ? product.name_ar : product.name_en}
                      </h3>
                    </div>

                    {/* Price and Interactive Stepper Quantity Button */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      {/* Price in SAR */}
                      <div className="min-w-0">
                        <div className="text-[10px] text-slate-400 leading-none truncate">
                          {isAr ? product.retailerNameAr : product.retailerNameEn}
                        </div>
                        {product.priceStatus === "UNAVAILABLE" || product.price <= 0 ? (
                          <div className="text-xs font-bold text-slate-500 mt-1">
                            {isAr ? "السعر غير متوفر" : "Price unavailable"}
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-baseline gap-1 mt-0.5">
                            <span className="text-sm sm:text-base font-black text-slate-900 tracking-tight tabular-nums">
                              {product.price.toFixed(2)}{" "}
                              <span className="text-[10px] font-bold text-slate-500">
                                {isAr ? "ر.س" : "SAR"}
                              </span>
                            </span>
                            {product.originalPrice && product.originalPrice > product.price ? (
                              <span className="text-[10px] text-slate-400 line-through tabular-nums">
                                {product.originalPrice.toFixed(2)}
                              </span>
                            ) : null}
                            {product.priceStatus === "UNVERIFIED" ? (
                              <span className="rounded bg-amber-50 px-1 py-0.2 text-[9px] font-bold text-amber-700 border border-amber-200">
                                {isAr ? "غير موثق" : "Unverified"}
                              </span>
                            ) : null}
                          </div>
                        )}
                      </div>

                      {/* Interactive Stepper Button */}
                    <div className="shrink-0">
                      {qty === 0 ? (
                        <button
                          onClick={() => addToCart(product)}
                          disabled={!product.inStock || product.priceStatus === "UNAVAILABLE" || product.price <= 0}
                          className="px-3.5 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#166534] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-xs transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
                        >
                          <span>{isAr ? "أضف للسلة" : "+ Add"}</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1.5 px-1 py-0.5 rounded-lg border border-[#E5E7EB] bg-[#F5F7F5] text-[#0F2320] font-bold text-xs">
                          <button
                            onClick={() => decrementCart(product.id)}
                            aria-label="Decrease quantity"
                            className="size-6 rounded-md bg-white border border-[#E5E7EB] hover:bg-[#14532D] hover:text-white text-[#14532D] flex items-center justify-center font-bold text-sm cursor-pointer"
                          >
                            -
                          </button>
                          <span className="min-w-[18px] text-center font-bold text-xs tabular-nums">
                            {qty}
                          </span>
                          <button
                            onClick={() => addToCart(product)}
                            aria-label="Increase quantity"
                            className="size-6 rounded-md bg-[#14532D] hover:bg-[#166534] text-white flex items-center justify-center font-bold text-sm cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>

                  </div>

                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>

    {/* 8. STICKY BOTTOM CART BAR (Triggers when items in cart) */}
    {totalItemCount > 0 && !isCartOpen && (
      <aside
        aria-label={isAr ? "شريط سلة التسوق السريع" : "Quick Cart Bar"}
        className="fixed bottom-4 inset-x-4 max-w-lg mx-auto z-40"
      >
        <div className="bg-[#14532D] text-white rounded-2xl p-3.5 shadow-2xl border border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="size-9 rounded-xl bg-[#22C55E] text-[#052E16] flex items-center justify-center">
              <CartIcon className="size-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white/75">
                {totalItemCount} {isAr ? "أصناف في السلة" : "items in cart"}
              </p>
              <p className="text-sm font-extrabold text-white tabular-nums">
                {itemsSubtotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#14532D] font-extrabold text-xs transition-all active:scale-95 cursor-pointer"
          >
            <span>{isAr ? "عرض السلة والدفع" : "View Cart & Checkout"}</span>
          </button>
        </div>
      </aside>
    )}

    {/* 9. SLIDE-OVER CART DRAWER */}
    {isCartOpen && (
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <div
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-[#14532D]/60 backdrop-blur-xs transition-opacity"
        />

        <div className={`fixed inset-y-0 ${isAr ? "left-0" : "right-0"} max-w-full flex`}>
          <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between overflow-hidden">
            
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-[#14532D] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CartIcon className="size-4 text-[#FDE68A]" />
                <h2 className="font-extrabold text-base">
                  {isAr ? "سلة التسوق" : "My Shopping Cart"}
                </h2>
                <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-[#22C55E] text-[#052E16]">
                  {totalItemCount}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm font-bold transition-all cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Delivery ETA Pill inside drawer */}
            <div className="px-5 py-2.5 bg-[#ECFDF3] border-b border-[#BBF7D0] flex items-center justify-between text-xs text-[#14532D]">
              <div className="flex items-center gap-1.5 font-bold">
                <ClockIcon className="size-3.5 text-[#14532D]" />
                <span>{isAr ? "التوصيل في جميع أنحاء السعودية" : "Delivering All Over Saudi Arabia"}</span>
              </div>
              <span className="font-extrabold text-[#14532D]">15–45 min</span>
            </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3.5 divide-y divide-slate-100">
                {cartItemsList.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#F5F7F5]">
                      <CartIcon className="size-7" />
                    </span>
                    <p className="font-bold text-sm text-slate-800">
                      {isAr ? "سلتك فارغة حالياً" : "Your cart is empty"}
                    </p>
                    <p className="text-xs text-slate-400">
                      {isAr ? "أضف منتجاتك المفضلة لبدء التوصيل الفوري" : "Add some items to get instant 15-min delivery"}
                    </p>
                  </div>
                ) : (
                  cartItemsList.map(({ product, quantity }) => (
                    <div key={product.id} className="pt-3.5 first:pt-0 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="size-14 shrink-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200/80 p-1">
                          <ProductImage
                            src={product.image}
                            compact
                            alt={isAr ? product.name_ar : product.name_en}
                          />
                        </span>
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                            {isAr ? product.name_ar : product.name_en}
                          </h4>
                          <p className="text-[10px] text-slate-400 font-medium">
                            {product.unit} · {product.price.toFixed(2)} {isAr ? "ر.س" : "SAR"}
                          </p>
                          <span className="text-xs font-black text-slate-900">
                            {(product.price * quantity).toFixed(2)} {isAr ? "ر.س" : "SAR"}
                          </span>
                        </div>
                      </div>

                      {/* Stepper */}
                      <div className="flex items-center gap-1 px-1 py-0.5 rounded-lg bg-slate-100 border border-slate-200">
                        <button
                          onClick={() => decrementCart(product.id)}
                          className="size-5 rounded bg-white text-slate-700 flex items-center justify-center font-bold text-xs shadow-2xs hover:bg-slate-200 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-1.5 text-xs font-bold text-slate-800">{quantity}</span>
                        <button
                          onClick={() => addToCart(product)}
                          className="size-5 rounded bg-white text-slate-700 flex items-center justify-center font-bold text-xs shadow-2xs hover:bg-slate-200 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer & Checkout breakdown */}
              {totalItemCount > 0 && (
                <div className="p-5 border-t border-[#EFECE6] bg-[#FAF9F6] space-y-4">
                  
                  {/* Eco-Friendly Packaging Toggle */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#ECFDF3] border border-[#BBF7D0] cursor-pointer text-xs">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheckIcon className="size-4 text-[#14532D] shrink-0" />
                      <div>
                        <p className="font-bold text-[#0F2320]">
                          {isAr ? "تغليف صديق للبيئة (خالي من البلاستيك)" : "100% Eco Recyclable Packaging"}
                        </p>
                        <p className="text-[10px] text-[#14532D]">
                          {isAr ? "أكياس ورقية قابلة للتحلل بدون رسوم إضافية" : "Biodegradable paper bags at zero extra charge"}
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={ecoPackaging}
                      onChange={(e) => setEcoPackaging(e.target.checked)}
                      className="size-4 accent-[#14532D] rounded cursor-pointer"
                    />
                  </label>

                  {/* Price Breakdown */}
                  <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-200/60 pt-3">
                    <div className="flex justify-between">
                      <span>{isAr ? "مجموع الأصناف" : "Items Subtotal"}</span>
                      <span className="font-bold text-slate-900">{itemsSubtotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{isAr ? "رسوم التوصيل (مجاني من 75 ر.س)" : "Delivery Fee (Free at 75+ SAR)"}</span>
                      <span className="font-bold text-slate-900">
                        {deliveryFee === 0 ? (
                          <span className="text-emerald-600 uppercase font-black">{isAr ? "مجاناً" : "FREE"}</span>
                        ) : (
                          `${deliveryFee.toFixed(2)} ${isAr ? "ر.س" : "SAR"}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-300 pt-2">
                      <span>{isAr ? "الإجمالي النهائي" : "Grand Total"}</span>
                      <span className="text-emerald-600 text-base">{finalTotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={isPlacingOrder}
                    className={`w-full py-3 rounded-full text-[#14532D] font-extrabold text-sm active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isPlacingOrder ? "bg-[#22C55E]/70 cursor-not-allowed" : "bg-[#22C55E] hover:bg-[#16A34A]"
                    }`}
                  >
                    <span>
                      {isPlacingOrder
                        ? (isAr ? "جاري تأكيد وتوجيه الطلب..." : "Confirming & Dispatching...")
                        : (isAr ? "تأكيد الطلب الفوري" : "Place Instant Order")}
                    </span>
                    {!isPlacingOrder && <span className="size-2 rounded-full bg-[#14532D] animate-ping"></span>}
                    <span>({finalTotal.toFixed(2)} {isAr ? "ر.س" : "SAR"})</span>
                  </button>

                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="block text-center py-1 text-xs font-bold text-slate-500 hover:text-emerald-700 transition-colors"
                  >
                    {isAr ? "تخصيص العنوان وطريقة الدفع في صفحة الدفع ➔" : "Customize address & payment at Checkout ➔"}
                  </Link>

                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* 10. QUICK VIEW PRODUCT MODAL */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          <div className="relative bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#EFECE6] z-10 animate-scale-in">
            {/* Close Button */}
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close"
              className="absolute top-4 end-4 z-20 size-8 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-sm border border-[#E5E7EB] hover:bg-slate-50 cursor-pointer"
            >
              <CloseIcon className="size-4" />
            </button>

            {/* 1:1 Large Image Stage (Clean Studio Surface) */}
            <div className="img-stage relative aspect-4/3 sm:aspect-square w-full flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-e border-slate-100">
              <ProductImage
                src={quickViewProduct.image}
                alt={isAr ? quickViewProduct.name_ar : quickViewProduct.name_en}
                className="size-full object-contain p-4 product-shadow-lg"
              />
              <div className="absolute bottom-4 start-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#14532D] text-[#FDE68A] text-xs font-bold shadow-sm">
                  <StarIcon className="size-3" />
                  <span>{quickViewProduct.tier === "Plus" ? "PLUS EXCLUSIVE" : "EVERYDAY ESSENTIAL"}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E5E7EB] text-[#14532D] text-xs font-bold shadow-sm">
                  <ClockIcon className="size-3" />
                  <span>{quickViewProduct.deliveryTime}</span>
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span>{quickViewProduct.subCategory}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {quickViewProduct.unit}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {isAr ? quickViewProduct.name_ar : quickViewProduct.name_en}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-700 font-semibold pt-1">
                  <StarIcon className="size-3.5" />
                  <span>{quickViewProduct.rating.toFixed(1)}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-[#14532D]">
                    {isAr ? quickViewProduct.retailerNameAr : quickViewProduct.retailerNameEn}
                  </span>
                  {quickViewProduct.sku ? (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                      SKU: {quickViewProduct.sku}
                    </span>
                  ) : null}
                </div>
                {quickViewProduct.sourceUrl ? (
                  <div className="pt-1">
                    <a
                      href={quickViewProduct.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] underline hover:text-emerald-700"
                    >
                      {isAr
                        ? `التحقق من السعر في ${quickViewProduct.retailerDomain} ↗`
                        : `Verify listing at ${quickViewProduct.retailerDomain} ↗`}
                    </a>
                  </div>
                ) : null}
              </div>

              {/* Price and Add/Stepper in Modal */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">
                    {quickViewProduct.priceStatus === "VERIFIED"
                      ? isAr ? "سعر المتجر الموثق" : "Verified Retail Price"
                      : quickViewProduct.priceStatus === "UNAVAILABLE"
                        ? isAr ? "غير متاح" : "Unavailable"
                        : isAr ? "سعر غير موثق" : "Unverified Price"}
                  </span>
                  {quickViewProduct.priceStatus === "UNAVAILABLE" || quickViewProduct.price <= 0 ? (
                    <span className="text-base font-bold text-slate-500">
                      {isAr ? "السعر غير متوفر" : "Price unavailable"}
                    </span>
                  ) : (
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-slate-900">
                        {quickViewProduct.price.toFixed(2)}{" "}
                        <span className="text-xs font-bold text-slate-500">{isAr ? "ر.س" : "SAR"}</span>
                      </span>
                      {quickViewProduct.originalPrice && quickViewProduct.originalPrice > quickViewProduct.price ? (
                        <span className="text-xs text-slate-400 line-through">
                          {quickViewProduct.originalPrice.toFixed(2)} {isAr ? "ر.س" : "SAR"}
                        </span>
                      ) : null}
                    </div>
                  )}
                </div>

                <div>
                  {getProductQty(quickViewProduct.id) === 0 ? (
                    <button
                      onClick={() => addToCart(quickViewProduct)}
                      disabled={!quickViewProduct.inStock || quickViewProduct.priceStatus === "UNAVAILABLE" || quickViewProduct.price <= 0}
                      className="px-6 py-2.5 rounded-xl bg-[#14532D] hover:bg-[#166534] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm active:scale-95 transition-all cursor-pointer"
                    >
                      {isAr ? "أضف للسلة" : "Add to Cart"}
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 px-2 py-1 rounded-xl border border-[#E5E7EB] bg-[#F5F7F5] text-[#0F2320] font-bold text-sm">
                      <button
                        onClick={() => decrementCart(quickViewProduct.id)}
                        className="size-7 rounded-lg bg-white border border-[#E5E7EB] text-[#14532D] flex items-center justify-center font-bold text-base cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-extrabold text-base">{getProductQty(quickViewProduct.id)}</span>
                      <button
                        onClick={() => addToCart(quickViewProduct)}
                        className="size-7 rounded-full bg-[#22C55E] text-[#052E16] flex items-center justify-center font-extrabold text-base cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 11. ORDER CONFIRMATION MODAL */}
      {isOrderPlaced && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setIsOrderPlaced(false)}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          <div className="relative bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl border border-emerald-500/30 z-10 space-y-4">
            <div className="size-16 rounded-full bg-emerald-100 text-emerald-600 text-3xl flex items-center justify-center mx-auto shadow-inner animate-pulse">
              ✓
            </div>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                {isAr ? "تم إرسال الطلب بنجاح!" : "Order Dispatched Successfully!"}
              </span>
              <h3 className="text-xl font-black text-slate-900 pt-1">
                {isAr ? "طلبك قيد التجهيز الفوري" : "Your Order is Being Packed"}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                {isAr ? "رقم الطلب:" : "Order ID:"} <strong className="text-slate-800">{placedOrderId}</strong>
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#EFECE6] text-xs text-slate-600 space-y-1.5 text-start">
              <div className="flex justify-between">
                <span>{isAr ? "الوجهة:" : "Destination:"}</span>
                <span className="font-bold text-slate-800">{isAr ? "جدة وجميع أنحاء السعودية" : "Jeddah & All Over Saudi Arabia"}</span>
              </div>
              <div className="flex justify-between">
                <span>{isAr ? "الوقت المتوقع:" : "Estimated Arrival:"}</span>
                <span className="font-bold text-emerald-600">15–45 {isAr ? "دقيقة" : "minutes"}</span>
              </div>
              <div className="flex justify-between">
                <span>{isAr ? "التغليف الصديق للبيئة:" : "Eco-Packaging:"}</span>
                <span className="font-bold text-emerald-600">
                  {ecoPackaging ? (isAr ? "مفعّل (ورق قابل للتحلل)" : "Active (Paper)") : (isAr ? "قياسي" : "Standard")}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <Link
                href={`/orders/${placedOrderId}`}
                className="w-full py-3 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-[#14532D] font-extrabold text-xs shadow-sm active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PinIcon className="size-4" />
                <span>{isAr ? "تتبع السائق والطلب مباشرة على الخريطة" : "Track Courier Live on Map"}</span>
              </Link>
              <button
                onClick={() => setIsOrderPlaced(false)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
              >
                {isAr ? "متابعة التسوق" : "Continue Shopping"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 12. STORE FOOTER */}
      <footer className="mt-12 bg-white border-t border-[#EFECE6] py-8 px-4 sm:px-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
              N
            </span>
            <span className="font-bold text-slate-800">NEEDIT Instant Commercial Mart</span>
            <span>© 2026</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>{isAr ? "مرخص من وزارة التجارة" : "Authorized Marketplace"}</span>
            <span>·</span>
            <span>{isAr ? "الدفع عند الاستلام" : "Cash on Delivery (COD)"}</span>
            <span>·</span>
            <span>{isAr ? "في جميع أنحاء المملكة العربية السعودية" : "All Over Saudi Arabia"}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
