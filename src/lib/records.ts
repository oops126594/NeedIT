import { PRODUCTS, STORES } from "@/lib/catalog";
import { courierBase, haversineKm, storePoint } from "@/lib/geo";
import { PILOT_ADMIN, PILOT_COURIERS, PILOT_PASSWORD } from "@/lib/pilot-accounts";
import { calculateDeliveryFee, isProductPurchasable, lineTotal } from "@/lib/money";
import { formatOrderId } from "@/lib/orders";
import type {
  DeliveryAddress,
  OrderStatus,
  PaymentMethod,
  PaymentRecord,
  Product,
  SavedOrder,
  StockStatus,
  Store,
  SupportTicket,
} from "@/lib/types";
import type { ServiceRequest } from "@/lib/service-types";
import bcrypt from "bcryptjs";
import { createHash, randomBytes, randomUUID } from "crypto";
import { mkdir, readFile, rename, writeFile } from "fs/promises";
import { MongoClient, type Db } from "mongodb";
import path from "path";

export type UserRole = "CUSTOMER" | "MERCHANT" | "ADMIN" | "COURIER";

export type UserRecord = {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  phone: string;
  role: UserRole;
  storeId?: string;
  createdAt: number;
};

export type PublicUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  storeId?: string;
};

export type SavedNotification = {
  id: string;
  userId: string;
  orderId?: string;
  productId?: string;
  status?: OrderStatus;
  kind?: "order" | "promo" | "cart" | "bill";
  title?: { ar: string; en: string };
  body?: { ar: string; en: string };
  href?: string;
  read: boolean;
  createdAt: number;
};

export type PasswordResetRecord = {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: number;
  createdAt: number;
};

export type SavedCart = {
  userId: string;
  lines: { productId: string; quantity: number }[];
  updatedAt: number;
  remindedAt?: number;
};

export type PromoSend = {
  id: string;
  userId: string;
  slotId: string;
  date: string;
};

export type PushSubscriptionRecord = {
  endpoint: string;
  userId: string;
  p256dh: string;
  auth: string;
  locale: "ar" | "en";
};

export type SearchRecord = {
  id: string;
  userId?: string;
  query: string;
  createdAt: number;
};

export type ManagedUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  storeId?: string;
  createdAt: number;
};

export type { SavedOrder };


type FileShape = {
  users: UserRecord[];
  stores: Store[];
  products: Product[];
  orders: SavedOrder[];
  orderSeq: number;
  notifications: SavedNotification[];
  pushSubscriptions: PushSubscriptionRecord[];
  passwordResets: PasswordResetRecord[];
  carts: SavedCart[];
  promoSends: PromoSend[];
  serviceRequests: ServiceRequest[];
  deletedProductIds: string[];
  supportTickets?: SupportTicket[];
  searches?: SearchRecord[];
  payments?: PaymentRecord[];
};

const FILE_PATH = path.join(process.env.NEEDIT_DATA_DIR || path.join(process.cwd(), "data"), "needit.json");

const CONNECT_GENERATION = 7;

const globalStore = globalThis as unknown as {
  mongo?: Db;
  mongoInitialization?: Promise<Db>;
  fileInitialization?: Promise<void>;
  mode?: "mongo" | "file";
  fileQueue?: Promise<unknown>;
  generation?: number;
};

function publicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    phone: user.phone,
    role: user.role,
    storeId: user.storeId,
  };
}

function emptyFile(): FileShape {
  return {
    users: [],
    stores: [],
    products: [],
    orders: [],
    orderSeq: 122,
    notifications: [],
    pushSubscriptions: [],
    passwordResets: [],
    carts: [],
    promoSends: [],
    serviceRequests: [],
    deletedProductIds: [],
    supportTickets: [],
    searches: [],
    payments: [],
  };
}

function scheduleAlert(order: SavedOrder) {
  void import("@/lib/push")
    .then((mod) => mod.publishOrderAlert(order))
    .catch((error: unknown) => {
      console.error("order alert failed", error instanceof Error ? error.message : "unknown");
    });
}

function scheduleReceipt(order: SavedOrder) {
  void clearUserCart(order.customerId);
  void import("@/lib/customer-mail")
    .then((mod) => mod.sendOrderBill(order))
    .catch((error: unknown) => {
      console.error("order bill failed", error instanceof Error ? error.message : "unknown");
    });
}

function ensureJobs() {
  void import("@/lib/jobs")
    .then((mod) => mod.startBackgroundJobs())
    .catch((error: unknown) => {
      console.error("background jobs failed", error instanceof Error ? error.message : "unknown");
    });
}

