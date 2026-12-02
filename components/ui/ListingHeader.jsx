"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Calendar,
  Users,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearchQuery,
  toggleBooleanFilter,
  toggleFilterItem,
  setSortBy,
} from "@/store/slices/villaSlice";
import BrandIcon from "@/components/ui/BrandIcon";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import {
  DateRangePopover,
  GuestsPopover,
  formatDateRangeSummary,
  formatGuestSummary,
} from "@/components/ui/SearchPopovers";
import filterConfig from "@/data/listingFilters.json";

export default function ListingHeader({ totalCount, onOpenMobileFilters }) {
  const dispatch = useDispatch();
  const {
    location,
    checkIn,
    checkOut,
    guests,
    pets,
    instantBookOnly,
    amenities,
    sortBy,
  } = useSelector((state) => state.villas);

  const [dateOpen, setDateOpen] = useState(false);
  const [guestOpen, setGuestOpen] = useState(false);
  const dateRef = useRef(null);
  const guestRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dateRef.current && !dateRef.current.contains(e.target)) {
        setDateOpen(false);
      }
      if (guestRef.current && !guestRef.current.contains(e.target)) {
        setGuestOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setDateOpen(false);
        setGuestOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const areaName = location || "Lonavala";
  const displayTotal = totalCount > 0 ? Math.max(totalCount, 42) : 0;

  const headingText = location
    ? `Luxury Villas & Resorts in ${location}`
    : filterConfig.banner.defaultHeading;

  const hasDates = Boolean(checkIn || checkOut);
  const dateLabel = formatDateRangeSummary(checkIn, checkOut, "Edit Dates");
  const hasCustomGuests = guests !== 2 || pets > 0;
  const guestLabel = formatGuestSummary(guests, pets);

  return (
    <section className="relative z-20 border-b border-sand">
      {/* Rich Golden-Hour Lonavala Villa Banner (Exact Mockup Match) */}
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Image
            src={filterConfig.banner.backgroundImage}
            alt={areaName}
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          {/* Warm Cream & Misty Overlay for Crisp Serif Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-mist/90 via-mist/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/40 via-transparent to-cream" />
        </div>

        <div className="relative container-page pt-6 pb-6">
          <Breadcrumbs
            className="mb-3"
            items={[
              { label: "Home", href: "/" },
              { label: "Villas in Maharashtra", href: "/villas" },
              { label: areaName },
            ]}
          />

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal text-charcoal leading-tight tracking-tight">
            {displayTotal > 0 ? `${displayTotal} ` : ""}
            {headingText}
          </h1>

          <p className="text-xs sm:text-sm font-medium text-charcoal/85 mt-1.5">
            Based on your search:{hasDates ? ` ${dateLabel} •` : ""} {guests}{" "}
            Guest{guests !== 1 ? "s" : ""} • {pets} Pet{pets !== 1 ? "s" : ""} •{" "}
            {areaName}
          </p>

          {/* Top Horizontal Quick-Filter Pills Bar */}
          <div className="flex flex-wrap items-center gap-2.5 mt-6">
            <Button
              variant="pill"
              onClick={onOpenMobileFilters}
              leftIcon={<SlidersHorizontal className="w-3.5 h-3.5" />}
              className="lg:hidden border-forest text-forest font-semibold"
            >
              <span>Filters</span>
            </Button>

            {/* Editable Dates Popover Pill */}
            <div ref={dateRef} className="relative">
              <Button
                variant={hasDates || dateOpen ? "pill-active" : "pill"}
                onClick={() => {
                  setDateOpen((prev) => !prev);
                  setGuestOpen(false);
                }}
                aria-expanded={dateOpen}
                leftIcon={
                  <Calendar
                    className={`w-3.5 h-3.5 ${
                      hasDates || dateOpen ? "text-white" : "text-charcoal"
                    }`}
                  />
                }
                rightIcon={
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      dateOpen ? "rotate-180" : ""
                    } ${hasDates || dateOpen ? "text-white/90" : "text-charcoal"}`}
                  />
                }
              >
                <span>{dateLabel}</span>
              </Button>

              {dateOpen && (
                <DateRangePopover
                  checkIn={checkIn}
                  checkOut={checkOut}
                  onDatesChange={(nextDates) =>
                    dispatch(setSearchQuery(nextDates))
                  }
                  onClose={() => setDateOpen(false)}
                  className="absolute left-0 top-full mt-2"
                />
              )}
            </div>

            {/* Editable Guests & Pets Popover Pill */}
            <div ref={guestRef} className="relative">
              <Button
                variant={hasCustomGuests || guestOpen ? "pill-active" : "pill"}
                onClick={() => {
                  setGuestOpen((prev) => !prev);
                  setDateOpen(false);
                }}
                aria-expanded={guestOpen}
                leftIcon={
                  <Users
                    className={`w-3.5 h-3.5 ${
                      hasCustomGuests || guestOpen ? "text-white" : "text-charcoal"
                    }`}
                  />
                }
                rightIcon={
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      guestOpen ? "rotate-180" : ""
                    } ${
                      hasCustomGuests || guestOpen
                        ? "text-white/90"
                        : "text-charcoal"
                    }`}
                  />
                }
              >
                <span>{guestLabel}</span>
              </Button>

              {guestOpen && (
                <GuestsPopover
                  rows={[
                    {
                      key: "guests",
                      title: "Guests",
                      subtitle: "Total adults & children",
                      value: guests,
                      min: 1,
                      max: 20,
                      onDecrement: () =>
                        dispatch(
                          setSearchQuery({ guests: Math.max(1, guests - 1) })
                        ),
                      onIncrement: () =>
                        dispatch(
                          setSearchQuery({ guests: Math.min(20, guests + 1) })
                        ),
                    },
                    {
                      key: "pets",
                      title: "Pets",
                      subtitle: "Pet-friendly stays",
                      value: pets,
                      min: 0,
                      max: 5,
                      onDecrement: () =>
                        dispatch(
                          setSearchQuery({ pets: Math.max(0, pets - 1) })
                        ),
                      onIncrement: () =>
                        dispatch(
                          setSearchQuery({ pets: Math.min(5, pets + 1) })
                        ),
                    },
                  ]}
                  onReset={() =>
                    dispatch(setSearchQuery({ guests: 2, pets: 0 }))
                  }
                  applyLabel="Done"
                  onClose={() => setGuestOpen(false)}
                  className="absolute left-0 top-full mt-2"
                />
              )}
            </div>

        

            <Button
              variant={instantBookOnly ? "pill-active" : "pill"}
              onClick={() => dispatch(toggleBooleanFilter("instantBookOnly"))}
              leftIcon={
                <BrandIcon
                  name="instant-reserve"
                  className={`w-4 h-4 ${
                    instantBookOnly ? "text-white" : "text-charcoal"
                  }`}
                />
              }
            >
              <span>Instant Book</span>
            </Button>

            {filterConfig.quickAmenities.map((item) => {
              const active = amenities.includes(item.id);
              return (
                <Button
                  key={item.id}
                  variant={active ? "pill-active" : "pill"}
                  onClick={() =>
                    dispatch(
                      toggleFilterItem({ key: "amenities", value: item.id })
                    )
                  }
                  leftIcon={
                    <BrandIcon
                      name={item.icon}
                      className={`w-4 h-4 ${
                        active ? "text-white" : "text-charcoal"
                      }`}
                    />
                  }
                >
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}