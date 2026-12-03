"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactForm({ formConfig }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "Lonavala & Khandala",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white border border-sand p-8 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} />
        </div>
        <h3 className="font-serif text-2xl font-bold text-charcoal">
          {formConfig.successTitle}
        </h3>
        <p className="text-sm text-olive max-w-md mx-auto leading-relaxed">
          {formConfig.successMessage}
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              destination: "Lonavala & Khandala",
              message: "",
            });
          }}
          className="text-xs font-semibold uppercase tracking-[0.08em] text-forest hover:text-forest-dark pt-2"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-sand p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl font-bold text-charcoal">
          {formConfig.heading}
        </h2>
        <p className="text-xs sm:text-sm text-olive mt-1">
          {formConfig.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-charcoal mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Aarav Mehta"
            className="w-full rounded-lg border border-sand bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-olive/60 focus:outline-none focus:border-forest"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-charcoal mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="aarav@example.com"
            className="w-full rounded-lg border border-sand bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-olive/60 focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-charcoal mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98200 00000"
            className="w-full rounded-lg border border-sand bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-olive/60 focus:outline-none focus:border-forest"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-charcoal mb-1.5">
            Preferred Destination
          </label>
          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="w-full rounded-lg border border-sand bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-forest"
          >
            <option value="Lonavala & Khandala">Lonavala & Khandala</option>
            <option value="Alibaug">Alibaug</option>
            <option value="Karjat">Karjat</option>
            <option value="Pawna Lake">Pawna Lake</option>
            <option value="Igatpuri">Igatpuri</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-charcoal mb-1.5">
          Dates, Group Size & Preferences
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your check-in dates, number of guests, or any special requests..."
          className="w-full rounded-lg border border-sand bg-cream/40 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-olive/60 focus:outline-none focus:border-forest resize-none"
        />
      </div>

      <button
        type="submit"
        className="btn-primary inline-flex items-center justify-center gap-2 w-full sm:w-auto"
      >
        <Send className="w-4 h-4" strokeWidth={1.75} />
        <span>{formConfig.submitLabel}</span>
      </button>
    </form>
  );
}
