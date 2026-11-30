import type { CategoryId } from "@/lib/types";
import type { ReactNode } from "react";

function Glyph({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className ?? "size-6"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function MicIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <rect x="9" y="3.5" width="6" height="10" rx="3" />
      <path d="M7 11a5 5 0 0 0 10 0" />
      <path d="M12 16v3.5M9 19.5h6" />
    </Glyph>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="11" cy="11" r="6" />
      <path d="M16 16.5 20 20.5" />
    </Glyph>
  );
}

export function CartIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M6 7h12l-1 11H7L6 7Z" />
      <path d="M9 7V6a3 3 0 0 1 6 0v1" />
    </Glyph>
  );
}

export function BellIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </Glyph>
  );
}

export function PinIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </Glyph>
  );
}

export function UserIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5.5 19.5c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5" />
    </Glyph>
  );
}

export function HomeIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M4 11.5 12 5l8 6.5" />
      <path d="M7 10.5V19h10v-8.5" />
    </Glyph>
  );
}

export function BagIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M6.5 8h11l-.8 11h-9.4L6.5 8Z" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" />
    </Glyph>
  );
}

export function HelpIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.2 2.4c-.7.3-1.2.9-1.2 1.6V14" />
      <path d="M12 17h.01" />
    </Glyph>
  );
}

export function StarIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="m12 4 1.8 4.2L18.4 9l-3.3 2.9.9 4.6L12 14.8 7.9 16.5l.9-4.6L5.6 9l4.6-.8L12 4Z" />
    </Glyph>
  );
}

export function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="m6 9 6 6 6-6" />
    </Glyph>
  );
}

export function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="m9 18 6-6-6-6" />
    </Glyph>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M20 6 9 17l-5-5" />
    </Glyph>
  );
}

export function PlusIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 5v14M5 12h14" />
    </Glyph>
  );
}

export function MinusIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M5 12h14" />
    </Glyph>
  );
}

export function ClockIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </Glyph>
  );
}

export function LightningIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
    </Glyph>
  );
}

export function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </Glyph>
  );
}

export function SparklesIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="m12 3 1.9 4.8L18.7 9.7l-4.8 1.9L12 16.4l-1.9-4.8L5.3 9.7l4.8-1.9L12 3Z" />
      <path d="M19 16l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" />
    </Glyph>
  );
}

export function LeafIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M11 20A7 7 0 0 1 4 13C4 7 9 3 19 3c1 10-3 15-9 17Z" />
      <path d="M11 20c0-4 2-7 6-10" />
    </Glyph>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </Glyph>
  );
}

export function CloseIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M18 6 6 18M6 6l12 12" />
    </Glyph>
  );
}

export function EyeIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </Glyph>
  );
}

export function FlameIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M8.5 14.5A3.5 3.5 0 0 0 12 18a3.5 3.5 0 0 0 3.5-3.5c0-2-1.5-3.5-2-5-.5 1.5-1 2-2 2-1 0-1.5-.5-1.5-1.5 0-2 2-3.5 2-6C9.5 5 7 8 7 11a3.5 3.5 0 0 0 1.5 3.5Z" />
    </Glyph>
  );
}

export function FilterIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </Glyph>
  );
}

