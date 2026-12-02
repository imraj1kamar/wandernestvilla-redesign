"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, MapPin, PenLine } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  CarouselNavButtons,
  CarouselDots,
} from "@/components/ui/CarouselControls";
import WriteReviewModal from "@/components/ui/WriteReviewModal";

export default function VillaReviewsSection({
  title = "Guest Reviews",
  villaTitle,
  rating,
  reviewsCount,
  initialReviews = [],
  autoPlayMs = 4500,
}) {
  const [addedReviews, setAddedReviews] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const reviews = [...addedReviews, ...initialReviews];
  const total = reviews.length;

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-play timer (pauses on hover or when modal is open)
  useEffect(() => {
    if (isPaused || modalOpen || total <= 1) return;
    const timer = setInterval(handleNext, autoPlayMs);
    return () => clearInterval(timer);
  }, [isPaused, modalOpen, total, autoPlayMs, handleNext]);

  // Show at least 3 reviews simultaneously when available, locked in a fixed-height grid
  const visibleCount = Math.min(3, total);
  const visibleReviews = Array.from({ length: visibleCount }, (_, offset) => {
    return reviews[(activeIndex + offset) % total];
  });

  return (
    <div className="min-w-0">
      {/* Section Header + Write Review Button */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h3 className="font-serif text-2xl text-charcoal">{title}</h3>
          <p className="text-xs sm:text-sm text-olive inline-flex items-center gap-1.5 mt-1">
            <Star className="w-4 h-4 fill-ochre text-ochre" />
            <span className="font-semibold text-charcoal">{rating}</span>
            <span>({reviewsCount + addedReviews.length} verified reviews)</span>
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => setModalOpen(true)}
          leftIcon={<PenLine className="w-4 h-4 text-ochre" />}
        >
          <span>Write a Review</span>
        </Button>
      </div>

      {/* Inline 3-Card Auto-Play Grid (Fixed height so sticky sidebar never shifts) */}
      {total === 0 ? (
        <div className="card-surface p-8 text-center text-sm text-olive">
          No reviews yet for {villaTitle}. Be the first to share your stay
          experience!
        </div>
      ) : (
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="space-y-4 min-w-0 overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-0">
            {visibleReviews.map((rev) => (
              <article
                key={rev.id}
                className="card-surface p-4 sm:p-5 bg-white h-[240px] md:h-[272px] flex flex-col justify-between min-w-0"
              >
                <div className="min-h-0 flex-1 flex flex-col">
                  <div className="flex items-center gap-1 shrink-0">
                    {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-ochre text-ochre"
                      />
                    ))}
                  </div>

                  <div className="h-6 mt-2 flex items-center shrink-0">
                    {rev.stayType && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-sand/70 text-charcoal text-[10px] font-medium truncate max-w-full">
                        {rev.stayType}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-xs sm:text-[13px] text-charcoal/90 leading-relaxed line-clamp-5">
                    “{rev.quote}”
                  </p>
                </div>

                {/* Reviewer Info */}
                <div className="mt-3 pt-3 border-t border-sand/70 shrink-0 min-w-0">
                  <p className="text-xs font-semibold text-charcoal truncate">
                    {rev.author}
                  </p>
                  <p className="text-[11px] text-olive flex items-center gap-1 mt-0.5 min-w-0">
                    <MapPin className="w-3 h-3 text-ochre shrink-0" />
                    <span className="truncate">
                      {rev.location}
                      {rev.date ? ` • ${rev.date}` : ""}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Carousel Controls */}
          {total > 1 && (
            <CarouselNavButtons
              onPrev={handlePrev}
              onNext={handleNext}
              prevLabel="Previous review"
              nextLabel="Next review"
              buttonClassName="bg-cream"
              className="justify-between gap-4 pt-1 w-full"
            >
              <CarouselDots
                items={reviews}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
                labelPrefix="Show review"
              />
            </CarouselNavButtons>
          )}
        </div>
      )}

      <WriteReviewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        heading={`Review ${villaTitle}`}
        successMessage={`Your story has been added to ${villaTitle}’s guest reviews.`}
        onSubmitReview={(newReview) => {
          setAddedReviews((prev) => [newReview, ...prev]);
          setActiveIndex(0);
        }}
      />
    </div>
  );
}