async function readFileDb(): Promise<FileShape> {
  try {
    const raw = await readFile(FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as FileShape;
    return { ...emptyFile(), ...parsed };
  } catch {
    return emptyFile();
  }
}

async function writeFileDb(data: FileShape): Promise<void> {
  await mkdir(path.dirname(FILE_PATH), { recursive: true });
  const temporary = `${FILE_PATH}.tmp`;
  await writeFile(temporary, JSON.stringify(data), "utf8");
  await rename(temporary, FILE_PATH);
}

function withFile<T>(work: (data: FileShape) => Promise<T> | T): Promise<T> {
  const previous = globalStore.fileQueue ?? Promise.resolve();
  const run = previous.then(() => workFromDisk());
  globalStore.fileQueue = run.then(
    () => undefined,
    () => undefined,
  );

  async function workFromDisk(): Promise<T> {
    const data = await readFileDb();
    const result = await work(data);
    await writeFileDb(data);
    return result;
  }

  return run;
}

function mongoUri(raw: string): string {
  const trimmed = raw.trim();
  const schemeIndex = trimmed.indexOf("://");
  if (schemeIndex === -1) return trimmed;
  const scheme = trimmed.slice(0, schemeIndex + 3);
  const rest = trimmed.slice(scheme.length);
  const at = rest.lastIndexOf("@");
  if (at === -1) return trimmed;
  const auth = rest.slice(0, at);
  let hostAndPath = rest.slice(at + 1);
  const colon = auth.indexOf(":");
  if (colon === -1) return trimmed;
  let user = auth.slice(0, colon);
  let pass = auth.slice(colon + 1);
  try {
    user = decodeURIComponent(user);
    pass = decodeURIComponent(pass);
  } catch {
    // Keep the raw user and password when they are not percent-encoded.
  }
  if (!hostAndPath.includes("/")) hostAndPath += "/needit";
  else if (hostAndPath.endsWith("/")) hostAndPath += "needit";
  return `${scheme}${encodeURIComponent(user)}:${encodeURIComponent(pass)}@${hostAndPath}`;
}

function mongoHost(uri: string): string | null {
  const encoded = mongoUri(uri);
  const match = encoded.match(/@([^/?]+)/);
  return match?.[1]?.split(":")[0] ?? null;
}

function canTryMongo(uri: string | undefined): uri is string {
  if (!uri) return false;
  const host = mongoHost(uri);
  if (!host) return false;
  return host === "localhost" || host === "127.0.0.1" || host.endsWith(".mongodb.net");
}

function isHostedDeployment(): boolean {
  return process.env.VERCEL === "1" || process.env.VERCEL_ENV === "production" || process.env.VERCEL_ENV === "preview";
}

async function initializeMongo(uri: string | undefined, hosted: boolean): Promise<Db> {
  if (!canTryMongo(uri)) {
    throw new Error("Configure a supported MONGO_URI for NeedIT.");
  }
  let client: MongoClient | undefined;
  try {
    client = new MongoClient(mongoUri(uri), { serverSelectionTimeoutMS: 8000 });
    await client.connect();
    const db = client.db("needit");
    if (hosted || mongoHost(uri)?.endsWith(".mongodb.net")) {
      await ensureMongoIndexes(db);
    } else {
      await seedMongo(db);
    }
    globalStore.mongo = db;
    globalStore.mode = "mongo";
    return db;
  } catch (error) {
    await client?.close().catch(() => undefined);
    const name = error instanceof Error ? error.name : "UnknownError";
    console.error("NeedIT database initialization failed:", name);
    throw new Error("NeedIT database is unavailable.");
  }
}

async function mode(startJobs = true): Promise<"mongo" | "file"> {
  if (globalStore.generation !== CONNECT_GENERATION) {
    globalStore.mongo = undefined;
    globalStore.mode = undefined;
    globalStore.mongoInitialization = undefined;
    globalStore.fileInitialization = undefined;
    globalStore.generation = CONNECT_GENERATION;
  }
  if (globalStore.mode === "mongo" && globalStore.mongo) {
    if (startJobs) ensureJobs();
    return "mongo";
  }
  const uri = process.env.MONGO_URI?.trim();
  const hosted = isHostedDeployment();
  if (hosted || uri) {
    globalStore.mongoInitialization ??= initializeMongo(uri, hosted).finally(() => {
      globalStore.mongoInitialization = undefined;
    });
    await globalStore.mongoInitialization;
    if (startJobs) ensureJobs();
    return "mongo";
  }
  if (globalStore.mode !== "file") {
    globalStore.fileInitialization ??= seedFile().then(() => {
      globalStore.mode = "file";
    }).finally(() => {
      globalStore.fileInitialization = undefined;
    });
    await globalStore.fileInitialization;
  }
  if (startJobs) ensureJobs();
  return "file";
}

export async function checkDatabaseHealth(): Promise<{ ok: boolean; mode: "mongo" | "file" }> {
  try {
    const active = await mode(false);
    if (active === "mongo" && globalStore.mongo) {
      await globalStore.mongo.command({ ping: 1 }, { timeoutMS: 8000 });
    }
    return { ok: true, mode: active };
  } catch {
    return { ok: false, mode: isHostedDeployment() || process.env.MONGO_URI?.trim() ? "mongo" : "file" };
  }
}

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

function merchantUsers(): Array<Omit<UserRecord, "passwordHash" | "createdAt"> & { password: string }> {
  return STORES.map((store) => ({
    id: `merchant-${store.id}`,
    email: `merchant.${store.id}@needit.test`,
    password: PILOT_PASSWORD,
    name: store.name.en,
    phone: "0500000000",
    role: "MERCHANT" as const,
    storeId: store.id,
  }));
}

async function seedFile(): Promise<void> {
  await withFile(async (data) => {
    const storeIds = new Set(data.stores.map((store) => store.id));
    const productIds = new Set(data.products.map((product) => product.id));
    const deletedProductIds = new Set(data.deletedProductIds ?? []);
    data.stores.push(...STORES.filter((store) => !storeIds.has(store.id)));
    data.products.push(...PRODUCTS.filter((product) => !productIds.has(product.id) && !deletedProductIds.has(product.id)));
    if (process.env.DISABLE_PILOT_SEED !== "true") await ensurePilotUsers(data.users, async (user) => {
      data.users.push(user);
    });
  });
}

async function importFileDatabase(db: Db): Promise<boolean> {
  let parsed: Partial<FileShape>;
  try {
    parsed = JSON.parse(await readFile(FILE_PATH, "utf8")) as Partial<FileShape>;
  } catch {
    return false;
  }
  if (!parsed.stores?.length) return false;
  const copy = async (name: string, docs: unknown[] | undefined) => {
    if (!docs?.length) return;
    if ((await db.collection(name).countDocuments()) > 0) return;
    await db.collection(name).insertMany(docs as never[]);
  };
  await copy("stores", parsed.stores);
  await copy("products", parsed.products);
  await copy("users", parsed.users);
  await copy("orders", parsed.orders);
  await copy("notifications", parsed.notifications);
  await copy("pushSubscriptions", parsed.pushSubscriptions);
  await copy("catalogTombstones", parsed.deletedProductIds?.map((id) => ({ id })));
  if (typeof parsed.orderSeq === "number" && !(await db.collection("counters").findOne({ name: "order" }))) {
    await db.collection("counters").insertOne({ name: "order", seq: parsed.orderSeq });
  }
  return true;
}

async function ensureMongoIndexes(db: Db): Promise<void> {
  await db.collection("stores").createIndex({ id: 1 }, { unique: true });
  await db.collection("products").createIndex({ id: 1 }, { unique: true });
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("orders").createIndex({ id: 1 }, { unique: true });
  await db.collection("counters").createIndex({ name: 1 }, { unique: true });
  await db.collection("orders").createIndex({ customerId: 1, checkoutRequestId: 1 }, {
    unique: true, partialFilterExpression: { checkoutRequestId: { $type: "string" } },
  });
  await db.collection("payments").createIndex({ id: 1 }, { unique: true });
  await db.collection("payments").createIndex({ orderId: 1 });
  await db.collection("searches").createIndex({ createdAt: -1 });
}

async function seedMongo(db: Db): Promise<void> {
  // Local development can fill its own sample catalog. Atlas data is managed separately.
  const stores = db.collection<Store>("stores");
  const users = db.collection<UserRecord>("users");
  await ensureMongoIndexes(db);
  if ((await stores.countDocuments()) === 0) {
    const imported = await importFileDatabase(db);
    if (!imported) {
      await stores.insertMany(STORES);
      await db.collection<Product>("products").insertMany(PRODUCTS);
    }
  }
  const knownStoreIds = new Set((await stores.find({}, { projection: { id: 1 } }).toArray()).map((store) => store.id));
  const products = db.collection<Product>("products");
  const deletedProductIds = new Set((await db.collection<{ id: string }>("catalogTombstones").find({}).toArray()).map((item) => item.id));
  const knownProductIds = new Set((await products.find({}, { projection: { id: 1 } }).toArray()).map((product) => product.id));
  const missingStores = STORES.filter((store) => !knownStoreIds.has(store.id));
  const missingProducts = PRODUCTS.filter((product) => !knownProductIds.has(product.id) && !deletedProductIds.has(product.id));
  if (missingStores.length) await stores.insertMany(missingStores);
  if (missingProducts.length) await products.insertMany(missingProducts);
  if (process.env.DISABLE_PILOT_SEED !== "true") {
    if (
      process.env.NODE_ENV === "production" &&
      (PILOT_ADMIN.password === "Admin-needit-1" || PILOT_PASSWORD === "Store-merchant-1")
    ) {
      console.warn(
        "SECURITY WARNING: Default pilot passwords are active in production. Set PILOT_ADMIN_PASSWORD, PILOT_PASSWORD, or DISABLE_PILOT_SEED=true.",
      );
    }
    await ensurePilotUsers([], async (user) => {
      const existing = await users.findOne({ email: user.email });
      if (!existing) await users.insertOne(user);
    });
  }
}

async function ensurePilotUsers(
  existing: UserRecord[],
  insert: (user: UserRecord) => Promise<void>,
): Promise<void> {
  const pilots = [
    {
      id: "admin",
      email: PILOT_ADMIN.email,
      password: PILOT_ADMIN.password,
      name: PILOT_ADMIN.name,
      phone: "0500000001",
      role: "ADMIN" as const,
    },
    ...merchantUsers(),
    ...PILOT_COURIERS.map((courier) => ({
      id: courier.id,
      email: courier.email,
      password: courier.password,
      name: courier.name,
      phone: courier.phone,
      role: "COURIER" as const,
    })),
  ];
  const known = new Set(existing.map((user) => user.email));
  for (const pilot of pilots) {
    if (known.has(pilot.email)) continue;
    await insert({
      id: pilot.id,
      email: pilot.email,
      passwordHash: await hashPassword(pilot.password),
      name: pilot.name,
      phone: pilot.phone,
      role: pilot.role,
      storeId: "storeId" in pilot ? pilot.storeId : undefined,
      createdAt: Date.now(),
    });
  }
}

function stripId<T extends { _id?: unknown }>(doc: T): Omit<T, "_id"> {
  const { _id, ...rest } = doc;
  return rest;
}

export async function readCatalog(): Promise<{ stores: Store[]; products: Product[] }> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const db = globalStore.mongo;
    const stores = (await db.collection("stores").find({}).toArray()).map((doc) => stripId(doc) as Store);
    const products = (await db.collection("products").find({}).toArray()).map((doc) => stripId(doc) as Product);
    return { stores, products };
  }
  return withFile(async (data) => ({ stores: data.stores, products: data.products }));
}

