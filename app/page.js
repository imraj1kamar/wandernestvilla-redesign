import ScrollReveal from "@/components/ui/ScrollReveal";
import HeroSection from "./_sections/HeroSection";
import WhyBookSection from "./_sections/WhyBookSection";
import TopCollectionsSection from "./_sections/TopCollectionsSection";
import BestSellersSection from "./_sections/BestSellersSection";
import BrandStandardSection from "./_sections/BrandStandardSection";
import BrowseByVibe from "./_sections/BrowseByVibe";
import ConciergeServices from "./_sections/ConciergeServices";
import BrandStory from "./_sections/BrandStory";
import TrustedPartnerSection from "./_sections/TrustedPartnerSection";
import GuestStoriesSection from "./_sections/GuestStoriesSection";
import FeaturedInSection from "./_sections/FeaturedInSection";
import WeekendGuideSection from "./_sections/WeekendGuideSection";
import BlogsSection from "./_sections/BlogsSection";

export default function HomePage() {
  return (
    <div className="bg-cream text-charcoal">
      <HeroSection />
      <ScrollReveal>
        <WhyBookSection />
      </ScrollReveal>
      <ScrollReveal>
        <TopCollectionsSection />
      </ScrollReveal>
      <ScrollReveal>
        <BestSellersSection />
      </ScrollReveal>
      <ScrollReveal className="w-full">
        <BrandStandardSection />
      </ScrollReveal>
      <ScrollReveal>
        <BrowseByVibe />
      </ScrollReveal>
      <ScrollReveal>
        <ConciergeServices />
      </ScrollReveal>
      <ScrollReveal>
        <BrandStory />
      </ScrollReveal>
      <ScrollReveal>
        <TrustedPartnerSection />
      </ScrollReveal>
      <ScrollReveal>
        <GuestStoriesSection />
      </ScrollReveal>
      <ScrollReveal>
        <FeaturedInSection />
      </ScrollReveal>
      <ScrollReveal>
        <WeekendGuideSection />
      </ScrollReveal>
      <ScrollReveal>
        <BlogsSection />
      </ScrollReveal>
    </div>
  );
}
