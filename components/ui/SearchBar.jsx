"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Calendar, Users, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { SelectInput } from "@/components/ui/FormFields";
import {
  DateRangePopover,
  GuestsPopover,
  formatDateRangeSummary,
  formatGuestSummary,
} from "@/components/ui/SearchPopovers";

const LOCATIONS = [
  { label: "Search location, villa, or resort", value: "" },
  { label: "Lonavala, Maharashtra", value: "Lonavala" },
  { label: "Khandala, Maharashtra", value: "Khandala" },
  { label: "Gold Valley, Lonavala", value: "Gold Valley" },
];

export default function SearchBar({
  defaultLocation = "",
  defaultCheckIn = "",
  defaultCheckOut = "",
  defaultAdults = 2,
  defaultChildren = 0,
  defaultPets = 0,
  onSearchSubmit,
}) {
  const router = useRouter();
  const [location, setLocation] = useState(defaultLocation);

  // Date From & To states
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [dateOpen, setDateOpen] = useState(false);

  // Guests & Pets dropdown states
  const [adults, setAdults] = useState(defaultAdults);
  const [children, setChildren] = useState(defaultChildren);
  const [pets, setPets] = useState(defaultPets);
  const [guestOpen, setGuestOpen] = useState(false);

  const dateRef = useRef(null);
  const guestRef = useRef(null);

  // Bahar click karne par dropdowns close honge
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dateRef.current && !dateRef.current.contains(e.target)) {
        setDateOpen(false);
      }
      if (guestRef.current && !guestRef.current.contains(e.target)) {
        setGuestOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dateSummary = formatDateRangeSummary(checkIn, checkOut);

  const totalGuests = adults + children;
  const guestSummary = formatGuestSummary(totalGuests, pets);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDateOpen(false);
    setGuestOpen(false);

    if (onSearchSubmit) {
      onSearchSubmit({ location, checkIn, checkOut, adults, children, pets });
      return;
    }

    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (totalGuests) params.set("guests", String(totalGuests));
    if (pets) params.set("pets", String(pets));

    const query = params.toString();
    router.push(query ? `/villas?${query}` : "/villas");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-md border border-sand p-2 sm:p-2.5 grid grid-cols-1 md:grid-cols-12 gap-2 items-stretch relative"
    >
      {/* 1. Location / Villa / Resort */}
      <SelectInput
        variant="clean"
        icon={Search}
        aria-label="Search location, villa, or resort"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        options={LOCATIONS}
        className="md:col-span-4 input-box"
        selectClassName={location ? "text-charcoal" : "text-olive"}
      />

      {/* 2. Check-in (From) & Check-out (To) Popover */}
      <div ref={dateRef} className="md:col-span-3 relative">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => {
            setDateOpen((prev) => !prev);
            setGuestOpen(false);
          }}
          className="input-box w-full h-full flex items-center justify-between gap-2 text-left cursor-pointer"
        >
          <span className="flex items-center gap-2.5 truncate">
            <Calendar className="w-4 h-4 text-olive shrink-0" />
            <span
              className={`text-sm leading-[1.4] font-normal truncate ${
                checkIn ? "text-charcoal" : "text-olive"
              }`}
            >
              {dateSummary}
            </span>
          </span>
          <ChevronDown className="w-4 h-4 text-olive shrink-0" />
        </button>

        {dateOpen && (
          <DateRangePopover
            checkIn={checkIn}
            checkOut={checkOut}
            onDatesChange={({ checkIn: nextIn, checkOut: nextOut }) => {
              if (nextIn !== undefined) setCheckIn(nextIn);
              if (nextOut !== undefined) setCheckOut(nextOut);
            }}
            onClose={() => setDateOpen(false)}
            className="absolute left-0 top-full mt-3"
          />
        )}
      </div>

      {/* 3. Guests & Pets Dropdown */}
      <div ref={guestRef} className="md:col-span-3 relative">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => {
            setGuestOpen((prev) => !prev);
            setDateOpen(false);
          }}
          className="input-box w-full h-full flex items-center justify-between gap-2 text-left cursor-pointer"
        >
          <span className="flex items-center gap-2.5 truncate">
            <Users className="w-4 h-4 text-olive shrink-0" />
            <span className="text-sm leading-[1.4] font-normal text-charcoal truncate">
              {guestSummary}
            </span>
          </span>
          <ChevronDown className="w-4 h-4 text-olive shrink-0" />
        </button>

        {guestOpen && (
          <GuestsPopover
            rows={[
              {
                key: "adults",
                title: "Adults",
                subtitle: "Ages 13+",
                value: adults,
                min: 1,
                max: 20,
                onDecrement: () => setAdults((a) => Math.max(1, a - 1)),
                onIncrement: () => setAdults((a) => Math.min(20, a + 1)),
              },
              {
                key: "children",
                title: "Children",
                subtitle: "Ages 2–12",
                value: children,
                min: 0,
                max: 10,
                onDecrement: () => setChildren((c) => Math.max(0, c - 1)),
                onIncrement: () => setChildren((c) => Math.min(10, c + 1)),
              },
              {
                key: "pets",
                title: "Pets",
                subtitle: "Pet-friendly stays",
                value: pets,
                min: 0,
                max: 5,
                onDecrement: () => setPets((p) => Math.max(0, p - 1)),
                onIncrement: () => setPets((p) => Math.min(5, p + 1)),
              },
            ]}
            applyLabel="Apply"
            onClose={() => setGuestOpen(false)}
            className="absolute left-0 md:right-0 md:left-auto top-full mt-3"
          />
        )}
      </div>

      {/* 4. Explore Getaways CTA */}
      <div className="md:col-span-2 flex">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          className="whitespace-nowrap"
        >
          Explore
        </Button>
      </div>
    </form>
  );
}