export type MerchantProductPatch = {
  stock?: StockStatus;
  imageUrl?: string | null;
  priceHalalas?: number;
  originalPriceHalalas?: number | null;
  sourceUrl?: string | null;
  variant?: { en: string; ar: string } | null;
  priceStatus?: "VERIFIED" | "UNVERIFIED" | "UNAVAILABLE";
};

export async function updateMerchantProduct(
  storeId: string,
  productId: string,
  patch: MerchantProductPatch,
): Promise<Product | null> {
  const updatedAt = new Date().toISOString();
  const nextStatus =
    patch.priceStatus ??
    (patch.priceHalalas !== undefined
      ? patch.priceHalalas <= 0
        ? "UNAVAILABLE"
        : patch.sourceUrl
          ? "VERIFIED"
          : "UNVERIFIED"
      : undefined);

  if ((await mode()) === "mongo" && globalStore.mongo) {
    const products = globalStore.mongo.collection<Product>("products");
    const $set: Record<string, unknown> = { inventoryUpdatedAt: updatedAt };
    const $unset: Record<string, ""> = {};

    if (patch.stock !== undefined) $set.stock = patch.stock;
    if (patch.priceHalalas !== undefined) $set.priceHalalas = patch.priceHalalas;
    if (nextStatus !== undefined) $set.priceStatus = nextStatus;

    if (patch.sourceUrl !== undefined) {
      if (patch.sourceUrl) $set.sourceUrl = patch.sourceUrl;
      else $unset.sourceUrl = "";
    }
    if (patch.variant !== undefined) {
      if (patch.variant) $set.variant = patch.variant;
      else $unset.variant = "";
    }
    if (patch.imageUrl !== undefined) {
      if (patch.imageUrl) $set.imageUrl = patch.imageUrl;
      else $unset.imageUrl = "";
    }
    if (patch.originalPriceHalalas !== undefined) {
      if (patch.originalPriceHalalas && patch.originalPriceHalalas > 0) {
        $set.originalPriceHalalas = patch.originalPriceHalalas;
      } else {
        $unset.originalPriceHalalas = "";
      }
    }

    const update: Record<string, unknown> = { $set };
    if (Object.keys($unset).length > 0) update.$unset = $unset;

    const result = await products.findOneAndUpdate(
      { id: productId, storeId },
      update,
      { returnDocument: "after" },
    );
    return result ? (stripId(result) as Product) : null;
  }

  return withFile(async (data) => {
    const product = data.products.find((item) => item.id === productId && item.storeId === storeId);
    if (!product) return null;
    if (patch.stock !== undefined) product.stock = patch.stock;
    if (patch.priceHalalas !== undefined) product.priceHalalas = patch.priceHalalas;
    if (nextStatus !== undefined) product.priceStatus = nextStatus;
    if (patch.sourceUrl !== undefined) {
      if (patch.sourceUrl) product.sourceUrl = patch.sourceUrl;
      else delete product.sourceUrl;
    }
    if (patch.variant !== undefined) {
      if (patch.variant) product.variant = patch.variant;
      else delete product.variant;
    }
    if (patch.imageUrl !== undefined) {
      if (patch.imageUrl) product.imageUrl = patch.imageUrl;
      else delete product.imageUrl;
    }
    if (patch.originalPriceHalalas !== undefined) {
      if (patch.originalPriceHalalas && patch.originalPriceHalalas > 0) {
        product.originalPriceHalalas = patch.originalPriceHalalas;
      } else {
        delete product.originalPriceHalalas;
      }
    }
    product.inventoryUpdatedAt = updatedAt;
    return product;
  });
}

export async function updateProductStock(
  storeId: string,
  productId: string,
  stock: StockStatus,
): Promise<Product | null> {
  return updateMerchantProduct(storeId, productId, { stock });
}

export type AdminProductInput = Omit<Product, "id" | "inventoryUpdatedAt">;

export async function createCatalogProduct(input: AdminProductInput): Promise<Product | "store-missing"> {
  const catalog = await readCatalog();
  if (!catalog.stores.some((store) => store.id === input.storeId)) return "store-missing";
  const product: Product = {
    ...input,
    priceStatus:
      input.priceStatus ??
      (input.priceHalalas <= 0 ? "UNAVAILABLE" : input.sourceUrl ? "VERIFIED" : "UNVERIFIED"),
    id: `admin-${input.categoryId}-${randomUUID()}`,
    inventoryUpdatedAt: new Date().toISOString(),
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<Product>("products").insertOne(product);
    return product;
  }
  return withFile(async (data) => {
    data.products.unshift(product);
    return product;
  });
}

export async function updateCatalogProduct(
  productId: string,
  input: AdminProductInput,
): Promise<Product | "store-missing" | null> {
  const catalog = await readCatalog();
  if (!catalog.stores.some((store) => store.id === input.storeId)) return "store-missing";
  const product: Product = {
    ...input,
    priceStatus:
      input.priceStatus ??
      (input.priceHalalas <= 0 ? "UNAVAILABLE" : input.sourceUrl ? "VERIFIED" : "UNVERIFIED"),
    id: productId,
    inventoryUpdatedAt: new Date().toISOString(),
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const result = await globalStore.mongo.collection<Product>("products").findOneAndReplace(
      { id: productId }, product, { returnDocument: "after" },
    );
    return result ? (stripId(result) as Product) : null;
  }
  return withFile(async (data) => {
    const index = data.products.findIndex((item) => item.id === productId);
    if (index === -1) return null;
    data.products[index] = product;
    return product;
  });
}

export async function deleteCatalogProduct(productId: string): Promise<boolean> {
  const seededProduct = PRODUCTS.some((product) => product.id === productId);
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const result = await globalStore.mongo.collection<Product>("products").deleteOne({ id: productId });
    if (!result.deletedCount) return false;
    await Promise.all([
      seededProduct ? globalStore.mongo.collection<{ id: string }>("catalogTombstones").updateOne(
        { id: productId }, { $setOnInsert: { id: productId } }, { upsert: true },
      ) : Promise.resolve(),
      globalStore.mongo.collection<SavedCart>("carts").updateMany(
        { "lines.productId": productId }, { $pull: { lines: { productId } } },
      ),
    ]);
    return true;
  }
  return withFile(async (data) => {
    const before = data.products.length;
    data.products = data.products.filter((item) => item.id !== productId);
    if (data.products.length === before) return false;
    if (seededProduct) data.deletedProductIds = [...new Set([...(data.deletedProductIds ?? []), productId])];
    data.carts = (data.carts ?? []).map((cart) => ({
      ...cart,
      lines: cart.lines.filter((line) => line.productId !== productId),
    })).filter((cart) => cart.lines.length > 0);
    return true;
  });
}

