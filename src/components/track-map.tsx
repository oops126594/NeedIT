"use client";

import type { LatLng } from "@/lib/geo";
import { useEffect, useRef, useState } from "react";

type Pin = { point: LatLng; label: string; kind: "store" | "drop" | "courier" };

const MAPBOX_TOKEN =
  process.env.NEXT_PUBLIC_MAPBOX_TOKEN ||
  "pk.eyJ1IjoiaHV6YWlmYTJrMyIsImEiOiJjbXZ5eHJiMmgwcHJwNGRxeDhwZmN4ZHk5In0.6w1OvIw9ProLb2yr5FyEAA";

const SCRIPT_ID = "needit-mapbox-gl-js";
const CSS_ID = "needit-mapbox-gl-css";

function loadMapboxGl(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject();
  if ((window as any).mapboxgl) return Promise.resolve((window as any).mapboxgl);

  return new Promise((resolve, reject) => {
    if (!document.getElementById(CSS_ID)) {
      const link = document.createElement("link");
      link.id = CSS_ID;
      link.rel = "stylesheet";
      link.href = "https://api.mapbox.com/mapbox-gl-js/v3.4.0/mapbox-gl.css";
      document.head.appendChild(link);
    }

    if (document.getElementById(SCRIPT_ID)) {
      const interval = setInterval(() => {
        if ((window as any).mapboxgl) {
          clearInterval(interval);
          resolve((window as any).mapboxgl);
        }
      }, 50);
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = "https://api.mapbox.com/mapbox-gl-js/v3.4.0/mapbox-gl.js";
    script.async = true;
    script.onload = () => resolve((window as any).mapboxgl);
    script.onerror = () => reject(new Error("Failed to load Mapbox GL"));
    document.head.appendChild(script);
  });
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
  const mapRef = useRef<any>(null);
  const courierMarkerRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [useFallback, setUseFallback] = useState(!MAPBOX_TOKEN);

  // Initialize Mapbox GL JS
  useEffect(() => {
    if (!MAPBOX_TOKEN || !containerRef.current || mapRef.current || !interactive) return;

    let alive = true;

    loadMapboxGl()
      .then((mapboxgl) => {
        if (!alive || !containerRef.current) return;

        mapboxgl.accessToken = MAPBOX_TOKEN;

        const centerLng = courier ? courier.lng : (store.lng + drop.lng) / 2;
        const centerLat = courier ? courier.lat : (store.lat + drop.lat) / 2;

        const map = new mapboxgl.Map({
          container: containerRef.current,
          style: "mapbox://styles/mapbox/streets-v12",
          center: [centerLng, centerLat],
          zoom: 13,
          attributionControl: false,
          pitch: 25,
        });

        map.addControl(new mapboxgl.AttributionControl({ compact: true }), "bottom-left");

        map.on("load", () => {
          if (!alive) return;
          mapRef.current = map;
          setMapLoaded(true);

          // 1. Store Marker
          const storeEl = document.createElement("div");
          storeEl.className = "store-marker group cursor-pointer";
          storeEl.innerHTML = `
            <div class="relative flex items-center justify-center">
              <div class="size-8 rounded-xl bg-rose-500 border-2 border-white shadow-lg flex items-center justify-center text-sm transform transition group-hover:scale-110">
                🏪
              </div>
              <div class="absolute -bottom-5 px-1.5 py-0.5 rounded bg-slate-900/90 text-white text-[9px] font-bold whitespace-nowrap shadow">
                ${storeLabel}
              </div>
            </div>
          `;
          new mapboxgl.Marker({ element: storeEl, anchor: "center" })
            .setLngLat([store.lng, store.lat])
            .addTo(map);

          // 2. Drop / Customer Destination Marker
          const dropEl = document.createElement("div");
          dropEl.className = "drop-marker group cursor-pointer";
          dropEl.innerHTML = `
            <div class="relative flex items-center justify-center">
              <div class="size-8 rounded-xl bg-emerald-500 border-2 border-white shadow-lg flex items-center justify-center text-sm transform transition group-hover:scale-110">
                📍
              </div>
              <div class="absolute -bottom-5 px-1.5 py-0.5 rounded bg-slate-900/90 text-white text-[9px] font-bold whitespace-nowrap shadow">
                ${dropLabel}
              </div>
            </div>
          `;
          new mapboxgl.Marker({ element: dropEl, anchor: "center" })
            .setLngLat([drop.lng, drop.lat])
            .addTo(map);

          // 3. Live Courier Marker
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
                <span>${courierLabel}</span>
              </div>
            </div>
          `;

          const courierPos = courier || store;
          const marker = new mapboxgl.Marker({ element: courierEl, anchor: "center" })
            .setLngLat([courierPos.lng, courierPos.lat])
            .addTo(map);
          courierMarkerRef.current = marker;

          // 4. Add Live Route Polyline
          const start = courier || store;
          const routeGeoJSON = {
            type: "Feature",
            geometry: {
              type: "LineString",
              coordinates: [
                [store.lng, store.lat],
                [start.lng, start.lat],
                [drop.lng, drop.lat],
              ],
            },
          };

          map.addSource("delivery-route", {
            type: "geojson",
            data: routeGeoJSON,
          });

          // Glow shadow under route
          map.addLayer({
            id: "route-glow",
            type: "line",
            source: "delivery-route",
            layout: { "line-join": "round", "line-cap": "round" },
            paint: {
              "line-color": "#10b981",
              "line-width": 8,
              "line-opacity": 0.25,
              "line-blur": 3,
            },
          });

          // Main line
          map.addLayer({
            id: "route-line",
            type: "line",
            source: "delivery-route",
            layout: { "line-join": "round", "line-cap": "round" },
            paint: {
              "line-color": "#10b981",
              "line-width": 4.5,
              "line-opacity": 0.9,
            },
          });

          // Initial auto fit bounds
          const bounds = new mapboxgl.LngLatBounds();
          bounds.extend([store.lng, store.lat]);
          bounds.extend([drop.lng, drop.lat]);
          if (courier) bounds.extend([courier.lng, courier.lat]);
          map.fitBounds(bounds, { padding: 45, duration: 1200 });
        });
      })
      .catch(() => {
        if (alive) setUseFallback(true);
      });

    return () => {
      alive = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [store.lat, store.lng, drop.lat, drop.lng, interactive]);

  // Smoothly update Courier Marker & Route when coordinates change in real time
  useEffect(() => {
    if (!mapRef.current || !courier || !mapLoaded) return;

    // Update marker location smoothly
    if (courierMarkerRef.current) {
      courierMarkerRef.current.setLngLat([courier.lng, courier.lat]);
    }

    // Update route line geometry
    const source = mapRef.current.getSource("delivery-route");
    if (source) {
      source.setData({
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: [
            [store.lng, store.lat],
            [courier.lng, courier.lat],
            [drop.lng, drop.lat],
          ],
        },
      });
    }
  }, [courier?.lat, courier?.lng, mapLoaded, store, drop]);

  // Map Controls Helpers
  function centerOnDriver() {
    if (!mapRef.current || !courier) return;
    mapRef.current.flyTo({
      center: [courier.lng, courier.lat],
      zoom: 14.5,
      pitch: 35,
      duration: 800,
    });
  }

  function fitAll() {
    if (!mapRef.current) return;
    const mapboxgl = (window as any).mapboxgl;
    if (!mapboxgl) return;
    const bounds = new mapboxgl.LngLatBounds();
    bounds.extend([store.lng, store.lat]);
    bounds.extend([drop.lng, drop.lat]);
    if (courier) bounds.extend([courier.lng, courier.lat]);
    mapRef.current.fitBounds(bounds, { padding: 45, duration: 800 });
  }

  // Fallback Static Map URL
  let mapboxStaticUrl: string | null = null;
  if (MAPBOX_TOKEN && useFallback) {
    const pins: string[] = [];
    pins.push(`pin-s-shop+ff4742(${store.lng.toFixed(4)},${store.lat.toFixed(4)})`);
    pins.push(`pin-s-home+10b981(${drop.lng.toFixed(4)},${drop.lat.toFixed(4)})`);
    if (courier) {
      pins.push(`pin-s-car+38bdf8(${courier.lng.toFixed(4)},${courier.lat.toFixed(4)})`);
    }
    const startPoint = courier || store;
    const pathStr = `path-4+10b981-0.85(${startPoint.lng.toFixed(4)},${startPoint.lat.toFixed(4)};${drop.lng.toFixed(4)},${drop.lat.toFixed(4)})`;
    const overlay = `${pathStr},${pins.join(",")}`;
    mapboxStaticUrl = `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/${encodeURIComponent(
      overlay,
    )}/auto/640x360@2x?access_token=${MAPBOX_TOKEN}&padding=50,50,50,50`;
  }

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
      {/* 1. Live Interactive Mapbox Container */}
      {!useFallback ? (
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
          <div ref={containerRef} className="h-full w-full" />
          {!mapLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 text-white backdrop-blur-sm">
              <span className="size-4 animate-ping rounded-full bg-emerald-400" />
              <p className="mt-3 text-xs font-bold text-slate-300">Connecting to Riyadh GPS satellite...</p>
            </div>
          )}
        </div>
      ) : mapboxStaticUrl ? (
        /* 2. Fallback Static Map */
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <img
            src={mapboxStaticUrl}
            alt="Live delivery route in Riyadh"
            className="h-full w-full object-cover"
            onError={() => setUseFallback(true)}
          />
        </div>
      ) : (
        /* 3. Fallback SVG Vector */
        <svg viewBox="0 0 320 200" role="img" className="h-56 w-full bg-[#e7eef2]">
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
      <div className="absolute top-3 start-3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/90 px-3 py-1 text-[11px] font-bold text-white shadow-md backdrop-blur-md">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        <span>Live Mapbox GPS</span>
      </div>

      {/* Bottom Dispatch Info Bar */}
      <div className="border-t border-white/10 bg-slate-950/95 p-3 text-xs text-white backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-rose-500 text-[10px] font-bold text-white">
              🏪
            </span>
            <span className="font-bold truncate text-[11px] max-w-[100px]">{storeLabel}</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold shrink-0">
            <span>• • •</span>
            {courier ? (
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300 border border-emerald-500/30">
                <span className="size-1 rounded-full bg-emerald-400 animate-pulse" />
                <span>On the move</span>
              </span>
            ) : (
              <span className="text-[10px] text-slate-400">Dispatching</span>
            )}
            <span>• • •</span>
          </div>
          <div className="flex items-center gap-2 min-w-0 justify-end">
            <span className="font-bold truncate text-[11px] max-w-[100px]">{dropLabel}</span>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-[10px] font-bold text-white">
              📍
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
