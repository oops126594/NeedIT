import fs from "node:fs";
import path from "node:path";

const previewPath = "C:/Users/Huzaifa/.gemini/antigravity/brain/2eeb94e3-1a30-4d15-ba8b-3e40ea7ec6de/preview.html";
let html = fs.readFileSync(previewPath, "utf8");

// 1. Add Instant Mart tab button into <nav>
const navTarget = `<button onclick="switchTab('user-app')" id="tab-user-app" class="tab-btn px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 bg-rose-500 text-white shadow-md transition">`;
const newNavButtons = `<button onclick="switchTab('instant-mart')" id="tab-instant-mart" class="tab-btn px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 bg-emerald-600 text-white shadow-md transition">
        <span>⚡</span>
        <span>Blinkit Instant Mart (20 Aisles)</span>
      </button>
      <button onclick="switchTab('user-app')" id="tab-user-app" class="tab-btn px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 transition">`;

if (html.includes(navTarget)) {
  html = html.replace(navTarget, newNavButtons);
  console.log("Nav buttons updated!");
} else {
  console.log("Nav target not found or already updated");
}

// 2. Hide view-user-app by default and insert view-instant-mart before it
const userAppStart = `<!-- TAB 1: CUSTOMER MOBILE APP VIEWPORT -->
    <section id="view-user-app" class="tab-view space-y-6">`;
const userAppHidden = `<!-- TAB 1: CUSTOMER MOBILE APP VIEWPORT -->
    <section id="view-user-app" class="tab-view hidden space-y-6">`;

if (html.includes(userAppStart)) {
  html = html.replace(userAppStart, userAppHidden);
  console.log("view-user-app set to hidden");
}