export async function createUser(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
}): Promise<PublicUser | "exists"> {
  const email = input.email.toLowerCase();
  const user: UserRecord = {
    id: randomUUID(),
    email,
    passwordHash: await hashPassword(input.password),
    name: input.name.trim(),
    phone: input.phone.trim(),
    role: "CUSTOMER",
    createdAt: Date.now(),
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    try {
      await globalStore.mongo.collection<UserRecord>("users").insertOne(user);
      return publicUser(user);
    } catch {
      return "exists";
    }
  }
  return withFile(async (data) => {
    if (data.users.some((item) => item.email === email)) return "exists";
    data.users.push(user);
    return publicUser(user);
  });
}

export async function createStaffUser(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  storeId?: string;
}): Promise<PublicUser | "exists" | "store-missing"> {
  if (input.role === "MERCHANT") {
    const catalog = await readCatalog();
    if (!input.storeId || !catalog.stores.some((store) => store.id === input.storeId)) {
      return "store-missing";
    }
  }
  const email = input.email.toLowerCase();
  const user: UserRecord = {
    id: randomUUID(),
    email,
    passwordHash: await hashPassword(input.password),
    name: input.name.trim(),
    phone: input.phone.trim(),
    role: input.role,
    storeId: input.role === "MERCHANT" ? input.storeId : undefined,
    createdAt: Date.now(),
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    try {
      await globalStore.mongo.collection<UserRecord>("users").insertOne(user);
      return publicUser(user);
    } catch {
      return "exists";
    }
  }
  return withFile(async (data) => {
    if (data.users.some((item) => item.email === email)) return "exists";
    data.users.push(user);
    return publicUser(user);
  });
}

export async function authenticate(email: string, password: string): Promise<PublicUser | null> {
  const normalized = email.toLowerCase();
  const user = await findUserRecord(normalized);
  if (!user) return null;
  const matches = await bcrypt.compare(password, user.passwordHash);
  return matches ? publicUser(user) : null;
}

async function findUserRecord(emailOrId: string, by: "email" | "id" = "email"): Promise<UserRecord | null> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const query = by === "email" ? { email: emailOrId } : { id: emailOrId };
    const doc = await globalStore.mongo.collection<UserRecord>("users").findOne(query);
    return doc ? stripId(doc) : null;
  }
  return withFile(async (data) => {
    return data.users.find((user) => (by === "email" ? user.email === emailOrId : user.id === emailOrId)) ?? null;
  });
}

export async function findUserById(id: string): Promise<PublicUser | null> {
  const user = await findUserRecord(id, "id");
  return user ? publicUser(user) : null;
}

export async function createSavedOrder(input: {
  customer: PublicUser;
  lines: { productId: string; quantity: number }[];
  address: DeliveryAddress;
  paymentMethod: PaymentMethod;
  checkoutRequestId?: string;
  tipHalalas?: number;
  ecoDelivery?: boolean;
  noPlastic?: boolean;
  ecoPackaging?: boolean;
  digitalReceiptOnly?: boolean;
  carbonSavedGrams?: number;
}): Promise<
  | { ok: true; order: SavedOrder }
  | { ok: false; reason: "empty" | "mixed" | "closed" | "unavailable" | "payment-disabled" | "idempotency-conflict" }
> {
  if (input.paymentMethod !== "COD") return { ok: false, reason: "payment-disabled" };
  const checkoutRequestId = input.checkoutRequestId || randomUUID();
  const checkoutRequestHash = createHash("sha256").update(JSON.stringify({
    lines: input.lines, address: input.address, tip: input.tipHalalas ?? 0,
    eco: !!input.ecoDelivery, noPlastic: !!input.noPlastic, packaging: !!input.ecoPackaging,
    digital: !!input.digitalReceiptOnly,
  })).digest("hex");
  const prior = (await listOrders({ customerId: input.customer.id })).find(o => o.checkoutRequestId === checkoutRequestId);
  if (prior) return prior.checkoutRequestHash === checkoutRequestHash
    ? { ok: true, order: prior } : { ok: false, reason: "idempotency-conflict" };
  const catalog = await readCatalog();
  const detailed = input.lines.flatMap((line) => {
    const product = catalog.products.find((item) => item.id === line.productId);
    if (!product || line.quantity < 1) return [];
    return [{ product, quantity: Math.min(8, line.quantity) }];
  });
  if (detailed.length === 0) return { ok: false, reason: "empty" };
  const storeIds = new Set(detailed.map((item) => item.product.storeId));
  if (storeIds.size !== 1) return { ok: false, reason: "mixed" };
  const store = catalog.stores.find((item) => item.id === detailed[0]?.product.storeId);
  if (!store || !store.isOpen) return { ok: false, reason: "closed" };
  if (detailed.some((item) => item.product.stock === "OUT_OF_STOCK")) return { ok: false, reason: "unavailable" };

  if (detailed.some((item) => !isProductPurchasable(item.product))) {
    throw new Error("UNAVAILABLE_PRODUCT");
  }
  const subtotal = detailed.reduce((sum, item) => sum + lineTotal(item.product.priceHalalas, item.quantity), 0);
  const now = Date.now();
  const calculatedCarbonGrams =
    input.carbonSavedGrams ??
    ((input.ecoDelivery ? 350 : 0) + (input.noPlastic ? 50 : 0) + (input.ecoPackaging ? 40 : 0));
  const deliveryFee = calculateDeliveryFee(subtotal, { ecoDelivery: input.ecoDelivery });
  const expectedTotalHalalas = subtotal + deliveryFee + (input.tipHalalas ?? 0);

  const build = (sequence: number): SavedOrder => ({
    id: formatOrderId(sequence),
    customerId: input.customer.id,
    customerName: input.customer.name,
    customerEmail: input.customer.email,
    createdAt: now,
    updatedAt: now,
    storeId: store.id,
    storeName: store.name,
    lines: detailed.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      quantity: item.quantity,
      priceHalalas: item.product.priceHalalas,
    })),
    subtotalHalalas: subtotal,
    deliveryFeeHalalas: deliveryFee,
    tipHalalas: input.tipHalalas,
    totalHalalas: expectedTotalHalalas,
    address: input.address,
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    paymentGateway: "COD",
    checkoutRequestId,
    checkoutRequestHash,
    revision: 0,
    history: [{ id: randomUUID(), kind: "CREATED", at: now, actorId: input.customer.id,
      actorRole: "CUSTOMER", toStatus: "PLACED", toPaymentStatus: "PENDING", amountHalalas: expectedTotalHalalas }],
    etaMinMinutes: input.ecoDelivery ? store.deliveryMinMinutes + 10 : store.deliveryMinMinutes,
    etaMaxMinutes: input.ecoDelivery ? store.deliveryMaxMinutes + 15 : store.deliveryMaxMinutes,
    status: "PLACED",
    ecoDelivery: input.ecoDelivery,
    noPlastic: input.noPlastic,
    ecoPackaging: input.ecoPackaging,
    digitalReceiptOnly: input.digitalReceiptOnly,
    carbonSavedGrams: calculatedCarbonGrams > 0 ? calculatedCarbonGrams : undefined,
  });

  if ((await mode()) === "mongo" && globalStore.mongo) {
    const db = globalStore.mongo;
    const counters = db.collection<{ name: string; seq: number }>("counters");
    await counters.updateOne({ name: "order" }, { $setOnInsert: { name: "order", seq: 122 } }, { upsert: true });
    const counter = await counters.findOneAndUpdate(
      { name: "order" },
      { $inc: { seq: 1 } },
      { returnDocument: "after" },
    );
    const order = build(counter?.seq ?? 123);
    try {
      await db.collection<SavedOrder>("orders").insertOne(order);
    } catch (err) {
      // The unique customer/request index resolves concurrent checkout retries.
      if ((err as { code?: number }).code !== 11000) throw err;
      const existing = await db.collection<SavedOrder>("orders").findOne({ customerId: input.customer.id, checkoutRequestId });
      if (!existing || existing.checkoutRequestHash !== checkoutRequestHash) return { ok: false, reason: "idempotency-conflict" };
      return { ok: true, order: stripId(existing) as SavedOrder };
    }
    scheduleAlert(order);
    scheduleReceipt(order);
    return { ok: true, order };
  }

  const result = await withFile(async (data) => {
    const existing = data.orders.find(o => o.customerId === input.customer.id && o.checkoutRequestId === checkoutRequestId);
    if (existing) return existing.checkoutRequestHash === checkoutRequestHash ? { order: existing, created: false } : null;
    data.orderSeq += 1;
    const saved = build(data.orderSeq);
    data.orders.unshift(saved);
    return { order: saved, created: true };
  });
  if (!result) return { ok: false, reason: "idempotency-conflict" };
  if (result.created) {
    scheduleAlert(result.order);
    scheduleReceipt(result.order);
  }
  return { ok: true, order: result.order };
}

