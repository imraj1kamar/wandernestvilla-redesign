import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import brandStoryData from "@/data/brandStory.json";

export const metadata = {
  title: "About Us",
  description:
    "Discover the Wandernest Villas philosophy — curated private pool villas and 5-star hospitality across Lonavala, Alibaug, Karjat, and beyond.",
};

const PILLARS = [
  {
    title: "100% Verified Private Estates",
    description:
      "Every villa is personally inspected for architectural character, privacy, and seamless upkeep before joining our collection.",
  },
  {
    title: "Dedicated In-House Chefs",
    description:
      "Enjoy freshly prepared farm-to-table coastal feasts, local Maharashtrian specialties, and bespoke multi-course menus.",
  },
  {
    title: "24/7 Caretaker & Concierge",
    description:
      "From pre-arrival grocery stocking to bonfire evenings and private celebrations, our on-ground team handles every detail.",
  },
];

export default function AboutPage() {
  const { eyebrow, title, image, paragraphs, stats } = brandStoryData;

  return (
    <article className="bg-cream text-charcoal pb-20">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      <section className="container-page pt-4 pb-12">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          className="mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-xl border border-sand bg-sand">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/10" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-cream/95 backdrop-blur-md border border-cream/40 shadow-lg">
                <p className="font-sans text-sm font-semibold text-charcoal">
                  {image.badgeTitle}
                </p>
                <p className="font-sans text-xs text-olive mt-0.5">
                  {image.badgeSubtitle}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-5 text-charcoal/80 text-base md:text-lg leading-relaxed font-light">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-sand">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl md:text-3xl font-bold text-charcoal">
                    {stat.value}
                  </p>
                  <p className="font-sans text-xs text-olive uppercase tracking-wider mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/villas" className="btn-primary inline-flex items-center gap-2">
                <span>Explore Villas</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal hover:text-forest transition-colors"
              >
                <span>Speak with Concierge</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pt-12 border-t border-sand">
        <SectionHeader
          eyebrow="Our Promise"
          title="The Wandernest Hospitality Standard"
          className="mb-8"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl bg-white border border-sand p-6 space-y-2.5"
            >
              <CheckCircle2 className="w-5 h-5 text-forest" strokeWidth={1.75} />
              <h2 className="font-serif text-xl font-bold text-charcoal">
                {pillar.title}
              </h2>
              <p className="text-sm text-olive leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
