import SectionHeader from "@/components/ui/SectionHeader";
import CollectionCard from "@/components/ui/CollectionCard";
import guideData from "@/data/weekendGuide.json";

export default function WeekendGuideSection() {
  return (
    <section id="weekend-guide" className="container-page section-padding">
      <SectionHeader title={guideData.heading} align="center" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {guideData.items.map((guide) => (
          <CollectionCard
            key={guide.id}
            title={guide.title}
            image={guide.image}
            href={guide.href}
            rating={guide.rating}
            variant="guide"
          />
        ))}
      </div>
    </section>
  );
}