export async function listOrders(filter: { customerId?: string; storeId?: string }): Promise<SavedOrder[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const query: Record<string, string> = {};
    if (filter.customerId) query.customerId = filter.customerId;
    if (filter.storeId) query.storeId = filter.storeId;
    const docs = await globalStore.mongo.collection("orders").find(query).sort({ createdAt: -1 }).toArray();
    return docs.map((doc) => stripId(doc) as SavedOrder);
  }
  return withFile(async (data) =>
    data.orders.filter((order) => {
      if (filter.customerId && order.customerId !== filter.customerId) return false;
      if (filter.storeId && order.storeId !== filter.storeId) return false;
      return true;
    }),
  );
}

export async function findOrder(id: string): Promise<SavedOrder | null> {
  const orders = await listOrders({});
  return orders.find((order) => order.id === id) ?? null;
}

const MERCHANT_MOVES: Record<string, { from: OrderStatus[]; to: OrderStatus }> = {
  accept: { from: ["PLACED"], to: "ACCEPTED" },
  reject: { from: ["PLACED"], to: "REJECTED" },
  preparing: { from: ["ACCEPTED"], to: "PREPARING" },
  ready: { from: ["PREPARING"], to: "READY_FOR_PICKUP" },
};

const DELIVERY_MOVES: Partial<Record<OrderStatus, OrderStatus>> = {
  PLACED: "ACCEPTED",
  ACCEPTED: "PREPARING",
  PREPARING: "READY_FOR_PICKUP",
  READY_FOR_PICKUP: "COURIER_ASSIGNED",
  COURIER_ASSIGNED: "PICKED_UP",
  PICKED_UP: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "DELIVERED",
};

export async function merchantMove(
  orderId: string,
  storeId: string,
  action: string,
  actor?: PublicUser,
): Promise<SavedOrder | null> {
  const move = MERCHANT_MOVES[action];
  if (!move) return null;
  return changeOrder(orderId, (order) => {
    if (order.storeId !== storeId || !move.from.includes(order.status)) return null;
    return { ...order, status: move.to, updatedAt: Date.now() };
  }, actor);
}

const COURIER_ACTIVE = new Set<OrderStatus>(["COURIER_ASSIGNED", "PICKED_UP", "OUT_FOR_DELIVERY"]);
const CUSTOMER_CAN_EDIT = new Set<OrderStatus>([
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "READY_FOR_PICKUP",
  "COURIER_ASSIGNED",
  "PICKED_UP",
  "OUT_FOR_DELIVERY",
]);

async function listUserRecords(): Promise<UserRecord[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo.collection<UserRecord>("users").find({}).toArray();
    return docs.map((doc) => stripId(doc) as UserRecord);
  }
  return withFile(async (data) => data.users);
}

async function pickCourier(storeId: string): Promise<UserRecord | null> {
  const couriers = (await listUserRecords()).filter((user) => user.role === "COURIER");
  if (couriers.length === 0) return null;
  const orders = await listOrders({});
  const busy = new Set(
    orders.flatMap((order) => (order.courierId && COURIER_ACTIVE.has(order.status) ? [order.courierId] : [])),
  );
  const origin = storePoint(storeId);
  return [...couriers].sort((left, right) => {
    const leftBusy = busy.has(left.id) ? 1 : 0;
    const rightBusy = busy.has(right.id) ? 1 : 0;
    if (leftBusy !== rightBusy) return leftBusy - rightBusy;
    return haversineKm(courierBase(left.id), origin) - haversineKm(courierBase(right.id), origin);
  })[0] ?? null;
}

function withCourier(order: SavedOrder, courier: UserRecord): SavedOrder {
  const base = courierBase(courier.id);
  return {
    ...order,
    courierId: courier.id,
    courierName: courier.name,
    courierPhone: courier.phone,
    courierLat: order.courierLat ?? base.lat,
    courierLng: order.courierLng ?? base.lng,
    courierUpdatedAt: order.courierUpdatedAt ?? Date.now(),
  };
}

export async function advanceDelivery(orderId: string, actor?: PublicUser): Promise<SavedOrder | null> {
  const current = await findOrder(orderId);
  if (!current) return null;
  const nextStatus = DELIVERY_MOVES[current.status];
  if (!nextStatus) return null;
  const needsCourier =
    !current.courierId &&
    (nextStatus === "COURIER_ASSIGNED" ||
      nextStatus === "PICKED_UP" ||
      nextStatus === "OUT_FOR_DELIVERY" ||
      nextStatus === "DELIVERED");
  const courier = needsCourier ? await pickCourier(current.storeId) : null;
  return changeOrder(orderId, (order) => {
    if (order.status !== current.status) return null;
    const next: SavedOrder = { ...order, status: nextStatus, updatedAt: Date.now() };
    return courier && !next.courierId ? withCourier(next, courier) : next;
  }, actor);
}

export async function courierJobs(courierId: string): Promise<{ open: SavedOrder[]; mine: SavedOrder[] }> {
  const orders = await listOrders({});
  return {
    open: orders.filter((order) => order.status === "READY_FOR_PICKUP" && !order.courierId),
    mine: orders.filter((order) => order.courierId === courierId && order.status !== "CANCELLED" && order.status !== "REJECTED"),
  };
}