const CATEGORY_PATHS: Record<CategoryId, ReactNode> = {
  school: (
    <>
      <path d="M4 8.5 12 5l8 3.5L12 12 4 8.5Z" />
      <path d="M8 10.5v4.2c0 .8 1.8 2.3 4 2.3s4-1.5 4-2.3v-4.2" />
    </>
  ),
  home: (
    <>
      <path d="M4 11.5 12 5l8 6.5" />
      <path d="M7 10.5V19h10v-8.5" />
    </>
  ),
  tech: (
    <>
      <rect x="8" y="3.5" width="8" height="17" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  car: (
    <>
      <path d="M4 14h16l-1.2-4.2a2 2 0 0 0-1.9-1.3H7.1a2 2 0 0 0-1.9 1.3L4 14Z" />
      <path d="M6 14v2.5M18 14v2.5" />
      <circle cx="7.5" cy="16.5" r="1.2" />
      <circle cx="16.5" cy="16.5" r="1.2" />
    </>
  ),
  gifts: (
    <>
      <rect x="4" y="10" width="16" height="9" rx="1.5" />
      <path d="M4 13.5h16M12 10v9" />
      <path d="M12 10c-2 0-3.2-2.2-2-3.2S12 8 12 10c0-2 1.2-3.4 2.4-2.2S14 10 12 10Z" />
    </>
  ),
  party: (
    <>
      <path d="M12 14c2.8 0 4-2.2 4-4.2C16 6.5 13.5 4 12 4S8 6.5 8 9.8C8 11.8 9.2 14 12 14Z" />
      <path d="M12 14c.4 2.2-.2 4.2-1.5 6" />
    </>
  ),
  pets: (
    <>
      <circle cx="7" cy="8" r="1.6" />
      <circle cx="12" cy="6.5" r="1.6" />
      <circle cx="17" cy="8" r="1.6" />
      <path d="M8.2 14.5c.8-2 2.2-3 3.8-3s3 .9 3.8 3c.6 1.6-.4 3.5-3.8 3.5s-4.4-1.9-3.8-3.5Z" />
    </>
  ),
  stationery: (
    <>
      <path d="M14.5 5.5 18.5 9.5 9 19l-4.5 1 1-4.5 9-10Z" />
      <path d="M13 7 17 11" />
    </>
  ),
  groceries: (<><path d="M5 8h14l-1 11H6L5 8Z" /><path d="M8 8a4 4 0 0 1 8 0M9 12h6" /></>),
  pharmacy: (<><path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5V4Z" /></>),
  beauty: (<><path d="M9 3h6v4H9zM7 7h10v13H7z" /><path d="M10 11h4" /></>),
  cleaning: (<><path d="M8 5h8l2 4v11H6V9l2-4Z" /><path d="M9 12h6M10 5V3h4" /></>),
  baby: (<><circle cx="12" cy="12" r="7" /><path d="M9 11h.01M15 11h.01M9.5 15c1.5 1.2 3.5 1.2 5 0M12 5c0-1.5 1-2.5 2.5-2.5" /></>),
  sports: (<><circle cx="12" cy="12" r="8" /><path d="M7 6.5c3 2 7 2 10 0M7 17.5c3-2 7-2 10 0M4 12h16" /></>),
  kitchen: (<><path d="M7 3v7M4 3v4c0 2 1.3 3 3 3s3-1 3-3V3M7 10v11M16 3v18M16 3c3 2 4 5 4 8h-4" /></>),
  travel: (<><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7" /><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7v13M15 7v13" /></>),
  bakery: (<><path d="M7 20c-2-4-1-9 2-12 2-2 4-3 6-2 3 2 3 7 1 10-2 3-5 5-9 4Z" /><path d="m8 16 7-7M10 12l-2-1M13 9l-1-2M12 15l2 1" /></>),
  beverages: (<><path d="M7 4h10l-1 16H8L7 4Z" /><path d="M9 8h7M14 4l3-2" /></>),
  snacks: (<><path d="M7 4h10l2 16H5L7 4Z" /><path d="M8 9c2 1 6 1 8 0M9 14h6" /></>),
  fashion: (<><path d="M9 5 5 7l2 5 2-1v9h6v-9l2 1 2-5-4-2c-.5 1-1.5 2-3 2S9.5 6 9 5Z" /></>),
  books: (<><path d="M4 5.5C7 4 10 5 12 7v13c-2-2-5-3-8-1.5v-13ZM20 5.5C17 4 14 5 12 7v13c2-2 5-3 8-1.5v-13Z" /></>),
  gardening: (<><path d="M12 20v-8M12 14c-4 0-6-2-6-6 4 0 6 2 6 6ZM12 11c4 0 6-2 6-6-4 0-6 2-6 6Z" /></>),
  tools: (<><path d="m5 19 8-8M14 10l4-4M12 5l7 7M5 16l3 3" /><circle cx="6" cy="18" r="2" /></>),
  office: (<><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M9 7V4h6v3M4 12h16M10 12v2h4v-2" /></>),
  gaming: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="5" />
      <path d="M7 12h4M9 10v4" />
      <circle cx="15.5" cy="10.5" r="1" fill="currentColor" />
      <circle cx="17.5" cy="12.5" r="1" fill="currentColor" />
    </>
  ),
  coffee: (
    <>
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M4 8h14v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
      <path d="M6 3v2M10 3v2M14 3v2" />
    </>
  ),
  wellness: (
    <>
      <path d="M12 3a9 9 0 0 0-9 9c0 5 4 9 9 9s9-4 9-9a9 9 0 0 0-9-9Z" />
      <path d="M12 7c-2 2-3 4-3 6a3 3 0 0 0 6 0c0-2-1-4-3-6Z" />
    </>
  ),
  outdoors: (
    <>
      <path d="m3 19 6.5-11 4.5 7.5L16 12l5 7H3Z" />
      <circle cx="18" cy="7" r="2" />
    </>
  ),
  "smart-home": (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9v11h14V9" />
      <path d="M9 15a3 3 0 0 1 6 0" />
      <circle cx="12" cy="15" r="1" fill="currentColor" />
    </>
  ),
  art: (
    <>
      <path d="M12 3C6.5 3 2 7.5 2 13c0 3 2.5 5 5 5 1.5 0 2-.8 3-1 1-.2 1.5.5 2 1.5.6 1.3 1.8 2.5 4 2.5 4.5 0 8-3.5 8-8 0-5.5-5.4-10-12-10Z" />
      <circle cx="7.5" cy="10.5" r="1.5" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1.5" fill="currentColor" />
      <circle cx="16.5" cy="9.5" r="1.5" fill="currentColor" />
    </>
  ),
  perfume: (
    <>
      <rect x="6" y="9" width="12" height="12" rx="3" />
      <path d="M10 9V5h4v4" />
      <path d="M9 3h6" />
      <circle cx="12" cy="15" r="2" />
    </>
  ),
  watches: (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M12 10v2.5l1.5 1.5" />
      <path d="M9 6V2h6v4M9 18v4h6v-4" />
    </>
  ),
  audio: (
    <>
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </>
  ),
  sweets: (
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M8.5 8.5 4 4M15.5 15.5 20 20M15.5 8.5 20 4M8.5 15.5 4 20" />
    </>
  ),
  supplements: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="4" />
      <path d="M5 12h14" />
      <path d="M12 8v8" />
    </>
  ),
  boardgames: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" />
      <circle cx="7" cy="7" r="1" fill="currentColor" />
      <circle cx="15.5" cy="15.5" r="0.8" fill="currentColor" />
      <circle cx="18.5" cy="18.5" r="0.8" fill="currentColor" />
    </>
  ),
  eyewear: (
    <>
      <circle cx="6" cy="12" r="3.5" />
      <circle cx="18" cy="12" r="3.5" />
      <path d="M9.5 12h5" />
      <path d="M2.5 12 2 8M21.5 12 22 8" />
    </>
  ),
  footwear: (
    <>
      <path d="M3 17h18l-1.5-5.5a4 4 0 0 0-3.8-2.5H10L6.5 13 3 17Z" />
      <path d="M3 17v2h18v-2" />
    </>
  ),
  hospitality: (
    <>
      <path d="M6 18h12l-2-10H8L6 18Z" />
      <path d="M10 8V5a2 2 0 0 1 4 0v3" />
      <path d="M6 13h-3a1 1 0 0 1-1-1V9l3 2" />
    </>
  ),
  "mobile-accessories": (
    <>
      <rect x="6" y="2" width="12" height="20" rx="3" />
      <circle cx="12" cy="11" r="3.5" />
      <path d="M11 18h2" />
    </>
  ),
};

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  return <Glyph className={className}>{CATEGORY_PATHS[id]}</Glyph>;
}

