"use client";

import type { LatLng } from "@/lib/geo";
import {
  attachMapResilience,
  isWebGLSupported,
  loadMapLibre,
  MAP_STYLE_PRIMARY,
} from "@/lib/maplibre-client";
import type { GeoJSONSource, Map as MapLibreMap, Marker as MapLibreMarker } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";

type Pin = { point: LatLng; label: string; kind: "store" | "drop" | "courier" };

type RouteInfo = {
  coordinates: [number, number][];
  distanceKm?: number;
  durationMin?: number;
};

/**
 * Fetch real driving road route geometry & turn-by-turn ETA
 * 1. Checks Geoapify Routing API if NEXT_PUBLIC_GEOAPIFY_KEY is configured
 * 2. Falls back to OSRM (Open Source Routing Machine) driving API
 * 3. Falls back to straight line if offline/unreachable
 */
async function fetchRoadRoute(start: LatLng, end: LatLng): Promise<RouteInfo> {
  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;

  if (geoapifyKey) {
    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/routing?waypoints=${start.lat},${start.lng}|${end.lat},${end.lng}&mode=drive&apiKey=${geoapifyKey}`,
      );
      if (res.ok) {
        const data = await res.json();
        const leg = data.features?.[0];
        if (leg?.geometry?.coordinates) {
          const coords = leg.geometry.coordinates[0] as [number, number][];
          const distKm = (leg.properties?.distance || 0) / 1000;
          const durMin = Math.round((leg.properties?.time || 0) / 60);
          return {
            coordinates: coords,
            distanceKm: Number(distKm.toFixed(1)),
            durationMin: durMin || 1,
          };
        }
      }
    } catch {
      // Fall through to OSRM
    }
  }

  // Open Source Routing Machine (OSRM) based on OpenStreetMap road network
  try {
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`,
    );
    if (res.ok) {
      const data = await res.json();
      const route = data.routes?.[0];
      if (route?.geometry?.coordinates && route.geometry.coordinates.length > 0) {
        return {
          coordinates: route.geometry.coordinates as [number, number][],
          distanceKm: route.distance ? Number((route.distance / 1000).toFixed(1)) : undefined,
          durationMin: route.duration ? Math.round(route.duration / 60) : undefined,
        };
      }
    }
  } catch {
    // Network offline / fallback
  }

  // Fallback to straight-line connection
  return {
    coordinates: [
      [start.lng, start.lat],
      [end.lng, end.lat],
    ],
  };
}

