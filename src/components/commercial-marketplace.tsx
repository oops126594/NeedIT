"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_PRODUCTS,
  type MarketplaceProduct,
} from "@/lib/commercial-marketplace-catalog";
import { useShop } from "@/components/shop-provider";
import { useAppLocale } from "@/components/use-app-locale";
import { useRouter, Link } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";

type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "fastest";

export function CommercialMarketplace() {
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
  const [selectedTip, setSelectedTip] = useState<number>(5);
  const [ecoPackaging, setEcoPackaging] = useState<boolean>(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState<boolean>(false);
  const [_checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isOrderPlaced, setIsOrderPlaced] = useState<boolean>(false);
  const [placedOrderId, setPlacedOrderId] = useState<string>("");

  // Quick View Modal State
  const [quickViewProduct, setQuickViewProduct] = useState<MarketplaceProduct | null>(null);

  // Fallback image map for failed images
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  // Derive cart items from ShopProvider global cart
  const cartItemsList = useMemo(() => {
    const prodMap = new Map(MARKETPLACE_PRODUCTS.map((p) => [p.id, p]));
    return shop.shop.cart
      .map((line) => {
        const product = prodMap.get(line.productId);
        if (!product) return null;
        return { product, quantity: line.quantity };
      })
      .filter((item): item is { product: MarketplaceProduct; quantity: number } => Boolean(item));
  }, [shop.shop.cart]);

  const totalItemCount = useMemo(() => {
    return cartItemsList.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItemsList]);

  const itemsSubtotal = useMemo(() => {
    return cartItemsList.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cartItemsList]);

  const deliveryFee = itemsSubtotal >= 60 || itemsSubtotal === 0 ? 0 : 9;
  const finalTotal = itemsSubtotal > 0 ? itemsSubtotal + deliveryFee + selectedTip : 0;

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
    let list = [...MARKETPLACE_PRODUCTS];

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
  }, [selectedCategory, selectedTier, searchQuery, sortBy]);

  const currentCategoryObj = useMemo(() => {
    return MARKETPLACE_CATEGORIES.find((c) => c.id === selectedCategory);
  }, [selectedCategory]);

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
        shop.shop.place?.district || shop.shop.savedAddress?.district || "Al Olaya, Riyadh";
      const line =
        shop.shop.place?.label || shop.shop.savedAddress?.line || "King Fahd Road, Building 14";

      const res = await shop.placeOrder({
        address: {
          recipient: recipientName,
          phone: phone,
          district: district,
          line: line,
          instructions: isAr
            ? "توصيل فوري سحابي خلال 10-15 دقيقة"
            : "Express Instant Delivery (10-15 min)",
          lat: shop.shop.place?.lat || 24.7136,
          lng: shop.shop.place?.lng || 46.6753,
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
      className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white"
    >
      {/* 1. TOP ANNOUNCEMENT & LOCATION BAR */}
      <div className="bg-slate-950 text-slate-100 text-xs py-2 px-4 sm:px-6 sticky top-0 z-40 border-b border-slate-800 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center justify-center size-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
              ⚡
            </span>
            <span className="font-bold text-emerald-400">
              {isAr ? "توصيل خلال 10-15 دقيقة" : "10-15 min Instant Delivery"}
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300 truncate">
              {isAr ? "الرياض، حي العليا — شارع التحلية 📍" : "Riyadh, Al Olaya — Tahlia St 📍"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Bilingual Switcher */}
            <button
              onClick={() => setLocale(isAr ? "en" : "ar")}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold transition-all border border-slate-700 active:scale-95 cursor-pointer"
              title={isAr ? "Switch to English" : "التبديل إلى العربية"}
            >
              {isAr ? "English" : "عربي"}
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN APP HEADER */}
      <header className="bg-white border-b border-[#EFECE6] px-4 sm:px-6 py-3.5 sticky top-8 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Logo & Slogan */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white font-black text-xl shadow-md shadow-emerald-500/20">
                N
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-black tracking-tight text-slate-900">NEEDIT</span>
                  <span className="px-1.5 py-0.2 rounded-md bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">
                    {isAr ? "ماركت فوري" : "Instant Mart"}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  {isAr ? "مقاضيك اليومية ومنتجاتك المختارة في دقائق" : "Your daily essentials & premium curated picks in minutes"}
                </p>
              </div>
            </div>

            {/* Mobile Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="md:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md shadow-emerald-600/30 active:scale-95 transition-all"
            >
              <span>🛒</span>
              <span>{totalItemCount}</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <div className="relative flex items-center">
              <span className={`absolute ${isAr ? "right-3.5" : "left-3.5"} text-slate-400 pointer-events-none text-sm`}>
                🔍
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
                className={`w-full py-2.5 ${
                  isAr ? "pr-10 pl-8" : "pl-10 pr-8"
                } rounded-2xl bg-[#FAF9F6] border border-[#E5E2DA] focus:border-emerald-500 focus:bg-white focus:outline-hidden text-xs sm:text-sm text-slate-800 placeholder-slate-400 transition-all`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className={`absolute ${isAr ? "left-3" : "right-3"} text-slate-400 hover:text-slate-600 text-xs font-bold size-4 flex items-center justify-center rounded-full bg-slate-200`}
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Desktop Cart Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-sm shadow-md transition-all active:scale-95 group cursor-pointer"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-base group-hover:scale-110 transition-transform">🛒</span>
                <span>{isAr ? "السلة" : "My Cart"}</span>
              </div>
              <span className="size-5 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold">
                {totalItemCount}
              </span>
              <span className="text-slate-300 font-normal">|</span>
              <span className="font-extrabold text-emerald-300">
                {itemsSubtotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* 3. HERO QUICK COMMERCE PROMO BANNER */}
      <section className="px-4 sm:px-6 pt-5 pb-2 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white p-5 sm:p-7 border border-emerald-900/60 shadow-xl">
          <div className="absolute -right-16 -top-16 size-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-16 -bottom-16 size-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                <span>⚡</span>
                <span>{isAr ? "أسرع بقالة فورية في الرياض" : "Riyadh's Fastest Instant Mart"}</span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight">
                {isAr ? "كل ما تحتاجه، واصل لبابك في 15 دقيقة" : "Everything You Need, Delivered in 15 Minutes"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                {isAr
                  ? "تسوق من 20 قسماً متكاملاً: الخضار الطازجة، الألبان، القهوة المختصة، والتقنية الأصلية مع ضمان الجودة 100%."
                  : "Shop across 20 curated aisles: fresh organic produce, dairy, artisanal coffee, and authentic tech accessories with 100% freshness guarantee."}
              </p>
            </div>

            {/* Quick stats badges */}
            <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
              <div className="px-3.5 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                <span className="block text-lg font-black text-emerald-400">20</span>
                <span className="text-[10px] text-slate-300 uppercase tracking-wider">{isAr ? "أقسام" : "Aisles"}</span>
              </div>
              <div className="px-3.5 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                <span className="block text-lg font-black text-amber-400">100+</span>
                <span className="text-[10px] text-slate-300 uppercase tracking-wider">{isAr ? "أصناف" : "Items"}</span>
              </div>
              <div className="px-3.5 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                <span className="block text-lg font-black text-sky-400">⚡ 15m</span>
                <span className="text-[10px] text-slate-300 uppercase tracking-wider">{isAr ? "توصيل" : "Speed"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SOFT TINTED CATEGORY PILLS (20 CATEGORIES) */}
      <section className="px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              {isAr ? "تصفح حسب القسم" : "Explore by Category"}
            </h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
              {MARKETPLACE_CATEGORIES.length}
            </span>
          </div>

          {selectedCategory !== "all" && (
            <button
              onClick={() => setSelectedCategory("all")}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer"
            >
              {isAr ? "عرض جميع الأقسام ↺" : "View All Categories ↺"}
            </button>
          )}
        </div>

        {/* Horizontal Category Scroller with subtle active scaling */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none no-scrollbar snap-x">
          {/* "All Categories" Pill */}
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all duration-200 snap-start cursor-pointer ${
              selectedCategory === "all"
                ? "bg-slate-900 text-white shadow-md scale-105 ring-2 ring-slate-900/20"
                : "bg-white text-slate-700 border border-[#E5E2DA] hover:bg-slate-100 hover:scale-102 active:scale-95"
            }`}
          >
            <span className="text-sm">🌟</span>
            <span>{isAr ? "جميع الأقسام" : "All Aisles"}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${selectedCategory === "all" ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`}>
              {MARKETPLACE_PRODUCTS.length}
            </span>
          </button>

          {/* 20 Specific Categories */}
          {MARKETPLACE_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  backgroundColor: isSelected ? undefined : cat.bgTint,
                  borderColor: isSelected ? undefined : cat.borderTint,
                }}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-200 snap-start cursor-pointer ${
                  isSelected
                    ? "bg-emerald-700 text-white shadow-md scale-105 ring-2 ring-emerald-600/30"
                    : "border hover:shadow-xs hover:scale-103 active:scale-95 text-slate-800"
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{isAr ? cat.name_ar : cat.name_en}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected ? "bg-white/20 text-white" : "bg-white/80 text-slate-600"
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-[#EFECE6] shadow-2xs">
          
          {/* Tier Filter Pills (Everyday vs Plus) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mx-1">
              {isAr ? "الفئة:" : "Tier:"}
            </span>
            <button
              onClick={() => setSelectedTier("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTier === "all"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {isAr ? "الكل" : "All"}
            </button>
            <button
              onClick={() => setSelectedTier("Everyday")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTier === "Everyday"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <span>⚡</span>
              <span>{isAr ? "المقاضي اليومية (Everyday)" : "Everyday Essentials"}</span>
            </button>
            <button
              onClick={() => setSelectedTier("Plus")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedTier === "Plus"
                  ? "bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <span>⭐</span>
              <span>{isAr ? "المختارات الفاخرة (Plus)" : "Plus Curated"}</span>
            </button>
          </div>

          {/* Sort Selector & Count */}
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs font-bold text-slate-500">
              {isAr ? `${filteredProducts.length} صنف` : `${filteredProducts.length} items`}
            </span>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-400 font-medium">{isAr ? "ترتيب:" : "Sort:"}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-[#FAF9F6] border border-[#E5E2DA] rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-emerald-500 cursor-pointer"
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
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white/80 hover:bg-white text-slate-700 shadow-2xs border border-black/5 active:scale-95 transition-all cursor-pointer"
            >
              {isAr ? "إلغاء الفلتر ✕" : "Clear Filter ✕"}
            </button>
          </div>
        </section>
      )}

      {/* 7. SHARP 1:1 SQUARE PRODUCT CARDS GRID */}
      <main className="px-4 sm:px-6 py-5 max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#EFECE6] p-8 max-w-md mx-auto space-y-3">
            <span className="text-4xl block">🔍</span>
            <h3 className="font-extrabold text-lg text-slate-900">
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
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md active:scale-95 transition-all cursor-pointer"
            >
              {isAr ? "إعادة ضبط البحث" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {filteredProducts.map((product) => {
              const qty = getProductQty(product.id);
              const isPlus = product.tier === "Plus";
              const isFailedImg = imgErrors[product.id];

              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col justify-between bg-white rounded-2xl border border-[#EBE8E1] hover:border-slate-300 hover:shadow-lg transition-all duration-200 overflow-hidden"
                >
                  {/* Top Image Stage (Strict 1:1 Aspect Ratio on Studio Surface) */}
                  <div
                    onClick={() => setQuickViewProduct(product)}
                    className="img-stage relative aspect-square w-full border-b border-slate-100/80 flex items-center justify-center p-3 overflow-hidden cursor-pointer"
                  >
                    {/* Badge: Tier Indicator */}
                    <div className="absolute top-2.5 start-2.5 z-10 flex flex-col gap-1 items-start">
                      {isPlus ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950 text-amber-300 border border-amber-400/40 text-[9px] font-black uppercase tracking-wider shadow-xs">
                          <span>★</span>
                          <span>PLUS</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/90 backdrop-blur-sm text-slate-700 text-[9px] font-bold border border-slate-200 shadow-2xs">
                          <span>⚡</span>
                          <span>EVERYDAY</span>
                        </span>
                      )}
                    </div>

                    {/* Delivery Time Pill */}
                    <div className="absolute bottom-2.5 start-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm text-slate-800 text-[9px] font-bold shadow-2xs border border-slate-200/80">
                      <span className="text-emerald-500">⚡</span>
                      <span>{product.deliveryTime}</span>
                    </div>

                    {/* Rating Pill */}
                    <div className="absolute top-2.5 end-2.5 z-10 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-white/95 backdrop-blur-sm text-amber-700 text-[9px] font-extrabold shadow-2xs border border-amber-200">
                      <span>★</span>
                      <span>{product.rating.toFixed(1)}</span>
                    </div>

                    {/* Commercial Product Image */}
                    {isFailedImg ? (
                      <div className="size-full flex flex-col items-center justify-center text-slate-400 bg-slate-100 rounded-xl p-2 text-center">
                        <span className="text-3xl mb-1">📦</span>
                        <span className="text-[10px] font-bold text-slate-600 line-clamp-1">
                          {isAr ? product.name_ar : product.name_en}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={product.image}
                        alt={isAr ? product.name_ar : product.name_en}
                        onError={() => handleImageError(product.id)}
                        loading="lazy"
                        className="size-full object-contain p-2 product-shadow rounded-xl group-hover:scale-106 transition-transform duration-300 ease-out"
                      />
                    )}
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
                      <div>
                        <div className="text-xs text-slate-400 leading-none">{isAr ? "السعر" : "Price"}</div>
                        <div className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
                          {product.price.toFixed(2)}{" "}
                          <span className="text-[10px] font-bold text-slate-500">
                            {isAr ? "ر.س" : "SAR"}
                          </span>
                        </div>
                      </div>

                      {/* Interactive Stepper Button */}
                      <div className="shrink-0">
                        {qty === 0 ? (
                          <button
                            onClick={() => addToCart(product)}
                            className="px-3 py-1.5 rounded-xl border border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-extrabold text-xs transition-all duration-150 active:scale-95 shadow-2xs flex items-center gap-1 cursor-pointer"
                          >
                            <span>{isAr ? "أضف" : "ADD"}</span>
                            <span className="text-sm font-black">+</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5 px-1 py-1 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-md">
                            <button
                              onClick={() => decrementCart(product.id)}
                              aria-label="Decrease quantity"
                              className="size-6 rounded-lg bg-emerald-700 hover:bg-emerald-800 flex items-center justify-center font-black text-sm active:scale-90 transition-transform cursor-pointer"
                            >
                              -
                            </button>
                            <span className="min-w-[18px] text-center font-black text-xs">
                              {qty}
                            </span>
                            <button
                              onClick={() => addToCart(product)}
                              aria-label="Increase quantity"
                              className="size-6 rounded-lg bg-emerald-700 hover:bg-emerald-800 flex items-center justify-center font-black text-sm active:scale-90 transition-transform cursor-pointer"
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
          className="fixed bottom-4 inset-x-4 max-w-lg mx-auto z-40 animate-bounce-in"
        >
          <div className="bg-slate-950 text-white rounded-2xl p-3.5 shadow-2xl border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="size-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-sm shadow-md">
                🛒
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {totalItemCount} {isAr ? "أصناف في السلة" : "items in cart"}
                </p>
                <p className="text-sm font-black text-emerald-400">
                  {itemsSubtotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs tracking-tight shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <span>{isAr ? "عرض السلة والدفع" : "View Cart & Checkout"}</span>
              <span>{isAr ? "←" : "→"}</span>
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
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
          />

          <div className={`fixed inset-y-0 ${isAr ? "left-0" : "right-0"} max-w-full flex`}>
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between overflow-hidden">
              
              {/* Drawer Header */}
              <div className="px-5 py-4 border-b border-[#EFECE6] bg-[#FAF9F6] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="size-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                    🛒
                  </div>
                  <h2 className="font-extrabold text-base text-slate-900">
                    {isAr ? "سلة التسوق" : "My Shopping Cart"}
                  </h2>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {totalItemCount}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="size-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold transition-all cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Delivery ETA Pill inside drawer */}
              <div className="px-5 py-2.5 bg-emerald-50 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <span>⚡</span>
                  <span>{isAr ? "التوصيل إلى العليا، الرياض" : "Delivering to Al Olaya, Riyadh"}</span>
                </div>
                <span className="font-black text-emerald-700">10-15 min</span>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3.5 divide-y divide-slate-100">
                {cartItemsList.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <span className="text-4xl block">🛒</span>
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
                        <img
                          src={product.image}
                          alt=""
                          className="size-14 rounded-xl object-cover bg-slate-100 border border-slate-200/80"
                        />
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
                  <label className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 cursor-pointer text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-base">🌱</span>
                      <div>
                        <p className="font-bold text-emerald-950">
                          {isAr ? "تغليف صديق للبيئة (خالي من البلاستيك)" : "100% Eco Recyclable Packaging"}
                        </p>
                        <p className="text-[10px] text-emerald-700">
                          {isAr ? "أكياس ورقية قابلة للتحلل بدون رسوم إضافية" : "Biodegradable paper bags at zero extra charge"}
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={ecoPackaging}
                      onChange={(e) => setEcoPackaging(e.target.checked)}
                      className="size-4 accent-emerald-600 rounded cursor-pointer"
                    />
                  </label>

                  {/* Courier Tip Selection */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                      <span>{isAr ? "إكرامية لمندوب التوصيل السريع:" : "Courier Partner Tip:"}</span>
                      <span className="text-emerald-600">{selectedTip} {isAr ? "ر.س" : "SAR"}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[0, 2, 5, 10].map((amount) => (
                        <button
                          key={amount}
                          onClick={() => setSelectedTip(amount)}
                          className={`py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            selectedTip === amount
                              ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {amount === 0 ? (isAr ? "بدون" : "None") : `${amount} SAR`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-200/60 pt-3">
                    <div className="flex justify-between">
                      <span>{isAr ? "مجموع الأصناف" : "Items Subtotal"}</span>
                      <span className="font-bold text-slate-900">{itemsSubtotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{isAr ? "رسوم التوصيل الفوري" : "Instant Delivery Fee"}</span>
                      <span className="font-bold text-slate-900">
                        {deliveryFee === 0 ? (
                          <span className="text-emerald-600 uppercase font-black">{isAr ? "مجاناً" : "FREE"}</span>
                        ) : (
                          `${deliveryFee.toFixed(2)} ${isAr ? "ر.س" : "SAR"}`
                        )}
                      </span>
                    </div>
                    {selectedTip > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>{isAr ? "إكرامية السائق" : "Courier Tip"}</span>
                        <span className="font-bold">{selectedTip.toFixed(2)} {isAr ? "ر.س" : "SAR"}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-black text-slate-900 border-t border-slate-300 pt-2">
                      <span>{isAr ? "الإجمالي النهائي" : "Grand Total"}</span>
                      <span className="text-emerald-600 text-base">{finalTotal.toFixed(2)} {isAr ? "ر.س" : "SAR"}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={isPlacingOrder}
                    className={`w-full py-3.5 rounded-2xl text-white font-black text-sm tracking-tight shadow-lg shadow-emerald-600/30 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isPlacingOrder ? "bg-emerald-800 cursor-not-allowed opacity-80" : "bg-emerald-600 hover:bg-emerald-500"
                    }`}
                  >
                    <span>
                      {isPlacingOrder
                        ? (isAr ? "جاري تأكيد وتوجيه الطلب..." : "Confirming & Dispatching...")
                        : (isAr ? "تأكيد الطلب الفوري" : "Place Instant Order")}
                    </span>
                    {!isPlacingOrder && <span className="size-2 rounded-full bg-white animate-ping"></span>}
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
              className="absolute top-4 end-4 z-20 size-8 rounded-full bg-white/90 text-slate-700 flex items-center justify-center font-bold text-sm shadow-md hover:bg-slate-100 cursor-pointer"
            >
              ✕
            </button>

            {/* 1:1 Large Image Stage (Clean Studio Surface) */}
            <div className="img-stage relative aspect-4/3 sm:aspect-square w-full flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-e border-slate-100">
              <img
                src={quickViewProduct.image}
                alt={isAr ? quickViewProduct.name_ar : quickViewProduct.name_en}
                className="size-full object-contain p-4 product-shadow-lg"
              />
              <div className="absolute bottom-4 start-4 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 text-white text-xs font-black shadow-sm">
                  {quickViewProduct.tier === "Plus" ? "★ PLUS EXCLUSIVE" : "⚡ EVERYDAY ESSENTIAL"}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-sm">
                  ⚡ {quickViewProduct.deliveryTime}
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
                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {isAr ? quickViewProduct.name_ar : quickViewProduct.name_en}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold pt-1">
                  <span>★ {quickViewProduct.rating.toFixed(1)}</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-emerald-600">
                    {isAr ? "متوفر بالمستودع السريع" : "In Stock at Central Dark Store"}
                  </span>
                </div>
              </div>

              {/* Price and Add/Stepper in Modal */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">{isAr ? "السعر الإجمالي" : "Price"}</span>
                  <span className="text-2xl font-black text-slate-900">
                    {quickViewProduct.price.toFixed(2)}{" "}
                    <span className="text-xs font-bold text-slate-500">{isAr ? "ر.س" : "SAR"}</span>
                  </span>
                </div>

                <div>
                  {getProductQty(quickViewProduct.id) === 0 ? (
                    <button
                      onClick={() => addToCart(quickViewProduct)}
                      className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-md active:scale-95 transition-all cursor-pointer"
                    >
                      {isAr ? "أضف للسلة 🛒" : "Add to Cart 🛒"}
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 px-3 py-1.5 rounded-2xl bg-emerald-600 text-white font-bold text-sm shadow-md">
                      <button
                        onClick={() => decrementCart(quickViewProduct.id)}
                        className="size-7 rounded-xl bg-emerald-700 hover:bg-emerald-800 flex items-center justify-center font-black text-base cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-black text-base">{getProductQty(quickViewProduct.id)}</span>
                      <button
                        onClick={() => addToCart(quickViewProduct)}
                        className="size-7 rounded-xl bg-emerald-700 hover:bg-emerald-800 flex items-center justify-center font-black text-base cursor-pointer"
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
                <span className="font-bold text-slate-800">{isAr ? "حي العليا، الرياض" : "Al Olaya, Riyadh"}</span>
              </div>
              <div className="flex justify-between">
                <span>{isAr ? "الوقت المتوقع:" : "Estimated Arrival:"}</span>
                <span className="font-bold text-emerald-600">10-15 {isAr ? "دقيقة" : "minutes"}</span>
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
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>🛵</span>
                <span>{isAr ? "تتبع السائق والطلب مباشرة على الخريطة ➔" : "Track Courier Live on Map ➔"}</span>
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
            <span>{isAr ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia"}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
