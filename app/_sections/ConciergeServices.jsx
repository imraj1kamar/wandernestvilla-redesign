'use client';

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const services = [
  {
    id: "dining",
    title: "Private Dining",
    tagline: "Artisanal Gastronomy & Master Chefs",
    description:
      "From 7-course royal degustation menus on candlelit pool decks to traditional coastal Malvani barbecues, our certified personal chefs curate every meal bespoke to your dietary preferences with locally harvested ingredients.",
    highlight: "Dedicated Sommelier & In-Villa Mixologist available",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "wellness",
    title: "Wellness & Spa",
    tagline: "Sanctuary of Holistic Rejuvenation",
    description:
      "Transform your private courtyard into a tranquil retreat with master Ayurvedic therapists, sunrise Pranayama masters, and singing bowl sound healers designed to restore mind and body in complete seclusion.",
    highlight: "Natural herbal oils & custom bath rituals",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "yacht",
    title: "Yacht Charters",
    tagline: "Gateway to Oceanfront Opulence",
    description:
      "Bypass traffic with private speedboat transfers from Gateway of India directly to Mandwa jetty, or charter a 50-foot luxury catamaran for sunset champagne cruises along the scenic Alibaug coastline.",
    highlight: "VIP harbor clearance & on-board champagne service",
    image:
      "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "chauffeur",
    title: "Chauffeur Services",
    tagline: "Immaculate Fleet & Discreet Drivers",
    description:
      "Glide through the Western Ghats in our premium fleet of Mercedes Maybachs, Range Rovers, and executive luxury vans. Professional, defensively trained chauffeurs ensure flawless transfers from Mumbai & Pune.",
    highlight: "Luggage concierge & airport tarmac meets",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ConciergeServices() {
  const [activeTab, setActiveTab] = useState(services[0].id);
  const activeService = services.find((s) => s.id === activeTab) || services[0];

  return (
    <section className="container-page section-padding">
      <SectionHeader
        eyebrow="Bespoke Hospitality"
        title="Signature Concierge Services"
        subtitle="Every Wandernest reservation includes a private lifestyle curator to orchestrate unforgettable moments."
        className="mb-10 sm:mb-12"
      />

      {/* Dynamic 2-Column Interactive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Vertical Large Text Tabs */}
        <div className="lg:col-span-5 flex flex-col space-y-3">
          {services.map((service, index) => {
            const isActive = service.id === activeTab;
            return (
              <button
                key={service.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveTab(service.id)}
                className={`text-left w-full p-5 md:p-6 rounded-2xl transition-all duration-300 relative group cursor-pointer ${
                  isActive
                    ? "bg-white shadow-lg border border-sand"
                    : "hover:bg-sand/50 bg-transparent border border-transparent"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-ochre-dark font-bold" : "text-olive/70"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <h3
                      className={`font-serif text-xl sm:text-2xl md:text-3xl transition-colors ${
                        isActive
                          ? "text-charcoal font-bold"
                          : "text-olive group-hover:text-charcoal font-normal"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? "bg-ochre text-charcoal rotate-0 scale-100"
                        : "opacity-0 -rotate-45 scale-75 text-olive group-hover:opacity-60"
                    }`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                {isActive && (
                  <p className="font-sans text-xs text-ochre-dark font-medium mt-2 pl-8 tracking-wide">
                    {service.tagline}
                  </p>
                )}

                {/* Active Indicator Bar on Left */}
                {isActive && (
                  <div className="absolute left-0 inset-y-3 w-1.5 bg-gradient-to-b from-ochre-light via-ochre to-ochre-dark rounded-r-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Column: High-Res Corresponding Display Card */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/11] sm:aspect-[16/10] md:aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl border border-sand bg-sand group">
            <Image
              key={activeService.id}
              src={activeService.image}
              alt={activeService.title}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 750px"
              className="object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />

            {/* Detail Content Box */}
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 text-white z-10">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-charcoal/45 backdrop-blur-md border border-cream/25 text-ochre-light uppercase tracking-wider mb-3">
                {activeService.tagline}
              </span>

              <h4 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">
                {activeService.title}
              </h4>

              <p className="text-cream/90 text-sm md:text-base font-light leading-relaxed max-w-xl mb-4">
                {activeService.description}
              </p>

              <div className="flex items-center gap-2 text-xs font-medium text-ochre-light">
                <span className="w-1.5 h-1.5 rounded-full bg-ochre-light" />
                <span>{activeService.highlight}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
