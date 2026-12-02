"use client";

import { ProductImage } from "@/components/product-image";
import { formatSar } from "@/lib/money";
import { textOf } from "@/lib/text";
import type { CategoryId, Product, StockStatus, Store } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useEffect, useState, type FormEvent } from "react";
import { useAppLocale } from "@/components/use-app-locale";

type ProductResponse = {
  products: Product[];
  total: number;
  page: number;
  pages: number;
  stores: Store[];
  categories: CategoryId[];
};

type FormState = {
  storeId: string;
  categoryId: CategoryId | "";
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  brandEn: string;
  brandAr: string;
  priceSar: string;
  originalPriceSar: string;
  imageUrl: string;
  stock: StockStatus;
  keywords: string;
};

const EMPTY_FORM: FormState = {
  storeId: "",
  categoryId: "",
  nameEn: "",
  nameAr: "",
  descriptionEn: "",
  descriptionAr: "",
  brandEn: "",
  brandAr: "",
  priceSar: "",
  originalPriceSar: "",
  imageUrl: "",
  stock: "IN_STOCK",
  keywords: "",
};

export function AdminProductManager() {
  const t = useTranslations("Admin");
  const categoriesText = useTranslations("Categories");
  const locale = useAppLocale();
  const [data, setData] = useState<ProductResponse | null>(null);
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [store, setStore] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load(signal?: AbortSignal) {
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (appliedQuery) params.set("q", appliedQuery);
    if (store) params.set("store", store);
    if (category) params.set("category", category);
    if (stock) params.set("stock", stock);
    const response = await fetch(`/api/admin/products?${params}`, { signal });
    if (!response.ok) throw new Error("load");
    setData((await response.json()) as ProductResponse);
  }

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: "25" });
    if (appliedQuery) params.set("q", appliedQuery);
    if (store) params.set("store", store);
    if (category) params.set("category", category);
    if (stock) params.set("stock", stock);
    void fetch(`/api/admin/products?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("load");
        setData((await response.json()) as ProductResponse);
      })
      .catch((reason: unknown) => {
        if (!(reason instanceof DOMException && reason.name === "AbortError")) setError(t("productLoadError"));
      });
    return () => controller.abort();
  }, [page, appliedQuery, store, category, stock, t]);

  function openCreate() {
    const firstStore = data?.stores[0]?.id ?? "";
    const firstCategory = data?.categories[0] ?? "";
    setForm({ ...EMPTY_FORM, storeId: firstStore, categoryId: firstCategory });
    setEditing("new");
    setError(null);
  }

  function openEdit(product: Product) {
    setForm({
      storeId: product.storeId,
      categoryId: product.categoryId,
      nameEn: product.name.en,
      nameAr: product.name.ar,
      descriptionEn: product.description.en,
      descriptionAr: product.description.ar,
      brandEn: product.brand.en,
      brandAr: product.brand.ar,
      priceSar: (product.priceHalalas / 100).toFixed(2),
      originalPriceSar: product.originalPriceHalalas ? (product.originalPriceHalalas / 100).toFixed(2) : "",
      imageUrl: product.imageUrl ?? "",
      stock: product.stock,
      keywords: product.keywords.join(", "),
    });
    setEditing(product);
    setError(null);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing || !form.categoryId) return;
    const priceHalalas = Math.round(Number(form.priceSar) * 100);
    if (!Number.isFinite(priceHalalas) || priceHalalas < 50) return setError(t("productValidation"));
    const trimmedOriginal = form.originalPriceSar.trim();
    const originalPriceHalalas = trimmedOriginal ? Math.round(Number(trimmedOriginal) * 100) : undefined;
    if (
      originalPriceHalalas !== undefined &&
      (!Number.isFinite(originalPriceHalalas) || originalPriceHalalas <= priceHalalas)
    ) {
      return setError(
        locale === "ar"
          ? "السعر الأصلي قبل الخصم يجب أن يكون أعلى من السعر الحالي."
          : "Original price must be higher than current selling price.",
      );
    }
    setPending(true);
    setError(null);
    setNotice(null);
    const body = {
      storeId: form.storeId,
      categoryId: form.categoryId,
      name: { en: form.nameEn, ar: form.nameAr },
      description: { en: form.descriptionEn, ar: form.descriptionAr },
      brand: { en: form.brandEn, ar: form.brandAr },
      priceHalalas,
      ...(originalPriceHalalas ? { originalPriceHalalas } : {}),
      ...(form.imageUrl.trim() ? { imageUrl: form.imageUrl.trim() } : {}),
      stock: form.stock,
      keywords: form.keywords.split(",").map((item) => item.trim()).filter(Boolean),
    };
    const response = await fetch(editing === "new" ? "/api/admin/products" : `/api/admin/products/${editing.id}`, {
      method: editing === "new" ? "POST" : "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    setPending(false);
    if (!response.ok) return setError(t("productSaveError"));
    setEditing(null);
    setNotice(editing === "new" ? t("productCreated") : t("productUpdated"));
    window.dispatchEvent(new Event("needit:admin-catalog-changed"));
    await load();
  }

  async function remove(product: Product) {
    if (!window.confirm(t("deleteProductConfirm", { product: textOf(product.name, locale) }))) return;
    setPending(true);
    setError(null);
    setNotice(null);
    const response = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
    setPending(false);
    if (!response.ok) return setError(t("productDeleteError"));
    setNotice(t("productDeleted"));
    window.dispatchEvent(new Event("needit:admin-catalog-changed"));
    await load();
  }

  async function updateStock(productId: string, stockStatus: StockStatus) {
    const response = await fetch(`/api/admin/products/${productId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ stock: stockStatus }),
    });
    if (response.ok) {
      window.dispatchEvent(new Event("needit:admin-catalog-changed"));
      await load();
    }
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-2 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
              {t("catalogControl")}
            </p>
          </div>
          <h1 className="mt-1 text-2xl font-black text-slate-900">{t("productManagement")}</h1>
          <p className="mt-0.5 text-xs font-medium text-muted">{t("productManagementHelp")}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-[#ff6b57] px-5 text-xs font-bold text-white shadow-md shadow-accent/20 hover:opacity-95 active:scale-95 transition"
        >
          <span>+</span>
          <span>{t("addProduct")}</span>
        </button>
      </div>

      {notice ? (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
          ✓ {notice}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800">
          ⚠ {error}
        </p>
      ) : null}

      {/* Filter and Search Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            setAppliedQuery(query.trim());
          }}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(220px,1.2fr)_180px_180px_160px_auto]"
        >
          <label className="sr-only" htmlFor="admin-product-search">
            {t("searchProducts")}
          </label>
          <input
            id="admin-product-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchProducts")}
            className="h-10 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-xs font-medium outline-hidden focus:border-accent focus:bg-white"
          />
          <Filter
            value={store}
            onChange={(value) => {
              setStore(value);
              setPage(1);
            }}
            label={t("allStores")}
            options={(data?.stores ?? []).map((item) => [item.id, textOf(item.name, locale)])}
          />
          <Filter
            value={category}
            onChange={(value) => {
              setCategory(value);
              setPage(1);
            }}
            label={t("allCategories")}
            options={(data?.categories ?? []).map((item) => [item, categoriesText(item)])}
          />
          <Filter
            value={stock}
            onChange={(value) => {
              setStock(value);
              setPage(1);
            }}
            label={t("allStock")}
            options={(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"] as const).map((item) => [item, t(`stock.${item}`)])}
          />
          <button className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-4 text-xs font-bold text-slate-800 hover:bg-slate-100 transition active:scale-95">
            {t("search")}
          </button>
        </form>
      </div>

      {/* Products Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <p className="text-xs font-bold text-slate-900">
            {t("productsFound", { count: data?.total ?? 0 })}
          </p>
          <p className="text-xs font-semibold text-muted">
            {t("pageOf", { page: data?.page ?? 1, pages: data?.pages ?? 1 })}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[940px] text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-muted border-b border-slate-100">
              <tr>
                <Th>{t("product")}</Th>
                <Th>{t("store")}</Th>
                <Th>{t("category")}</Th>
                <Th>{t("price")}</Th>
                <Th>{t("inventory")}</Th>
                <Th>{t("updated")}</Th>
                <Th>
                  <span className="sr-only">{t("action")}</span>
                </Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data?.products.map((product) => {
                const itemStore = data.stores.find((candidate) => candidate.id === product.storeId);
                return (
                  <tr key={product.id} className="hover:bg-slate-50/70 transition">
                    <Td>
                      <div className="flex items-center gap-3">
                        <span className="size-11 shrink-0 overflow-hidden rounded-xl bg-slate-50 p-1 border border-slate-200/60 shadow-2xs">
                          <ProductImage
                            productId={product.id}
                            categoryId={product.categoryId}
                            imageUrl={product.imageUrl}
                            compact
                            alt={textOf(product.name, locale)}
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="max-w-64 truncate font-bold text-slate-900">
                            {textOf(product.name, locale)}
                          </p>
                          <p className="max-w-64 truncate text-[11px] font-mono text-muted">
                            {product.id} · {textOf(product.brand, locale)}
                          </p>
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <span className="text-xs font-medium text-slate-700">
                        {itemStore ? textOf(itemStore.name, locale) : product.storeId}
                      </span>
                    </Td>
                    <Td>
                      <span className="inline-flex rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                        {categoriesText(product.categoryId)}
                      </span>
                    </Td>
                    <Td>
                      <span className="font-black tabular-nums text-slate-900">
                        {formatSar(product.priceHalalas, locale)}
                      </span>
                    </Td>
                    <Td>
                      {/* One-click inline stock selector */}
                      <select
                        value={product.stock}
                        onChange={(e) => void updateStock(product.id, e.target.value as StockStatus)}
                        className={`rounded-full px-2.5 py-1 text-xs font-bold border-0 cursor-pointer shadow-2xs ${stockTone(product.stock)}`}
                      >
                        <option value="IN_STOCK">{t("stock.IN_STOCK")}</option>
                        <option value="LOW_STOCK">{t("stock.LOW_STOCK")}</option>
                        <option value="OUT_OF_STOCK">{t("stock.OUT_OF_STOCK")}</option>
                      </select>
                    </Td>
                    <Td>
                      <span className="text-xs text-muted">
                        {new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
                          new Date(product.inventoryUpdatedAt),
                        )}
                      </span>
                    </Td>
                    <Td>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(product)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
                        >
                          {t("edit")}
                        </button>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => void remove(product)}
                          className="rounded-xl px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                        >
                          {t("delete")}
                        </button>
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {!data ? <p className="p-8 text-center text-xs text-muted">{t("loading")}</p> : null}
        {data?.products.length === 0 ? <p className="p-8 text-center text-xs text-muted">{t("noProducts")}</p> : null}

        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3 bg-slate-50/50">
          <button
            type="button"
            disabled={!data || data.page <= 1}
            onClick={() => setPage((current) => current - 1)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-2xs disabled:opacity-40 transition"
          >
            {t("previous")}
          </button>
          <span className="text-xs font-semibold text-muted">
            Page {data?.page ?? 1} of {data?.pages ?? 1}
          </span>
          <button
            type="button"
            disabled={!data || data.page >= (data?.pages ?? 1)}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-2xs disabled:opacity-40 transition"
          >
            {t("next")}
          </button>
        </div>
      </div>

      {editing ? (
        <ProductEditor
          editingProductId={editing === "new" ? undefined : editing.id}
          form={form}
          setForm={setForm}
          stores={data?.stores ?? []}
          categories={data?.categories ?? []}
          title={editing === "new" ? t("addProduct") : t("editProduct")}
          pending={pending}
          close={() => setEditing(null)}
          save={save}
        />
      ) : null}
    </section>
  );
}

