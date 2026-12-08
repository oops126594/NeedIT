import fs from "node:fs";

const previewPath = "C:/Users/Huzaifa/.gemini/antigravity/brain/2eeb94e3-1a30-4d15-ba8b-3e40ea7ec6de/preview.html";
let html = fs.readFileSync(previewPath, "utf8");

// Read catalog data directly from src/lib/commercial-marketplace-catalog.ts
const catalogContent = fs.readFileSync("C:/Users/Huzaifa/Documents/GitHub/NeedIT/src/lib/commercial-marketplace-catalog.ts", "utf8");

// Extract MARKETPLACE_CATEGORIES and MARKETPLACE_PRODUCTS definitions
const catStart = catalogContent.indexOf("export const MARKETPLACE_CATEGORIES");
const catEnd = catalogContent.indexOf("export const MARKETPLACE_PRODUCTS");
const categoriesRaw = catalogContent.slice(catStart, catEnd).replace("export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] =", "const simCategories =");

const prodStart = catalogContent.indexOf("export const MARKETPLACE_PRODUCTS");
const productsRaw = catalogContent.slice(prodStart).replace("export const MARKETPLACE_PRODUCTS: MarketplaceProduct[] =", "const simProducts =");

const simLogic = `
    // ==========================================
    // INSTANT COMMERCIAL MART SIMULATOR LOGIC
    // ==========================================
    ${categoriesRaw}
    ${productsRaw}

    let simLocale = 'en';
    let simCategory = 'all';
    let simTier = 'all';
    let simQuery = '';
    let simCart = {}; // { [id]: qty }

    function toggleSimLocale() {
      simLocale = simLocale === 'en' ? 'ar' : 'en';
      const screen = document.getElementById('sim-phone-screen');
      const btn = document.getElementById('sim-locale-btn');
      const eta = document.getElementById('sim-eta-label');
      const search = document.getElementById('sim-search-input');
      
      if (screen) screen.setAttribute('dir', simLocale === 'ar' ? 'rtl' : 'ltr');
      if (btn) btn.innerText = simLocale === 'ar' ? 'English' : 'عربي';
      if (eta) eta.innerText = simLocale === 'ar' ? 'توصيل خلال 10-15 دقيقة' : '10-15 Min Delivery';
      if (search) search.placeholder = simLocale === 'ar' ? 'ابحث عن أكثر من 100 صنف...' : 'Search 100+ items...';

      renderSimCategories();
      renderSimProducts();
      updateSimCartUI();
    }

    function renderSimCategories() {
      const container = document.getElementById('sim-category-pills');
      if (!container) return;

      let html = \`
        <button onclick="selectSimCategory('all')" class="shrink-0 px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer \${simCategory === 'all' ? 'bg-slate-900 text-white shadow-xs scale-105' : 'bg-white text-slate-700 border border-slate-200'}">
          🌟 \${simLocale === 'ar' ? 'الكل' : 'All'}
        </button>
      \`;

      simCategories.forEach(cat => {
        const isSel = simCategory === cat.id;
        const name = simLocale === 'ar' ? cat.name_ar : cat.name_en;
        html += \`
          <button onclick="selectSimCategory('\${cat.id}')" style="background-color: \${isSel ? '#047857' : cat.bgTint}; border-color: \${isSel ? '#047857' : cat.borderTint};" class="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold border transition-all cursor-pointer \${isSel ? 'text-white shadow-xs scale-105 ring-1 ring-emerald-500' : 'text-slate-800 hover:scale-102'}">
            <span>\${cat.icon}</span>
            <span>\${name}</span>
          </button>
        \`;
      });

      container.innerHTML = html;
    }

    function selectSimCategory(catId) {
      simCategory = catId;
      renderSimCategories();
      renderSimProducts();
    }

    function setSimTier(tier) {
      simTier = tier;
      ['all', 'everyday', 'plus'].forEach(t => {
        const btn = document.getElementById('sim-tier-' + t);
        if (!btn) return;
        if ((t === 'all' && tier === 'all') || (t === 'everyday' && tier === 'Everyday') || (t === 'plus' && tier === 'Plus')) {
          btn.className = "px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-900 text-white shadow-2xs";
        } else {
          btn.className = "px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white text-slate-600 border border-slate-200";
        }
      });
      renderSimProducts();
    }

    function handleSimSearch(q) {
      simQuery = (q || '').toLowerCase().trim();
      renderSimProducts();
    }

    function renderSimProducts() {
      const container = document.getElementById('sim-product-grid');
      const counter = document.getElementById('sim-item-counter');
      if (!container) return;

      let list = [...simProducts];

      if (simCategory !== 'all') {
        list = list.filter(p => p.category === simCategory);
      }
      if (simTier !== 'all') {
        list = list.filter(p => p.tier === simTier);
      }
      if (simQuery) {
        list = list.filter(p => p.name_en.toLowerCase().includes(simQuery) || p.name_ar.includes(simQuery) || p.subCategory.toLowerCase().includes(simQuery));
      }

      if (counter) counter.innerText = list.length + (simLocale === 'ar' ? ' صنف' : ' items');

      if (list.length === 0) {
        container.innerHTML = \`<div class="col-span-2 py-8 text-center text-slate-400 text-xs font-bold">\${simLocale === 'ar' ? 'لا توجد أصناف مطابقة' : 'No matching items'}</div>\`;
        return;
      }

      let html = '';
      list.forEach(p => {
        const qty = simCart[p.id] || 0;
        const name = simLocale === 'ar' ? p.name_ar : p.name_en;
        const isPlus = p.tier === 'Plus';
        
        html += \`
          <div class="bg-white rounded-xl border border-[#EBE8E1] p-2 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
            <div class="relative aspect-square w-full bg-[#F5F4EE] rounded-lg overflow-hidden mb-1.5 flex items-center justify-center">
              <span class="absolute top-1 start-1 z-10 px-1 py-0.2 rounded text-[7px] font-black \${isPlus ? 'bg-slate-950 text-amber-300' : 'bg-white text-slate-700 border border-slate-200'}">
                \${isPlus ? 'PLUS' : 'EVERYDAY'}
              </span>
              <img src="\${p.image}" alt="\${name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80'" class="size-full object-cover" />
            </div>

            <div class="space-y-0.5 mb-1.5">
              <div class="flex items-center justify-between text-[8px] font-bold text-slate-400">
                <span class="truncate">\${p.subCategory}</span>
                <span class="bg-slate-100 px-1 rounded text-slate-600">\${p.unit}</span>
              </div>
              <h4 class="text-[10px] font-bold text-slate-900 line-clamp-1 leading-tight">\${name}</h4>
              <p class="text-[8px] text-amber-600 font-bold">★ \${p.rating.toFixed(1)} · \${p.deliveryTime}</p>
            </div>

            <div class="pt-1.5 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span class="text-[11px] font-black text-slate-900">\${p.price.toFixed(2)}</span>
                <span class="text-[8px] text-slate-500 font-bold">\${simLocale === 'ar' ? 'ر.س' : 'SAR'}</span>
              </div>

              <div>
                \${qty === 0 ? \`
                  <button onclick="simAddProduct('\${p.id}')" class="px-2 py-0.5 rounded-lg border border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-black text-[9px] transition-all cursor-pointer">
                    \${simLocale === 'ar' ? 'أضف +' : 'ADD +'}
                  </button>
                \` : \`
                  <div class="flex items-center gap-1 bg-emerald-600 text-white rounded-lg px-1 py-0.5 text-[9px] font-bold shadow-xs">
                    <button onclick="simDecrementProduct('\${p.id}')" class="size-3.5 rounded bg-emerald-700 flex items-center justify-center font-black">-</button>
                    <span class="font-bold">\${qty}</span>
                    <button onclick="simAddProduct('\${p.id}')" class="size-3.5 rounded bg-emerald-700 flex items-center justify-center font-black">+</button>
                  </div>
                \`}
              </div>
            </div>
          </div>
        \`;
      });

      container.innerHTML = html;
    }

    function simAddProduct(id) {
      simCart[id] = (simCart[id] || 0) + 1;
      renderSimProducts();
      updateSimCartUI();
    }

    function simDecrementProduct(id) {
      if (!simCart[id]) return;
      simCart[id]--;
      if (simCart[id] <= 0) delete simCart[id];
      renderSimProducts();
      updateSimCartUI();
    }

    function updateSimCartUI() {
      const countEl = document.getElementById('sim-cart-count');
      const bar = document.getElementById('sim-bottom-bar');
      const barCount = document.getElementById('sim-bar-count');
      const barTotal = document.getElementById('sim-bar-total');

      let totalCount = 0;
      let totalPrice = 0;
      Object.keys(simCart).forEach(id => {
        const p = simProducts.find(item => item.id === id);
        if (p) {
          totalCount += simCart[id];
          totalPrice += p.price * simCart[id];
        }
      });

      if (countEl) countEl.innerText = totalCount;
      if (bar) {
        if (totalCount > 0) {
          bar.classList.remove('hidden');
          if (barCount) barCount.innerText = totalCount + (simLocale === 'ar' ? ' أصناف' : ' items');
          if (barTotal) barTotal.innerText = totalPrice.toFixed(2) + (simLocale === 'ar' ? ' ر.س' : ' SAR');
        } else {
          bar.classList.add('hidden');
        }
      }
    }

    function toggleSimCart() {
      let totalCount = 0;
      let totalPrice = 0;
      Object.keys(simCart).forEach(id => {
        const p = simProducts.find(item => item.id === id);
        if (p) {
          totalCount += simCart[id];
          totalPrice += p.price * simCart[id];
        }
      });

      if (totalCount === 0) {
        alert(simLocale === 'ar' ? 'سلتك فارغة حالياً! أضف بعض المنتجات.' : 'Your cart is empty! Add some items first.');
        return;
      }

      const msg = simLocale === 'ar'
        ? \`🚀 تم تأكيد طلبك الفوري!\\nالأصناف: \${totalCount}\\nالمجموع: \${totalPrice.toFixed(2)} ر.س\\nالتوصيل خلال 10-15 دقيقة في جميع أنحاء المملكة العربية السعودية.\`
        : \`🚀 Instant Order Confirmed!\\nItems: \${totalCount}\\nTotal: \${totalPrice.toFixed(2)} SAR\\nDelivering in 10-15 minutes all over Saudi Arabia.\`;
      
      alert(msg);
      simCart = {};
      renderSimProducts();
      updateSimCartUI();
    }

    // Auto-init on load
    document.addEventListener('DOMContentLoaded', () => {
      renderSimCategories();
      renderSimProducts();
      updateSimCartUI();
    });
    // In case DOM is already ready
    setTimeout(() => {
      renderSimCategories();
      renderSimProducts();
      updateSimCartUI();
    }, 100);
`;

const scriptClose = "</script>";
if (html.includes(scriptClose) && !html.includes("simCategories")) {
  html = html.replace(scriptClose, simLogic + "\n  " + scriptClose);
  fs.writeFileSync(previewPath, html, "utf8");
  console.log("preview.html script injected successfully!");
} else {
  console.log("Script already injected or close tag missing");
}