export async function claimDelivery(
  orderId: string,
  courier: PublicUser,
  vehicle?: "E_SCOOTER" | "BICYCLE" | "EV" | "MOTORCYCLE",
): Promise<SavedOrder | null> {
  return changeOrder(orderId, (order) => {
    if (order.status !== "READY_FOR_PICKUP" || order.courierId) return null;
    const base = courierBase(courier.id);
    const vehicleType = vehicle || "E_SCOOTER";
    const bonusCarbon = vehicleType === "E_SCOOTER" || vehicleType === "BICYCLE" || vehicleType === "EV" ? 250 : 0;
    return {
      ...order,
      status: "COURIER_ASSIGNED",
      courierId: courier.id,
      courierName: courier.name,
      courierPhone: courier.phone,
      courierLat: base.lat,
      courierLng: base.lng,
      courierUpdatedAt: Date.now(),
      courierVehicle: vehicleType,
      carbonSavedGrams: (order.carbonSavedGrams ?? 0) + bonusCarbon,
      updatedAt: Date.now(),
    };
  }, courier);
}

const COURIER_MOVES: Record<string, { from: OrderStatus; to: OrderStatus }> = {
  pickup: { from: "COURIER_ASSIGNED", to: "PICKED_UP" },
  enroute: { from: "PICKED_UP", to: "OUT_FOR_DELIVERY" },
  deliver: { from: "OUT_FOR_DELIVERY", to: "DELIVERED" },
};

export async function courierMove(orderId: string, courierId: string, action: string): Promise<SavedOrder | null> {
  const move = COURIER_MOVES[action];
  if (!move) return null;
  return changeOrder(orderId, (order) => {
    if (order.courierId !== courierId || order.status !== move.from) return null;
    return { ...order, status: move.to, updatedAt: Date.now() };
  }, { id: courierId, role: "COURIER" });
}

export async function confirmCashCollection(orderId: string, actor: PublicUser, amountHalalas: number): Promise<SavedOrder | null> {
  if (actor.role !== "COURIER" || !Number.isSafeInteger(amountHalalas) || amountHalalas <= 0) return null;
  return changeOrder(orderId, order => {
    if (order.courierId !== actor.id || order.paymentMethod !== "COD" ||
        !["OUT_FOR_DELIVERY", "DELIVERED"].includes(order.status) || amountHalalas !== order.totalHalalas) return null;
    if (order.paymentStatus === "PAID") {
      return order.cashCollectedBy === actor.id && order.cashCollectedHalalas === amountHalalas ? order : null;
    }
    if (order.paymentStatus && order.paymentStatus !== "PENDING") return null;
    const now = Date.now();
    return { ...order, paymentStatus: "PAID", paidAt: now, cashCollectedAt: now,
      cashCollectedBy: actor.id, cashCollectedHalalas: amountHalalas, updatedAt: now };
  }, actor);
}

export async function courierLocate(
  orderId: string,
  courierId: string,
  lat: number,
  lng: number,
): Promise<SavedOrder | null> {
  return changeOrder(orderId, (order) => {
    if (order.courierId !== courierId || !COURIER_ACTIVE.has(order.status)) return null;
    return { ...order, courierLat: lat, courierLng: lng, courierUpdatedAt: Date.now(), updatedAt: Date.now() };
  });
}

export async function updateCustomerDelivery(
  orderId: string,
  customerId: string,
  patch: {
    address?: DeliveryAddress;
    alternatePhone?: string;
    tipHalalas?: number;
  },
): Promise<SavedOrder | "closed" | null> {
  const current = await findOrder(orderId);
  if (!current || current.customerId !== customerId) return null;
  if (!CUSTOMER_CAN_EDIT.has(current.status)) return "closed";
  return changeOrder(orderId, (order) => {
    if (order.customerId !== customerId || !CUSTOMER_CAN_EDIT.has(order.status) ||
        (patch.tipHalalas !== undefined && order.paymentStatus === "PAID")) return null;
    return {
      ...order,
      address: patch.address ?? order.address,
      alternatePhone: patch.alternatePhone === undefined ? order.alternatePhone : patch.alternatePhone || undefined,
      tipHalalas: patch.tipHalalas ?? order.tipHalalas,
      totalHalalas: order.subtotalHalalas + order.deliveryFeeHalalas + (patch.tipHalalas ?? order.tipHalalas ?? 0),
      updatedAt: Date.now(),
    };
  }, { id: customerId, role: "CUSTOMER" });
}

export async function cancelSavedOrder(orderId: string, customerId: string): Promise<SavedOrder | "too-late" | null> {
  const current = await findOrder(orderId);
  if (!current || current.customerId !== customerId) return null;
  if (current.status !== "PLACED" && current.status !== "ACCEPTED") return "too-late";
  return changeOrder(orderId, (order) => {
    if (order.customerId !== customerId || !["PLACED", "ACCEPTED"].includes(order.status)) return null;
    return { ...order, status: "CANCELLED", updatedAt: Date.now() };
  }, { id: customerId, role: "CUSTOMER" });
}

export async function rateSavedOrder(
  orderId: string,
  customerId: string,
  rating: number,
): Promise<SavedOrder | null> {
  if (rating < 1 || rating > 5) return null;
  return changeOrder(orderId, (order) => {
    if (order.customerId !== customerId || order.status !== "DELIVERED" || order.rating) return null;
    return { ...order, rating, updatedAt: Date.now() };
  });
}

async function changeOrder(
  orderId: string,
  update: (order: SavedOrder) => SavedOrder | null,
  actor?: Pick<PublicUser, "id" | "role">,
): Promise<SavedOrder | null> {
  const prepare = (current: SavedOrder): SavedOrder | null => {
    const next = update(current);
    if (!next) return null;
    const statusChanged = current.status !== next.status;
    const paymentChanged = current.paymentStatus !== next.paymentStatus;
    const amountChanged = current.totalHalalas !== next.totalHalalas;
    if (actor && (statusChanged || paymentChanged || amountChanged)) {
      next.history = [...(current.history ?? []), {
        id: randomUUID(), at: Date.now(), actorId: actor.id, actorRole: actor.role,
        kind: paymentChanged ? "CASH_COLLECTED" : statusChanged ? "STATUS_CHANGED" : "AMOUNT_CHANGED",
        fromStatus: current.status, toStatus: next.status,
        fromPaymentStatus: current.paymentStatus ?? "PENDING", toPaymentStatus: next.paymentStatus ?? "PENDING",
        amountHalalas: next.totalHalalas,
      }];
    }
    return { ...next, revision: (current.revision ?? 0) + 1 };
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const orders = globalStore.mongo.collection<SavedOrder>("orders");
    for (let attempt = 0; attempt < 5; attempt++) {
      const doc = await orders.findOne({ id: orderId });
      if (!doc) return null;
      const current = stripId(doc) as SavedOrder;
      const next = prepare(current);
      if (!next) return null;
      const result = await orders.updateOne({ id: orderId,
        revision: current.revision === undefined ? { $exists: false } : current.revision,
      }, { $set: next });
      if (!result.matchedCount) continue;
      if (next.status !== current.status) scheduleAlert(next);
      return next;
    }
    return null;
  }
  const changed = await withFile(async data => {
    const index = data.orders.findIndex(order => order.id === orderId);
    const current = data.orders[index];
    if (!current) return null;
    const next = prepare(current);
    if (!next) return null;
    data.orders[index] = next;
    return { next, alert: next.status !== current.status };
  });
  if (changed?.alert) scheduleAlert(changed.next);
  return changed ? changed.next : null;
}

export async function saveNotification(note: SavedNotification): Promise<void> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<SavedNotification>("notifications").updateOne(
      { id: note.id },
      { $setOnInsert: note },
      { upsert: true },
    );
    return;
  }
  await withFile(async (data) => {
    data.notifications = data.notifications ?? [];
    if (!data.notifications.some((item) => item.id === note.id)) {
      data.notifications.unshift(note);
      data.notifications = data.notifications.slice(0, 200);
    }
  });
}

