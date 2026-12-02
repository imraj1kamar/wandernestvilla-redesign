"use client";

import { Minus, Plus } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";
import { DateInput } from "@/components/ui/FormFields";
import useClientToday from "@/hooks/useClientToday";

export function formatShortDate(isoDate) {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function formatDateRangeSummary(
  checkIn,
  checkOut,
  emptyLabel = "Check-in & Check-out"
) {
  if (checkIn && checkOut) {
    return `${formatShortDate(checkIn)} – ${formatShortDate(checkOut)}`;
  }
  if (checkIn) {
    return `${formatShortDate(checkIn)} – Check-out`;
  }
  return emptyLabel;
}

export function formatGuestSummary(
  guests,
  pets = 0,
  emptyLabel = "Guests & Pets"
) {
  if (guests > 0 || pets > 0) {
    return `${guests} Guest${guests !== 1 ? "s" : ""}${
      pets > 0 ? `, ${pets} Pet${pets !== 1 ? "s" : ""}` : ""
    }`;
  }
  return emptyLabel;
}

export function GuestCounterRow({
  title,
  subtitle,
  value,
  min = 0,
  max = 99,
  onDecrement,
  onIncrement,
  bordered = false,
}) {
  return (
    <div
      className={`flex items-center justify-between ${
        bordered ? "pt-2.5 border-t border-sand/70" : ""
      }`.trim()}
    >
      <div>
        <p className="text-sm font-semibold text-charcoal">{title}</p>
        <p className="text-xs text-olive">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2.5">
        <IconButton
          variant="outline"
          size="xs"
          onClick={onDecrement}
          disabled={value <= min}
          aria-label={`Decrease ${title}`}
        >
          <Minus className="w-3.5 h-3.5" />
        </IconButton>
        <span className="w-5 text-center text-sm font-semibold text-charcoal">
          {value}
        </span>
        <IconButton
          variant="outline"
          size="xs"
          onClick={onIncrement}
          disabled={value >= max}
          aria-label={`Increase ${title}`}
        >
          <Plus className="w-3.5 h-3.5" />
        </IconButton>
      </div>
    </div>
  );
}

export function DateRangePopover({
  checkIn = "",
  checkOut = "",
  onDatesChange,
  onClose,
  className = "",
}) {
  const today = useClientToday();

  return (
    <div
      className={`w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-sand p-4 z-50 space-y-3 ${className}`.trim()}
    >
      <div className="grid grid-cols-2 gap-3">
        <DateInput
          label="From (Check-in)"
          min={today || undefined}
          value={checkIn}
          onChange={(e) => {
            const nextCheckIn = e.target.value;
            const update = { checkIn: nextCheckIn };
            if (checkOut && nextCheckIn > checkOut) {
              update.checkOut = "";
            }
            onDatesChange(update);
          }}
          inputClassName="py-2 text-xs"
        />

        <DateInput
          label="To (Check-out)"
          min={checkIn || today || undefined}
          value={checkOut}
          onChange={(e) => onDatesChange({ checkOut: e.target.value })}
          inputClassName="py-2 text-xs"
        />
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-sand">
        <Button
          variant="ghost"
          size="xs"
          onClick={() => onDatesChange({ checkIn: "", checkOut: "" })}
          className="px-0 hover:bg-transparent"
        >
          Clear dates
        </Button>
        <Button size="xs" onClick={onClose}>
          Done
        </Button>
      </div>
    </div>
  );
}

export function GuestsPopover({
  rows = [],
  onReset,
  resetLabel = "Reset",
  applyLabel = "Apply",
  onClose,
  className = "",
}) {
  return (
    <div
      className={`w-72 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-sand p-4 z-50 space-y-3.5 ${className}`.trim()}
    >
      {rows.map((row, idx) => (
        <GuestCounterRow
          key={row.key || row.title}
          title={row.title}
          subtitle={row.subtitle}
          value={row.value}
          min={row.min}
          max={row.max}
          onDecrement={row.onDecrement}
          onIncrement={row.onIncrement}
          bordered={idx > 0}
        />
      ))}

      <div
        className={`pt-2 border-t border-sand flex items-center ${
          onReset ? "justify-between" : "justify-end"
        }`}
      >
        {onReset && (
          <Button
            variant="ghost"
            size="xs"
            onClick={onReset}
            className="px-0 hover:bg-transparent"
          >
            {resetLabel}
          </Button>
        )}
        <Button size="xs" onClick={onClose}>
          {applyLabel}
        </Button>
      </div>
    </div>
  );
}
