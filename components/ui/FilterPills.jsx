"use client";

import Button from "@/components/ui/Button";
import BrandIcon from "@/components/ui/BrandIcon";

const DEFAULT_HERO_PILLS = [
  {
    id: "private-pool",
    label: "Villas with Private Pools",
    value: "Private Pool",
    href: "/villas?amenity=Private+Pool",
    icon: "infinity-pool",
  },
  {
    id: "hill-mist",
    label: "Hill & Mist Views",
    value: "Mist-Facing",
    href: "/villas?amenity=Mist-Facing",
    icon: "ocean-view",
  },
  {
    id: "pet-friendly",
    label: "Pet Friendly",
    value: "Pet Friendly",
    href: "/villas?amenity=Pet+Friendly",
    icon: "pet-friendly",
  },
  {
    id: "group-getaways",
    label: "Group Getaways",
    value: "4-5 BHK",
    href: "/villas?bhk=4-5+BHK",
    icon: "private-villa",
  },
];

export default function FilterPills({
  items = DEFAULT_HERO_PILLS,
  activeValues = [],
  onToggle,
  align = "center",
}) {
  const alignmentClass =
    align === "left" ? "justify-start" : "justify-center";

  return (
    <div className={`flex flex-wrap items-center gap-2.5 sm:gap-3 ${alignmentClass}`}>
      {items.map((pill) => {
        const isActive = activeValues.includes(pill.value);

        return (
          <Button
            key={pill.id || pill.label}
            variant={isActive ? "pill-active" : "pill"}
            href={onToggle ? undefined : pill.href}
            onClick={onToggle ? () => onToggle(pill.value) : undefined}
            leftIcon={
              pill.icon ? (
                <BrandIcon
                  name={pill.icon}
                  className={`w-4 h-4 ${
                    isActive ? "text-white" : "text-charcoal"
                  }`}
                />
              ) : null
            }
            className="gap-1.5"
          >
            <span>{pill.label}</span>
          </Button>
        );
      })}
    </div>
  );
}