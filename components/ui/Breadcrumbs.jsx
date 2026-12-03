"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const SEGMENT_LABELS = {
  villas: "Villas in Maharashtra",
  about: "About Us",
  contact: "Contact Us",
  login: "Login",
};

const formatSlug = (segment) =>
  decodeURIComponent(segment)
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

function DynamicBreadcrumbs({ homeLabel, homeHref, className }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const crumbs = [{ label: homeLabel, href: homeHref }];

  segments.forEach((seg, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const isLast = index === segments.length - 1;
    const label = SEGMENT_LABELS[seg] || formatSlug(seg);

    crumbs.push({
      label,
      href: isLast ? undefined : href,
    });
  });

  return <BreadcrumbNav crumbs={crumbs} className={className} />;
}

export default function Breadcrumbs({
  items,
  homeLabel = "Home",
  homeHref = "/",
  className = "container-page pt-6 pb-4",
}) {
  if (items && items.length > 0) {
    return <BreadcrumbNav crumbs={items} className={className} />;
  }

  return (
    <Suspense fallback={<div className={className} />}>
      <DynamicBreadcrumbs
        homeLabel={homeLabel}
        homeHref={homeHref}
        className={className}
      />
    </Suspense>
  );
}

function BreadcrumbNav({ crumbs, className }) {
  return (
    <div className={className}>
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-olive"
      >
        {crumbs.map((item, idx) => {
          const isLast = idx === crumbs.length - 1;

          return (
            <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}

              {!isLast && item.href ? (
                <Link href={item.href} className="hover:text-forest transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-charcoal font-medium">{item.label}</span>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}