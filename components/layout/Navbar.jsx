"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { User, Heart, Menu, X } from "lucide-react";
import { useSelector } from "react-redux";
import Button, { IconButton } from "@/components/ui/Button";
import LoginModal from "@/components/ui/LoginModal";
import navigationData from "@/data/navigation.json";

export default function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const savedCount = useSelector(
    (state) => state.villas?.savedIds?.length || 0
  );

  const { brand, navLinks, headerActions } = navigationData;

  const handleAccountClick = () => {
    setMobileOpen(false);
    // Tablet & Desktop (>= 768px) -> Open Modal | Mobile (< 768px) -> Open /login page
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setLoginModalOpen(true);
    } else {
      router.push(headerActions.account.href);
    }
  };

  const isLinkActive = (href) => {
    const [basePath, queryString] = href.split("?");
    if (queryString) {
      const params = new URLSearchParams(queryString);
      const typeParam = params.get("type");
      return pathname === basePath && searchParams.get("type") === typeParam;
    }
    if (basePath === "/villas") {
      return pathname === "/villas" && !searchParams.get("type");
    }
    return pathname === basePath;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-sand">
        <div className="container-page h-20 flex items-center justify-between gap-4">
          {/* Left: Mountain + Villa Roof Logo & Brand Name */}
          <Link href={brand.homeHref} className="flex items-center gap-2.5 group shrink-0">
            <svg
              width="38"
              height="34"
              viewBox="0 0 44 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-200 group-hover:scale-105"
            >
              <path
                d="M3 30L14 11L21.5 22L27.5 13.5L39 30"
                stroke="var(--color-forest)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="22" cy="7.5" r="2.8" fill="var(--color-ochre)" />
              <path
                d="M12.5 30L21.5 21.5L30.5 30"
                stroke="var(--color-ochre)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 34C10 31.5 16 35.5 23 33.5C30 31.5 35 34.5 41 33"
                stroke="var(--color-forest)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <span className="font-serif text-[24px] sm:text-[26px] tracking-tight text-charcoal font-normal">
              {brand.name}
            </span>
          </Link>

          {/* Center: Guest Navigation Links from JSON */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`text-[15px] transition-colors ${
                    active
                      ? "text-forest font-semibold"
                      : "text-charcoal/85 hover:text-forest font-normal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary Guest CTA + Profile (Modal/Page) & Wishlist Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Button
              href={headerActions.primaryCta.href}
              className="hidden sm:inline-flex"
            >
              {headerActions.primaryCta.label}
            </Button>

            <IconButton
              onClick={handleAccountClick}
              aria-label={headerActions.account.label}
            >
              <User className="w-5 h-5 stroke-[1.6]" />
            </IconButton>

            {/* Mobile Menu Toggle */}
            <IconButton
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              shape="square"
              className="lg:hidden"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </IconButton>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-cream border-t border-sand px-4 py-4 space-y-3 shadow-md">
            {navLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-charcoal hover:text-forest border-b border-sand/60"
              >
                {item.label}
              </Link>
            ))}
            <Button
              href={headerActions.primaryCta.href}
              onClick={() => setMobileOpen(false)}
              fullWidth
              className="mt-2"
            >
              {headerActions.primaryCta.label}
            </Button>
          </div>
        )}
      </header>

      {/* Desktop & Tablet Login Modal */}
      <LoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </>
  );
}