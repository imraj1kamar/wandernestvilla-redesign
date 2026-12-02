'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { CarouselDots, CarouselNavButtons } from "@/components/ui/CarouselControls";

const vibes = [
  {
    id: "heritage",
    title: "Heritage Palaces",
    count: "12 Regal Estates",
    location: "Karjat & Udaipur",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
    href: "/villas?vibe=heritage",
  },
  {
    id: "beachfront",
    title: "Beachfront Escapes",
    count: "18 Oceanfront Mansions",
    location: "Alibaug & Goa",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    href: "/villas?vibe=beachfront",
  },
  {
    id: "mountain",
    title: "High-Altitude Retreats",
    count: "15 Mountain Sanctuaries",
    location: "Lonavla & Kasauli",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    href: "/villas?vibe=mountain",
  },
  {
    id: "events",
    title: "Event Estates",
    count: "20 Celebration Compounds",
    location: "Pawna & Karjat",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    href: "/villas?vibe=events",
  },
  {
    id: "islands",
    title: "Private Island Villas",
    count: "6 Exclusive Sanctuaries",
    location: "Lakeside & Coastal",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    href: "/villas?vibe=islands",
  },
  {
    id: "forest",
    title: "Forest Sanctuaries",
    count: "9 Wilderness Estates",
    location: "Igatpuri & Coorg",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    href: "/villas?vibe=forest",
  },
];

const CARD_STEP_PX = 300; // 280px card + 20px gap

export default function BrowseByVibe() {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const newIndex = Math.round(scrollLeft / CARD_STEP_PX);
    setActiveIndex(Math.min(Math.max(newIndex, 0), vibes.length - 1));
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (direction) => {
    sliderRef.current?.scrollBy({
      left: direction === "next" ? CARD_STEP_PX : -CARD_STEP_PX,
      behavior: "smooth",
    });
  };

  const scrollToSlide = (dotIdx) => {
    sliderRef.current?.scrollTo({
      left: dotIdx * CARD_STEP_PX,
      behavior: "smooth",
    });
  };

  return (
    <section className="container-page section-padding overflow-hidden">
      <SectionHeader
        eyebrow="Curated Collections"
        title="Browse by Vibe"
        subtitle="Filter by architectural character, scenic vistas, and the mood of your celebration."
        className="mb-10"
        rightAction={
          <div className="flex items-center gap-3">
            <span className="text-xs text-olive font-medium hidden sm:inline-block tabular-nums">
              {activeIndex + 1} / {vibes.length}
            </span>
            <CarouselNavButtons
              onPrev={() => scroll("prev")}
              onNext={() => scroll("next")}
              prevLabel="Previous slide"
              nextLabel="Next slide"
              prevDisabled={!canScrollLeft}
              nextDisabled={!canScrollRight}
              size="md"
            />
          </div>
        }
      />

      {/* Carousel Slider Horizontal Container */}
      <div
        ref={sliderRef}
        onScroll={checkScroll}
        className="flex overflow-x-auto gap-5 pb-6 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {vibes.map((vibe) => (
          <Link
            key={vibe.id}
            href={vibe.href}
            className="group relative flex-none w-[280px] h-[360px] rounded-2xl overflow-hidden border border-sand bg-sand shadow-md hover:shadow-xl transition-all duration-500 snap-start block"
          >
            {/* Background Image with hover scale */}
            <Image
              src={vibe.image}
              alt={vibe.title}
              fill
              sizes="280px"
              className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/20 group-hover:from-charcoal/95 transition-all duration-300" />

            {/* Content overlay */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
              {/* Top Location Pill */}
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-medium tracking-wider uppercase text-cream px-3 py-1 rounded-full bg-charcoal/45 backdrop-blur-md border border-cream/20">
                  {vibe.location}
                </span>
                <span className="w-8 h-8 rounded-full bg-charcoal/45 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-ochre group-hover:text-charcoal transition-all duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Bottom Category Info */}
              <div>
                <h3 className="font-serif text-2xl font-bold text-white tracking-wide leading-tight group-hover:text-ochre-light transition-colors">
                  {vibe.title}
                </h3>
                <p className="text-xs font-sans text-ochre-light tracking-wider uppercase mt-1.5 font-medium">
                  {vibe.count}
                </p>
              </div>
            </div>

            {/* Bottom Ochre Line Accent on Hover */}
            <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-ochre-light via-ochre to-ochre-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        ))}
      </div>

      <CarouselDots
        items={vibes}
        activeIndex={activeIndex}
        onSelect={scrollToSlide}
        labelPrefix="Go to slide"
        className="justify-center mt-4"
      />
    </section>
  );
}
