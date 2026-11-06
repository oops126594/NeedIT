import { mkdir, writeFile } from "node:fs/promises";

const CATALOG_URL = process.env.NEEDIT_CATALOG_URL || "http://localhost:3000/api/catalog";
const OUTPUT_DIR = new URL("../docs/image-generation/", import.meta.url);

const categories = [
  ["school", "School", "المدرسة"], ["home", "Home", "المنزل"], ["tech", "Tech", "تقنية"],
  ["car", "Car", "السيارة"], ["gifts", "Gifts", "هدايا"], ["party", "Party", "حفلة"],
  ["pets", "Pets", "حيوانات"], ["stationery", "Stationery", "قرطاسية"], ["groceries", "Groceries", "مقاضي"],
  ["pharmacy", "Pharmacy", "صيدلية"], ["beauty", "Beauty", "العناية والجمال"], ["cleaning", "Cleaning", "التنظيف"],
  ["baby", "Baby", "الأطفال"], ["sports", "Sports", "الرياضة"], ["kitchen", "Kitchen", "المطبخ"],
  ["travel", "Travel", "السفر"], ["bakery", "Bakery", "المخبوزات"], ["beverages", "Beverages", "المشروبات"],
  ["snacks", "Snacks", "الوجبات الخفيفة"], ["fashion", "Fashion", "الأزياء"], ["books", "Books", "الكتب"],
  ["gardening", "Gardening", "الحديقة"], ["tools", "Tools", "الأدوات"], ["office", "Office", "المكتب"],
];

