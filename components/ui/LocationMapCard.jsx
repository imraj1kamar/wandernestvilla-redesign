"use client";

import { MapPin, Navigation, Car, Compass } from "lucide-react";

export default function LocationMapCard({
  mapData,
  title,
  location,
  city,
  drivePuneHrs,
  driveMumbaiHrs,
  compact = false,
}) {
  const fallbackQuery = encodeURIComponent(
    `${title}, ${location}, ${city}, Maharashtra`
  );

  const embedUrl =
    mapData?.embedUrl ||
    `https://maps.google.com/maps?q=${fallbackQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  const externalMapUrl =
    mapData?.externalMapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${fallbackQuery}`;

  const addressText = mapData?.addressLabel || `${location}, ${city}`;
  const landmarks = mapData?.landmarks || [];

  return (
    <div className="card-surface overflow-hidden">
      {/* Top Info & Directions Bar */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sand bg-white">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-ochre shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-sm sm:text-base text-charcoal">
              {title} — {addressText}
            </h3>
            <p className="text-xs text-olive flex flex-wrap items-center gap-2 mt-0.5">
              <span className="inline-flex items-center gap-1">
                <Car className="w-3.5 h-3.5 text-ochre" />
                {driveMumbaiHrs} hrs from Mumbai • {drivePuneHrs} hrs from Pune
              </span>
            </p>
          </div>
        </div>

        <a
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline py-2 px-4 text-xs self-start sm:self-auto"
        >
          <Navigation className="w-3.5 h-3.5 text-ochre" />
          <span>Open in Google Maps</span>
        </a>
      </div>

      {/* Embedded Interactive Map */}
      <div className={`w-full ${compact ? "h-60" : "h-72 sm:h-80"} bg-sand/50`}>
        <iframe
          title={`Map location of ${title}`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
      </div>

      {/* Nearby Landmarks Strip (Full View Only) */}
      {!compact && landmarks.length > 0 && (
        <div className="px-5 py-3.5 bg-sand/40 border-t border-sand flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-charcoal mr-1">
            <Compass className="w-3.5 h-3.5 text-ochre" />
            Nearby:
          </span>
          {landmarks.map((place) => (
            <span
              key={place}
              className="text-xs px-3 py-1 rounded-full bg-white border border-sand text-olive"
            >
              {place}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}