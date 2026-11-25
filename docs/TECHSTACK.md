# NEEDIT — Technology Stack & System Architecture Specification

**Product:** NEEDIT (نييد إت)  
**Product Category:** Hyperlocal Instant-Commerce & Need-Based Fulfillment Marketplace  
**Initial Deployment Market:** Riyadh, Saudi Arabia  
**Version:** 1.0  
**Specification Date:** November 2026  

---

## 1. Executive Architecture Overview

NEEDIT is built on a modern, unified JavaScript/TypeScript full-stack architecture powered by **Next.js 16 (App Router)** and **React 19**. It features a **dual-engine data persistence layer** that operates transparently with **MongoDB Atlas** in production and an atomic file-backed JSON engine as an offline-first fallback.

The platform coordinates real-time transactions across four dedicated user roles:
1. **Customers:** Search catalog, voice search, live order tracking, digital payments, cart recovery.
2. **Merchants (Partners):** Live order fulfillment (accept/prep/ready), stock management, settlement ledger.
3. **Couriers (Staff):** Real-time GPS order dispatch, location broadcasting, route guidance.
4. **Administrators:** Live Riyadh operations console, catalog CRUD, user/staff roster, financial auditing.

```mermaid
flowchart TD
    subgraph ClientLayer["Client & Native Layer"]
        PWA["Mobile / Web Browser (PWA)"]
        Capacitor["Android Native App (Capacitor 8)"]
    end

    subgraph AppServer["Next.js 16 Full-Stack Engine"]
        RSC["React Server Components"]
        API["Route Handlers (REST API)"]
        AuthModule["Auth & RBAC (jose + bcryptjs)"]
        JobScheduler["Background Job Engine (jobs.ts)"]
        i18nEngine["Bilingual Engine (next-intl RTL/LTR)"]
    end

    subgraph Persistence["Dual Data Engine"]
        MongoDB[("MongoDB Atlas 7.0+ (Primary)")]
        FallbackStore[("data/needit.json (Local Fallback)")]
    end

    subgraph ThirdParty["External Services & Gateways"]
        Moyasar["Moyasar Payment Gateway (Mada, Apple Pay)"]
        Mailjet["Mailjet Transactional Mail API"]
        MapEngine["MapLibre GL + OpenFreeMap / Geoapify"]
        WebPush["Web Push Protocol (VAPID)"]
    end

    PWA --> RSC
    Capacitor --> RSC
    RSC --> API
    API --> AuthModule
    API --> Persistence
    JobScheduler --> Persistence
    API --> ThirdParty
```

---

## 2. Frontend Layer Specification

| Capability | Technology | Details / Implementation |
|---|---|---|
| **Core Framework** | **Next.js 16.3.8** | App Router, React Server Components (RSC), Turbopack/SWC compiler. |
| **View Library** | **React 19.2.8** | Concurrent Mode, Server Actions, Suspense, streaming hydration. |
| **Language** | **TypeScript 5.x** | Strict mode enabled (`strict: true`), zero compilation errors. |
| **Styling & CSS** | **Tailwind CSS v4** | Modern `@tailwindcss/postcss` engine, custom design tokens, dark/light contrast rules. |
| **Internationalization (i18n)** | **next-intl v4.14.8** | Full bidirectional support: Arabic (`ar-SA`, RTL layout) and English (`en-US`, LTR layout). Locale pathing: `/[locale]/...`. |
| **Voice Dictation** | **Web Speech API & MediaRecorder** | Real-time speech-to-text with Arabic product synonym scoring (`PRODUCT_WORDS` lexicon) and audio level wave visualization. |
| **Mapping & Spatial** | **MapLibre GL JS v6.17.0** | Open-source vector mapping, OpenFreeMap vectors, OpenStreetMap tiles, Geoapify geocoding API, Haversine route approximation. |
| **State Management** | **React Context + LocalStorage** | Global `ShopProvider` for cart, recent searches, unread notifications, live location picker, and offline persistence (`needit.shop.v1`). |
| **Asset Engine** | **Studio Packshots (1:1 600x600)** | 100% localized photography in `public/products/` and `public/categories/`, zero external image latency, contact shadow CSS rendering. |

---

## 3. Backend & API Layer Specification

| Capability | Technology | Details / Implementation |
|---|---|---|
| **Server Runtime** | **Node.js 20+** | Edge & Node runtime API Route Handlers under `src/app/api/...` (30+ endpoints). |
| **Database Driver** | **mongodb v7.7.0** | Official MongoDB Native Node.js Driver with automated indexing, connection pooling, and connection generation checks. |
| **Authentication** | **jose v6.2.12 + bcryptjs v3.0.3** | Stateless JWT tokens stored in `HttpOnly`, `SameSite=Lax`, secure cookies (`needit_session`). 14-day validity. |
| **Authorization (RBAC)** | Custom Guard Middleware | 4 distinct access levels: `CUSTOMER`, `MERCHANT`, `ADMIN`, `COURIER`. |
| **Push Notifications** | **web-push v3.6.7** | W3C Web Push protocol via VAPID keys, Service Worker (`public/sw.js`), supporting instant order status alerts. |
| **Email Gateway** | **Mailjet API v3.1 + Nodemailer v10** | Dual-provider email dispatcher for order receipts, order invoices, and secure SHA-256 password resets. |
| **Payment Gateway** | **Moyasar API** | SAMA-approved Saudi payment gateway supporting Mada, Apple Pay, Visa, and Mastercard with an internal zero-config Sandbox Engine. |
| **Background Automation** | **In-Memory Job Engine (`jobs.ts`)** | Automated cart abandonment reminders, promotional notification de-duplication, and sequence management. |

