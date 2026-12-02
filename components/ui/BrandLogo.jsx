import React from "react";

export default function BrandLogo({ variant = "light", className = "" }) {
  const isDark = variant === "dark";
  const suffixColor = isDark ? "text-white" : "text-charcoal";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Rounded Square Crimson App Icon / Emblem (32x32) */}
      <span className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-5 h-5 stroke-white"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Continuous geometric roof + W-monogram */}
          <path d="M3 10.5L12 4l9 6.5" />
          <path d="M5.5 11.5L8.75 19L12 13L15.25 19L18.5 11.5" />
        </svg>
      </span>

      {/* Two-Tone Brand Wordmark */}
      <span className="font-sans text-lg sm:text-xl font-bold tracking-[-0.02em] leading-none">
        <span className="text-forest">wander</span>
        <span className={suffixColor}>
          nest<span className="text-forest">v</span>ills
        </span>
      </span>
    </span>
  );
}
