import { CheckCircle2, ShieldCheck, Info, Clock } from "lucide-react";

const ICON_MAP = {
  check: CheckCircle2,
  shield: ShieldCheck,
  info: Info,
  clock: Clock,
};

export default function ChecklistGrid({
  title,
  items = [],
  icon = "check",
  columnsClass = "grid-cols-1 sm:grid-cols-2",
  className = "",
}) {
  if (!items.length) return null;

  const Icon =
    typeof icon === "function" ? icon : ICON_MAP[icon] || CheckCircle2;

  return (
    <div className={className}>
      {title && (
        <h3 className="font-serif text-2xl text-charcoal mb-4">{title}</h3>
      )}

      <div className={`grid ${columnsClass} gap-3.5`}>
        {items.map((item, idx) => {
          const label = typeof item === "object" ? item.label : item;
          const key = typeof item === "object" ? item.id || label : `${label}-${idx}`;

          return (
            <div
              key={key}
              className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-sand text-sm text-charcoal"
            >
              <Icon className="w-4 h-4 text-charcoal shrink-0" />
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