---

## 4. Database Architecture (MongoDB Schemas)

The database `needit` contains **13 specialized collections** engineered for real-time commerce:

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ CARTS : owns
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ SERVICE_REQUESTS : requests
    USERS ||--o{ SUPPORT_TICKETS : submits
    STORES ||--|{ PRODUCTS : inventories
    STORES ||--o{ ORDERS : fulfills
    ORDERS ||--o{ ORDER_LINES : contains

    USERS {
        string id PK
        string email UK
        string passwordHash
        string name
        string phone
        string role "CUSTOMER | MERCHANT | ADMIN | COURIER"
        string storeId FK
        number createdAt
    }

    STORES {
        string id PK
        object name "ar, en"
        object area "ar, en"
        number rating
        number distanceKm
        number deliveryMinMinutes
        boolean isOpen
        number reliability
    }

    PRODUCTS {
        string id PK
        string storeId FK
        object name "ar, en"
        string categoryId
        number priceHalalas
        string stock "IN_STOCK | LOW_STOCK | OUT_OF_STOCK"
        string inventoryUpdatedAt
    }

    ORDERS {
        string id PK "NIT-0123"
        string customerId FK
        string storeId FK
        string courierId FK
        string status "11 statuses"
        number totalHalalas
        string paymentMethod "COD | CARD"
        string cardLast4
        number courierLat
        number courierLng
    }
```

### Collection Inventory:
1. **`users`:** Customer profiles, merchant store associations, courier personnel, and administrative accounts.
2. **`stores`:** Physical store metadata, operating hours, delivery windows, reliability ratings, and geo-coordinates.
3. **`products`:** 40+ catalog categories, localized titles/descriptions, prices in Halalas, and live stock statuses.
4. **`orders`:** Comprehensive order lifecycle tracking across 11 discrete statuses (from `PLACED` to `DELIVERED`).
5. **`counters`:** Atomic sequence generators for official Riyadh order numbers (e.g., `NIT-0123`).
6. **`notifications`:** User notification mailbox for order alerts, promos, and cart abandonment triggers.
7. **`pushSubscriptions`:** W3C Web Push device endpoint registrations for mobile/desktop push alerts.
8. **`passwordResets`:** SHA-256 hashed 30-minute expiring tokens for secure credential recovery.
9. **`carts`:** Persistent shopping baskets with automated product deletion cascading and abandonment timestamps.
10. **`promoSends`:** De-duplication ledger preventing repeat promotional alerts to the same user.
11. **`serviceRequests`:** Specialized on-demand services (fuel refills, home deliveries) with admin workflows.
12. **`supportTickets`:** Customer concierge and issue management with 7 dispute types and 4 investigation states.
13. **`searches`:** User search history tracking for trending product analytics and instant autocomplete.
14. **`catalogTombstones`:** Deletion tracking table ensuring default catalog seeds do not resurrect deleted products.

---

## 5. Mobile & Native Android Stack

NEEDIT compiles to a native Android application using **Capacitor 8**:

* **Runtime:** Android WebView (Chromium-based), Hardware Accelerated.
* **Bridge Engine:** `@capacitor/core` & `@capacitor/android` v8.5.3.
* **Network Security:** Custom `android/app/src/main/res/xml/network_security_config.xml` supporting development LAN servers and production HTTPS endpoints.
* **Automated Build Scripts:**
  * `npm run android:apk`: Invokes `scripts/android-apk.mjs` to compile a standalone debug `.apk` into `release/NEEDIT-1.0.0-debug.apk`.
  * `npm run android:bundle`: Invokes `scripts/android-bundle.mjs` to generate an optimized Google Play `.aab` (Android App Bundle).

---

## 6. Security, Compliance & Saudi Standards

* **Payment Compliance (PCI-DSS):** Raw credit card numbers and CVVs are **never stored** in MongoDB. Only `paymentMethod` and `cardLast4` are saved.
* **Saudi Localization:** Currency rendered in Saudi Riyals (SAR / ر.س), halalas-based monetary calculations (`priceHalalas`) to avoid floating-point math errors.
* **Legal Regulatory Pages:**
  * `/terms`: Saudi E-Commerce Law compliant Terms of Service.
  * `/privacy`: National Data Management Office (NDMO) & Personal Data Protection Law (PDPL) Privacy Policy.
  * `/returns`: Ministry of Commerce (MOC) compliant return & cancellation policies.
* **Session Security:** `HttpOnly`, `SameSite=Lax`, encrypted HS256 JWT sessions preventing XSS token theft.
* **Environment Protection:** Strict `.gitignore` policy separating non-sensitive configurations (`.env`, `.env.example`) from local secrets (`.env.local`).

---

## 7. Developer Tooling & Verification Pipeline

* **TypeScript Compilation:** `npx tsc --noEmit` runs with 0 errors across the entire codebase.
* **Linter:** ESLint 9 (`eslint-config-next`).
* **Image Processing & Auditing:** Node.js Sharp pipeline (`scripts/audit-full-store-imagery.mjs`) auditing image dimensions, aspect ratios, and hashes.
* **Testing Scripts:**
  * `scripts/test-e2e-order.mjs`: Complete end-to-end order placement, lifecycle simulation, and notification dispatch.
  * `scripts/test-backend-audit.mjs`: Automated database connection and CRUD verification suite.
