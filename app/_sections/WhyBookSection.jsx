import BrandIcon from "@/components/ui/BrandIcon";
import SectionHeader from "@/components/ui/SectionHeader";
import valuePropsData from "@/data/valueProps.json";

export default function WhyBookSection() {
  return (
    <section className="container-page section-padding mt-4">
      <SectionHeader title={valuePropsData.heading} align="center" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {valuePropsData.items.map((item) => (
          <div key={item.id} className="text-center px-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-sand/60 border border-sand flex items-center justify-center mb-3.5 text-charcoal">
              <BrandIcon name={item.icon} surface="light" />
            </div>
            <h3 className="font-sans font-semibold text-base text-charcoal">
              {item.title}
            </h3>
            <p className="text-sm text-olive mt-1.5 max-w-[230px] mx-auto leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}