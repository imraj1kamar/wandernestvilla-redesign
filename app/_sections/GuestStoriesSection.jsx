"use client";

import { useState, useEffect, useCallback } from "react";
import { PenLine } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  CarouselNavButtons,
  CarouselDots,
} from "@/components/ui/CarouselControls";
import ReviewCard from "@/components/ui/ReviewCard";
import WriteReviewModal from "@/components/ui/WriteReviewModal";
import reviewsData from "@/data/reviews.json";

export default function GuestStoriesSection({ autoPlayMs = 4000 }) {
  const [addedReviews, setAddedReviews] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const items = [...addedReviews, ...(reviewsData.items || [])];
  const total = items.length;

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || modalOpen || total <= 1) return;
    const timer = setInterval(handleNext, autoPlayMs);
    return () => clearInterval(timer);
  }, [isPaused, modalOpen, total, autoPlayMs, handleNext]);

  // Ek baar mein desktop par 4 cards dikhayenge
  const visibleCount = Math.min(4, total);
  const visibleReviews = Array.from({ length: visibleCount }, (_, offset) => {
    return items[(activeIndex + offset) % total];
  });

  return (
    <section className="container-page section-padding">
      <SectionHeader title={reviewsData.heading}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setModalOpen(true)}
          leftIcon={<PenLine className="w-4 h-4 text-charcoal" />}
          className="border-0 bg-transparent hover:bg-transparent text-forest hover:text-ochre-dark font-medium px-2 py-1"
        >
          <span>Write a Review</span>
        </Button>
      </SectionHeader>

      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* 4-Column Desktop Review Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Prev / Dots / Next Controls */}
        {total > 1 && (
          <CarouselNavButtons
            onPrev={handlePrev}
            onNext={handleNext}
            prevLabel="Previous review"
            nextLabel="Next review"
            className="justify-center gap-4 mt-8"
          >
            <CarouselDots
              items={items}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              labelPrefix="Show review"
            />
          </CarouselNavButtons>
        )}
      </div>

      <WriteReviewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        heading="Write a Review"
        locationLabel="Route / City"
        locationPlaceholder="e.g. Mumbai / Pune"
        showStayType={false}
        successMessage="Your story has been added to our guest stories."
        onSubmitReview={(newReview) => {
          setAddedReviews((prev) => [
            {
              id: newReview.id,
              rating: newReview.rating,
              quote: newReview.quote,
              route: newReview.location,
              author: newReview.author,
            },
            ...prev,
          ]);
          setActiveIndex(0);
        }}
      />
    </section>
  );
}
