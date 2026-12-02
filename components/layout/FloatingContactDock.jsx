"use client";

import { useState } from "react";
import { Phone, MessageSquareText, X, CheckCircle2 } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";
import {
  TextInput,
  PhoneInput,
  TextareaInput,
} from "@/components/ui/FormFields";
import contactData from "@/data/quickContact.json";

function WhatsAppIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export default function FloatingContactDock() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    guests: "",
    notes: "",
  });

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEnquiryOpen(false);
      setFormData({
        name: "",
        countryCode: "+91",
        phone: "",
        guests: "",
        notes: "",
      });
    }, 1800);
  };

  return (
    <>
      {/* Right-Center Floating Dock (Hidden on Mobile, Visible on Tablet & Desktop) */}
      <aside
        aria-label="Quick Contact Actions"
        className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5 bg-white/95 backdrop-blur-md border border-sand shadow-lg rounded-2xl p-2"
      >
        {/* 1. Click to Call */}
        <IconButton
          href={contactData.phone.href}
          external
          variant="bare"
          aria-label={contactData.phone.tooltip}
          size="xl"
          shape="rounded"
          className="group relative text-charcoal hover:bg-forest hover:text-white"
        >
          <Phone className="w-5 h-5" />

          {/* Left Tooltip */}
          <span className="pointer-events-none opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-charcoal text-white text-xs font-medium whitespace-nowrap shadow-md">
            {contactData.phone.tooltip}
          </span>
        </IconButton>

        <span className="w-6 h-px bg-sand" />

        {/* 2. Click to WhatsApp */}
        <IconButton
          href={contactData.whatsapp.href}
          external
          variant="bare"
          target="_blank"
          rel="noreferrer"
          aria-label={contactData.whatsapp.tooltip}
          size="xl"
          shape="rounded"
          className="group relative text-charcoal hover:bg-whatsapp hover:text-white"
        >
          <WhatsAppIcon className="w-5 h-5" />

          {/* Left Tooltip */}
          <span className="pointer-events-none opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-charcoal text-white text-xs font-medium whitespace-nowrap shadow-md">
            {contactData.whatsapp.tooltip}
          </span>
        </IconButton>

        <span className="w-6 h-px bg-sand" />

        {/* 3. Click to Make Enquiry */}
        <IconButton
          onClick={() => setEnquiryOpen(true)}
          variant="bare"
          aria-label={contactData.enquiry.tooltip}
          size="xl"
          shape="rounded"
          className="group relative text-charcoal hover:bg-ochre hover:text-charcoal"
        >
          <MessageSquareText className="w-5 h-5" />

          {/* Left Tooltip */}
          <span className="pointer-events-none opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-charcoal text-white text-xs font-medium whitespace-nowrap shadow-md">
            {contactData.enquiry.tooltip}
          </span>
        </IconButton>
      </aside>

      {/* Quick Enquiry Modal */}
      {enquiryOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-cream border border-sand rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
            <IconButton
              onClick={() => setEnquiryOpen(false)}
              aria-label="Close enquiry modal"
              variant="subtle"
              className="absolute top-5 right-5"
            >
              <X className="w-5 h-5" />
            </IconButton>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-whatsapp mx-auto" />
                <h3 className="font-serif text-2xl text-charcoal">
                  Enquiry Received
                </h3>
                <p className="text-sm text-olive">
                  Our villa specialist will connect with you shortly.
                </p>
              </div>
            ) : (
              <>
                <span className="block eyebrow-label text-ochre-dark">
                  Concierge Desk
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mt-1">
                  {contactData.enquiry.modalTitle}
                </h3>
                <p className="text-xs sm:text-sm text-olive mt-1.5 leading-relaxed">
                  {contactData.enquiry.modalSubtitle}
                </p>

                <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-3.5">
                  <TextInput
                    required
                    aria-label="Your Full Name"
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />

                  <PhoneInput
                    icon={Phone}
                    countryCode={formData.countryCode}
                    onCountryCodeChange={(code) =>
                      setFormData({ ...formData, countryCode: code })
                    }
                    required
                    aria-label="Phone or WhatsApp Number"
                    placeholder="Phone / WhatsApp Number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />

                  <TextInput
                    aria-label="Preferred Dates and Group Size"
                    placeholder="Preferred Dates & Group Size (e.g. 8 Guests)"
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                  />

                  <TextareaInput
                    rows={2}
                    aria-label="Special requests"
                    placeholder="Any special requests (Private pool, pet-friendly, cook)..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                  />

                  <Button type="submit" size="lg" fullWidth>
                    Request Callback
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}