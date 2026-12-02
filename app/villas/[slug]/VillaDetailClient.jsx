"use client";

import { useState } from "react";
import { MapPin, Clock } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import PhotoGallery from "@/components/ui/PhotoGallery";
import SectionTabs from "@/components/ui/SectionTabs";
import SpecsStrip from "@/components/ui/SpecsStrip";
import FeatureChips from "@/components/ui/FeatureChips";
import ChecklistGrid from "@/components/ui/ChecklistGrid";
import SpaceCardsGrid from "@/components/ui/SpaceCardsGrid";
import LocationMapCard from "@/components/ui/LocationMapCard";
import AccordionList from "@/components/ui/AccordionList";
import BookingCard from "@/components/ui/BookingCard";
import villasData from "@/data/villas.json";
import villaImagesData from "@/data/villaImages.json";
import villaDetailData from "@/data/villaDetail.json";
import villaMapsData from "@/data/villaMaps.json";
import VillaReviewsSection from "@/components/ui/VillaReviewsSection";
import villaReviewsData from "@/data/villaReviews.json";

export default function VillaDetailClient({ slug }) {
  const [headerMapOpen, setHeaderMapOpen] = useState(false);

  const villa =
    villasData.villas.find((item) => item.slug === slug) ||
    villasData.villas[0];

const villaMap = villaMapsData[villa.id] || null;
  const galleryImages = villaImagesData[villa.id] || [];
const villaReviews = villaReviewsData[villa.id] || [];

  const {
    breadcrumbs,
    headerActions,
    locationRegion,
    tabs,
    specs,
    sections,
    defaultSpaces,
    defaultExperiences,
    defaultFaqs,
    booking,
  } = villaDetailData;

  const specItems = specs.map((spec) => ({
    id: spec.id,
    icon: spec.icon,
    label: spec.label,
    value: `${spec.prefix || ""}${villa[spec.field] ?? ""}${spec.suffix || ""}`,
  }));

  const aboutText =
    villa.about ||
    `Nestled in the scenic Sahyadri hills of ${villa.location}, ${villa.title} is a handpicked ${villa.bhk} BHK luxury retreat designed for effortless weekend getaways from Mumbai and Pune. Enjoy private valley views, dedicated caretaker hospitality, and freshly prepared local meals on request.`;

  return (
    <div className="bg-cream text-charcoal pb-16">
      {/* Top Breadcrumb Bar */}
      <Breadcrumbs
        items={[
          { label: breadcrumbs.homeLabel, href: breadcrumbs.homeHref },
          { label: breadcrumbs.listingLabel, href: breadcrumbs.listingHref },
          {
            label: villa.city,
            href: `${breadcrumbs.listingHref}?location=${encodeURIComponent(
              villa.city
            )}`,
          },
          { label: villa.title },
        ]}
      />

      {/* Title, Rating & Header Map Toggle */}
      <PageHeader
        badge={villa.badge}
        title={`${villa.title}, ${villa.location}`}
        rating={villa.rating}
        reviewsCount={villa.reviewsCount}
        location={`${villa.location}, ${locationRegion}`}
        actions={
          <Button
            variant={headerMapOpen ? "outline-active" : "outline"}
            onClick={() => setHeaderMapOpen((prev) => !prev)}
            leftIcon={<MapPin className="w-4 h-4" />}
          >
            <span>
              {headerMapOpen
                ? headerActions.mapHideLabel
                : headerActions.mapShowLabel}
            </span>
          </Button>
        }
      />

      {/* Expandable Top Header Map Drawer */}
      {headerMapOpen && (
        <div className="container-page mb-6">
          <LocationMapCard
            compact
            title={villa.title}
            location={villa.location}
            city={villa.city}
            drivePuneHrs={villa.drivePuneHrs}
            driveMumbaiHrs={villa.driveMumbaiHrs}
          />
        </div>
      )}

      {/* Multi-Image Hero Photo Gallery + Lightbox */}
      <PhotoGallery
        images={galleryImages}
        fallbackImage={villa.image}
        title={villa.title}
      />

      {/* Sticky Section Anchor Bar */}
      <SectionTabs tabs={tabs} />

      {/* Main 2-Column Content: Left Details + Right Sticky Booking Card */}
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 min-w-0 space-y-10">
          {/* Overview & Specs */}
          <section id="overview" className="scroll-mt-36 space-y-6">
            <SpecsStrip items={specItems} />

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mb-3">
                {sections.aboutHeading}
              </h2>
              <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                {aboutText}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-charcoal">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-sand">
                  <Clock className="w-3.5 h-3.5 text-charcoal" />
                  {sections.checkInTimeLabel}: {villa.checkInTime || "2:00 PM"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-sand">
                  <Clock className="w-3.5 h-3.5 text-charcoal" />
                  {sections.checkOutTimeLabel}:{" "}
                  {villa.checkOutTime || "11:00 AM"}
                </span>
              </div>
            </div>

            <FeatureChips
              title={sections.highlightsHeading}
              items={villa.highlights || []}
              icon="sparkles"
            />
          </section>

          {/* Spaces & Rooms Breakdown */}
          <section id="spaces" className="scroll-mt-36">
            <SpaceCardsGrid
              title={sections.spacesHeading}
              spaces={villa.spaces || defaultSpaces}
            />
          </section>

          {/* Included Amenities */}
          <section id="amenities" className="scroll-mt-36">
            <ChecklistGrid
              title={sections.amenitiesHeading}
              items={villa.amenities || []}
              icon="check"
            />
          </section>

          {/* Curated Meals & Experiences */}
          <section id="dining" className="scroll-mt-36">
            <ChecklistGrid
              title={sections.diningHeading}
              items={villa.experiences || defaultExperiences}
              icon="check"
            />
          </section>

          {/* Location & Interactive Map */}
          <section id="location" className="scroll-mt-36 space-y-4">
            <h3 className="font-serif text-2xl text-charcoal">
              {sections.locationHeading}
            </h3>
         <LocationMapCard
  mapData={villaMap}
  title={villa.title}
  location={villa.location}
  city={villa.city}
  drivePuneHrs={villa.drivePuneHrs}
  driveMumbaiHrs={villa.driveMumbaiHrs}
/>
          </section>

          {/* FAQs & House Rules */}
          <section id="faqs" className="scroll-mt-36 space-y-8">
            <AccordionList
              title={sections.faqsHeading}
              items={villa.faqs || defaultFaqs}
            />

            {villa.houseRules?.length > 0 && (
              <ChecklistGrid
                title={sections.houseRulesHeading}
                items={villa.houseRules}
                icon="info"
              />
            )}
          </section>

                <section id="reviews" className="scroll-mt-36">
  <VillaReviewsSection
    key={villa.id}
    title={sections.reviewsHeading || "Guest Reviews"}
    villaTitle={villa.title}
    rating={villa.rating}
    reviewsCount={villa.reviewsCount}
    initialReviews={villaReviews}
  />
</section>
        </div>

        {/* Right Column (5 cols): Sticky Reservation Card */}
        <aside className="lg:col-span-5 min-w-0 lg:sticky lg:top-36">
          <BookingCard
            key={villa.id}
            pricePerNight={villa.pricePerNight}
            maxGuests={villa.maxGuests}
            instantBook={villa.instantBook}
            propertyTitle={villa.title}
            config={booking}
          />
        </aside>

        
      </div>
    </div>
  );
}