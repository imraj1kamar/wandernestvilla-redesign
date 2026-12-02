import Image from "next/image";
import Button from "@/components/ui/Button";
import partnerData from "@/data/partnerBanner.json";

export default function PartnerBannerSection() {
  return (
    <section id="owner-banner" className="container-page py-8 sm:py-12">
      <div className="card-sand relative grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xs">
        {/* Top-Right Decorative Organic Curve */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden sm:block absolute top-0 right-0 w-44 lg:w-56 h-auto pointer-events-none"
        >
          <path
            d="M40 0C55 48 115 44 152 72C184 96 196 142 220 168V0H40Z"
            className="fill-olive/25"
          />
          <path
            d="M28 0C46 58 108 50 146 78C178 102 192 146 220 176"
            className="stroke-ochre"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Left: Rounded Holiday Home Photo */}
        <div className="lg:col-span-5 relative h-72 sm:h-80 lg:h-[340px] rounded-3xl overflow-hidden">
          <Image
            src={partnerData.image}
            alt={partnerData.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>

        {/* Right: Editorial Copy & CTA */}
        <div className="lg:col-span-7 p-8 sm:p-12 lg:pl-14 lg:pr-20 relative z-10">
          <span className="block eyebrow-label text-ochre-dark">
            {partnerData.eyebrow}
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-charcoal mt-2 leading-[1.15]">
            {partnerData.title}
          </h2>

          <p className="text-sm sm:text-base text-olive mt-3.5 max-w-md leading-relaxed">
            {partnerData.description}
          </p>

          <Button
            href={partnerData.ctaHref}
            variant="outline"
            size="lg"
            className="mt-6"
          >
            {partnerData.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}