import { Suspense } from "react";
import { notFound } from "next/navigation";
import VillaDetailClient from "./VillaDetailClient";
import villasData from "@/data/villas.json";

export function generateStaticParams() {
  return villasData.villas.map((villa) => ({
    slug: villa.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const villa = villasData.villas.find((item) => item.slug === slug);

  if (!villa) {
    return {
      title: "Villa Not Found | wandernestvills",
    };
  }

  const title = `${villa.title} in ${villa.location} (${villa.bhk} BHK Luxury Villa)`;
  const description = `Book ${villa.title} in ${villa.location}, Maharashtra. ${villa.specsLine}. Rated ${villa.rating}/5 (${villa.reviewsCount} reviews). Just ${villa.driveMumbaiHrs} hrs from Mumbai & ${villa.drivePuneHrs} hrs from Pune.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/villas/${villa.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: villa.image,
          width: 1200,
          height: 630,
          alt: `${villa.title} - ${villa.location}`,
        },
      ],
    },
  };
}

function VillaDetailFallback() {
  return (
    <div className="bg-cream text-charcoal pb-16">
      <div className="container-page pt-6 pb-8 space-y-6 animate-pulse">
        <div className="h-4 w-56 rounded bg-sand" />
        <div className="h-10 w-2/3 rounded bg-sand" />
        <div className="h-[420px] w-full rounded-2xl bg-sand" />
      </div>
    </div>
  );
}

async function VillaDetailContent({ params }) {
  const { slug } = await params;
  const villa = villasData.villas.find((item) => item.slug === slug);

  if (!villa) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: `${villa.title}, ${villa.location}`,
    description: `${villa.specsLine} in ${villa.location}, Maharashtra.`,
    image: [villa.image],
    address: {
      "@type": "PostalAddress",
      addressLocality: villa.city,
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: villa.rating,
      reviewCount: villa.reviewsCount,
      bestRating: "5",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: villa.pricePerNight,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VillaDetailClient slug={slug} />
    </>
  );
}

export default function VillaDetailPage({ params }) {
  return (
    <Suspense fallback={<VillaDetailFallback />}>
      <VillaDetailContent params={params} />
    </Suspense>
  );
}