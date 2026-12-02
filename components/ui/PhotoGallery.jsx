"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Images, X, ChevronLeft, ChevronRight } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";

export default function PhotoGallery({
  images = [],
  fallbackImage,
  title = "Property Gallery",
  className = "container-page mb-10",
}) {
  // Normalize string URLs ya { id, url, alt, label } objects
  const normalizedImages =
    images.length > 0
      ? images.map((img, idx) =>
          typeof img === "string"
            ? { id: `img-${idx}`, url: img, alt: `${title} - Photo ${idx + 1}` }
            : {
                id: img.id || `img-${idx}`,
                url: img.url,
                alt: img.alt || `${title} - Photo ${idx + 1}`,
                label: img.label,
              }
        )
      : fallbackImage
      ? [{ id: "fallback", url: fallbackImage, alt: title }]
      : [];

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const isOpen = lightboxIndex !== null;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % normalizedImages.length
    );
  }, [normalizedImages.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + normalizedImages.length) % normalizedImages.length
    );
  }, [normalizedImages.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleNext, handlePrev]);

  if (normalizedImages.length === 0) return null;

  const primary = normalizedImages[0];
  const sideThumbnails = normalizedImages.slice(1, 5);
  const hasMultiple = normalizedImages.length > 1;

  return (
    <div className={className}>
      {/* Main Gallery Showcase */}
      {!hasMultiple ? (
        <div
          onClick={() => setLightboxIndex(0)}
          className="relative h-[320px] sm:h-[440px] lg:h-[500px] rounded-3xl overflow-hidden border border-sand shadow-sm cursor-pointer group"
        >
          <Image
            src={primary.url}
            alt={primary.alt}
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover group-hover:scale-103 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-3 h-[340px] sm:h-[440px] lg:h-[500px] rounded-3xl overflow-hidden border border-sand shadow-sm bg-sand/30">
          {/* Left Hero Image */}
          <div
            onClick={() => setLightboxIndex(0)}
            className={`${
              sideThumbnails.length >= 2 ? "md:col-span-7" : "md:col-span-8"
            } relative h-full overflow-hidden cursor-pointer group`}
          >
            <Image
              src={primary.url}
              alt={primary.alt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {primary.label && (
              <span className="badge-overlay absolute bottom-4 left-4">
                {primary.label}
              </span>
            )}
          </div>

          {/* Right Thumbnails Grid */}
          <div
            className={`hidden md:grid ${
              sideThumbnails.length >= 2
                ? "md:col-span-5 grid-cols-2 grid-rows-2"
                : "md:col-span-4 grid-cols-1"
            } gap-3 h-full`}
          >
            {sideThumbnails.map((img, idx) => {
              const actualIndex = idx + 1;
              const isLastVisible = idx === sideThumbnails.length - 1;
              const remainingCount = normalizedImages.length - 5;

              return (
                <div
                  key={img.id}
                  onClick={() => setLightboxIndex(actualIndex)}
                  className="relative w-full h-full overflow-hidden cursor-pointer group"
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 22vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {isLastVisible && remainingCount > 0 && (
                    <div className="absolute inset-0 bg-charcoal/55 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        +{remainingCount} more
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Floating "Show all photos" Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLightboxIndex(0)}
            leftIcon={<Images className="w-4 h-4 text-ochre" />}
            className="absolute bottom-4 right-4 rounded-full bg-white/95 hover:bg-white font-semibold shadow-md"
          >
            Show all {normalizedImages.length} photos
          </Button>
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white">
            <div className="text-xs sm:text-sm">
              <span className="font-semibold">
                {lightboxIndex + 1} / {normalizedImages.length}
              </span>
              {normalizedImages[lightboxIndex]?.label && (
                <span className="text-white/75 ml-2">
                  — {normalizedImages[lightboxIndex].label}
                </span>
              )}
            </div>

            <IconButton
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              variant="glass-dark"
            >
              <X className="w-5 h-5" />
            </IconButton>
          </div>

          {/* Center Image + Prev/Next Controls */}
          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            {hasMultiple && (
              <IconButton
                onClick={handlePrev}
                aria-label="Previous photo"
                variant="glass"
                size="lg"
                className="absolute left-1 sm:left-4 z-10 shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </IconButton>
            )}

            <div className="relative w-full max-w-5xl h-[70vh] sm:h-[75vh] mx-auto">
              <Image
                src={normalizedImages[lightboxIndex].url}
                alt={normalizedImages[lightboxIndex].alt}
                fill
                loading="eager"
                sizes="90vw"
                className="object-contain rounded-2xl"
              />
            </div>

            {hasMultiple && (
              <IconButton
                onClick={handleNext}
                aria-label="Next photo"
                variant="glass"
                size="lg"
                className="absolute right-1 sm:right-4 z-10 shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </IconButton>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {hasMultiple && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-1">
              {normalizedImages.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative w-14 h-10 sm:w-16 sm:h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                    idx === lightboxIndex
                      ? "border-ochre scale-105 opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}