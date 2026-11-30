"use client";

import { useAppLocale } from "@/components/use-app-locale";
import { SERVICE_LOCATIONS, type MapPlace } from "@/lib/locations";
import {
  attachMapResilience,
  isWebGLSupported,
  loadMapLibre,
  MAP_STYLE_PRIMARY,
} from "@/lib/maplibre-client";
import { textOf } from "@/lib/text";
import type { Map as MapLibreMap, Marker as MapLibreMarker } from "maplibre-gl";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

type LatLng = { lat: number; lng: number };

type Suggestion = {
  label: string;
  district: string;
  lat: number;
  lng: number;
};

type GeoapifyItem = {
  formatted?: string;
  address_line1?: string;
  suburb?: string;
  district?: string;
  city?: string;
  street?: string;
  lat: number;
  lon: number;
};

type PhotonFeature = {
  properties?: {
    district?: string;
    suburb?: string;
    city?: string;
    name?: string;
    street?: string;
  };
  geometry: {
    coordinates: [number, number];
  };
};

/**
 * Reverse geocode coordinates to street / district name
 * Uses Geoapify if key is configured, else falls back to OpenStreetMap Nominatim
 */
async function reverseGeocode(
  lat: number,
  lng: number,
  locale: string,
): Promise<{ label: string; district: string }> {
  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;

  if (geoapifyKey) {
    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&lang=${locale}&format=json&apiKey=${geoapifyKey}`,
      );
      if (res.ok) {
        const data = (await res.json()) as { results?: GeoapifyItem[] };
        const item = data.results?.[0];
        if (item) {
          const district = item.suburb || item.district || item.city || "";
          const label = item.formatted || [item.street, district].filter(Boolean).join(", ");
          return {
            label: label || `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
            district,
          };
        }
      }
    } catch {
      // Fallback to OSM
    }
  }

  // OpenStreetMap Nominatim reverse geocode (no forbidden User-Agent header in browser CORS)
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=${locale}`,
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const district = addr.suburb || addr.neighbourhood || addr.quarter || addr.city || "";
      const parts = [
        addr.road,
        district,
        addr.city || (locale === "ar" ? "الرياض" : "Riyadh"),
      ].filter(Boolean);
      const label = parts.length > 0 ? parts.join(", ") : (data.display_name?.split(",").slice(0, 3).join(", ") || `${lat.toFixed(5)}, ${lng.toFixed(5)}`);
      return { label, district };
    }
  } catch {
    // Network offline / fallback
  }

  return {
    label:
      locale === "ar"
        ? `الموقع المحدد (${lat.toFixed(4)}, ${lng.toFixed(4)})`
        : `Selected Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
    district: "",
  };
}

/**
 * Search autocomplete query for addresses and landmarks in Riyadh/Saudi Arabia
 */
async function searchAddresses(query: string, locale: string): Promise<Suggestion[]> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;

  if (geoapifyKey) {
    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(trimmed)}&filter=countrycode:sa&bias=proximity:46.6753,24.7136&lang=${locale}&format=json&apiKey=${geoapifyKey}`,
      );
      if (res.ok) {
        const data = (await res.json()) as { results?: GeoapifyItem[] };
        if (Array.isArray(data.results)) {
          return data.results.slice(0, 5).map((r) => ({
            label: r.formatted || r.address_line1 || trimmed,
            district: r.suburb || r.district || r.city || "",
            lat: r.lat,
            lng: r.lon,
          }));
        }
      }
    } catch {
      // Fall through to Photon
    }
  }

  // Photon (Komoot / OSM search biased to Riyadh coordinates)
  try {
    const res = await fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(trimmed)}&lat=24.7136&lon=46.6753&limit=5`,
    );
    if (res.ok) {
      const data = (await res.json()) as { features?: PhotonFeature[] };
      if (Array.isArray(data.features)) {
        return data.features.map((f) => {
          const p = f.properties || {};
          const district = p.district || p.suburb || p.city || "";
          const name = p.name || p.street || trimmed;
          const fullLabel = [name, district, p.city].filter(Boolean).join(", ");
          return {
            label: fullLabel,
            district,
            lat: f.geometry.coordinates[1],
            lng: f.geometry.coordinates[0],
          };
        });
      }
    }
  } catch {
    // Network offline
  }

  return [];
}

