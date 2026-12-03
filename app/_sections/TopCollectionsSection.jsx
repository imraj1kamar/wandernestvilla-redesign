import SectionHeader from "@/components/ui/SectionHeader";
import CollectionCard from "@/components/ui/CollectionCard";
import collectionsData from "@/data/collections.json";

export default function TopCollectionsSection() {
  return (
    <section id="collections" className="container-page section-padding">
      <SectionHeader title={collectionsData.heading} align="center" />

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {collectionsData.items.map((item) => (
          <CollectionCard
            key={item.id}
            title={item.title}
            image={item.image}
            href={item.href}
            variant="collection"
          />
        ))}
      </div>
    </section>
  );
}