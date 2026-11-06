# NEEDIT image-generation package

This directory contains the complete Gemini production package for the live catalog.

## Files

- `catalog-listing.md` — human-readable list of all 24 categories and all 413 products.
- `gemini-master-prompt.md` — the complete prompt to paste into Gemini. It includes every product ID and filename.
- `product-image-manifest.csv` — upload this to Gemini for exact product-specific prompts, batching, and filenames.
- `category-image-manifest.csv` — upload this for the 24 category-tile images.

## Recommended Gemini workflow

1. Open Gemini and attach both CSV files.
2. Paste the complete contents of `gemini-master-prompt.md`.
3. Let Gemini process only Batch 1 (20 product images).
4. Review the results and ask it to regenerate inaccurate images before continuing.
5. Say `Continue to batch 2`, then repeat until Batch 21 is complete.
6. Generate the category tiles after all product batches.
7. Download the results as PNG files, preserving the exact filenames.

## Where the downloaded files belong

Place product images here:

```text
public/products/catalog/{product_id}.png
```

Place category images here:

```text
public/products/categories/{category_id}.png
```

The intended directory structure is:

```text
public/products/
  catalog/
    more-school-backpack-value.png
    more-school-backpack-plus.png
    ...
  categories/
    school.png
    tech.png
    ...
```

Do not rename a JPEG or WebP file to `.png`; request or convert genuine PNG output. After the images are placed, update the application image resolver to use this catalog directory and run an image-completeness check before deployment.

## Rebuilding the manifests

With the local app running on port 3000:

```powershell
node scripts/generate-image-manifest.mjs
```

To use a different catalog URL:

```powershell
$env:NEEDIT_CATALOG_URL="https://your-domain.example/api/catalog"
node scripts/generate-image-manifest.mjs
```
