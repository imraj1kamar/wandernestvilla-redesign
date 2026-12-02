"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LayoutGrid,
  List,
  X,
  MapPin,
} from "lucide-react";
import {
  setSearchQuery,
  toggleFilterItem,
  setSortBy,
  resetAllFilters,
} from "@/store/slices/villaSlice";
import Button from "@/components/ui/Button";
import ListingHeader from "@/components/ui/ListingHeader";
import FilterSidebar from "@/components/ui/FilterSidebar";
import VillaCard from "@/components/ui/VillaCard";
import filterConfig from "@/data/listingFilters.json";
import villasData from "@/data/villas.json";

const QUICK_LOCATIONS = [
  { label: "All", value: "" },
  { label: "Lonavala", value: "Lonavala" },
  { label: "Khandala", value: "Khandala" },
];

function VillasListingContent() {
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  const {
    location,
    guests,
    pets,
    maxPrice,
    propertyTypes,
    bedrooms,
    amenities,
    nearMumbai,
    nearPune,
    instantBookOnly,
    sortBy,
  } = useSelector((state) => state.villas);

  const [showMap, setShowMap] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const loc = searchParams.get("location");
    const checkInParam = searchParams.get("checkIn");
    const checkOutParam = searchParams.get("checkOut");
    const guestsParam = searchParams.get("guests");
    const petsParam = searchParams.get("pets");
    const type = searchParams.get("type");
    const amenity = searchParams.get("amenity");
    const bhk = searchParams.get("bhk");

    const queryUpdates = {};
    if (loc) queryUpdates.location = loc;
    if (checkInParam) queryUpdates.checkIn = checkInParam;
    if (checkOutParam) queryUpdates.checkOut = checkOutParam;
    if (guestsParam) {
      const parsedGuests = Number.parseInt(guestsParam, 10);
      if (Number.isFinite(parsedGuests) && parsedGuests >= 1) {
        queryUpdates.guests = parsedGuests;
      }
    }
    if (petsParam) {
      const parsedPets = Number.parseInt(petsParam, 10);
      if (Number.isFinite(parsedPets) && parsedPets >= 0) {
        queryUpdates.pets = parsedPets;
      }
    }

    if (Object.keys(queryUpdates).length > 0) {
      dispatch(setSearchQuery(queryUpdates));
    }
    if (type && !propertyTypes.includes(type)) {
      dispatch(toggleFilterItem({ key: "propertyTypes", value: type }));
    }
    if (amenity && !amenities.includes(amenity)) {
      dispatch(toggleFilterItem({ key: "amenities", value: amenity }));
    }
    if (bhk && !bedrooms.includes(bhk)) {
      dispatch(toggleFilterItem({ key: "bedrooms", value: bhk }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredVillas = useMemo(() => {
    let list = [...villasData.villas];

    if (location) {
      const q = location.toLowerCase();
      list = list.filter(
        (v) =>
          v.city.toLowerCase().includes(q) ||
          v.location.toLowerCase().includes(q) ||
          v.title.toLowerCase().includes(q)
      );
    }

    if (guests > 0) {
      list = list.filter((v) => v.maxGuests >= guests);
    }

    if (pets > 0) {
      list = list.filter((v) => v.amenities.includes("Pet Friendly"));
    }

    list = list.filter((v) => v.pricePerNight <= maxPrice);

    if (propertyTypes.length > 0) {
      list = list.filter((v) => propertyTypes.includes(v.type));
    }

    if (bedrooms.length > 0) {
      list = list.filter((v) => bedrooms.includes(v.bhkGroup));
    }

    if (amenities.length > 0) {
      list = list.filter((v) =>
        amenities.every((am) => v.amenities.includes(am))
      );
    }

    if (nearMumbai) {
      list = list.filter((v) => v.driveMumbaiHrs <= 2.5);
    }

    if (nearPune) {
      list = list.filter((v) => v.drivePuneHrs <= 1.5);
    }

    if (instantBookOnly) {
      list = list.filter((v) => v.instantBook);
    }

    if (sortBy === "Price: Low to High") {
      list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === "Price: High to Low") {
      list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === "Top Rated") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [
    location,
    guests,
    pets,
    maxPrice,
    propertyTypes,
    bedrooms,
    amenities,
    nearMumbai,
    nearPune,
    instantBookOnly,
    sortBy,
  ]);

  return (
    <div className="bg-cream text-charcoal min-h-screen relative">
      <ListingHeader
        totalCount={filteredVillas.length}
        onOpenMobileFilters={() => setMobileFiltersOpen(true)}
      />

      <div className="container-page py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter Sidebar from components/ui/ */}
          <div className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto scrollbar-theme px-5 lg:px-6">
            <FilterSidebar />
          </div>

          {/* Right Villa Cards / Map Column */}
          <div className="lg:col-span-9 min-w-0">
            {!showMap && (
              <div className="bg-white border border-sand rounded-2xl px-4 py-3 mb-6 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                {/* Left: Stay Count + Location Quick Filter */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs sm:text-sm font-semibold text-charcoal">
                    {filteredVillas.length}{" "}
                    {filteredVillas.length === 1 ? "Stay" : "Stays"}
                  </span>

                  <div
                    role="group"
                    aria-label="Filter by location"
                    className="inline-flex items-center gap-1 bg-cream border border-sand rounded-full p-1"
                  >
                    {QUICK_LOCATIONS.map((locOption) => {
                      const isActive = location === locOption.value;
                      return (
                        <button
                          key={locOption.label}
                          type="button"
                          suppressHydrationWarning
                          onClick={() =>
                            dispatch(
                              setSearchQuery({ location: locOption.value })
                            )
                          }
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            isActive
                              ? "bg-forest text-white"
                              : "text-olive hover:text-charcoal"
                          }`}
                        >
                          {locOption.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Sort Dropdown + Grid / List View Switcher */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative inline-flex items-center">
                    <select
                      aria-label="Sort villas"
                      suppressHydrationWarning
                      value={sortBy}
                      onChange={(e) => dispatch(setSortBy(e.target.value))}
                      className="appearance-none bg-cream border border-sand hover:border-forest rounded-xl pl-3.5 pr-8 py-2 text-xs font-medium text-charcoal focus:outline-none focus:border-forest cursor-pointer"
                    >
                      {filterConfig.sortOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          Sort: {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-olive pointer-events-none absolute right-2.5" />
                  </div>

                  <div
                    role="group"
                    aria-label="Layout view"
                    className="inline-flex items-center bg-cream border border-sand rounded-xl p-1"
                  >
                    <Button
                      variant={viewMode === "grid" ? "primary" : "ghost"}
                      size="xs"
                      onClick={() => setViewMode("grid")}
                      aria-pressed={viewMode === "grid"}
                      leftIcon={<LayoutGrid className="w-3.5 h-3.5" />}
                      className="rounded-lg px-2.5 py-1.5"
                    >
                      <span>Grid</span>
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "primary" : "ghost"}
                      size="xs"
                      onClick={() => setViewMode("list")}
                      aria-pressed={viewMode === "list"}
                      leftIcon={<List className="w-3.5 h-3.5" />}
                      className="rounded-lg px-2.5 py-1.5"
                    >
                      <span>List</span>
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {showMap ? (
              <div className="card-surface p-6 sm:p-8 bg-sand/40 min-h-[460px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-sand pb-4">
                  <div>
                    <h2 className="font-serif text-2xl text-charcoal">
                      Lonavala & Khandala Villa Map
                    </h2>
                    <p className="text-xs text-olive mt-0.5">
                      Showing {filteredVillas.length} verified stays near NH-48
                      Expressway
                    </p>
                  </div>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setShowMap(false)}
                    className="btn-primary text-xs"
                  >
                    Back to Grid View
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  {filteredVillas.map((v) => (
                    <div
                      key={v.id}
                      className="bg-white p-4 rounded-2xl border border-sand flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-ochre">
                          <MapPin className="w-3.5 h-3.5" /> {v.location}
                        </span>
                        <h3 className="font-semibold text-sm text-charcoal mt-0.5">
                          {v.title}
                        </h3>
                        <p className="text-xs text-olive mt-0.5">
                          ₹{v.pricePerNight.toLocaleString("en-IN")} / night
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-forest text-white text-xs font-semibold">
                        ★ {v.rating}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : filteredVillas.length === 0 ? (
              <div className="card-surface p-12 text-center space-y-3">
                <h2 className="font-serif text-2xl text-charcoal">
                  No villas match your exact filters
                </h2>
                <p className="text-sm text-olive max-w-md mx-auto">
                  Try clearing a few amenities or increasing your nightly budget
                  to see all available Lonavala & Khandala stays.
                </p>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => dispatch(resetAllFilters())}
                  className="btn-primary mt-2"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div
                  className={
                    viewMode === "list"
                      ? "grid grid-cols-1 gap-5"
                      : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                  }
                >
                  {filteredVillas.map((villa) => (
                    <VillaCard
                      key={villa.id}
                      villa={villa}
                      variant="detailed"
                      layout={viewMode}
                    />
                  ))}
                </div>

                <nav
                  aria-label="Pagination"
                  className="flex items-center justify-center gap-2 mt-12 pt-4"
                >
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm text-olive hover:text-charcoal disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Prev
                  </button>

                  {[1, 2, 3, 4].map((page) => (
                    <button
                      key={page}
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setCurrentPage(page)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        currentPage === page
                          ? "bg-forest text-white"
                          : "text-charcoal hover:bg-sand/70"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <span className="px-2 text-olive">...</span>

                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-charcoal hover:text-forest cursor-pointer"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating Right-Edge Map View Toggle */}
      <button
        type="button"
        suppressHydrationWarning
        onClick={() => setShowMap((prev) => !prev)}
        className="hidden md:flex fixed right-0 bottom-24 z-30 flex-col items-center gap-1 bg-white border border-r-0 border-sand shadow-lg rounded-l-2xl px-3 py-3.5 text-center hover:bg-sand/40 transition-colors cursor-pointer"
      >
        <span className="text-[11px] font-bold text-charcoal leading-tight">
          Map
          <br />
          View
        </span>
        <span className="text-[10px] text-olive leading-tight">
          {showMap ? "Hide" : "See Map"}
        </span>
      </button>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs flex justify-end lg:hidden">
          <div className="bg-cream w-full max-w-xs h-full overflow-y-auto scrollbar-theme p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-sand pb-4 mb-5">
              <h2 className="font-serif text-xl text-charcoal">Filter Stays</h2>
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 rounded-full hover:bg-sand"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar />
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setMobileFiltersOpen(false)}
              className="btn-primary w-full mt-6"
            >
              Show {filteredVillas.length} Stays
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VillasListingPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-20 text-center text-olive">
          Loading curated stays...
        </div>
      }
    >
      <VillasListingContent />
    </Suspense>
  );
}