function ProductEditor({
  editingProductId,
  form,
  setForm,
  stores,
  categories,
  title,
  pending,
  close,
  save,
}: {
  editingProductId?: string;
  form: FormState;
  setForm: (form: FormState) => void;
  stores: Store[];
  categories: CategoryId[];
  title: string;
  pending: boolean;
  close: () => void;
  save: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}) {
  const t = useTranslations("Admin");
  const categoryText = useTranslations("Categories");
  const locale = useAppLocale();
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const field = (key: keyof FormState) => (value: string) => setForm({ ...form, [key]: value });

  async function handleFileUpload(file: File) {
    setUploadingPhoto(true);
    setUploadError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/uploads/product-image", { method: "POST", body });
      if (!res.ok) {
        setUploadError(locale === "ar" ? "فشل رفع الصورة" : "Failed to upload photo");
        return;
      }
      const data = (await res.json()) as { imageUrl?: string; url?: string };
      const uploadedUrl = data.imageUrl ?? data.url;
      if (uploadedUrl) {
        setForm({ ...form, imageUrl: uploadedUrl });
      }
    } finally {
      setUploadingPhoto(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[150] flex justify-end bg-slate-900/60 backdrop-blur-xs"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl"
      >
        <form onSubmit={(event) => void save(event)}>
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-accent-text">
                {t("catalogControl")}
              </p>
              <h2 className="mt-1 text-xl font-black text-slate-900">{title}</h2>
            </div>
            <button
              type="button"
              onClick={close}
              className="size-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 transition"
              aria-label={t("close")}
            >
              ✕
            </button>
          </header>

          <div className="grid gap-5 p-6 sm:grid-cols-2">
            <Field label={t("nameEnglish")}>
              <input
                required
                minLength={2}
                value={form.nameEn}
                onChange={(e) => field("nameEn")(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label={t("nameArabic")}>
              <input
                required
                minLength={2}
                dir="rtl"
                value={form.nameAr}
                onChange={(e) => field("nameAr")(e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label={t("brandEnglish")}>
              <input
                required
                minLength={2}
                value={form.brandEn}
                onChange={(e) => field("brandEn")(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label={t("brandArabic")}>
              <input
                required
                minLength={2}
                dir="rtl"
                value={form.brandAr}
                onChange={(e) => field("brandAr")(e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label={t("store")}>
              <select
                required
                value={form.storeId}
                onChange={(e) => field("storeId")(e.target.value)}
                className={inputClass}
              >
                {stores.map((item) => (
                  <option key={item.id} value={item.id}>
                    {textOf(item.name, locale)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("category")}>
              <select
                required
                value={form.categoryId}
                onChange={(e) => field("categoryId")(e.target.value)}
                className={inputClass}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {categoryText(item)}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t("priceSar")}>
              <input
                required
                min="0.5"
                step="0.01"
                type="number"
                inputMode="decimal"
                value={form.priceSar}
                onChange={(e) => field("priceSar")(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label={locale === "ar" ? "السعر السابق قبل الخصم (اختياري)" : "Original Price Before Discount (optional)"}>
              <input
                min="0.5"
                step="0.01"
                type="number"
                inputMode="decimal"
                placeholder="--"
                value={form.originalPriceSar}
                onChange={(e) => field("originalPriceSar")(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label={t("inventory")}>
              <select
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value as StockStatus })}
                className={inputClass}
              >
                {(["IN_STOCK", "LOW_STOCK", "OUT_OF_STOCK"] as const).map((item) => (
                  <option key={item} value={item}>
                    {t(`stock.${item}`)}
                  </option>
                ))}
              </select>
            </Field>

            <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex flex-wrap items-center gap-4">
                <span className="size-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1">
                  <ProductImage
                    productId={editingProductId}
                    categoryId={(form.categoryId || "home") as CategoryId}
                    imageUrl={form.imageUrl.trim() || null}
                    alt={form.nameEn || "Product"}
                  />
                </span>
                <div className="min-w-0 flex-1 space-y-2">
                  <label className="block text-xs font-bold text-slate-800">
                    {locale === "ar" ? "صورة المنتج الحقيقية (رفع ملف أو رابط رسمي HTTPS)" : "Genuine Product Photo (Upload file or paste HTTPS URL)"}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:border-[#14532D] hover:text-[#14532D] transition">
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="sr-only"
                        disabled={uploadingPhoto}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) void handleFileUpload(file);
                          e.currentTarget.value = "";
                        }}
                      />
                      <span>
                        {uploadingPhoto
                          ? (locale === "ar" ? "جاري الرفع..." : "Uploading...")
                          : (locale === "ar" ? "رفع صورة" : "Upload Photo")}
                      </span>
                    </label>
                    {form.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, imageUrl: "" })}
                        className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-rose-600 hover:bg-rose-50 transition"
                      >
                        {locale === "ar" ? "إزالة الرابط" : "Clear URL"}
                      </button>
                    ) : null}
                  </div>
                  <input
                    value={form.imageUrl}
                    onChange={(e) => field("imageUrl")(e.target.value)}
                    placeholder="https://... or /api/uploads/product-image/..."
                    className={inputClass}
                  />
                  {uploadError ? <p className="text-xs font-bold text-rose-600">{uploadError}</p> : null}
                </div>
              </div>
            </div>

            <Field label={t("descriptionEnglish")} className="sm:col-span-2">
              <textarea
                required
                minLength={5}
                rows={3}
                value={form.descriptionEn}
                onChange={(e) => field("descriptionEn")(e.target.value)}
                className={`${inputClass} h-auto py-3`}
              />
            </Field>
            <Field label={t("descriptionArabic")} className="sm:col-span-2">
              <textarea
                required
                minLength={5}
                rows={3}
                dir="rtl"
                value={form.descriptionAr}
                onChange={(e) => field("descriptionAr")(e.target.value)}
                className={`${inputClass} h-auto py-3`}
              />
            </Field>

            <Field label={t("keywords")} hint={t("keywordsHelp")} className="sm:col-span-2">
              <input
                value={form.keywords}
                onChange={(e) => field("keywords")(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          <footer className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-100 bg-white px-6 py-4">
            <button
              type="button"
              onClick={close}
              className="h-10 rounded-xl border border-slate-200 px-4 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              {t("cancel")}
            </button>
            <button
              disabled={pending}
              className="h-10 rounded-xl bg-gradient-to-r from-accent to-[#ff6b57] px-5 text-xs font-bold text-white shadow-md shadow-accent/20 hover:opacity-95 disabled:opacity-50 transition"
            >
              {pending ? t("saving") : t("saveProduct")}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

const inputClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium outline-hidden focus:border-accent focus:ring-4 focus:ring-accent/10";

function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block text-xs font-bold text-slate-800 ${className ?? ""}`}>
      {label}
      {hint ? <span className="ms-2 font-normal text-muted">{hint}</span> : null}
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}

function Filter({
  value,
  onChange,
  label,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 outline-hidden focus:border-accent"
    >
      <option value="">{label}</option>
      {options.map(([id, text]) => (
        <option key={id} value={id}>
          {text}
        </option>
      ))}
    </select>
  );
}

function stockTone(stock: StockStatus) {
  return stock === "IN_STOCK"
    ? "bg-emerald-50 text-emerald-700"
    : stock === "LOW_STOCK"
      ? "bg-amber-50 text-amber-700"
      : "bg-rose-50 text-rose-700";
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-3 text-start font-bold">{children}</th>;
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-5 py-3.5 align-middle text-slate-600">{children}</td>;
}
