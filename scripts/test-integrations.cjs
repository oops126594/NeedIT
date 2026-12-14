// Offline contract tests. No .env files, real credentials, provider calls, or database writes.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

function fixture(env = {}) {
  const state = { calls: [], writes: [], orderWrites: [], payment: null, fetch: async () => { throw Error("offline"); } };
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const mod = { exports: {} }; cache.set(file, mod);
    const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    }).outputText;
    vm.runInNewContext(code, {
      module: mod, exports: mod.exports, Buffer, Response, Request, URL, AbortSignal,
      process: { env }, console: { ...console, info: () => {} },
      fetch: async (...args) => { state.calls.push(args); return state.fetch(...args); },
      require: name => {
        if (name.startsWith("@/")) return load(path.resolve("src", name.slice(2) + ".ts"));
        return require(name);
      },
    }, { filename: file });
    return mod.exports;
  }
  return { state, load: name => load(path.resolve(name)) };
}
test("OSM maps: search, reverse lookup and road routing require no mapping key", async () => {
  const f = fixture(); const maps = f.load("src/lib/map-services.ts");
  f.state.fetch = async url => Response.json(url.includes("route/v1") ? { routes: [{ geometry: { coordinates: [[46.6,24.7],[46.7,24.8]] }, distance: 1500, duration: 180 }] } : { features: [{ properties: { name: "Riyadh", city: "Riyadh" }, geometry: { coordinates: [46.6,24.7] } }] });
  assert.equal((await maps.searchAddresses("Riyadh", "en"))[0].lat, 24.7);
  assert.equal((await maps.reverseGeocode(24.7,46.6,"en")).label, "Riyadh");
  assert.equal((await maps.fetchRoadRoute({lat:24.7,lng:46.6},{lat:24.8,lng:46.7})).distanceKm, 1.5);
  assert.ok(f.state.calls.every(([url, options]) => !url.includes("geoapify") && options.signal));
  const style = f.load("src/lib/maplibre-client.ts");
  assert.equal(style.MAP_STYLE_PRIMARY, "https://tiles.openfreemap.org/styles/liberty");
  assert.match(style.MAP_STYLE_FALLBACK.sources.osm.tiles[0], /tile.openstreetmap.org/);
});

test("OSM maps: outages preserve coordinates; optional Geoapify failures use free fallbacks", async () => {
  const f = fixture({ NEXT_PUBLIC_GEOAPIFY_KEY: "optional-fixture" }); const maps = f.load("src/lib/map-services.ts");
  const start = {lat:24.7,lng:46.6}, end = {lat:24.8,lng:46.7};
  assert.equal((await maps.searchAddresses("Riyadh", "en")).length, 0);
  assert.match((await maps.reverseGeocode(start.lat,start.lng,"en")).label, /24.7000/);
  assert.equal(JSON.stringify((await maps.fetchRoadRoute(start,end)).coordinates), JSON.stringify([[46.6,24.7],[46.7,24.8]]));
  assert.ok(f.state.calls.some(([url]) => url.includes("photon.komoot.io")));
  assert.ok(f.state.calls.some(([url]) => url.includes("router.project-osrm.org")));
});

function mongoRecordsFixture() {
  let order = { id: "cod-order", customerId: "customer", courierId: "courier", paymentMethod: "COD",
    paymentStatus: "PENDING", totalHalalas: 2000, status: "OUT_FOR_DELIVERY", updatedAt: 1 };
  let conflicts = 0;
  const cache = new Map();
  const mongo = { collection: name => {
    assert.equal(name, "orders");
    return {
      findOne: async () => structuredClone(order),
      updateOne: async (query, patch) => {
        const matches = typeof query.revision === "object" ? order.revision === undefined : order.revision === query.revision;
        if (!matches) { conflicts++; return { matchedCount: 0 }; }
        order = structuredClone(patch.$set);
        return { matchedCount: 1 };
      },
    };
  } };
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const mod = { exports: {} }; cache.set(file, mod);
    const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    }).outputText;
    vm.runInNewContext(code, {
      module: mod, exports: mod.exports, Buffer, console, process: { env: {}, cwd: () => process.cwd() },
      globalThis: { generation: 7, mode: "mongo", mongo },
      require: name => {
        if (name === "@/lib/catalog") return { PRODUCTS: [], STORES: [] };
        if (name === "@/lib/jobs") return { startBackgroundJobs() {} };
        if (name === "@/lib/push") return { async publishOrderAlert() {} };
        if (name === "@/lib/customer-mail") return { async sendOrderBill() {} };
        if (name.startsWith("@/")) return load(path.resolve("src", name.slice(2) + ".ts"));
        return require(name);
      },
    }, { filename: file });
    return mod.exports;
  }
  return { records: load(path.resolve("src/lib/records.ts")), order: () => order, conflicts: () => conflicts };
}

test("Mongo optimistic updates preserve cash collection and GPS under concurrent retries", async () => {
  const f = mongoRecordsFixture();
  const actor = { id: "courier", role: "COURIER" };
  const results = await Promise.all([
    f.records.confirmCashCollection("cod-order", actor, 2000),
    f.records.courierLocate("cod-order", "courier", 24.7, 46.6),
    f.records.confirmCashCollection("cod-order", actor, 2000),
  ]);
  assert.ok(results.every(Boolean));
  assert.ok(f.conflicts() > 0, "The test must exercise revision conflicts");
  assert.equal(f.order().paymentStatus, "PAID");
  assert.equal(f.order().cashCollectedBy, "courier");
  assert.equal(f.order().courierLat, 24.7);
  assert.equal(f.order().history.filter(event => event.kind === "CASH_COLLECTED").length, 1);
});

test("Mongo collection enforces role, assignment, amount and delivery stage before any write", async () => {
  const f = mongoRecordsFixture();
  assert.equal(await f.records.confirmCashCollection("cod-order", { id: "customer", role: "CUSTOMER" }, 2000), null);
  assert.equal(await f.records.confirmCashCollection("cod-order", { id: "other", role: "COURIER" }, 2000), null);
  assert.equal(await f.records.confirmCashCollection("cod-order", { id: "courier", role: "COURIER" }, 1999), null);
  assert.equal(f.order().paymentStatus, "PENDING");
  assert.equal(f.order().history, undefined);
});

test("COD totals exclude cancelled, rejected and failed orders from outstanding cash", () => {
  const { summarizeCod } = fixture().load("src/lib/payments.ts");
  const total = summarizeCod([
    { paymentMethod: "COD", paymentStatus: "PAID", status: "DELIVERED", totalHalalas: 1000 },
    { paymentMethod: "COD", paymentStatus: "PENDING", status: "DELIVERED", totalHalalas: 2000 },
    ...["CANCELLED", "REJECTED", "FAILED"].map(status => ({ paymentMethod: "COD", paymentStatus: "PENDING", status, totalHalalas: 5000 })),
    { paymentMethod: "CARD", paymentStatus: "PAID", status: "DELIVERED", totalHalalas: 3000 },
  ]);
  assert.equal(total.collectedHalalas, 1000);
  assert.equal(total.outstandingHalalas, 2000);
});

