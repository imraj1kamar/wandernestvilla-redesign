"use client";

import { Star, MapPin } from "lucide-react";

export default function PageHeader({
  badge,
  title,
  subtitle,
  rating,
  reviewsCount,
  reviewsLabel = "verified reviews",
  location,
  metaItems = [],
  actions,
  className = "container-page flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6",
}) {
  const hasMeta =
    rating !== undefined || Boolean(location) || metaItems.length > 0;

  return (
    <div className={className}>
      <div>
        {badge && <span className="badge-overlay mb-2.5">{badge}</span>}

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-xs sm:text-sm text-charcoal/80 mt-2 max-w-2xl">
            {subtitle}
          </p>
        )}

        {hasMeta && (
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-olive mt-2.5">
            {rating !== undefined && (
              <span className="inline-flex items-center gap-1 text-charcoal font-semibold">
                <Star className="w-4 h-4 fill-ochre text-ochre" />
                {rating}
                {reviewsCount !== undefined && (
                  <span className="font-normal text-olive ml-0.5">
                    ({reviewsCount} {reviewsLabel})
                  </span>
                )}
              </span>
            )}

            {rating !== undefined && (location || metaItems.length > 0) && (
              <span>•</span>
            )}

            {location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4 text-charcoal" />
                {location}
              </span>
            )}

            {metaItems.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                {(location || idx > 0) && <span>•</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {actions && (
        <div className="flex items-center gap-2.5 shrink-0">{actions}</div>
      )}
    </div>
  );
}