export async function listNotifications(userId: string): Promise<SavedNotification[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo
      .collection<SavedNotification>("notifications")
      .find({ userId })
      .sort({ createdAt: -1 })
      .limit(40)
      .toArray();
    return docs.map((doc) => stripId(doc) as SavedNotification);
  }
  return withFile(async (data) =>
    (data.notifications ?? [])
      .filter((note) => note.userId === userId)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 40),
  );
}

export async function markNotificationsRead(userId: string): Promise<void> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<SavedNotification>("notifications").updateMany({ userId }, { $set: { read: true } });
    return;
  }
  await withFile(async (data) => {
    data.notifications = (data.notifications ?? []).map((note) =>
      note.userId === userId ? { ...note, read: true } : note,
    );
  });
}

export async function savePushSubscription(record: PushSubscriptionRecord): Promise<void> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo
      .collection<PushSubscriptionRecord>("pushSubscriptions")
      .updateOne({ endpoint: record.endpoint }, { $set: record }, { upsert: true });
    return;
  }
  await withFile(async (data) => {
    data.pushSubscriptions = data.pushSubscriptions ?? [];
    data.pushSubscriptions = [
      record,
      ...data.pushSubscriptions.filter((item) => item.endpoint !== record.endpoint),
    ].slice(0, 200);
  });
}

export async function listPushSubscriptions(userId: string): Promise<PushSubscriptionRecord[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo
      .collection<PushSubscriptionRecord>("pushSubscriptions")
      .find({ userId })
      .toArray();
    return docs.map((doc) => stripId(doc) as PushSubscriptionRecord);
  }
  return withFile(async (data) => (data.pushSubscriptions ?? []).filter((item) => item.userId === userId));
}

export async function deletePushSubscription(endpoint: string, userId?: string): Promise<void> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection("pushSubscriptions").deleteOne(userId ? { endpoint, userId } : { endpoint });
    return;
  }
  await withFile(async (data) => {
    data.pushSubscriptions = (data.pushSubscriptions ?? []).filter(
      (item) => item.endpoint !== endpoint || (userId !== undefined && item.userId !== userId),
    );
  });
}

function tokenHash(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createPasswordReset(email: string): Promise<{ token: string; name: string } | null> {
  const user = await findUserRecord(email.toLowerCase());
  if (!user) return null;
  const token = randomBytes(32).toString("hex");
  const record: PasswordResetRecord = {
    id: randomUUID(),
    userId: user.id,
    tokenHash: tokenHash(token),
    expiresAt: Date.now() + 30 * 60 * 1000,
    createdAt: Date.now(),
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const resets = globalStore.mongo.collection<PasswordResetRecord>("passwordResets");
    await resets.deleteMany({ userId: user.id });
    await resets.insertOne(record);
    return { token, name: user.name };
  }
  await withFile(async (data) => {
    data.passwordResets = (data.passwordResets ?? []).filter((item) => item.userId !== user.id);
    data.passwordResets.unshift(record);
  });
  return { token, name: user.name };
}

export async function resetPasswordWithToken(token: string, password: string): Promise<boolean> {
  const hash = tokenHash(token);
  const now = Date.now();
  const nextHash = await hashPassword(password);
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const resets = globalStore.mongo.collection<PasswordResetRecord>("passwordResets");
    const record = await resets.findOne({ tokenHash: hash });
    if (!record || record.expiresAt < now) return false;
    await globalStore.mongo.collection<UserRecord>("users").updateOne({ id: record.userId }, { $set: { passwordHash: nextHash } });
    await resets.deleteMany({ userId: record.userId });
    return true;
  }
  return withFile(async (data) => {
    const record = (data.passwordResets ?? []).find((item) => item.tokenHash === hash);
    if (!record || record.expiresAt < now) return false;
    const user = data.users.find((item) => item.id === record.userId);
    if (!user) return false;
    user.passwordHash = nextHash;
    data.passwordResets = data.passwordResets.filter((item) => item.userId !== record.userId);
    return true;
  });
}

export async function saveUserCart(userId: string, lines: SavedCart["lines"]): Promise<void> {
  const cleaned = lines.filter((line) => line.quantity > 0).slice(0, 20);
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const carts = globalStore.mongo.collection<SavedCart>("carts");
    if (cleaned.length === 0) {
      await carts.deleteOne({ userId });
      return;
    }
    const current = await carts.findOne({ userId });
    const same = current && JSON.stringify(current.lines) === JSON.stringify(cleaned);
    if (same) return;
    await carts.updateOne(
      { userId },
      { $set: { userId, lines: cleaned, updatedAt: Date.now() }, $unset: { remindedAt: "" } },
      { upsert: true },
    );
    return;
  }
  await withFile(async (data) => {
    data.carts = data.carts ?? [];
    if (cleaned.length === 0) {
      data.carts = data.carts.filter((cart) => cart.userId !== userId);
      return;
    }
    const current = data.carts.find((cart) => cart.userId === userId);
    const same = current && JSON.stringify(current.lines) === JSON.stringify(cleaned);
    const next: SavedCart = {
      userId,
      lines: cleaned,
      updatedAt: same ? current.updatedAt : Date.now(),
      remindedAt: same ? current.remindedAt : undefined,
    };
    data.carts = [next, ...data.carts.filter((cart) => cart.userId !== userId)];
  });
}

export async function getUserCart(userId: string): Promise<SavedCart | null> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const cart = await globalStore.mongo.collection<SavedCart>("carts").findOne({ userId });
    return cart ? stripId(cart) : null;
  }
  return withFile(async (data) => data.carts?.find((cart) => cart.userId === userId) ?? null);
}

export async function clearUserCart(userId: string): Promise<void> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection("carts").deleteOne({ userId });
    return;
  }
  await withFile(async (data) => {
    data.carts = (data.carts ?? []).filter((cart) => cart.userId !== userId);
  });
}

export async function cartsReadyForReminder(olderThan: number): Promise<SavedCart[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo
      .collection<SavedCart>("carts")
      .find({ updatedAt: { $lt: olderThan } })
      .toArray();
    return docs
      .map((doc) => stripId(doc))
      .filter((cart) => cart.lines.length > 0 && (!cart.remindedAt || cart.remindedAt < cart.updatedAt));
  }
  return withFile(async (data) =>
    (data.carts ?? []).filter(
      (cart) => cart.lines.length > 0 && cart.updatedAt < olderThan && (!cart.remindedAt || cart.remindedAt < cart.updatedAt),
    ),
  );
}

export async function markCartReminded(userId: string): Promise<void> {
  const remindedAt = Date.now();
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection("carts").updateOne({ userId }, { $set: { remindedAt } });
    return;
  }
  await withFile(async (data) => {
    const cart = data.carts?.find((item) => item.userId === userId);
    if (cart) cart.remindedAt = remindedAt;
  });
}

export async function listCustomers(): Promise<Array<{ id: string; email: string; name: string; phone: string; createdAt: number }>> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo.collection<UserRecord>("users").find({ role: "CUSTOMER" }).toArray();
    return docs.map((user) => ({ id: user.id, email: user.email, name: user.name, phone: user.phone, createdAt: user.createdAt }));
  }
  return withFile(async (data) =>
    data.users.filter((user) => user.role === "CUSTOMER").map((user) => ({ id: user.id, email: user.email, name: user.name, phone: user.phone, createdAt: user.createdAt })),
  );
}

