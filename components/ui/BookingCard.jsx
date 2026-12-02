"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import { DateInput, NumberInput } from "@/components/ui/FormFields";
import useClientToday from "@/hooks/useClientToday";

const DEFAULT_CONFIG = {
  defaultNights: 2,
  defaultGuests: 4,
  taxRate: 0.12,
  currencySymbol: "₹",
  perNightLabel: "/ night",
  taxNote: "Excl. taxes",
  checkInLabel: "Check-in",
  checkOutLabel: "Check-out",
  guestsLabel: "Total Guests",
  maxGuestsPrefix: "Max",
  nightSingular: "night",
  nightPlural: "nights",
  taxLabel: "GST & Hospitality Fee (12%)",
  totalLabel: "Total Estimate",
  instantBookCta: "Reserve Villa Now",
  requestBookCta: "Request to Book",
  trustNote: "100% Verified Property • Free cancellation up to 7 days",
  successTitle: "Booking Request Sent!",
  successMessageTemplate:
    "Our Lonavala concierge will confirm availability for {title} shortly.",
  modifyDatesLabel: "Modify Dates",
};

export default function BookingCard({
  pricePerNight,
  maxGuests,
  instantBook = false,
  propertyTitle = "",
  config = {},
  onBookingSubmit,
  className = "",
}) {
  const labels = { ...DEFAULT_CONFIG, ...config };
  const initialGuests = Math.min(
    labels.defaultGuests,
    maxGuests || labels.defaultGuests
  );

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(initialGuests);
  const [booked, setBooked] = useState(false);

  const today = useClientToday();

  const nights =
    checkIn && checkOut && checkOut > checkIn
      ? Math.max(
          1,
          Math.round(
            (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
          )
        )
      : labels.defaultNights;

  const baseAmount = pricePerNight * nights;
  const taxes = Math.round(baseAmount * labels.taxRate);
  const totalAmount = baseAmount + taxes;
  const nightLabel = nights > 1 ? labels.nightPlural : labels.nightSingular;
  const successMessage = labels.successMessageTemplate.replace(
    "{title}",
    propertyTitle
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const safeGuests = Math.max(1, Math.min(maxGuests || 20, Number(guests) || 1));
    setGuests(safeGuests);
    onBookingSubmit?.({
      propertyTitle,
      checkIn,
      checkOut,
      guests: safeGuests,
      nights,
      baseAmount,
      taxes,
      totalAmount,
    });
    setBooked(true);
  };

  return (
    <div className={`card-surface p-6 sm:p-7 ${className}`.trim()}>
      <div className="flex items-baseline justify-between border-b border-sand pb-4">
        <div>
          <span className="text-2xl sm:text-3xl font-bold text-charcoal">
            {labels.currencySymbol}
            {pricePerNight.toLocaleString("en-IN")}
          </span>
          <span className="text-sm text-olive"> {labels.perNightLabel}</span>
        </div>
        <span className="text-xs text-olive">{labels.taxNote}</span>
      </div>

      {booked ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-whatsapp mx-auto" />
          <h3 className="font-serif text-2xl text-charcoal">
            {labels.successTitle}
          </h3>
          <p className="text-xs sm:text-sm text-olive">{successMessage}</p>
          <Button
            variant="outline"
            size="xs"
            onClick={() => setBooked(false)}
            className="mt-2"
          >
            {labels.modifyDatesLabel}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <DateInput
              label={labels.checkInLabel}
              min={today || undefined}
              value={checkIn}
              onChange={(e) => {
                const nextCheckIn = e.target.value;
                setCheckIn(nextCheckIn);
                if (checkOut && nextCheckIn > checkOut) {
                  setCheckOut("");
                }
              }}
            />
            <DateInput
              label={labels.checkOutLabel}
              min={checkIn || today || undefined}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>

          <NumberInput
            label={labels.guestsLabel}
            min={1}
            max={maxGuests}
            value={guests}
            onChange={(e) =>
              setGuests(e.target.value === "" ? "" : Number(e.target.value))
            }
            suffix={maxGuests ? `${labels.maxGuestsPrefix} ${maxGuests}` : undefined}
          />

          {/* Price Breakdown */}
          <div className="bg-cream rounded-2xl p-4 space-y-2 text-xs sm:text-sm border border-sand">
            <div className="flex justify-between text-olive">
              <span>
                {labels.currencySymbol}
                {pricePerNight.toLocaleString("en-IN")} × {nights} {nightLabel}
              </span>
              <span className="text-charcoal font-medium">
                {labels.currencySymbol}
                {baseAmount.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between text-olive">
              <span>{labels.taxLabel}</span>
              <span className="text-charcoal font-medium">
                {labels.currencySymbol}
                {taxes.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="border-t border-sand pt-2 flex justify-between font-bold text-charcoal text-sm sm:text-base">
              <span>{labels.totalLabel}</span>
              <span>
                {labels.currencySymbol}
                {totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <Button type="submit" size="lg" fullWidth>
            {instantBook ? labels.instantBookCta : labels.requestBookCta}
          </Button>

          {labels.trustNote && (
            <p className="flex items-center justify-center gap-1.5 text-xs text-olive pt-1">
              <ShieldCheck className="w-4 h-4 text-charcoal shrink-0" />
              <span>{labels.trustNote}</span>
            </p>
          )}
        </form>
      )}
    </div>
  );
}