function csv(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function productPrompt(product) {
  const tier = product.id.endsWith("-plus") ? "Give it a subtly more premium material finish than the everyday variant, without adding labels or text." : product.id.endsWith("-value") ? "Use a practical, approachable everyday presentation." : "Use a realistic retail-ready presentation.";
  return `Professional Saudi marketplace e-commerce packshot of ${product.name.en} (${product.name.ar}), a ${product.categoryId} product. Show the exact product type, pack size, quantity, and form implied by the name. ${tier} Center it on a warm off-white seamless studio background with a soft natural shadow, three-quarter front view, realistic materials, crisp edges, accurate proportions, commercial catalog lighting, no people unless essential for scale, no extra accessories, no text, no letters, no numbers, no logo, no watermark, no border. Square 1:1 composition, 1024 x 1024, product fills about 78% of the frame, consistent with the full NEEDIT catalog.`;
}

function categoryPrompt(id, en, ar) {
  return `Premium but friendly e-commerce category tile for NEEDIT representing ${en} (${ar}). Arrange 4 to 6 recognizable products from this category in a balanced editorial still life on a warm off-white studio background, with one muted accent color appropriate to the category, soft natural shadows, realistic materials, clean Saudi marketplace aesthetic, no people, no text, no letters, no numbers, no logos, no watermark, no border. Square 1:1, 1024 x 1024, consistent lighting and camera angle with all other category tiles.`;
}

const response = await fetch(CATALOG_URL);
if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
const catalog = await response.json();
const categoryOrder = new Map(categories.map(([id], index) => [id, index]));
const products = [...catalog.products].sort((a, b) =>
  (categoryOrder.get(a.categoryId) ?? 999) - (categoryOrder.get(b.categoryId) ?? 999) ||
  a.name.en.localeCompare(b.name.en) || a.id.localeCompare(b.id),
);

await mkdir(OUTPUT_DIR, { recursive: true });

const categoryCsv = [
  ["sequence", "category_id", "category_name_en", "category_name_ar", "product_count", "target_filename", "generation_prompt"],
  ...categories.map(([id, en, ar], index) => [index + 1, id, en, ar, products.filter((product) => product.categoryId === id).length, `categories/${id}.png`, categoryPrompt(id, en, ar)]),
].map((row) => row.map(csv).join(",")).join("\n") + "\n";

const productRows = products.map((product, index) => [
  Math.floor(index / 20) + 1, index + 1, product.id, product.categoryId, product.storeId,
  product.name.en, product.name.ar, product.brand.en, product.brand.ar,
  (product.priceHalalas / 100).toFixed(2), product.stock, `catalog/${product.id}.png`, productPrompt(product),
]);
const productCsv = [
  ["batch", "sequence", "product_id", "category_id", "store_id", "product_name_en", "product_name_ar", "brand_en", "brand_ar", "price_sar", "stock", "target_filename", "generation_prompt"],
  ...productRows,
].map((row) => row.map(csv).join(",")).join("\n") + "\n";

const groupedProducts = categories.map(([id, en, ar]) => {
  const entries = products.filter((product) => product.categoryId === id);
  return `## ${en} / ${ar} (${entries.length})\n\n${entries.map((product, index) => `${index + 1}. **${product.name.en}** — ${product.name.ar}  \n   ID: \`${product.id}\` · Store: \`${product.storeId}\` · Image: \`catalog/${product.id}.png\``).join("\n")}`;
}).join("\n\n");

const categoryMarkdown = `# NEEDIT category and product image inventory\n\nGenerated from the live catalog.\n\n- Categories: **${categories.length}**\n- Products: **${products.length}**\n- Product image batches: **${Math.ceil(products.length / 20)}**\n\n## Complete category list\n\n| # | Category ID | English | Arabic | Products | Category image |\n|---:|---|---|---|---:|---|\n${categories.map(([id, en, ar], index) => `| ${index + 1} | \`${id}\` | ${en} | ${ar} | ${products.filter((product) => product.categoryId === id).length} | \`categories/${id}.png\` |`).join("\n")}\n\n# Complete product list\n\n${groupedProducts}\n`;

const queue = products.map((product, index) => `${index + 1}. [Batch ${Math.floor(index / 20) + 1}] ${product.name.en} | ${product.name.ar} | ID: ${product.id} | Save as: catalog/${product.id}.png`).join("\n");
const masterPrompt = `# Gemini master prompt — NEEDIT catalog image production\n\nCopy everything below into Gemini. For best results, also upload \`product-image-manifest.csv\` and \`category-image-manifest.csv\`.\n\n---\n\nYou are the senior e-commerce art director and product-image production operator for NEEDIT, a vibrant but trustworthy Saudi local-delivery marketplace. I will provide a catalog queue containing ${products.length} products across ${categories.length} categories. Your job is to generate a consistent, production-ready image asset for every entry.\n\n## Non-negotiable production rules\n\n1. Work in numbered batches of exactly 20 products, except the final batch. Never skip, merge, reorder, rename, or invent products.\n2. Before generating a batch, repeat the 20 product IDs and exact target filenames so I can verify them.\n3. Generate one separate image per product. Do not create a collage, contact sheet, mood board, or multi-product grid.\n4. Output square 1:1 images at 1024 x 1024 pixels in PNG format.\n5. Use the exact target filename listed after “Save as”. Preserve lowercase letters and hyphens exactly.\n6. Visual system: realistic commercial product photography, centered three-quarter front view, warm off-white seamless background (#FAF7F2), soft shadow beneath the product, neutral daylight-balanced studio lighting, sharp accurate edges, product occupying roughly 78% of the frame.\n7. Accurately respect the product type, quantity, pack count, size, material, and form contained in the English and Arabic names.\n8. “Everyday” and “Plus” versions must remain recognizably the same product type. Everyday should feel practical and accessible; Plus may use subtly more premium materials or packaging. Do not use written tier labels.\n9. Never include text, pseudo-text, letters, numbers, prices, logos, brand marks, watermarks, borders, UI elements, hands, faces, or unrelated props. Plain unbranded packaging is required where packaging is necessary.\n10. Do not use copyrighted brand identities or copy recognizable branded packaging.\n11. Keep camera angle, background, lighting, shadow softness, scale, and color treatment consistent across the entire catalog.\n12. The image must read clearly at a 160 x 160 pixel marketplace-card size. Avoid tiny product scale or excessive empty space.\n13. Use culturally neutral, Saudi-market-appropriate products. For clothing, use a clean ghost-mannequin or neatly folded presentation without a visible person. For books, use generic unbranded covers without text. For pharmacy products, show safe non-prescription retail items only and never add medical claims.\n14. After each batch, provide a checklist table with product ID, exact filename, generated status, and any item that needs regeneration. Then stop and wait for me to say “Continue to batch N”.\n15. If bulk file delivery is supported, package completed images in a ZIP while preserving the \`catalog/\` directory and filenames. Do not change file extensions by renaming a different format.\n\n## Category tile rules\n\nAfter all product batches are complete, generate the ${categories.length} category tiles from the category manifest. Each category tile must be a separate 1024 x 1024 PNG showing 4–6 recognizable category items in a balanced still life, with no text or logos, saved exactly as \`categories/{category_id}.png\`.\n\n## Start instruction\n\nStart with Batch 1 only. Read the product-specific generation_prompt from the uploaded CSV when available. If no CSV is attached, use the queue and the universal rules above. Do not proceed to Batch 2 until I approve Batch 1.\n\n## Complete product queue\n\n${queue}\n`;

await Promise.all([
  writeFile(new URL("category-image-manifest.csv", OUTPUT_DIR), categoryCsv, "utf8"),
  writeFile(new URL("product-image-manifest.csv", OUTPUT_DIR), productCsv, "utf8"),
  writeFile(new URL("catalog-listing.md", OUTPUT_DIR), categoryMarkdown, "utf8"),
  writeFile(new URL("gemini-master-prompt.md", OUTPUT_DIR), masterPrompt, "utf8"),
]);

console.log(JSON.stringify({ categories: categories.length, products: products.length, batches: Math.ceil(products.length / 20) }));