export const CATEGORY_COLOR: Record<CategoryId, string> = {
  school: "#1d4e89",
  home: "#6f4518",
  tech: "#0f6e56",
  car: "#3d4a40",
  gifts: "#9a3e4a",
  party: "#a16207",
  pets: "#6941a0",
  stationery: "#1f6f8b",
  groceries: "#3f8f5b",
  pharmacy: "#d84b62",
  beauty: "#b452a0",
  cleaning: "#27899a",
  baby: "#e26d9f",
  sports: "#ea6b2d",
  kitchen: "#7b5a3c",
  travel: "#3478a5",
  bakery: "#b96f36",
  beverages: "#2678a8",
  snacks: "#d4831f",
  fashion: "#a84773",
  books: "#5366a6",
  gardening: "#43865a",
  tools: "#59636e",
  office: "#7255a5",
  gaming: "#7c3aed",
  coffee: "#854d0e",
  wellness: "#059669",
  outdoors: "#c2410c",
  "smart-home": "#0284c7",
  art: "#db2777",
  perfume: "#9333ea",
  watches: "#b45309",
  audio: "#2563eb",
  sweets: "#be185d",
  supplements: "#16a34a",
  boardgames: "#e11d48",
  eyewear: "#0891b2",
  footwear: "#d97706",
  hospitality: "#a16207",
  "mobile-accessories": "#4f46e5",
};

export function CategoryMark({
  id,
  className,
  iconClassName,
}: {
  id: CategoryId;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center text-white ${className ?? "size-14 rounded-2xl"}`}
      style={{ background: CATEGORY_COLOR[id] }}
    >
      <CategoryIcon id={id} className={iconClassName} />
    </span>
  );
}

export function MenuIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Glyph>
  );
}

export function HeartIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 20.5s-7-4.4-9-8.8C1.4 8.2 3.8 4.5 7.4 4.5c2 0 3.6 1 4.6 2.5 1-1.5 2.6-2.5 4.6-2.5 3.6 0 6 3.7 4.4 7.2-2 4.4-9 8.8-9 8.8Z" />
    </Glyph>
  );
}

export function StoreIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M3 9l1.5-4.5h15L21 9" />
      <path d="M4 9v10h16V9" />
      <path d="M3 9c0 1.4 1.3 2.5 3 2.5S9 10.4 9 9c0 1.4 1.3 2.5 3 2.5s3-1.1 3-2.5c0 1.4 1.3 2.5 3 2.5s3-1.1 3-2.5" />
    </Glyph>
  );
}

export function GridIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    </Glyph>
  );
}

export function TrashIcon({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
    </Glyph>
  );
}
