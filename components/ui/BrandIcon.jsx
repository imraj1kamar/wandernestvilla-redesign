import {
  House,
  ConciergeBell,
  Utensils,
  Droplet,
  CalendarCheck,
  KeyRound,
  PawPrint,
} from "lucide-react";

const CUSTOM_ICONS = {
  "infinity-pool": (className) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 14V6a2 2 0 0 1 2-2h1" />
      <path d="M14 14V6a2 2 0 0 1 2-2h1" />
      <path d="M7 8h7" />
      <path d="M7 11.5h7" />
      <path d="M3 16.5c2 0 2.5-1.5 4.5-1.5s2.5 1.5 4.5 1.5 2.5-1.5 4.5-1.5 2.5 1.5 4.5 1.5" />
      <path d="M3 20c2 0 2.5-1.5 4.5-1.5s2.5 1.5 4.5 1.5 2.5-1.5 4.5-1.5 2.5 1.5 4.5 1.5" />
    </svg>
  ),
  "ocean-view": (className) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.5 13a4.5 4.5 0 0 1 9 0" />
      <path d="M12 4.5V6" />
      <path d="M5.6 7.1l1.1 1.1" />
      <path d="M18.4 7.1l-1.1 1.1" />
      <path d="M3 13h18" />
      <path d="M4 16.5c2 0 2.5-1 4-1s2 1 4 1 2.5-1 4-1 2 1 4 1" />
      <path d="M5 20c2 0 2.5-1 3.5-1s2 1 3.5 1 2.5-1 3.5-1 2 1 3.5 1" />
    </svg>
  ),
};

const LUCIDE_ICON_MAP = {
  "private-villa": House,
  concierge: ConciergeBell,
  "fine-dining": Utensils,
  "spa-wellness": Droplet,
  "instant-reserve": CalendarCheck,
  "keyless-entry": KeyRound,
  "pet-friendly": PawPrint,
};

/**
 * Renders an official minimalist icon (24x24 grid, 1.5px uniform stroke, currentColor).
 */
export default function BrandIcon({
  name = "private-villa",
  className = "",
  surface = "auto",
}) {
  const surfaceClass =
    surface === "light"
      ? "icon-surface-light"
      : surface === "dark"
      ? "icon-surface-dark"
      : surface === "accent"
      ? "icon-surface-accent"
      : "";

  const mergedClassName = ["icon-minimal", surfaceClass, className]
    .filter(Boolean)
    .join(" ");

  if (CUSTOM_ICONS[name]) {
    return CUSTOM_ICONS[name](mergedClassName);
  }

  const Icon = LUCIDE_ICON_MAP[name] || House;
  return (
    <Icon aria-hidden="true" strokeWidth={1.5} className={mergedClassName} />
  );
}
