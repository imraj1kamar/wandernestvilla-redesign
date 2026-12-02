"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import BrandIcon from "@/components/ui/BrandIcon";
import brandStandardData from "@/data/brandStandard.json";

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
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/25 via-charcoal/15 to-charcoal/50 z-10 pointer-events-none" />

      {/* Content Container: Right-Aligned Dark Translucent Card */}
      <div className="relative z-20 container-page min-h-[480px] sm:min-h-[520px] lg:min-h-[540px] py-10 flex flex-col lg:flex-row items-center justify-end">
        <div className="w-full max-w-md sm:max-w-lg rounded-3xl card-dark-glass p-6 sm:p-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-cream/80 mt-1.5 leading-relaxed">
            {subtitle}
          </p>

          {/* Signature Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-3 gap-x-4 gap-y-6 mt-7">
            {features.map((feat) => (
              <div
                key={feat.id}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <BrandIcon name={feat.icon} surface="accent" />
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