function getCurrentPositionOnce(options: PositionOptions): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });
}

export function MapPicker({
  initial,
  onChoose,
}: {
  initial: LatLng;
  onChoose: (place: MapPlace) => void;
}) {
  const t = useTranslations("Home");
  const locale = useAppLocale();
  const isAr = locale === "ar";

  const canvasRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markerRef = useRef<MapLibreMarker | null>(null);
  const initialRef = useRef<LatLng>(initial);
  const hasInteractedRef = useRef(false);
  const geocodeSeqRef = useRef(0);

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [currentCoords, setCurrentCoords] = useState<LatLng>(initial);
  const [draft, setDraft] = useState<MapPlace | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [resolving, setResolving] = useState(false);
  const [locating, setLocating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const updateLocation = useCallback(
    async (pos: LatLng) => {
      const seq = ++geocodeSeqRef.current;
      setCurrentCoords(pos);
      setResolving(true);
      const geocoded = await reverseGeocode(pos.lat, pos.lng, locale);
      if (seq !== geocodeSeqRef.current) return;
      setDraft({
        lat: pos.lat,
        lng: pos.lng,
        label: geocoded.label,
        district: geocoded.district,
      });
      setResolving(false);
    },
    [locale],
  );

  // Close search dropdown when clicking outside
  useEffect(() => {
    if (!showSuggestions) return;
    function onPointerDown(event: MouseEvent) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [showSuggestions]);

  // Initialize MapLibre GL map once on mount
  useEffect(() => {
    if (!canvasRef.current || mapRef.current) return;

    let alive = true;
    let localMap: MapLibreMap | null = null;
    let cleanupResilience: (() => void) | null = null;
    const mountPoint = initialRef.current;

    async function setupMap() {
      try {
        const maplibregl = await loadMapLibre();
        if (!alive || !canvasRef.current) return;

        if (!isWebGLSupported()) {
          setStatus("failed");
          void updateLocation(mountPoint);
          return;
        }

        // Guard against leftover DOM nodes under React StrictMode / fast remounts
        canvasRef.current.innerHTML = "";

        const map = new maplibregl.Map({
          container: canvasRef.current,
          style: MAP_STYLE_PRIMARY,
          center: [mountPoint.lng, mountPoint.lat],
          zoom: 14.5,
          pitch: 20,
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

        map.addControl(
          new maplibregl.NavigationControl({
            showCompass: false,
            visualizePitch: false,
          }),
          "top-right",
        );

        // Apply offset on inner node so MapLibre's marker transform positioning remains exact
        const markerEl = document.createElement("div");
        markerEl.className = "cursor-grab active:cursor-grabbing";
        markerEl.innerHTML = `
          <div class="relative -translate-y-1 flex flex-col items-center group">
            <div class="size-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-500 border-2 border-white shadow-2xl flex items-center justify-center text-lg transform transition group-hover:scale-110">
              📍
            </div>
            <div class="w-2.5 h-1.5 bg-black/40 rounded-full blur-[1.5px] mt-0.5"></div>
          </div>
        `;

        const marker = new maplibregl.Marker({
          element: markerEl,
          draggable: true,
          anchor: "bottom",
        })
          .setLngLat([mountPoint.lng, mountPoint.lat])
          .addTo(map);

        markerRef.current = marker;

        marker.on("dragend", () => {
          hasInteractedRef.current = true;
          const lngLat = marker.getLngLat();
          void updateLocation({ lat: lngLat.lat, lng: lngLat.lng });
        });

        map.on("click", (e) => {
          hasInteractedRef.current = true;
          const pos = { lat: e.lngLat.lat, lng: e.lngLat.lng };
          marker.setLngLat([pos.lng, pos.lat]);
          void updateLocation(pos);
        });

        cleanupResilience = attachMapResilience(map, {
          isAlive: () => alive,
          onReady: () => {
            setStatus("ready");
            map.resize();
            if (!hasInteractedRef.current) {
              void updateLocation(initialRef.current);
            }
          },
          onFailed: () => {
            setStatus("failed");
            if (!hasInteractedRef.current) {
              void updateLocation(initialRef.current);
            }
          },
          timeoutMs: 6000,
        });
      } catch (err) {
        console.warn("MapPicker init failed:", err);
        if (alive) {
          setStatus("failed");
          void updateLocation(mountPoint);
        }
      }
    }

    void setupMap();

    return () => {
      alive = false;
      cleanupResilience?.();
      markerRef.current = null;
      const target = mapRef.current ?? localMap;
      if (target) {
        target.remove();
        if (mapRef.current === target) mapRef.current = null;
      }
    };
  }, [updateLocation]);

  // Handle location shift to specific coordinates
  const moveTo = useCallback(
    async (position: LatLng, labelOverride?: string, districtOverride?: string) => {
      setCurrentCoords(position);
      if (mapRef.current) {
        mapRef.current.flyTo({
          center: [position.lng, position.lat],
          zoom: 15,
          duration: 900,
        });
      }
      if (markerRef.current) {
        markerRef.current.setLngLat([position.lng, position.lat]);
      }

      if (labelOverride) {
        geocodeSeqRef.current++;
        setResolving(false);
        setDraft({
          lat: position.lat,
          lng: position.lng,
          label: labelOverride,
          district: districtOverride || "",
        });
      } else {
        await updateLocation(position);
      }
    },
    [updateLocation],
  );

  // Sync updated saved location after hydration without destroying the map instance
  useEffect(() => {
    if (hasInteractedRef.current) return;
    const latDiff = Math.abs(initial.lat - initialRef.current.lat);
    const lngDiff = Math.abs(initial.lng - initialRef.current.lng);
    if (latDiff > 0.0001 || lngDiff > 0.0001) {
      initialRef.current = initial;
      void moveTo(initial);
    }
  }, [initial.lat, initial.lng, initial, moveTo]);

  // Handle address search query
  async function performSearch(queryText: string) {
    if (!queryText.trim()) return;
    setSearching(true);
    setNotice(null);
    const results = await searchAddresses(queryText, locale);
    setSearching(false);

    if (results.length === 0) {
      setNotice(t("mapNotFound"));
      setSuggestions([]);
    } else {
      setSuggestions(results);
      setShowSuggestions(true);
    }
  }

  // Locate User GPS with standard-accuracy Wi-Fi fallback if high-accuracy times out
  async function locate() {
    if (locating) return;
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setNotice(t("mapDenied"));
      return;
    }

    setLocating(true);
    setNotice(t("mapLocating"));

    try {
      let pos: GeolocationPosition;
      try {
        pos = await getCurrentPositionOnce({
          enableHighAccuracy: true,
          timeout: 8000,
          maximumAge: 30000,
        });
      } catch (err) {
        const geoErr = err as GeolocationPositionError;
        if (geoErr?.code === 1) throw geoErr;
        pos = await getCurrentPositionOnce({
          enableHighAccuracy: false,
          timeout: 8000,
          maximumAge: 60000,
        });
      }

      hasInteractedRef.current = true;
      setNotice(null);
      await moveTo({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });
    } catch {
      setNotice(t("mapDenied"));
    } finally {
      setLocating(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* 1. Address Search Bar with Autocomplete Dropdown */}
      <div ref={searchBoxRef} className="relative z-30">
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void performSearch(query);
          }}
        >
          <div className="relative flex-1">
            <span className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              🔍
            </span>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim().length >= 2) {
                  void searchAddresses(e.target.value, locale).then((res) => {
                    setSuggestions(res);
                    setShowSuggestions(res.length > 0);
                  });
                } else {
                  setSuggestions([]);
                  setShowSuggestions(false);
                }
              }}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              placeholder={isAr ? "ابحث عن شارع، حي، أو معلم في الرياض" : "Search street, district, or landmark in Riyadh"}
              className="h-11 w-full rounded-2xl border border-slate-200 bg-white ps-9 pe-8 text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 shadow-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSuggestions([]);
                  setShowSuggestions(false);
                }}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={searching}
            className="h-11 px-4 rounded-2xl bg-rose-500 hover:bg-rose-600 active:scale-95 text-white text-sm font-bold shadow-md shadow-rose-500/20 transition shrink-0 flex items-center justify-center gap-1.5"
          >
            {searching ? (
              <span className="size-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            ) : (
              <span>{t("mapFind")}</span>
            )}
          </button>
        </form>

        {/* Live Search Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-12 inset-x-0 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden divide-y divide-slate-100 z-50">
            {suggestions.map((s, idx) => (
              <button
                key={`${s.lat}-${s.lng}-${idx}`}
                type="button"
                className="w-full px-4 py-2.5 text-start hover:bg-rose-50/60 transition flex items-center gap-3 text-xs"
                onClick={() => {
                  hasInteractedRef.current = true;
                  setShowSuggestions(false);
                  setQuery(s.label);
                  void moveTo({ lat: s.lat, lng: s.lng }, s.label, s.district);
                }}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-600 text-xs">
                  📍
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-800 truncate">{s.label}</p>
                  {s.district && <p className="text-[10px] text-slate-400">{s.district}</p>}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. Fast District Pills & Current GPS Shortcut */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => void locate()}
          disabled={locating}
          className="h-8 px-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 active:scale-95 disabled:opacity-70 text-xs font-bold shadow-sm transition flex items-center gap-1.5"
        >
          {locating ? (
            <span className="size-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <span>🎯</span>
          )}
          <span>{t("mapMine")}</span>
        </button>
        {SERVICE_LOCATIONS.map((loc) => (
          <button
            key={loc.id}
            type="button"
            className="h-8 px-3 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-rose-400 hover:text-rose-600 active:scale-95 text-xs font-semibold shadow-xs transition"
            onClick={() => {
              hasInteractedRef.current = true;
              void moveTo(
                { lat: loc.lat, lng: loc.lng },
                textOf(loc.name, locale),
                textOf(loc.district, locale),
              );
            }}
          >
            {textOf(loc.district, locale)}
          </button>
        ))}
      </div>

      {/* 3. Interactive Map Canvas */}
      <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-inner">
        <div ref={canvasRef} className="h-full w-full" />

        {/* Loading Overlay */}
        {status === "loading" && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-xs text-slate-700">
            <span className="size-6 rounded-full border-2 border-rose-500 border-t-transparent animate-spin" />
            <p className="mt-2 text-xs font-bold text-slate-600">{t("mapLoading")}</p>
          </div>
        )}

        {/* Fallback View if WebGL or map tiles cannot initialize */}
        {status === "failed" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 p-6 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-rose-100 text-2xl">
              📍
            </span>
            <p className="text-sm font-bold text-slate-800">{t("mapFailed")}</p>
            <p className="max-w-xs text-xs text-slate-500">{t("locationHelp")}</p>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-slate-600">
              {currentCoords.lat.toFixed(5)}° N, {currentCoords.lng.toFixed(5)}° E
            </span>
          </div>
        )}

        {/* Drag Hint Tooltip */}
        {status === "ready" && (
          <div className="absolute top-2.5 start-2.5 bg-slate-900/85 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-full shadow pointer-events-none flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-rose-400 animate-pulse" />
            <span>{isAr ? "اسحب الدبوس لتحديد مكانك بدقة" : "Drag the pin or tap anywhere on the map"}</span>
          </div>
        )}
      </div>

      {notice && (
        <p className="text-xs font-medium text-amber-600 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
          {notice}
        </p>
      )}

      {/* 4. Selected Location Summary Card */}
      {draft && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 text-lg border border-rose-100">
              📍
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-black text-slate-900 text-sm truncate">
                  {draft.district || (isAr ? "الرياض" : "Riyadh")}
                </span>
                {resolving && (
                  <span className="size-3 rounded-full border border-rose-500 border-t-transparent animate-spin shrink-0" />
                )}
              </div>
              <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">{draft.label}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-1">
                {currentCoords.lat.toFixed(5)}° N, {currentCoords.lng.toFixed(5)}° E
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 5. Confirm Delivery Address CTA Button */}
      <button
        type="button"
        disabled={!draft || resolving}
        className="h-12 w-full rounded-2xl bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 active:scale-[0.99] text-white text-sm font-bold shadow-lg shadow-rose-500/25 transition disabled:opacity-50 flex items-center justify-center gap-2"
        onClick={() => {
          if (draft) onChoose(draft);
        }}
      >
        <span>✓</span>
        <span>{t("mapUse")}</span>
      </button>
    </div>
  );
}
