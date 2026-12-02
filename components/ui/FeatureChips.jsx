import { Sparkles, CheckCircle2 } from "lucide-react";

const ICON_MAP = {
  sparkles: Sparkles,
  check: CheckCircle2,
};

export default function FeatureChips({
  title,
  items = [],
  icon = "sparkles",
  className = "",
}) {
  if (!items.length) return null;

  const Icon =
    typeof icon === "function" ? icon : icon ? ICON_MAP[icon] || Sparkles : null;

  return (
    <div className={className}>
      {title && (
        <h3 className="font-serif text-2xl text-charcoal mb-4">{title}</h3>
      )}

      <div className="flex flex-wrap gap-2.5">
        {items.map((item, idx) => {
          const label = typeof item === "object" ? item.label : item;
          const key = typeof item === "object" ? item.id || label : `${label}-${idx}`;

          return (
            <span
              key={key}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sand/70 text-charcoal text-xs sm:text-sm font-medium"
            >
              {Icon && <Icon className="w-3.5 h-3.5 text-charcoal shrink-0" />}
              <span>{label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
