"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "@/components/ui/Button";

export function CarouselNavButtons({
  onPrev,
  onNext,
  prevLabel = "Previous slide",
  nextLabel = "Next slide",
  prevDisabled = false,
  nextDisabled = false,
  variant = "outline",
  size = "sm",
  buttonClassName = "",
  className = "",
  children,
}) {
  const gapClass = /\bgap-/.test(className) ? "" : "gap-2";

  return (
    <div className={`flex items-center ${gapClass} ${className}`.trim()}>
      <IconButton
        variant={variant}
        size={size}
        onClick={onPrev}
        disabled={prevDisabled}
        aria-label={prevLabel}
        className={buttonClassName}
      >
        <ChevronLeft className="w-4 h-4" />
      </IconButton>

      {children}

      <IconButton
        variant={variant}
        size={size}
        onClick={onNext}
        disabled={nextDisabled}
        aria-label={nextLabel}
        className={buttonClassName}
      >
        <ChevronRight className="w-4 h-4" />
      </IconButton>
    </div>
  );
}

export function CarouselDots({
  items = [],
  activeIndex = 0,
  onSelect,
  labelPrefix = "Show slide",
  className = "",
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`.trim()}>
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id ?? idx}
            type="button"
            suppressHydrationWarning
            aria-label={`${labelPrefix} ${idx + 1}`}
            onClick={() => onSelect?.(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              isActive
                ? "w-6 bg-forest"
                : "w-2 bg-olive/30 hover:bg-olive/60"
            }`}
          />
        );
      })}
    </div>
  );
}
