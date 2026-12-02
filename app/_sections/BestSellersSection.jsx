"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { CarouselNavButtons } from "@/components/ui/CarouselControls";
import VillaCard from "@/components/ui/VillaCard";
import villasData from "@/data/villas.json";

const INITIAL_VILLAS = [
  ...villasData.villas.filter((villa) => villa.isBestSeller),
  ...villasData.villas.filter((villa) => !villa.isBestSeller),
];

export default function BestSellersSection({ autoPlayMs = 4500 }) {
  const [order, setOrder] = useState(INITIAL_VILLAS);
  // Rest position is 1 (slot 0 is left buffer for Prev, slots 1..3 are visible, slot 4 is right buffer for Next)
  const [offset, setOffset] = useState(1);
  const [isSliding, setIsSliding] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef(null);
  const activeDirectionRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const total = order.length;

  const completeSlide = useCallback(() => {
    const dir = activeDirectionRef.current;
    if (!dir) return;

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    activeDirectionRef.current = null;
    setIsSliding(false);
    setOffset(1);
    setOrder((prev) => {
      if (prev.length <= 1) return prev;
      if (dir === "next") {
        return [...prev.slice(1), prev[0]];
      }
      return [prev[prev.length - 1], ...prev.slice(0, -1)];
    });
  }, []);

  const startSlide = useCallback(
    (direction) => {
      if (total <= 1 || activeDirectionRef.current) return;

      // Force style flush so transition-none at offset=1 is committed before animating
      if (trackRef.current) {
        void trackRef.current.offsetWidth;
      }

      activeDirectionRef.current = direction;
      setIsSliding(true);
      setOffset(direction === "next" ? 2 : 0);

      // Fallback in case tab was backgrounded and CSS transitionend did not fire
      fallbackTimerRef.current = setTimeout(completeSlide, 1150);
    },
    [total, completeSlide]
  );

  const handleNext = useCallback(() => startSlide("next"), [startSlide]);
  const handlePrev = useCallback(() => startSlide("prev"), [startSlide]);

  const handleTrackTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    completeSlide();
  };

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(handleNext, autoPlayMs);
    return () => clearInterval(timer);
  }, [isPaused, total, autoPlayMs, handleNext]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  // Build 5-slot window: [prevBuffer, visible1, visible2, visible3, nextBuffer]
  const windowSlots =
    total > 0
      ? [
          order[(total - 1) % total],
          order[0],
          order[1 % total],
          order[2 % total],
          order[3 % total],
        ]
      : [];

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="container-page section-padding"
    >
      {/* Centered Section Title + Top-Right Reusable Prev/Next Controls */}
      <SectionHeader
        title={villasData.bestSellersHeading}
        rightAction={
          total > 1 ? (
            <CarouselNavButtons
              onPrev={handlePrev}
              onNext={handleNext}
              prevLabel="Previous best-seller"
              nextLabel="Next best-seller"
              size="md"
              buttonClassName="bg-white shadow-2xs"
            />
          ) : null
        }
      />

      {/* Smooth Infinite Auto-Play Track (1 card mobile / 3 cards desktop) */}
      <div className="-mx-3.5 overflow-hidden py-1">
        <div
          ref={trackRef}
          onTransitionEnd={handleTrackTransitionEnd}
          style={{
            transform: `translate3d(calc(-${offset} * var(--slide-step)), 0, 0)`,
          }}
          className={`flex items-stretch [--slide-step:100%] md:[--slide-step:33.333333%] ${
            isSliding
              ? "transition-transform duration-1000 ease-in-out"
              : "transition-none"
          }`}
        >
          {windowSlots.map((villa, idx) => {
            const isDuplicate = windowSlots
              .slice(idx + 1)
              .some((later) => later.id === villa.id);
            return (
              <div
                key={isDuplicate ? `${villa.id}-buf-${idx}` : villa.id}
                className="shrink-0 w-full md:w-1/4 px-3.5 flex"
              >
                <VillaCard villa={villa} variant="compact" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
