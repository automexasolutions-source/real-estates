import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ParallaxHero } from "@/components/home/ParallaxHero";
import { MarqueeSection } from "@/components/home/MarqueeSection";
import { AutoScrollProperties } from "@/components/home/AutoScrollProperties";
import { StatsCounter } from "@/components/home/StatsCounter";
import { ParallaxCategories } from "@/components/home/ParallaxCategories";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturesGrid } from "@/components/home/FeaturesGrid";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { EnhancedCTA } from "@/components/home/EnhancedCTA";
import { CursorGlow } from "@/components/effects/CursorGlow";

const Index = () => {
  return (
    <div className="min-h-screen">
      <CursorGlow />
      <Header />
      <main>
        <ParallaxHero />
        <MarqueeSection />
        <AutoScrollProperties />
        <StatsCounter />
        <ParallaxCategories />
        <HowItWorks />
        <FeaturesGrid />
        <NewsletterSection />
        <EnhancedCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
