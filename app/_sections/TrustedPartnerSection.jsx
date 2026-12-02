import BrandIcon from "@/components/ui/BrandIcon";
import SectionHeader from "@/components/ui/SectionHeader";
import trustedPartnerData from "@/data/trustedPartner.json";

export default function TrustedPartnerSection() {
  return (
    <section id="trusted-partner" className="container-page section-padding">
      <SectionHeader title={trustedPartnerData.heading} align="center" />

      {/* 3-Column Centered Trust Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
        {trustedPartnerData.items.map((item) => (
          <div key={item.id} className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-sand/60 border border-sand flex items-center justify-center mb-3.5 text-charcoal">
              <BrandIcon name={item.icon} surface="light" />
            </div>

            <h3 className="font-sans text-base sm:text-lg font-semibold text-charcoal">
              {item.title}
            </h3>

            <p className="text-xs sm:text-sm text-olive mt-1 leading-relaxed max-w-xs mx-auto">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}