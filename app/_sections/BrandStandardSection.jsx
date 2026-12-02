"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import brandStandardData from "@/data/brandStandard.json";

function StandardFeatureIcon({ type }) {
  const baseProps = {
    width: 34,
    height: 34,
    viewBox: "0 0 36 36",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  switch (type) {
    case "pool":
      return (
        <svg {...baseProps}>
          <rect x="6" y="15" width="24" height="12" rx="4" fill="var(--color-ochre)" fillOpacity="0.3" stroke="var(--color-ochre-light)" strokeWidth="1.6" />
          <path d="M12 15V10.5C12 9.1 13.1 8 14.5 8C15.9 8 17 9.1 17 10.5V15" stroke="var(--color-cream)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 21C11 19.8 13 22.2 15 21C17 19.8 19 22.2 21 21C23 19.8 25 22.2 27 21" stroke="var(--color-cream)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "chef":
      return (
        <svg {...baseProps}>
          <path d="M11 18C8.8 18 7 16.2 7 14C7 11.9 8.6 10.2 10.7 10C11.6 7.7 13.8 6 16.5 6C19.2 6 21.4 7.7 22.3 10C24.4 10.2 26 11.9 26 14C26 16.2 24.2 18 22 18H11Z" fill="var(--color-ochre)" fillOpacity="0.35" stroke="var(--color-ochre-light)" strokeWidth="1.6" />
          <rect x="11" y="18" width="11" height="9" rx="2" fill="var(--color-cream)" fillOpacity="0.15" stroke="var(--color-cream)" strokeWidth="1.6" />
        </svg>
      );
    case "butler":
      return (
        <svg {...baseProps}>
          <circle cx="18" cy="11" r="4.5" fill="var(--color-ochre)" fillOpacity="0.35" stroke="var(--color-ochre-light)" strokeWidth="1.6" />
          <path d="M9 28C9 23 13 19.5 18 19.5C23 19.5 27 23 27 28" fill="var(--color-cream)" fillOpacity="0.15" stroke="var(--color-cream)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 20L18 23L20 20" stroke="var(--color-ochre-light)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "caretaker":
      return (
        <svg {...baseProps}>
          <circle cx="18" cy="11.5" r="4.5" fill="var(--color-ochre)" fillOpacity="0.35" stroke="var(--color-ochre-light)" strokeWidth="1.6" />
          <path d="M9.5 28C9.5 23.2 13.3 19.8 18 19.8C22.7 19.8 26.5 23.2 26.5 28" stroke="var(--color-cream)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M23 14L25 16L29 12" stroke="var(--color-ochre-light)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "experiences":
      return (
        <svg {...baseProps}>
          <path d="M6 26L14 14L20 22L24.5 16.5L30 26H6Z" fill="var(--color-ochre)" fillOpacity="0.35" stroke="var(--color-ochre-light)" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="24" cy="10" r="2.5" fill="var(--color-cream)" />
        </svg>
      );
    case "games":
      return (
        <svg {...baseProps}>
          <rect x="8" y="9" width="13" height="17" rx="2.5" fill="var(--color-ochre)" fillOpacity="0.35" stroke="var(--color-ochre-light)" strokeWidth="1.6" />
          <rect x="15" y="11" width="13" height="17" rx="2.5" fill="var(--color-cream)" fillOpacity="0.15" stroke="var(--color-cream)" strokeWidth="1.6" />
          <circle cx="21.5" cy="19.5" r="2" fill="var(--color-ochre-light)" />
        </svg>
      );
    case "garden":
      return (
        <svg {...baseProps}>
          <path d="M18 27V12M18 27L11 16M18 27L25 16M18 27L8 21M18 27L28 21" stroke="var(--color-ochre-light)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 28H29" stroke="var(--color-cream)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...baseProps}>
          <path d="M9 27L15 11L25 21L9 27Z" fill="var(--color-ochre)" fillOpacity="0.35" stroke="var(--color-ochre-light)" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="23" cy="10" r="1.5" fill="var(--color-cream)" />
          <circle cx="27" cy="14" r="1.5" fill="var(--color-ochre-light)" />
        </svg>
      );
  }
}

export default function BrandStandardSection() {
  const { heading, subtitle, autoPlayMs, slides, features } = brandStandardData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayMs || 4500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length, autoPlayMs]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[480px] sm:min-h-[520px] lg:min-h-[540px] overflow-hidden my-8"
    >
      {/* Smooth Crossfade + Gentle Motion Background Slides */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              isActive
                ? "opacity-100 scale-100 z-0"
                : "opacity-0 scale-105 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt || heading}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        );
      })}

      {/* Subtle Dark Vignette for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/15 to-black/45 z-10 pointer-events-none" />

      {/* Content Container: Right-Aligned Dark Translucent Card */}
      <div className="relative z-20 container-page min-h-[480px] sm:min-h-[520px] lg:min-h-[540px] py-10 flex flex-col lg:flex-row items-center justify-end">
        <div className="w-full max-w-md sm:max-w-lg rounded-3xl bg-pine-glass/80 backdrop-blur-md border border-white/15 p-6 sm:p-8 text-white shadow-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-white/80 mt-1.5 leading-relaxed">
            {subtitle}
          </p>

          {/* 3-Column Signature Features Grid */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-6 mt-7">
            {features.map((feat) => (
              <div
                key={feat.id}
                className="flex flex-col items-center text-center group"
              >
                <div className="mb-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <StandardFeatureIcon type={feat.icon} />
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-white/95 leading-snug">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-Left Carousel Indicator Dots (Exact Screenshot Position) */}
      {slides.length > 1 && (
        <div className="absolute bottom-5 left-0 right-0 z-20">
          <div className="container-page flex items-center gap-2">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  suppressHydrationWarning
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "w-6 bg-white"
                      : "w-2 bg-white/55 hover:bg-white/85"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}