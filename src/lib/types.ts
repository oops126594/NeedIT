export type LocalizedText = {
  ar: string;
  en: string;
};

export type CategoryId =
  | "school"
  | "home"
  | "tech"
  | "car"
  | "gifts"
  | "party"
  | "pets"
  | "stationery"
  | "groceries"
  | "pharmacy"
  | "beauty"
  | "cleaning"
  | "baby"
  | "sports"
  | "kitchen"
  | "travel"
  | "bakery"
  | "beverages"
  | "snacks"
  | "fashion"
  | "books"
  | "gardening"
  | "tools"
  | "office"
  | "gaming"
  | "coffee"
  | "wellness"
  | "outdoors"
  | "smart-home"
  | "art"
  | "perfume"
  | "watches"
  | "audio"
  | "sweets"
  | "supplements"
  | "boardgames"
  | "eyewear"
  | "footwear"
  | "hospitality"
  | "mobile-accessories";

export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

export type PriceVerificationStatus = "VERIFIED" | "UNVERIFIED" | "UNAVAILABLE";

export type ProductRetailer = {
  name: LocalizedText;
  domain: string;
};

export type ProductVariant = {
  id: string;
  label: LocalizedText;
  sku?: string;
  priceHalalas: number;
  originalPriceHalalas?: number;
  stock?: StockStatus;
  sourceUrl?: string;
};

export type Store = {
  id: string;
  name: LocalizedText;
  area: LocalizedText;
  rating: number;
  reviewCount: number;
  distanceKm: number;
  deliveryMinMinutes: number;
  deliveryMaxMinutes: number;
  categories: CategoryId[];
  isOpen: boolean;
  /** 0–1 merchant reliability used only for ranking. */
  reliability: number;
  retailerDomain?: string;
  websiteUrl?: string;
  isVerifiedStore?: boolean;
};

export type Product = {
  id: string;
  storeId: string;
  name: LocalizedText;
  description: LocalizedText;
  categoryId: CategoryId;
  brand: LocalizedText;
  priceHalalas: number;
  originalPriceHalalas?: number;
  imageUrl?: string;
  stock: StockStatus;
  keywords: string[];
  /** Internal freshness marker / price verification timestamp. */
  inventoryUpdatedAt: string;
  isEcoFriendly?: boolean;
  ecoLabel?: LocalizedText;
  sku?: string;
  variant?: LocalizedText;
  variants?: ProductVariant[];
  retailer?: ProductRetailer;
  sourceUrl?: string;
  imageSourceUrl?: string;
  priceStatus?: PriceVerificationStatus;
  priceVerifiedAt?: string;
};

// BANK_TRANSFER is reserved; only COD is enabled for new checkout. Other values preserve historical orders.
export type PaymentMethod = "BANK_TRANSFER" | "COD" | "CARD" | "MADA" | "APPLE_PAY" | "STC_PAY";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export type PaymentRecord = {
  id: string;
  orderId: string;
  customerId: string;
  amountHalalas: number;
  currency: "SAR";
  status: PaymentStatus;
  gateway: "MOYASAR" | "COD" | "MOCK";
  method: PaymentMethod;
  cardBrand?: "mada" | "visa" | "mastercard" | "applepay" | "stcpay";
  cardLast4?: string;
  cardHolder?: string;
  feeHalalas?: number;
  transactionUrl?: string;
  moyasarId?: string;
  description?: string;
  createdAt: number;
  paidAt?: number;
  failedAt?: number;
  failReason?: string;
};

export type CartLine = {
  productId: string;
  quantity: number;
};

export type DeliveryAddress = {
  recipient: string;
  phone: string;
  district: string;
  line: string;
  instructions: string;
  lat?: number;
  lng?: number;
};

export type OrderLine = {
  productId: string;
  name: LocalizedText;
  quantity: number;
  priceHalalas: number;
};

export type OrderStatus =
  | "PLACED"
  | "ACCEPTED"
  | "PREPARING"
  | "READY_FOR_PICKUP"
  | "COURIER_ASSIGNED"
  | "PICKED_UP"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED"
  | "REJECTED"
  | "FAILED";

export type FrozenStatus = "CANCELLED" | "REJECTED" | "FAILED";

