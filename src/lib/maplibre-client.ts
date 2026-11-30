import type { Map as MapLibreMap, StyleSpecification } from "maplibre-gl";

export const MAP_STYLE_PRIMARY = "https://tiles.openfreemap.org/styles/liberty";

export const MAP_STYLE_FALLBACK: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors",
    },
  },
  layers: [
    {
      id: "osm",
      type: "raster",
      source: "osm",
    },
  ],
};

export function isWebGLSupported(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

/**
 * Dynamically loads MapLibre GL JS and points its Web Worker to the
 * self-hosted worker bundle in /public so Next.js + Turbopack never
 * resolves `import.meta.url` to an HTML page route.
 */
export async function loadMapLibre() {
  const maplibregl = await import("maplibre-gl");
  if (typeof window !== "undefined") {
    const workerUrl = `/maplibre-gl-worker.mjs?v=${encodeURIComponent(maplibregl.getVersion())}`;
    if (maplibregl.getWorkerUrl() !== workerUrl) {
      maplibregl.setWorkerUrl(workerUrl);
    }
  }
  return maplibregl;
}

/**
 * Coordinates load completion, style.load readiness, OpenFreeMap->OSM raster
 * fallback, and fatal failure detection so maps never get stuck loading.
 */
export function attachMapResilience(
  map: MapLibreMap,
  options: {
    isAlive: () => boolean;
    onReady: () => void;
    onFailed: () => void;
    timeoutMs?: number;
  },
): () => void {
  const { isAlive, onReady, onFailed, timeoutMs = 6000 } = options;
  let readyDone = false;
  let styleLoaded = false;
  let switchedToFallback = false;
  let loadTimer: number | null = null;
  let styleSettleTimer: number | null = null;

  const clearTimers = () => {
    if (loadTimer !== null) {
      window.clearTimeout(loadTimer);
      loadTimer = null;
    }
    if (styleSettleTimer !== null) {
      window.clearTimeout(styleSettleTimer);
      styleSettleTimer = null;
    }
  };

  const finishReady = () => {
    if (!isAlive() || readyDone) return;
    readyDone = true;
    clearTimers();
    onReady();
  };

  const finishFailed = () => {
    if (!isAlive() || readyDone) return;
    readyDone = true;
    clearTimers();
    onFailed();
  };

  const switchToFallbackStyle = () => {
    if (!isAlive() || readyDone || switchedToFallback) return;
    switchedToFallback = true;
    styleLoaded = false;
    try {
      map.setStyle(MAP_STYLE_FALLBACK);
    } catch {
      finishFailed();
      return;
    }
    if (loadTimer !== null) window.clearTimeout(loadTimer);
    loadTimer = window.setTimeout(() => {
      if (!styleLoaded) {
        finishFailed();
      } else {
        finishReady();
      }
    }, timeoutMs);
  };

  loadTimer = window.setTimeout(() => {
    if (!isAlive() || readyDone) return;
    if (styleLoaded) {
      finishReady();
    } else if (!switchedToFallback) {
      switchToFallbackStyle();
    } else {
      finishFailed();
    }
  }, timeoutMs);

  map.on("style.load", () => {
    if (!isAlive() || readyDone) return;
    styleLoaded = true;
    if (styleSettleTimer === null) {
      styleSettleTimer = window.setTimeout(finishReady, 1500);
    }
  });

  map.on("load", finishReady);

  map.on("error", (event) => {
    if (!isAlive() || readyDone) return;
    const msg = event?.error?.message ?? "";
    if (msg.toLowerCase().includes("worker")) {
      finishFailed();
      return;
    }
    if (!styleLoaded) {
      if (!switchedToFallback) {
        switchToFallbackStyle();
      } else {
        finishFailed();
      }
    }
  });

  return clearTimers;
}
