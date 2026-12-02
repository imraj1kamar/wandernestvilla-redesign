import { BadgeCheck, Car, Gem, Headphones } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import valuePropsData from "@/data/valueProps.json";

const ICON_MAP = {
  "badge-check": BadgeCheck,
  car: Car,
  gem: Gem,
  headphones: Headphones,
};

export default function WhyBookSection() {
  return (
    <section className="container-page section-padding mt-4">
      <SectionHeader title={valuePropsData.heading} align="center" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {valuePropsData.items.map((item) => {
          const Icon = ICON_MAP[item.icon] || BadgeCheck;
          return (
            <div key={item.id} className="text-center px-3">
              <div className="w-12 h-12 mx-auto flex items-center justify-center mb-3.5 text-ochre">
                <Icon className="w-10 h-10 stroke-[1.4]" />
              </div>
              <h3 className="font-sans font-semibold text-base text-charcoal">
                {item.title}
              </h3>
              <p className="text-sm text-olive mt-1.5 max-w-[230px] mx-auto leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}