function layoutSvg(pins: Pin[]) {
  const lats = pins.map((pin) => pin.point.lat);
  const lngs = pins.map((pin) => pin.point.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const latSpan = Math.max(maxLat - minLat, 0.01);
  const lngSpan = Math.max(maxLng - minLng, 0.01);
  return pins.map((pin) => ({
    ...pin,
    x: 28 + ((pin.point.lng - minLng) / lngSpan) * 264,
    y: 168 - ((pin.point.lat - minLat) / latSpan) * 136,
  }));
}

export function TrackMap({
  store,
  drop,
  courier,
  storeLabel,
  dropLabel,
  courierLabel,
  interactive = true,
}: {
  store: LatLng;
  drop: LatLng;
  courier?: LatLng | null;
  storeLabel: string;
  dropLabel: string;
  courierLabel: string;
  interactive?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const courierMarkerRef = useRef<MapLibreMarker | null>(null);
  const maplibreglRef = useRef<typeof import("maplibre-gl") | null>(null);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [useFallback, setUseFallback] = useState(!interactive);
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null);
  const courierRef = useRef(courier);
  const labelsRef = useRef({ storeLabel, dropLabel, courierLabel });

  useEffect(() => {
    courierRef.current = courier;
    labelsRef.current = { storeLabel, dropLabel, courierLabel };
  }, [courier, storeLabel, dropLabel, courierLabel]);

  // 1. Initialize MapLibre GL JS with OpenFreeMap vector tiles & automatic OSM fallback
  useEffect(() => {
    if (!containerRef.current || mapRef.current || !interactive) return;

    let alive = true;
    let localMap: MapLibreMap | null = null;
    let cleanupResilience: (() => void) | null = null;
    const storePt: LatLng = { lat: store.lat, lng: store.lng };
    const dropPt: LatLng = { lat: drop.lat, lng: drop.lng };

    async function initMap() {
      try {
        const maplibregl = await loadMapLibre();
        if (!alive || !containerRef.current) return;
        maplibreglRef.current = maplibregl;

        // Verify WebGL support
        if (!isWebGLSupported()) {
          setUseFallback(true);
          return;
        }

        containerRef.current.innerHTML = "";

        const activeCourier = courierRef.current;
        const centerLng = activeCourier ? activeCourier.lng : (storePt.lng + dropPt.lng) / 2;
        const centerLat = activeCourier ? activeCourier.lat : (storePt.lat + dropPt.lat) / 2;

        const map = new maplibregl.Map({
          container: containerRef.current,
          style: MAP_STYLE_PRIMARY,
          center: [centerLng, centerLat],
          zoom: 13.5,
          pitch: 30,
          attributionControl: false,
        });

        localMap = map;
        mapRef.current = map;

        map.addControl(
          new maplibregl.AttributionControl({
            compact: true,
            customAttribution: "© OpenStreetMap contributors, OpenFreeMap",
          }),
          "bottom-left",
        );

        cleanupResilience = attachMapResilience(map, {
          isAlive: () => alive,
          onReady: async () => {
            if (!alive) return;
            setMapLoaded(true);
            const labels = labelsRef.current;
            const currentCourier = courierRef.current;

            // A. Store Marker (Dark store / fulfillment hub)
            const storeEl = document.createElement("div");
            storeEl.className = "store-marker group cursor-pointer";
            storeEl.innerHTML = `
              <div class="relative flex items-center justify-center">
                <div class="size-8 rounded-xl bg-rose-500 border-2 border-white shadow-lg flex items-center justify-center text-sm transform transition group-hover:scale-110">
                  🏪
                </div>
                <div data-pin-label class="absolute -bottom-5 px-1.5 py-0.5 rounded bg-slate-900/90 text-white text-[9px] font-bold whitespace-nowrap shadow border border-white/10"></div>
              </div>
            `;
            const storeText = storeEl.querySelector("[data-pin-label]");
            if (storeText) storeText.textContent = labels.storeLabel;
            new maplibregl.Marker({ element: storeEl, anchor: "center" })
              .setLngLat([storePt.lng, storePt.lat])
              .addTo(map);

            // B. Customer Drop Marker
            const dropEl = document.createElement("div");
            dropEl.className = "drop-marker group cursor-pointer";
            dropEl.innerHTML = `
              <div class="relative flex items-center justify-center">
                <div class="size-8 rounded-xl bg-emerald-500 border-2 border-white shadow-lg flex items-center justify-center text-sm transform transition group-hover:scale-110">
                  📍
                </div>
                <div data-pin-label class="absolute -bottom-5 px-1.5 py-0.5 rounded bg-slate-900/90 text-white text-[9px] font-bold whitespace-nowrap shadow border border-white/10"></div>
              </div>
            `;
            const dropText = dropEl.querySelector("[data-pin-label]");
            if (dropText) dropText.textContent = labels.dropLabel;
            new maplibregl.Marker({ element: dropEl, anchor: "center" })
              .setLngLat([dropPt.lng, dropPt.lat])
              .addTo(map);

            // C. Live Courier Marker
            const courierEl = document.createElement("div");
            courierEl.className = "courier-marker relative flex items-center justify-center";
            courierEl.innerHTML = `
              <div class="relative flex items-center justify-center">
                <span class="absolute size-10 rounded-full bg-emerald-400 opacity-60 animate-ping"></span>
                <div class="relative size-10 rounded-full bg-slate-950 border-2 border-emerald-400 shadow-2xl flex items-center justify-center text-lg transform hover:scale-110 transition duration-300">
                  🛵
                </div>
                <div class="absolute -top-6 px-2 py-0.5 rounded-full bg-slate-900 border border-emerald-400/50 text-emerald-400 text-[10px] font-black whitespace-nowrap shadow-lg flex items-center gap-1">
                  <span class="size-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span data-pin-label></span>
                </div>
              </div>
            `;
            const courierText = courierEl.querySelector("[data-pin-label]");
            if (courierText) courierText.textContent = labels.courierLabel;

            const courierPos = currentCourier || storePt;
            const marker = new maplibregl.Marker({ element: courierEl, anchor: "center" })
              .setLngLat([courierPos.lng, courierPos.lat])
              .addTo(map);
            courierMarkerRef.current = marker;

            // D. Fetch turn-by-turn road route
            const startPt = currentCourier || storePt;
            const road = await fetchRoadRoute(startPt, dropPt);
            if (!alive) return;
            setRouteInfo(road);

            // E. Draw neon glow route line on MapLibre
            if (!map.getSource("delivery-route")) {
              map.addSource("delivery-route", {
                type: "geojson",
                data: {
                  type: "Feature",
                  properties: {},
                  geometry: {
                    type: "LineString",
                    coordinates: road.coordinates,
                  },
                },
              });

              map.addLayer({
                id: "route-glow",
                type: "line",
                source: "delivery-route",
                layout: { "line-join": "round", "line-cap": "round" },
                paint: {
                  "line-color": "#10b981",
                  "line-width": 8,
                  "line-opacity": 0.28,
                  "line-blur": 3,
                },
              });

              map.addLayer({
                id: "route-line",
                type: "line",
                source: "delivery-route",
                layout: { "line-join": "round", "line-cap": "round" },
                paint: {
                  "line-color": "#059669",
                  "line-width": 4.5,
                  "line-opacity": 0.95,
                },
              });
            }

            // Auto fit camera bounds around route
            const bounds = new maplibregl.LngLatBounds();
            bounds.extend([storePt.lng, storePt.lat]);
            bounds.extend([dropPt.lng, dropPt.lat]);
            if (currentCourier) bounds.extend([currentCourier.lng, currentCourier.lat]);
            map.fitBounds(bounds, { padding: 45, duration: 1200 });
          },
          onFailed: () => {
            if (alive) setUseFallback(true);
          },
          timeoutMs: 6000,
        });
      } catch (err) {
        console.warn("MapLibre GL failed to initialize:", err);
        if (alive) setUseFallback(true);
      }
    }

    void initMap();

    return () => {
      alive = false;
      cleanupResilience?.();
      courierMarkerRef.current = null;
      const target = mapRef.current ?? localMap;
      if (target) {
        target.remove();
        if (mapRef.current === target) mapRef.current = null;
      }
    };
  }, [store.lat, store.lng, drop.lat, drop.lng, interactive]);

  // 2. Smoothly update Courier Marker & Route when coordinates change in real time
  const courierLat = courier?.lat;
  const courierLng = courier?.lng;

  useEffect(() => {
    if (!mapRef.current || !mapLoaded || courierLat == null || courierLng == null) return;

    const currentCourierPt: LatLng = { lat: courierLat, lng: courierLng };
    const dropPt: LatLng = { lat: drop.lat, lng: drop.lng };

    if (courierMarkerRef.current) {
      courierMarkerRef.current.setLngLat([currentCourierPt.lng, currentCourierPt.lat]);
    }

    // Refresh route line geometry smoothly
    const source = mapRef.current.getSource("delivery-route") as GeoJSONSource | undefined;
    if (source) {
      void fetchRoadRoute(currentCourierPt, dropPt).then((road) => {
        setRouteInfo(road);
        source.setData({
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: road.coordinates,
          },
        });
      });
    }
  }, [courierLat, courierLng, mapLoaded, drop.lat, drop.lng]);

  // Center on Driver Action
  function centerOnDriver() {
    if (!mapRef.current || !courier) return;
    mapRef.current.flyTo({
      center: [courier.lng, courier.lat],
      zoom: 15,
      pitch: 35,
      duration: 800,
    });
  }

  // Fit All Elements Action
  function fitAll() {
    if (!mapRef.current || !maplibreglRef.current) return;
    const bounds = new maplibreglRef.current.LngLatBounds();
    bounds.extend([store.lng, store.lat]);
    bounds.extend([drop.lng, drop.lat]);
    if (courier) bounds.extend([courier.lng, courier.lat]);
    mapRef.current.fitBounds(bounds, { padding: 45, duration: 800 });
  }

  // Fallback SVG representation if WebGL is unsupported
  const svgPins = layoutSvg([
    { point: store, label: storeLabel, kind: "store" },
    { point: drop, label: dropLabel, kind: "drop" },
    ...(courier ? [{ point: courier, label: courierLabel, kind: "courier" as const }] : []),
  ]);
  const storePin = svgPins.find((pin) => pin.kind === "store");
  const dropPin = svgPins.find((pin) => pin.kind === "drop");
  const courierPin = svgPins.find((pin) => pin.kind === "courier");
  const svgRoute = courierPin && dropPin ? `M ${courierPin.x} ${courierPin.y} L ${dropPin.x} ${dropPin.y}` : "";
  const svgLeg = storePin && dropPin ? `M ${storePin.x} ${storePin.y} L ${dropPin.x} ${dropPin.y}` : "";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 shadow-xl transition-all">
      {/* 1. Live Interactive MapLibre GL Container */}
      {!useFallback ? (
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
          <div ref={containerRef} className="h-full w-full" />
          {!mapLoaded && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 text-white backdrop-blur-sm">
              <span className="size-5 animate-ping rounded-full bg-emerald-400" />
              <p className="mt-3 text-xs font-bold text-slate-300">Connecting to MapLibre & OpenStreetMap...</p>
            </div>
          )}
        </div>
      ) : (
        /* 2. Fallback SVG Vector Map */
        <svg viewBox="0 0 320 200" role="img" className="h-64 sm:h-72 w-full bg-[#e7eef2]">
          <path
            d="M0 40 H320 M0 90 H320 M0 140 H320 M40 0 V200 M110 0 V200 M180 0 V200 M250 0 V200"
            stroke="#d5e0e6"
            strokeWidth="8"
          />
          {svgLeg ? <path d={svgLeg} fill="none" stroke="#9aa8b2" strokeWidth="3" /> : null}
          {svgRoute ? <path d={svgRoute} fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" /> : null}
          {svgPins.map((pin) => (
            <g key={pin.kind}>
              <circle
                cx={pin.x}
                cy={pin.y}
                r={pin.kind === "courier" ? 9 : 7}
                fill={pin.kind === "courier" ? "#10b981" : pin.kind === "drop" ? "#0f172a" : "#ff4742"}
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
      )}

      {/* Map Control Buttons */}
      <div className="absolute top-3 end-3 flex flex-col gap-1.5 z-20">
        {courier && (
          <button
            type="button"
            onClick={centerOnDriver}
            title="Center on Driver"
            className="flex size-8 items-center justify-center rounded-xl bg-slate-900/90 border border-white/20 text-white shadow-md hover:bg-slate-800 transition active:scale-95 text-xs font-bold"
          >
            🎯
          </button>
        )}
        <button
          type="button"
          onClick={fitAll}
          title="Fit Route"
          className="flex size-8 items-center justify-center rounded-xl bg-slate-900/90 border border-white/20 text-white shadow-md hover:bg-slate-800 transition active:scale-95 text-xs font-bold"
        >
          🗺️
        </button>
      </div>

      {/* Live Badge */}
      <div className="absolute top-3 start-3 z-20 flex items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/90 px-3 py-1 text-[11px] font-bold text-white shadow-md backdrop-blur-md">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span>Live GPS (MapLibre + OSM)</span>
        </div>

        {/* Real Driving Route & Distance Pill */}
        {routeInfo?.distanceKm && (
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 shadow backdrop-blur-md">
            <span>🛣️</span>
            <span>
              {routeInfo.distanceKm} km
              {routeInfo.durationMin ? ` • ~${routeInfo.durationMin} min` : ""}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Dispatch Info Bar */}
      <div className="border-t border-white/10 bg-slate-950/95 p-3 text-xs text-white backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-rose-500 text-[10px] font-bold text-white">
              🏪
            </span>
            <span className="font-bold truncate text-[11px] max-w-[120px]">{storeLabel}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold shrink-0">
            <span>• • •</span>
            {courier ? (
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] text-emerald-300 border border-emerald-500/30">
                <span className="size-1 rounded-full bg-emerald-400 animate-pulse" />
                <span>On the move</span>
              </span>
            ) : (
              <span className="text-[10px] text-slate-400">Dispatching</span>
            )}
            <span>• • •</span>
          </div>
          <div className="flex items-center gap-2 min-w-0 justify-end">
            <span className="font-bold truncate text-[11px] max-w-[120px]">{dropLabel}</span>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-[10px] font-bold text-white">
              📍
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