export type OrderAuditEvent = {
  id: string;
  at: number;
  actorId: string;
  actorRole: "CUSTOMER" | "MERCHANT" | "COURIER" | "ADMIN";
  kind: "CREATED" | "STATUS_CHANGED" | "CASH_COLLECTED" | "AMOUNT_CHANGED";
  fromStatus?: OrderStatus;
  toStatus: OrderStatus;
  fromPaymentStatus?: PaymentStatus;
  toPaymentStatus: PaymentStatus;
  amountHalalas: number;
};

export type OrderPaymentAudit = {
  cashCollectedBy?: string;
  cashCollectedAt?: number;
  cashCollectedHalalas?: number;
  history?: OrderAuditEvent[];
};

export type CustomerOrder = OrderPaymentAudit & {
  id: string;
  createdAt: number;
  storeId: string;
  storeName: LocalizedText;
  lines: OrderLine[];
  subtotalHalalas: number;
  deliveryFeeHalalas: number;
  totalHalalas: number;
  address: DeliveryAddress;
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
  paymentGateway?: "MOYASAR" | "COD" | "MOCK";
  paymentId?: string;
  paymentCardBrand?: "mada" | "visa" | "mastercard" | "applepay" | "stcpay";
  paidAt?: number;
  cardLast4?: string;
  etaMinMinutes: number;
  etaMaxMinutes: number;
  courierId?: string;
  courierName?: string;
  courierPhone?: string;
  courierLat?: number;
  courierLng?: number;
  courierUpdatedAt?: number;
  tipHalalas?: number;
  alternatePhone?: string;
  frozenStatus?: FrozenStatus;
  notifiedStatus: OrderStatus;
  /** Set for orders stored on the server. Skips the prototype countdown. */
  persistedStatus?: OrderStatus;
  rating?: number;
  ecoDelivery?: boolean;
  noPlastic?: boolean;
  ecoPackaging?: boolean;
  digitalReceiptOnly?: boolean;
  carbonSavedGrams?: number;
  courierVehicle?: "E_SCOOTER" | "BICYCLE" | "EV" | "MOTORCYCLE";
};

export type AppNotification = {
  id: string;
  createdAt: number;
  read: boolean;
  kind?: "order" | "promo" | "cart" | "bill";
  orderId?: string;
  status?: OrderStatus;
  productId?: string;
  title?: LocalizedText;
  body?: LocalizedText;
  href?: string;
};

export type SupportIssue =
  | "missing"
  | "wrong"
  | "damaged"
  | "late"
  | "cancelled"
  | "payment"
  | "merchant"
  | "other";

export type SupportTicket = {
  id: string;
  createdAt: number;
  userId?: string;
  userName?: string;
  userEmail?: string;
  orderId?: string;
  type: SupportIssue;
  message: string;
  status?: "OPEN" | "INVESTIGATING" | "RESOLVED" | "REFUNDED";
};

export type AnalyticsName =
  | "app_opened"
  | "search_started"
  | "search_completed"
  | "product_viewed"
  | "store_viewed"
  | "product_added_to_cart"
  | "checkout_started"
  | "order_created"
  | "order_cancelled"
  | "order_delivered"
  | "review_submitted";

export type SavedOrder = OrderPaymentAudit & {
  revision?: number;
  checkoutRequestId?: string;
  checkoutRequestHash?: string;
  id: string;
  customerId: string;
  customerName: string;
  customerEmail?: string;
  createdAt: number;
  updatedAt: number;
  storeId: string;
  storeName: Store["name"];
  lines: OrderLine[];
  subtotalHalalas: number;
  deliveryFeeHalalas: number;
  totalHalalas: number;
  address: DeliveryAddress;
  paymentMethod: PaymentMethod;
  paymentStatus?: PaymentStatus;
  paymentGateway?: "MOYASAR" | "COD" | "MOCK";
  paymentId?: string;
  paymentCardBrand?: "mada" | "visa" | "mastercard" | "applepay" | "stcpay";
  paidAt?: number;
  cardLast4?: string;
  etaMinMinutes: number;
  etaMaxMinutes: number;
  courierId?: string;
  courierName?: string;
  courierPhone?: string;
  courierLat?: number;
  courierLng?: number;
  courierUpdatedAt?: number;
  tipHalalas?: number;
  alternatePhone?: string;
  status: OrderStatus;
  rating?: number;
  ecoDelivery?: boolean;
  noPlastic?: boolean;
  ecoPackaging?: boolean;
  digitalReceiptOnly?: boolean;
  carbonSavedGrams?: number;
  courierVehicle?: "E_SCOOTER" | "BICYCLE" | "EV" | "MOTORCYCLE";
};

