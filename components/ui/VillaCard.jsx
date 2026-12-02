"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, BedDouble, Users, Car } from "lucide-react";
import BrandIcon from "@/components/ui/BrandIcon";
import Button from "@/components/ui/Button";

function VillaImageFrame({
  villa,
  showInstantBadge,
  wrapperClass,
  heightClass,
  sizes,
}) {
  return (
    <div className={wrapperClass}>
      <div className={`relative ${heightClass} rounded-2xl overflow-hidden bg-sand`}>
        <Link
          href={`/villas/${villa.slug}`}
          className="relative block w-full h-full"
        >
          <Image
            src={villa.image}
            alt={villa.title}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </Link>

        {villa.badge && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-charcoal/75 backdrop-blur-xs text-white text-[11px] font-medium">
            <Star className="w-3 h-3 fill-ochre text-ochre" />
            {villa.badge}
          </span>
        )}

        {showInstantBadge && villa.instantBook && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest/90 backdrop-blur-xs text-white text-[11px] font-medium">
            <BrandIcon name="instant-reserve" className="w-3.5 h-3.5 text-ochre" />
            Instant Book
          </span>
        )}
      </div>
    </div>
  );
}

function VillaPriceFooter({
  slug,
  pricePerNight,
  showTaxNote,
  ctaLabel,
  priceClass,
  buttonClass,
  containerClass,
}) {
  return (
    <div className={containerClass}>
      <div>
        <div>
          <span className={`${priceClass} font-bold text-charcoal`}>
            ₹{pricePerNight.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-charcoal/80"> / night</span>
        </div>
        {showTaxNote && (
          <span className="block text-[11px] text-olive mt-0.5">
            Excl. taxes
          </span>
        )}
      </div>

      <Button
        href={`/villas/${slug}`}
        variant="outline"
        size="sm"
        className={buttonClass}
      >
        {ctaLabel}
      </Button>
    </div>
  );
}

export default function VillaCard({
  villa,
  variant = "compact",
  layout = "grid",
}) {
  const isDetailed = variant === "detailed";
  const isHorizontal = variant === "horizontal";
  const isList = layout === "list";

  if (isHorizontal) {
    return (
      <article className="bg-cream rounded-xl border border-sand overflow-hidden flex items-stretch w-full min-w-0 hover:border-charcoal/40 transition-colors">
        <Link
          href={`/villas/${villa.slug}`}
          className="relative w-32 sm:w-44 min-h-[128px] shrink-0 bg-sand overflow-hidden block group"
        >
          <Image
            src={villa.image}
            alt={villa.title}
            fill
            sizes="(max-width: 640px) 128px, 176px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between min-w-0">
          <div className="min-w-0">
            <Link href={`/villas/${villa.slug}`}>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-charcoal hover:text-forest transition-colors leading-snug truncate">
                {villa.title}
              </h3>
            </Link>
            <p className="font-sans font-normal text-xs sm:text-sm text-olive mt-1 truncate">
              {villa.specsLine || `${villa.bhk} BHK • ${villa.location}`}
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-sand flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-sm sm:text-base font-bold text-charcoal">
                ₹{villa.pricePerNight.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-olive"> / night</span>
            </div>
            <Button
              href={`/villas/${villa.slug}`}
              variant="outline"
              size="xs"
              className="shrink-0"
            >
              Explore Stay
            </Button>
          </div>
        </div>
      </article>
    );
  }

  if (isList) {
    return (
      <article className="bg-white rounded-xl border border-sand hover:border-charcoal/40 transition-colors duration-200 flex flex-col md:flex-row overflow-hidden">
        <VillaImageFrame
          villa={villa}
          showInstantBadge
          wrapperClass="p-3.5 md:pr-0 md:w-72 lg:w-80 shrink-0 flex flex-col"
          heightClass="h-56 md:flex-1 md:min-h-[230px]"
          sizes="(max-width: 768px) 100vw, 320px"
        />

        <div className="p-5 flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <Link href={`/villas/${villa.slug}`}>
                  <h3 className="font-serif font-bold text-xl sm:text-[22px] text-charcoal hover:text-forest transition-colors leading-snug">
                    {villa.title}, {villa.location}
                  </h3>
                </Link>
                <p className="text-xs text-olive mt-0.5">{villa.type}</p>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cream border border-sand text-xs shrink-0">
                <Star className="w-3.5 h-3.5 fill-ochre text-ochre" />
                <span className="font-bold text-charcoal">{villa.rating}</span>
                <span className="text-olive">({villa.reviewsCount})</span>
              </div>
            </div>

            {villa.about && (
              <p className="text-xs sm:text-sm text-olive leading-relaxed mt-2.5 line-clamp-2">
                {villa.about}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-charcoal/90 mt-3">
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5 text-charcoal" />
                {villa.bhk} BHK
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-charcoal" />
                Up to {villa.maxGuests} Guests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-charcoal" />
                {villa.driveMumbaiHrs}h Mumbai • {villa.drivePuneHrs}h Pune
              </span>
            </div>

            {villa.amenities?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {villa.amenities.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-0.5 rounded-full bg-sand/60 text-charcoal text-[11px] font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          <VillaPriceFooter
            slug={villa.slug}
            pricePerNight={villa.pricePerNight}
            showTaxNote
            ctaLabel="Explore Stay"
            priceClass="text-xl"
            buttonClass="px-5 py-2.5 shrink-0"
            containerClass="mt-4 pt-3.5 border-t border-sand/70 flex flex-wrap items-center justify-between gap-3"
          />
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-xl border border-sand hover:border-charcoal/40 transition-colors duration-200 flex flex-col w-full h-full min-w-0 overflow-hidden">
      <VillaImageFrame
        villa={villa}
        showInstantBadge={isDetailed}
        wrapperClass={isDetailed ? "p-3 pb-0" : "p-3.5 pb-0"}
        heightClass={isDetailed ? "h-48 sm:h-52" : "h-52"}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
      />

      <div
        className={`${
          isDetailed ? "p-4 pt-3.5" : "p-5 pt-4"
        } flex-1 flex flex-col justify-between min-w-0`}
      >
        <div className="min-w-0">
          <Link href={`/villas/${villa.slug}`}>
            <h3
              className={`font-serif font-bold ${
                isDetailed
                  ? "text-lg line-clamp-2"
                  : "text-lg sm:text-xl"
              } text-charcoal hover:text-forest transition-colors leading-snug`}
            >
              {villa.title}, {villa.location}
            </h3>
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs text-olive mt-1">
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-ochre text-ochre" />
              <span className="font-bold text-charcoal">{villa.rating}</span>
              <span>({villa.reviewsCount} reviews)</span>
            </span>
            {isDetailed && (
              <span className="text-[11px] font-medium text-charcoal/75">
                {villa.bhk} BHK • {villa.maxGuests} Guests
              </span>
            )}
          </div>

          <p className="font-sans font-normal text-xs sm:text-sm text-olive mt-2 line-clamp-1">
            {villa.specsLine}
          </p>

          <p className="text-xs text-charcoal/85 mt-1">
            {isDetailed && (
              <strong className="font-semibold text-charcoal">
                Drive Time:{" "}
              </strong>
            )}
            {villa.driveMumbaiHrs}h Mumbai • {villa.drivePuneHrs}h Pune
          </p>

          {isDetailed && villa.highlights?.length > 0 && (
            <p className="text-xs text-charcoal/85 mt-1 line-clamp-1">
              <strong className="font-semibold text-charcoal">
                Highlights:{" "}
              </strong>
              {villa.highlights.join(" • ")}
            </p>
          )}
        </div>

        <VillaPriceFooter
          slug={villa.slug}
          pricePerNight={villa.pricePerNight}
          showTaxNote={isDetailed}
          ctaLabel={isDetailed ? "Explore Stay" : "Discover Stay"}
          priceClass={isDetailed ? "text-base sm:text-lg" : "text-lg sm:text-[19px]"}
          buttonClass="px-4 py-2 shrink-0"
          containerClass="mt-4 pt-3 border-t border-sand/60 flex flex-wrap items-end justify-between gap-2"
        />
      </div>
    </article>
  );
}
