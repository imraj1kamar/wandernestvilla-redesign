"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Check } from "lucide-react";
import { IconButton } from "@/components/ui/Button";
import { EmailInput } from "@/components/ui/FormFields";
import footerData from "@/data/footer.json";

function SocialIcon({ id }) {
  if (id === "facebook") {
    return (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    );
  }
  if (id === "twitter") {
    return (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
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
    <footer className="bg-forest text-cream mt-12">
      <div className="container-page pt-14 pb-8">
        {/* Top Columns + Weekend Club Newsletter */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-6">
          {/* 4 Link Columns (from JSON) */}
          {footerData.columns.map((col) => (
            <div key={col.id} className="lg:col-span-2">
              <h3 className="font-serif text-lg font-normal text-cream mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-cream/75">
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
            <h3 className="font-serif text-xl font-normal text-cream">
              {footerData.newsletter.title}
            </h3>
            <p className="text-xs text-cream/75 mt-1.5 leading-relaxed max-w-xs">
              {footerData.newsletter.description}
            </p>

            {/* White Rounded Pill Input + Gold Mail Button */}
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
                variant="accent"
                size=""
                aria-label="Subscribe"
                className="w-9 h-8"
              >
                {subscribed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Mail className="w-4 h-4" />
                )}
              </IconButton>
            </form>

            {subscribed && (
              <p className="text-xs text-ochre mt-2">
                {footerData.newsletter.successMessage}
              </p>
            )}

            {/* Gold Circular Social Icons */}
            <div className="flex items-center gap-2.5 mt-4">
              {footerData.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="w-7 h-7 rounded-full bg-ochre/90 hover:bg-ochre text-forest flex items-center justify-center transition-colors"
                >
                  <SocialIcon id={soc.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="border-t border-cream/15 mt-12 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-sm text-cream/90">
              {footerData.bottomBar.copyright}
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
                className="w-6 h-6 rounded-full bg-ochre/85 hover:bg-ochre text-forest flex items-center justify-center transition-colors"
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