export async function listCouriers(): Promise<PublicUser[]> {
  const users = await listUserRecords();
  return users.filter((user) => user.role === "COURIER").map(publicUser);
}

export async function listAllUsers(): Promise<ManagedUser[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo.collection<UserRecord>("users").find({}).sort({ createdAt: -1 }).toArray();
    return docs.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      role: user.role,
      storeId: user.storeId,
      createdAt: user.createdAt || Date.now(),
    }));
  }
  return withFile(async (data) =>
    data.users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      role: user.role,
      storeId: user.storeId,
      createdAt: user.createdAt || Date.now(),
    })),
  );
}

export async function recordSearchQuery(query: string, userId?: string): Promise<void> {
  const clean = query.trim().slice(0, 80);
  if (!clean) return;
  const record: SearchRecord = {
    id: `srch-${randomBytes(6).toString("hex")}`,
    userId: userId || undefined,
    query: clean,
    createdAt: Date.now(),
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<SearchRecord>("searches").insertOne(record);
    return;
  }
  await withFile(async (data) => {
    data.searches = data.searches ?? [];
    data.searches.unshift(record);
    if (data.searches.length > 500) data.searches = data.searches.slice(0, 500);
  });
}

export async function getRecentSearchQueries(userId?: string): Promise<string[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const queryFilter = userId ? { userId } : {};
    const docs = await globalStore.mongo
      .collection<SearchRecord>("searches")
      .find(queryFilter)
      .sort({ createdAt: -1 })
      .limit(30)
      .toArray();
    const unique = [...new Set(docs.map((d) => d.query))];
    return unique.slice(0, 6);
  }
  return withFile(async (data) => {
    const list = data.searches ?? [];
    const filtered = userId ? list.filter((s) => s.userId === userId) : list;
    const unique = [...new Set(filtered.map((s) => s.query))];
    return unique.slice(0, 6);
  });
}

export async function promoWasSent(id: string): Promise<boolean> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const found = await globalStore.mongo.collection<PromoSend>("promoSends").findOne({ id });
    return Boolean(found);
  }
  return withFile(async (data) => (data.promoSends ?? []).some((item) => item.id === id));
}

export async function markPromoSent(record: PromoSend): Promise<void> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<PromoSend>("promoSends").updateOne({ id: record.id }, { $setOnInsert: record }, { upsert: true });
    return;
  }
  await withFile(async (data) => {
    data.promoSends = data.promoSends ?? [];
    if (!data.promoSends.some((item) => item.id === record.id)) data.promoSends.push(record);
  });
}

export function hideEmail(order: SavedOrder): SavedOrder {
  const { customerEmail, ...rest } = order;
  void customerEmail;
  return rest;
}

export async function createServiceRequest(
  request: ServiceRequest,
): Promise<ServiceRequest> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<ServiceRequest>("serviceRequests").insertOne(request);
    return request;
  }
  return withFile(async (data) => {
    data.serviceRequests = data.serviceRequests ?? [];
    data.serviceRequests.unshift(request);
    return request;
  });
}

export async function listServiceRequests(customerId: string): Promise<ServiceRequest[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo
      .collection<ServiceRequest>("serviceRequests")
      .find({ customerId })
      .sort({ createdAt: -1 })
      .toArray();
    return docs.map((doc) => stripId(doc) as ServiceRequest);
  }
  return withFile(async (data) =>
    (data.serviceRequests ?? []).filter((request) => request.customerId === customerId),
  );
}

export async function listAllServiceRequests(): Promise<ServiceRequest[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo.collection<ServiceRequest>("serviceRequests").find({}).sort({ createdAt: -1 }).toArray();
    return docs.map((doc) => stripId(doc) as ServiceRequest);
  }
  return withFile(async (data) => [...(data.serviceRequests ?? [])].sort((a, b) => b.createdAt - a.createdAt));
}

export async function updateServiceRequestStatus(
  id: string,
  status: ServiceRequest["status"],
): Promise<ServiceRequest | null> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const result = await globalStore.mongo.collection<ServiceRequest>("serviceRequests").findOneAndUpdate(
      { id }, { $set: { status } }, { returnDocument: "after" },
    );
    return result ? (stripId(result) as ServiceRequest) : null;
  }
  return withFile(async (data) => {
    const request = (data.serviceRequests ?? []).find((item) => item.id === id);
    if (!request) return null;
    request.status = status;
    return request;
  });
}

export async function createSupportTicket(input: {
  userId?: string;
  userName?: string;
  userEmail?: string;
  orderId?: string;
  type: SupportTicket["type"];
  message: string;
}): Promise<SupportTicket> {
  const ticket: SupportTicket = {
    id: `ticket-${randomBytes(4).toString("hex")}`,
    createdAt: Date.now(),
    userId: input.userId,
    userName: input.userName,
    userEmail: input.userEmail,
    orderId: input.orderId,
    type: input.type,
    message: input.message,
    status: "OPEN",
  };
  if ((await mode()) === "mongo" && globalStore.mongo) {
    await globalStore.mongo.collection<SupportTicket>("supportTickets").insertOne(ticket);
    return ticket;
  }
  return withFile(async (data) => {
    if (!data.supportTickets) data.supportTickets = [];
    data.supportTickets.unshift(ticket);
    return ticket;
  });
}

export async function listSupportTickets(): Promise<SupportTicket[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const docs = await globalStore.mongo
      .collection<SupportTicket>("supportTickets")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    return docs.map((doc) => stripId(doc) as SupportTicket);
  }
  return withFile(async (data) => [...(data.supportTickets ?? [])]);
}

export async function updateSupportTicketStatus(
  id: string,
  status: SupportTicket["status"],
): Promise<SupportTicket | null> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const result = await globalStore.mongo
      .collection<SupportTicket>("supportTickets")
      .findOneAndUpdate({ id }, { $set: { status } }, { returnDocument: "after" });
    return result ? (stripId(result) as SupportTicket) : null;
  }
  return withFile(async (data) => {
    const ticket = (data.supportTickets ?? []).find((item) => item.id === id);
    if (!ticket) return null;
    ticket.status = status;
    return ticket;
  });
}

export async function getPaymentRecord(paymentId: string): Promise<PaymentRecord | null> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const doc = await globalStore.mongo.collection<PaymentRecord>("payments").findOne({ $or: [{ id: paymentId }, { moyasarId: paymentId }] });
    return doc ? (stripId(doc) as PaymentRecord) : null;
  }
  return withFile(async (data) => {
    return data.payments?.find((p) => p.id === paymentId || p.moyasarId === paymentId) ?? null;
  });
}

export async function listPayments(filter?: {
  orderId?: string;
  customerId?: string;
}): Promise<PaymentRecord[]> {
  if ((await mode()) === "mongo" && globalStore.mongo) {
    const query: Record<string, unknown> = {};
    if (filter?.orderId) query.orderId = filter.orderId;
    if (filter?.customerId) query.customerId = filter.customerId;
    const docs = await globalStore.mongo
      .collection<PaymentRecord>("payments")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();
    return docs.map((doc) => stripId(doc) as PaymentRecord);
  }
  return withFile(async (data) => {
    let list = data.payments || [];
    if (filter?.orderId) list = list.filter((p) => p.orderId === filter.orderId);
    if (filter?.customerId) list = list.filter((p) => p.customerId === filter.customerId);
    return list;
  });
}
