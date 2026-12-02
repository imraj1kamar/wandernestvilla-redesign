import { BedDouble, Users, Car, Clock, MapPin, Sparkles } from "lucide-react";

const ICON_MAP = {
  bed: BedDouble,
  users: Users,
  car: Car,
  clock: Clock,
  mapPin: MapPin,
  sparkles: Sparkles,
};

export default function SpecsStrip({
  items = [],
  columnsClass = "grid-cols-2 sm:grid-cols-4",
  className = "",
}) {
  if (!items.length) return null;

  return (
    <div
      className={`card-surface p-6 grid ${columnsClass} gap-4 ${className}`.trim()}
    >
      {items.map((item, idx) => {
        const Icon =
          typeof item.icon === "function"
            ? item.icon
            : ICON_MAP[item.icon] || BedDouble;

        return (
          <div
            key={item.id || `${item.label}-${idx}`}
            className="flex items-center gap-3"
          >
            <Icon className="w-5 h-5 text-charcoal shrink-0" />
            <div>
              <p className="text-xs text-olive">{item.label}</p>
              <p className="text-sm font-semibold text-charcoal">{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
