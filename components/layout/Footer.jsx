"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Check } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { EmailInput } from "@/components/ui/FormFields";
import footerData from "@/data/footer.json";
import navigationData from "@/data/navigation.json";

function SocialIcon({ id }) {
  const baseProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    className: "icon-minimal w-4 h-4",
  };

  if (id === "facebook") {
    return (
      <svg {...baseProps}>
        <path d="M17 2h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg {...baseProps}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    );
  }
  if (id === "twitter") {
    return (
      <svg {...baseProps}>
        <path d="M4 4l11.7 16H20L8.3 4H4z" />
        <path d="M4 20l6.8-6.8" />
        <path d="M13.2 10.8L20 4" />
      </svg>
    );
  }
  return (
    <svg {...baseProps}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <polygon points="10 9 16 12 10 15 10 9" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-charcoal text-cream mt-12 border-t border-white/10">
      <div className="container-page pt-14 pb-8">
        {/* Brand Row */}
        <div className="mb-10">
          <Link href={navigationData.brand.homeHref} className="inline-flex items-center">
            <Image
              src={navigationData.brand.logo}
              alt={navigationData.brand.name}
              width={220}
              height={48}
              className="h-9 lg:h-10 w-auto object-contain mix-blend-screen"
            />
          </Link>
        </div>

        {/* Top Columns + Weekend Club Newsletter */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* 4 Link Columns (from JSON) */}
          {footerData.columns.map((col) => (
            <div key={col.id} className="lg:col-span-2">
              <h3 className="font-serif text-lg font-bold text-ochre mb-4">
                {col.title || col.heading}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Right: Join our Weekend Club */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4 lg:pl-4">
            <h3 className="font-serif text-xl font-bold text-ochre">
              {footerData.newsletter.title || footerData.newsletter.heading}
            </h3>
            <p className="text-xs text-cream/75 mt-1.5 leading-relaxed max-w-xs">
              {footerData.newsletter.description}
            </p>

            {/* White Rounded Pill Input + Crimson Submit Button */}
            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex items-center bg-white rounded-full p-1 pl-4 max-w-sm shadow-xs"
            >
              <EmailInput
                variant="clean"
                required
                aria-label={footerData.newsletter.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={footerData.newsletter.placeholder}
                className="flex-1 min-w-0"
              />
              <IconButton
                type="submit"
                variant="primary"
                size=""
                aria-label="Subscribe"
                className="w-9 h-8 bg-forest hover:bg-forest-dark text-white"
              >
                {subscribed ? (
                  <Check className="w-4 h-4 text-white" />
                ) : (
                  <Mail className="w-4 h-4 text-white" />
                )}
              </IconButton>
            </form>

            {subscribed && (
              <p className="text-xs text-ochre-light mt-2">
                {footerData.newsletter.successMessage}
              </p>
            )}

            {/* Minimalist 1.5px Stroke Social Icons */}
            <div className="flex items-center gap-2.5 mt-4">
              {footerData.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="w-8 h-8 rounded-full border border-white/15 bg-white/5 text-ochre hover:border-white hover:text-white flex items-center justify-center transition-colors"
                >
                  <SocialIcon id={soc.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="border-t border-cream/15 mt-12 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 caption-legal text-cream/65">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-sm text-cream/90">
              {footerData.bottomBar.copyright || footerData.bottomBar.brand}
            </span>
            <span>|</span>
            <span>{footerData.bottomBar.tagline}</span>
          </div>

          <div className="flex items-center gap-2">
            {footerData.socials.slice(0, 3).map((soc) => (
              <a
                key={`bottom-${soc.id}`}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                className="w-7 h-7 rounded-full border border-ochre/35 text-ochre hover:border-white hover:text-white flex items-center justify-center transition-colors"
              >
                <SocialIcon id={soc.id} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}