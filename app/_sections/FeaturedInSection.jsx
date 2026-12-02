import SectionHeader from "@/components/ui/SectionHeader";
import featuredInData from "@/data/featuredIn.json";

function PublicationLogo({ name, edition, variant }) {
  if (variant === "sans-tracked") {
    return (
      <div className="text-center">
        <span className="block font-sans text-xs sm:text-[13px] font-bold tracking-[0.2em] text-charcoal uppercase leading-snug">
          {name}
        </span>
        {edition && (
          <span className="block text-[9px] tracking-[0.28em] text-ochre-dark font-semibold mt-0.5">
            {edition}
          </span>
        )}
      </div>
    );
  }

  if (variant === "serif-italic") {
    return (
      <div className="text-center">
        <span className="block font-serif italic text-xl sm:text-2xl text-charcoal tracking-tight">
          {name}
        </span>
        {edition && (
          <span className="block text-[9px] tracking-[0.26em] text-olive uppercase mt-0.5">
            {edition}
          </span>
        )}
      </div>
    );
  }

  if (variant === "sans-bold") {
    return (
      <div className="text-center">
        <span className="block font-sans text-base sm:text-lg font-extrabold tracking-[0.16em] text-charcoal uppercase">
          {name}
        </span>
        {edition && (
          <span className="block text-[9px] tracking-[0.28em] text-ochre-dark font-semibold mt-0.5">
            {edition}
          </span>
        )}
      </div>
    );
  }

  if (variant === "serif-monogram") {
    return (
      <div className="text-center">
        <span className="block font-serif text-2xl sm:text-3xl font-bold tracking-wider text-charcoal">
          {name}
        </span>
        {edition && (
          <span className="block text-[9px] tracking-[0.3em] text-olive uppercase mt-0.5">
            {edition}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="text-center">
      <span className="block font-serif text-lg sm:text-xl font-medium text-charcoal leading-tight">
        {name}
      </span>
      {edition && (
        <span className="block text-[9px] tracking-[0.28em] text-ochre-dark font-semibold mt-1">
          {edition}
        </span>
      )}
    </div>
  );
}

export default function FeaturedInSection() {
  return (
    <section className="container-page section-padding">
      <SectionHeader
        eyebrow={featuredInData.eyebrow}
        title={featuredInData.heading}
        align="center"
      />

      {/* 5-Column Press Masthead & Quote Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
        {featuredInData.publications.map((pub) => (
          <div
            key={pub.id}
            className="group rounded-2xl bg-white/80 hover:bg-white border border-sand hover:border-ochre/50 px-5 py-6 flex flex-col items-center justify-between text-center transition-all duration-200 shadow-2xs"
          >
            <div className="min-h-[48px] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
              <PublicationLogo
                name={pub.name}
                edition={pub.edition}
                variant={pub.variant}
              />
            </div>

            {pub.mention && (
              <p className="text-[11px] sm:text-xs text-olive mt-4 pt-3.5 border-t border-sand/70 leading-relaxed">
                {pub.mention}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}