"use client";

import { useDispatch, useSelector } from "react-redux";
import { RotateCcw } from "lucide-react";
import {
  setMaxPrice,
  toggleFilterItem,
  toggleBooleanFilter,
  resetAllFilters,
} from "@/store/slices/villaSlice";
import { RangeSliderInput, CheckboxInput } from "@/components/ui/FormFields";
import filterConfig from "@/data/listingFilters.json";

export default function FilterSidebar() {
  const dispatch = useDispatch();
  const {
    maxPrice,
    propertyTypes,
    bedrooms,
    amenities,
    nearMumbai,
    nearPune,
  } = useSelector((state) => state.villas);

  const {
    priceRange,
    propertyTypes: typeList,
    bedrooms: bhkList,
    popularAmenities,
  } = filterConfig;

  return (
    <aside className="space-y-3.5">
      {/* 1. Price Range Slider */}
      <div className="pb-3 border-b border-sand">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-sans text-sm font-semibold text-charcoal">
            Price Range
          </h3>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => dispatch(resetAllFilters())}
            className="inline-flex items-center gap-1 text-xs text-olive hover:text-forest cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        <RangeSliderInput
          min={priceRange.min}
          max={priceRange.max}
          step={priceRange.step}
          value={maxPrice}
          onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
          minLabel={priceRange.minLabel}
          maxLabel={
            maxPrice >= priceRange.max
              ? priceRange.maxLabel
              : `Up to ₹${(maxPrice / 1000).toFixed(0)}k /night`
          }
        />
      </div>

      {/* 2. Property Type */}
      <div className="pb-3 border-b border-sand">
        <h3 className="font-sans text-sm font-semibold text-ochre-dark mb-2">
          Property Type
        </h3>
        <div className="space-y-1.5">
          {typeList.map((type) => (
            <CheckboxInput
              key={type}
              label={type}
              checked={propertyTypes.includes(type)}
              onChange={() =>
                dispatch(
                  toggleFilterItem({ key: "propertyTypes", value: type })
                )
              }
            />
          ))}
        </div>
      </div>

      {/* 3. Bedrooms (BHK) */}
      <div className="pb-3 border-b border-sand">
        <h3 className="font-sans text-sm font-semibold text-ochre-dark mb-2">
          Bedrooms (BHK)
        </h3>
        <div className="space-y-1.5">
          {bhkList.map((bhk) => (
            <CheckboxInput
              key={bhk}
              label={bhk}
              checked={bedrooms.includes(bhk)}
              onChange={() =>
                dispatch(toggleFilterItem({ key: "bedrooms", value: bhk }))
              }
            />
          ))}
        </div>
      </div>

      {/* 4. Popular Amenities */}
      <div className="pb-3 border-b border-sand">
        <h3 className="font-sans text-sm font-semibold text-ochre-dark mb-2">
          Popular Amenities
        </h3>
        <div className="space-y-1.5">
          {popularAmenities.map((item) => (
            <CheckboxInput
              key={item}
              label={item}
              checked={amenities.includes(item)}
              onChange={() =>
                dispatch(toggleFilterItem({ key: "amenities", value: item }))
              }
            />
          ))}
        </div>
      </div>

      {/* 5. Near By & Travel Distance */}
      <div>
        <h3 className="font-sans text-sm font-semibold text-ochre-dark mb-2">
          Near By & Travel distance
        </h3>
        <div className="space-y-1.5">
          <CheckboxInput
            label="Near Mumbai (under 2.5 hrs)"
            checked={nearMumbai}
            onChange={() => dispatch(toggleBooleanFilter("nearMumbai"))}
          />
          <CheckboxInput
            label="Near Pune (under 1.5 hrs)"
            checked={nearPune}
            onChange={() => dispatch(toggleBooleanFilter("nearPune"))}
          />
        </div>
      </div>
    </aside>
  );
}