// Check if view-instant-mart already exists
if (!html.includes('id="view-instant-mart"')) {
  // Read catalog data to embed into preview script
  const catalogSource = fs.readFileSync("C:/Users/Huzaifa/Documents/GitHub/NeedIT/src/lib/commercial-marketplace-catalog.ts", "utf8");

  // Create Instant Mart Section HTML
  const instantMartSection = `<!-- TAB 0: BLINKIT / INSTACART INSTANT COMMERCIAL MART -->
    <section id="view-instant-mart" class="tab-view space-y-6">
      
      <!-- Top Banner -->
      <div class="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-900/60 rounded-3xl p-6 shadow-2xl relative overflow-hidden text-white">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
          <div>
            <div class="flex items-center gap-2 mb-2 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                ⚡ 10-15 Min Instant Dark Store
              </span>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">
                20 Aisles · 100+ Products
              </span>
              <span class="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-bold">
                Bilingual LTR / RTL
              </span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-black tracking-tight">
              NEEDIT Commercial Instant Marketplace
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Engineered with warm-white (#FAF9F6) surfaces, soft-tinted category pills with active scaling, sharp 1:1 square product cards, weight/size tags, and interactive stepper quantity buttons.
            </p>
          </div>

          <div class="flex items-center gap-2.5 flex-wrap">
            <a href="http://localhost:3000/en/instant" target="_blank" rel="noreferrer" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition-all shadow-lg active:scale-95 flex items-center gap-1.5">
              <span>🚀 Open Live Instant Mart (Next.js)</span>
              <span>↗</span>
            </a>
            <a href="http://localhost:3000/ar/instant" target="_blank" rel="noreferrer" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all active:scale-95">
              <span>🇸🇦 النسخة العربية (RTL)</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Main Interactive Viewport: Phone Frame on Left + Live Catalog Browser on Right -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Interactive Instant Mart Phone Simulator (Left 5 cols) -->
        <div class="lg:col-span-5 flex justify-center">
          <div class="w-[360px] h-[720px] bg-slate-900 rounded-[46px] phone-frame p-3 relative flex flex-col justify-between overflow-hidden border border-slate-700/60 shadow-2xl">
            <!-- Dynamic Island -->
            <div class="absolute top-2 left-1/2 -translate-x-1/2 phone-notch flex items-center justify-between px-3 text-[10px] text-slate-400 z-50">
              <span class="text-white font-bold">9:41</span>
              <div class="size-2 rounded-full bg-slate-950"></div>
              <span>5G 🔋</span>
            </div>

            <!-- Phone Screen Area -->
            <div id="sim-phone-screen" dir="ltr" class="w-full h-full bg-[#FAF9F6] text-slate-900 rounded-[36px] overflow-y-auto no-scrollbar pt-7 pb-16 flex flex-col relative text-xs">
              
              <!-- Sticky Phone Header -->
              <div class="px-3.5 py-2.5 flex items-center justify-between border-b border-[#EFECE6] bg-white/95 backdrop-blur-md sticky top-0 z-30 shadow-2xs">
                <div class="flex items-center gap-2">
                  <div class="size-7 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center text-xs shadow-xs">N</div>
                  <div>
                    <div class="flex items-center gap-1">
                      <span class="font-black text-xs text-slate-900">NEEDIT</span>
                      <span class="text-[8px] font-bold px-1 rounded bg-emerald-100 text-emerald-800">MART</span>
                    </div>
                    <p class="text-[9px] text-slate-400 truncate max-w-[120px]">Jeddah & All Over Saudi Arabia 📍</p>
                  </div>
                </div>

                <div class="flex items-center gap-1.5">
                  <button onclick="toggleSimLocale()" id="sim-locale-btn" class="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-bold border border-slate-200">
                    عربي
                  </button>
                  <button onclick="toggleSimCart()" class="relative p-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-bold flex items-center gap-1">
                    <span>🛒</span>
                    <span id="sim-cart-count" class="size-4 rounded-full bg-emerald-500 text-white text-[9px] flex items-center justify-center font-bold">0</span>
                  </button>
                </div>
              </div>

              <!-- Instant Speed Banner in Phone -->
              <div class="px-3 py-2 bg-slate-950 text-white text-[10px] flex items-center justify-between">
                <span class="flex items-center gap-1 font-bold text-emerald-400">
                  <span>⚡</span>
                  <span id="sim-eta-label">10-15 Min Delivery</span>
                </span>
                <span class="text-slate-400 text-[9px]">Tahlia St Dark Store</span>
              </div>

              <!-- Search Bar in Phone -->
              <div class="px-3 pt-2.5 pb-1">
                <div class="relative flex items-center">
                  <input
                    type="text"
                    id="sim-search-input"
                    oninput="handleSimSearch(this.value)"
                    placeholder="Search produce, milk, coffee..."
                    class="w-full py-1.5 px-3 rounded-xl bg-white border border-[#E5E2DA] text-[11px] placeholder-slate-400 focus:outline-hidden focus:border-emerald-500 shadow-2xs"
                  />
                </div>
              </div>

              <!-- Category Scroller in Phone (Soft Tinted Pills) -->
              <div class="px-3 py-2">
                <div id="sim-category-pills" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  <!-- Dynamically populated -->
                </div>
              </div>

              <!-- Tier Filter Pills -->
              <div class="px-3 pb-2 flex items-center justify-between">
                <div class="flex items-center gap-1">
                  <button onclick="setSimTier('all')" id="sim-tier-all" class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-900 text-white shadow-2xs">All</button>
                  <button onclick="setSimTier('Everyday')" id="sim-tier-everyday" class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white text-slate-600 border border-slate-200">⚡ Everyday</button>
                  <button onclick="setSimTier('Plus')" id="sim-tier-plus" class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white text-slate-600 border border-slate-200">⭐ Plus</button>
                </div>
                <span id="sim-item-counter" class="text-[9px] font-bold text-slate-400">100 items</span>
              </div>

              <!-- 1:1 Product Grid in Phone -->
              <div class="px-3 flex-1">
                <div id="sim-product-grid" class="grid grid-cols-2 gap-2 pb-8">
                  <!-- Dynamically populated -->
                </div>
              </div>

              <!-- Phone Floating Bottom Cart Bar -->
              <div id="sim-bottom-bar" class="hidden absolute bottom-3 inset-x-3 bg-slate-950 text-white p-2.5 rounded-2xl shadow-xl border border-slate-800 flex items-center justify-between z-30">
                <div class="flex items-center gap-2">
                  <span class="size-6 rounded-lg bg-emerald-500 text-white text-[10px] flex items-center justify-center font-bold">🛒</span>
                  <div>
                    <p id="sim-bar-count" class="text-[9px] text-slate-300">0 items</p>
                    <p id="sim-bar-total" class="text-[11px] font-black text-emerald-400">0.00 SAR</p>
                  </div>
                </div>
                <button onclick="toggleSimCart()" class="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-[10px] active:scale-95 shadow-xs">
                  Checkout →
                </button>
              </div>

            </div>
          </div>
        </div>

        <!-- Architectural & Design System Spec Panel (Right 7 cols) -->
        <div class="lg:col-span-7 space-y-5">
          
          <!-- Design System Breakdown Card -->
          <div class="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
            <div class="flex items-center justify-between border-b border-slate-800 pb-3">
              <div class="flex items-center gap-2.5">
                <span class="size-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-base">🎨</span>
                <div>
                  <h3 class="font-extrabold text-sm text-white">Commercial Marketplace Design System</h3>
                  <p class="text-xs text-slate-400">Blinkit &amp; Instacart benchmarked mobile-first UI</p>
                </div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono">
                #FAF9F6 Foundation
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                <span class="text-amber-400 font-bold">1:1 Square Product Cards</span>
                <p class="text-slate-400 text-[11px]">Strict 1:1 image stage with #F5F4EE backdrop, drop-shadow reflection, and real-time onError fallback handlers.</p>
              </div>
              <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                <span class="text-emerald-400 font-bold">Interactive Stepper Buttons</span>
                <p class="text-slate-400 text-[11px]">Default state: high-converting "ADD +" pill. Selected state: interactive [ - ] [ qty ] [ + ] with micro-animations.</p>
              </div>
              <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                <span class="text-sky-400 font-bold">Soft Tinted Category Pills</span>
                <p class="text-slate-400 text-[11px]">20 distinct categories with custom pastel tints (#ECFDF5, #FFFBEB, #F0F9FF) and smooth active-scaling interactions.</p>
              </div>
              <div class="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                <span class="text-rose-400 font-bold">Bilingual LTR/RTL Parity</span>
                <p class="text-slate-400 text-[11px]">Instant live toggle between English (LTR) and Arabic (RTL) adapting fonts, alignment, currency symbols, and tags.</p>
              </div>
            </div>
          </div>

          <!-- 20 Comprehensive Categories Showcase -->
          <div class="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-3.5">
            <div class="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <h3 class="font-extrabold text-sm text-white flex items-center gap-2">
                <span>🗂️</span>
                <span>20 Curated Commercial Categories (5 Items Each = 100 Products)</span>
              </h3>
              <span class="text-xs font-bold text-slate-400">100% Isolated CDN Photos</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🥑</span> <span class="text-slate-200 text-[11px] truncate">Fresh Produce</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🥛</span> <span class="text-slate-200 text-[11px] truncate">Dairy &amp; Bakery</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🌾</span> <span class="text-slate-200 text-[11px] truncate">Pantry &amp; Cooking</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🧃</span> <span class="text-slate-200 text-[11px] truncate">Cold Beverages</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🍿</span> <span class="text-slate-200 text-[11px] truncate">Snacks &amp; Munchies</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🍫</span> <span class="text-slate-200 text-[11px] truncate">Sweets &amp; Choco</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>☕</span> <span class="text-slate-200 text-[11px] truncate">Coffee &amp; Tea</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🧴</span> <span class="text-slate-200 text-[11px] truncate">Personal Care</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🍼</span> <span class="text-slate-200 text-[11px] truncate">Baby Care</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🧼</span> <span class="text-slate-200 text-[11px] truncate">Cleaning Goods</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🍳</span> <span class="text-slate-200 text-[11px] truncate">Home &amp; Kitchen</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>⚡</span> <span class="text-slate-200 text-[11px] truncate">Tech &amp; Cables</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🎧</span> <span class="text-slate-200 text-[11px] truncate">Audio &amp; Buds</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🎮</span> <span class="text-slate-200 text-[11px] truncate">Gaming Gear</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>💊</span> <span class="text-slate-200 text-[11px] truncate">Pharmacy &amp; Health</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🐾</span> <span class="text-slate-200 text-[11px] truncate">Pet Supplies</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>✏️</span> <span class="text-slate-200 text-[11px] truncate">Office &amp; Station</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🚗</span> <span class="text-slate-200 text-[11px] truncate">Car Accessories</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🏕️</span> <span class="text-slate-200 text-[11px] truncate">Outdoors &amp; Camp</span>
              </div>
              <div class="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-2">
                <span>🏋️</span> <span class="text-slate-200 text-[11px] truncate">Sports &amp; Fitness</span>
              </div>
            </div>
          </div>

          <!-- Product JSON Schema Card -->
          <div class="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-2">
            <h4 class="text-xs font-bold text-slate-300 font-mono">Strict Product JSON Schema Verified:</h4>
            <div class="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto">
              <code>{ id, name_en, name_ar, category, subCategory, tier, price, currency, unit, inStock, image, rating, deliveryTime }</code>
            </div>
            <p class="text-[11px] text-slate-400">All 100 items adhere to this exact specification with SAR currency, realistic weight/size units, high-resolution photography, and zero ellipses.</p>
          </div>

        </div>

      </div>

    </section>

    `;

  html = html.replace(userAppHidden, instantMartSection + "\n    " + userAppHidden);
  console.log("view-instant-mart section inserted!");
}

fs.writeFileSync(previewPath, html, "utf8");
console.log("preview.html successfully updated!");
