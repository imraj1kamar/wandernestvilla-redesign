"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, CheckCircle2, ArrowLeft, Sparkles, Phone } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";
import { TextInput, PhoneInput } from "@/components/ui/FormFields";
import authData from "@/data/auth.json";

export function AuthContent({ onSuccess, isPage = false }) {
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState("phone"); // "phone" | "otp" | "done"
  const [otp, setOtp] = useState("");

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 8) return;
    setStep("otp");
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.length < 4) return;
    setStep("done");
    setTimeout(() => {
      if (onSuccess) onSuccess();
      setTimeout(() => {
        setStep("phone");
        setOtp("");
      }, 350);
    }, 1200);
  };

  return (
    <div
      className={`bg-cream overflow-hidden ${
        isPage
          ? "rounded-3xl border border-sand shadow-md max-w-md mx-auto"
          : "rounded-3xl"
      }`}
    >
      {/* Top Deep Forest Green Boutique Header */}
      <div className="relative bg-forest text-cream px-6 sm:px-8 pt-8 pb-7 overflow-hidden">
        {/* Subtle Organic Gold Arc Decoration */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 120"
          fill="none"
          className="absolute -right-8 -top-6 w-44 h-auto opacity-30 pointer-events-none"
        >
          <circle cx="160" cy="40" r="85" stroke="var(--color-ochre)" strokeWidth="1.5" />
          <circle cx="160" cy="40" r="60" stroke="var(--color-ochre)" strokeWidth="1" />
        </svg>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-ochre text-xs font-medium mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{authData.header.badge}</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-cream leading-snug">
          {authData.header.title}
        </h2>
        <p className="text-xs sm:text-sm text-cream/75 mt-1.5 leading-relaxed">
          {authData.header.subtitle}
        </p>

      
      </div>

      {/* Bottom Warm Cream Form Body */}
      <div className="p-6 sm:p-8 bg-cream">
        {step === "done" ? (
          <div className="py-8 text-center space-y-2.5">
            <div className="w-12 h-12 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl text-charcoal">
              You’re Signed In
            </h3>
            <p className="text-xs sm:text-sm text-olive">
              Welcome back, {countryCode} {phone}
            </p>
          </div>
        ) : step === "otp" ? (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setStep("phone")}
              leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
              className="px-0 hover:bg-transparent"
            >
              Edit mobile number
            </Button>

            <div>
              <label className="block text-sm font-semibold text-charcoal">
                {authData.form.otpLabel}
              </label>
              <p className="text-xs text-olive mt-0.5">
                {authData.form.otpSubtitle}{" "}
                <strong className="text-charcoal">
                  {countryCode} {phone}
                </strong>
              </p>
            </div>

            <TextInput
              inputMode="numeric"
              maxLength={4}
              required
              autoFocus
              aria-label={authData.form.otpLabel}
              placeholder="•  •  •  •"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              inputClassName="py-3.5 text-center text-xl tracking-[0.55em] font-semibold"
            />

            <Button type="submit" size="lg" fullWidth className="font-semibold">
              {authData.form.verifyLabel}
            </Button>
          </form>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <PhoneInput
              id="login-phone-input"
              label={authData.form.phoneLabel}
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              countryCodes={authData.form.countryCodes}
              icon={Phone}
              required
              placeholder={authData.form.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputClassName="py-3.5 text-sm font-medium"
            />

            <Button type="submit" variant="accent" size="lg" fullWidth>
              {authData.form.continueLabel}
            </Button>
          </form>
        )}

        {/* Legal Footer */}
        <p className="text-[11px] text-olive text-center mt-6 leading-relaxed">
          {authData.form.termsText}{" "}
          <Link
            href={authData.form.termsLink.href}
            className="text-forest font-semibold hover:underline"
          >
            {authData.form.termsLink.label}
          </Link>{" "}
          &{" "}
          <Link
            href={authData.form.privacyLink.href}
            className="text-forest font-semibold hover:underline"
          >
            {authData.form.privacyLink.label}
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

export default function LoginModal({ open, onClose }) {
  // Escape key se smooth close
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      onClick={onClose}
      className={`hidden md:flex fixed inset-0 z-50 items-center justify-center p-4 transition-all duration-300 ease-out ${
        open
          ? "opacity-100 pointer-events-auto bg-charcoal/50 backdrop-blur-xs"
          : "opacity-0 pointer-events-none bg-charcoal/0 backdrop-blur-none"
      }`}
    >
      {/* Modal Card with Smooth Scale & Slide-Up Transition */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-md rounded-3xl shadow-2xl border border-sand overflow-hidden transition-all duration-300 ease-out ${
          open
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-5 scale-95"
        }`}
      >
        <IconButton
          onClick={onClose}
          aria-label="Close login modal"
          variant="glass-dark"
          size="sm"
          className="absolute top-4 right-4 z-10 text-cream"
        >
          <X className="w-4 h-4" />
        </IconButton>

        <AuthContent onSuccess={onClose} />
      </div>
    </div>
  );
}