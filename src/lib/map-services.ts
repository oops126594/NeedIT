import type { LatLng } from "@/lib/geo";

export type Suggestion = {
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
 * Uses optional Geoapify, then Photon (OpenStreetMap data); coordinates remain available offline.
 */
export async function reverseGeocode(
  lat: number,
  lng: number,
  locale: string,
): Promise<{ label: string; district: string }> {
  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;

  if (geoapifyKey) {
    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lng}&lang=${locale}&format=json&apiKey=${geoapifyKey}`,
        { signal: AbortSignal.timeout(6000) },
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

  // Photon reverse lookup uses OSM data without an API key.
  try {
    const res = await fetch(
      `https://photon.komoot.io/reverse?lat=${lat}&lon=${lng}&limit=1`,
      { signal: AbortSignal.timeout(6000) },
    );
    if (res.ok) {
      const data = (await res.json()) as { features?: PhotonFeature[] };
      const p = data.features?.[0]?.properties;
      if (p) {
        const district = p.district || p.suburb || p.city || "";
        const label = [...new Set([p.name || p.street, district, p.city].filter(Boolean))].join(", ");
        if (label) return { label, district };
      }
    }
  } catch {
    // Keep coordinate selection available when address services are unavailable.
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
 * Search autocomplete query for addresses and landmarks all over Saudi Arabia
 */
export async function searchAddresses(query: string, locale: string): Promise<Suggestion[]> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;

  if (geoapifyKey) {
    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(trimmed)}&filter=countrycode:sa&lang=${locale}&format=json&apiKey=${geoapifyKey}`,
        { signal: AbortSignal.timeout(6000) },
      );
      if (res.ok) {
        const data = (await res.json()) as { results?: GeoapifyItem[] };
        if (Array.isArray(data.results) && data.results.length > 0) {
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

  // Photon (Komoot / OSM search across Saudi Arabia without single-city lock)
  try {
    const queryWithCountry = /saudi|jeddah|riyadh|makkah|madinah|dammam|khobar|السعودية|جدة|الرياض/i.test(trimmed)
      ? trimmed
      : `${trimmed}, Saudi Arabia`;
    const res = await fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(queryWithCountry)}&limit=5`,
      { signal: AbortSignal.timeout(6000) },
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

export type RouteInfo = {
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
export async function fetchRoadRoute(start: LatLng, end: LatLng): Promise<RouteInfo> {
  const geoapifyKey = process.env.NEXT_PUBLIC_GEOAPIFY_KEY;

  if (geoapifyKey) {
    try {
      const res = await fetch(
        `https://api.geoapify.com/v1/routing?waypoints=${start.lat},${start.lng}|${end.lat},${end.lng}&mode=drive&apiKey=${geoapifyKey}`,
        { signal: AbortSignal.timeout(6000) },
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
      { signal: AbortSignal.timeout(6000) },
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

