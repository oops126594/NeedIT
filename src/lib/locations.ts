import type { LocalizedText } from "@/lib/types";

export const SERVICE_LOCATIONS = [
  {
    id: "jeddah-hamra",
    name: { en: "Al Hamra, Jeddah", ar: "الحمراء، جدة" },
    district: { en: "Al Hamra, Jeddah", ar: "الحمراء، جدة" },
    lat: 21.5169,
    lng: 39.167,
  },
  {
    id: "jeddah-rawdah",
    name: { en: "Al Rawdah, Jeddah", ar: "الروضة، جدة" },
    district: { en: "Al Rawdah, Jeddah", ar: "الروضة، جدة" },
    lat: 21.5612,
    lng: 39.152,
  },
  {
    id: "olaya",
    name: { en: "Al Olaya, Saudi Arabia", ar: "العليا، السعودية" },
    district: { en: "Al Olaya", ar: "العليا" },
    lat: 24.711,
    lng: 46.674,
  },
  {
    id: "malaz",
    name: { en: "Al Malaz, Saudi Arabia", ar: "الملز، السعودية" },
    district: { en: "Al Malaz", ar: "الملز" },
    lat: 24.662,
    lng: 46.726,
  },
  {
    id: "nakheel",
    name: { en: "Al Nakheel, Saudi Arabia", ar: "النخيل، السعودية" },
    district: { en: "Al Nakheel", ar: "النخيل" },
    lat: 24.769,
    lng: 46.648,
  },
] as const satisfies readonly {
  id: string;
  name: LocalizedText;
  district: LocalizedText;
  lat: number;
  lng: number;
}[];

export type MapPlace = {
  lat: number;
  lng: number;
  label: string;
  district: string;
};

export type LocationId = (typeof SERVICE_LOCATIONS)[number]["id"];

export function isLocationId(value: string): value is LocationId {
  return SERVICE_LOCATIONS.some((location) => location.id === value);
}

export function getLocation(id: string) {
  return SERVICE_LOCATIONS.find((location) => location.id === id) ?? SERVICE_LOCATIONS[0];
}
