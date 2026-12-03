"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { User, Menu, X } from "lucide-react";
import Button, { IconButton } from "@/components/ui/Button";
import LoginModal from "@/components/ui/LoginModal";
import navigationData from "@/data/navigation.json";

export default function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const { brand, navLinks, headerActions } = navigationData;

  const handleAccountClick = () => {
    setMobileOpen(false);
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
      <header className="sticky top-0 z-40 bg-white border-b border-sand">
        {/* Mobile Header (< md) */}
        <div className="md:hidden h-16 px-4 bg-white flex items-center justify-between">
          <Link href={brand.homeHref} className="flex items-center shrink-0">
            <Image
              src={brand.logo}
              alt={brand.name}
              width={180}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="w-10 h-10 flex items-center justify-center text-charcoal rounded-md hover:bg-cream transition-colors"
          >
            {mobileOpen ? (
              <X className="w-6 h-6 text-charcoal" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6 text-charcoal" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Desktop Header (>= md) */}
        <div className="hidden md:flex container-page h-20 items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link href={brand.homeHref} className="flex items-center group shrink-0">
            <Image
              src={brand.logo}
              alt={brand.name}
              width={220}
              height={48}
              priority
              className="h-9 lg:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Center: Horizontal Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`font-sans text-[15px] lg:text-base font-medium leading-none transition-colors ${
                    active ? "text-forest" : "text-charcoal hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Far Right: Primary CTA (RESERVE) + Account Trigger */}
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              href={headerActions.primaryCta.href}
              className="btn-primary rounded-md px-5 py-2.5 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.08em]"
            >
              {headerActions.primaryCta.label}
            </Button>

            <IconButton
              onClick={handleAccountClick}
              aria-label={headerActions.account.label}
            >
              <User className="w-5 h-5 text-charcoal" strokeWidth={1.5} />
            </IconButton>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-sand px-4 py-4 space-y-2 shadow-md">
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2.5 text-base font-medium border-b border-sand/60 transition-colors ${
                    active ? "text-forest" : "text-charcoal hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={handleAccountClick}
              className="w-full flex items-center gap-2.5 py-2.5 text-base font-medium text-charcoal hover:text-forest border-b border-sand/60 text-left transition-colors"
            >
              <User className="w-5 h-5 text-charcoal" strokeWidth={1.5} />
              <span>{headerActions.account.label}</span>
            </button>

            <div className="pt-2">
              <Button
                variant="primary"
                href={headerActions.primaryCta.href}
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full rounded-md px-5 py-3 font-sans text-sm font-bold uppercase tracking-[0.08em]"
              >
                {headerActions.primaryCta.label}
              </Button>
            </div>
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
