"use client";

import { useState, useEffect } from "react";
import { Star, X, CheckCircle2 } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";
import {
  TextInput,
  SelectInput,
  TextareaInput,
} from "@/components/ui/FormFields";

const STAY_TYPES = [
  "Family Weekend",
  "Group Getaway",
  "Couple Escape",
  "Pet-Friendly Trip",
  "Celebration Stay",
];

const INITIAL_FORM = {
  author: "",
  location: "",
  stayType: "Family Weekend",
  rating: 5,
  quote: "",
};

export default function WriteReviewModal({
  open,
  onClose,
  subheading = "Share Your Experience",
  heading = "Write a Review",
  successMessage = "Your story has been added to our guest reviews.",
  locationLabel = "City",
  locationPlaceholder = "e.g. Mumbai / Pune",
  showStayType = true,
  onSubmitReview,
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.author.trim() || !form.quote.trim()) return;

    onSubmitReview?.({
      id: `user-rev-${Date.now()}`,
      author: form.author.trim(),
      location: form.location.trim() || "Mumbai / Pune",
      date: new Date().toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      }),
      rating: form.rating,
      stayType: form.stayType,
      quote: form.quote.trim(),
    });

    setSubmitted(true);

    setTimeout(() => {
      onClose?.();
      setTimeout(() => {
        setSubmitted(false);
        setForm(INITIAL_FORM);
      }, 300);
    }, 1100);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      onClick={() => onClose?.()}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ease-out ${
        open
          ? "opacity-100 pointer-events-auto bg-charcoal/55 backdrop-blur-xs"
          : "opacity-0 pointer-events-none bg-charcoal/0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg bg-cream rounded-3xl border border-sand shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-5 scale-95"
        }`}
      >
        {/* Obsidian Charcoal Modal Header */}
        <div className="bg-charcoal text-cream px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-medium text-ochre-light">{subheading}</span>
            <h3 className="font-serif text-2xl font-normal mt-0.5">
              {heading}
            </h3>
          </div>

          <IconButton
            variant="glass-dark"
            size="sm"
            onClick={() => onClose?.()}
            aria-label="Close review form"
          >
            <X className="w-4 h-4" />
          </IconButton>
        </div>

        {/* Modal Form Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-10 text-center space-y-2.5">
              <CheckCircle2 className="w-12 h-12 text-whatsapp mx-auto" />
              <h4 className="font-serif text-2xl text-charcoal">
                Thank You for Your Review!
              </h4>
              <p className="text-xs sm:text-sm text-olive">{successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Interactive Star Rating Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-olive mb-1.5">
                  Your Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      suppressHydrationWarning
                      onClick={() =>
                        setForm((prev) => ({ ...prev, rating: star }))
                      }
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= form.rating
                            ? "fill-ochre text-ochre"
                            : "text-olive/35"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-semibold text-charcoal ml-2">
                    {form.rating} / 5
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <TextInput
                  label="Your Name"
                  required
                  placeholder="e.g. Rohan Deshmukh"
                  value={form.author}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, author: e.target.value }))
                  }
                />

                <TextInput
                  label={locationLabel}
                  placeholder={locationPlaceholder}
                  value={form.location}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, location: e.target.value }))
                  }
                />
              </div>

              {showStayType && (
                <SelectInput
                  label="Stay Type"
                  options={STAY_TYPES}
                  value={form.stayType}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, stayType: e.target.value }))
                  }
                />
              )}

              <TextareaInput
                label="Your Review"
                rows={3}
                required
                placeholder="Tell future guests what you loved about the pool, views, food, or hospitality..."
                value={form.quote}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, quote: e.target.value }))
                }
              />

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onClose?.()}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Submit Review
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
