"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import SearchBar from "@/components/ui/SearchBar";
import FilterPills from "@/components/ui/FilterPills";
import heroData from "@/data/hero.json";

export default function HeroSection() {
  const slides =
    heroData.slides?.length > 0
      ? heroData.slides
      : [
          {
            id: "hero-default",
            title: heroData.title,
            subtitle: heroData.subtitle,
            image: heroData.backgroundImage,
            imageAlt: heroData.imageAlt,
          },
        ];

  const total = slides.length;
  const autoPlayMs = heroData.autoPlayMs || 5500;

  const [slideState, setSlideState] = useState({ active: 0, prev: null });

  const goToSlide = useCallback(
    (nextIndex) => {
      setSlideState((current) => {
        const resolved = ((nextIndex % total) + total) % total;
        if (resolved === current.active) return current;
        return { active: resolved, prev: current.active };
      });
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setSlideState((current) => ({
        active: (current.active + 1) % total,
        prev: current.active,
      }));
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [total, autoPlayMs]);

  const activeSlide = slides[slideState.active] || slides[0];

  return (
    <section className="relative">
      <div className="relative h-[460px] sm:h-[520px] lg:h-[550px] w-full overflow-hidden bg-charcoal">
        {/* Background Slides with Smooth Crossfade + Zoom-In Animation */}
        {slides.map((slide, idx) => {
          const isActive = idx === slideState.active;
          const isOutgoing = idx === slideState.prev;
          const isNext = idx === (slideState.active + 1) % total;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive
                  ? "opacity-100 z-[1]"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt || slide.title || "Wandernest Vills luxury getaway"}
                fill
                sizes="100vw"
                preload={idx === 0}
                loading={idx === 0 || isNext || isOutgoing ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "low"}
                className={`object-cover object-center ${
                  isActive
                    ? "animate-hero-zoom"
                    : isOutgoing
                    ? "scale-110"
                    : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Editorial Gradient Scrims */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-transparent pointer-events-none" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-charcoal/35 via-transparent to-transparent pointer-events-none" />

        {/* Dynamic Slide Title, Subtitle & Slide Indicators */}
        <div className="relative z-10 h-full container-page flex flex-col justify-center pb-12 sm:pb-16">
          <div key={activeSlide.id} className="animate-hero-text max-w-2xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] text-white font-normal leading-[1.12] tracking-tight">
              {activeSlide.title}
            </h1>
            <p className="mt-4 text-white/90 text-base sm:text-lg max-w-lg leading-relaxed">
              {activeSlide.subtitle}
            </p>
          </div>

         
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-9 sm:-mt-10 relative z-20">
        <SearchBar />
        <div className="mt-5">
          <FilterPills align="center" />
        </div>
      </div>
    </section>
  );
}
