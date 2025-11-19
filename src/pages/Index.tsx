import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { SportsOverview } from "@/components/SportsOverview";
import { LittlesShowcase } from "@/components/LittlesShowcase";
import { FoundationSection } from "@/components/FoundationSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <SportsOverview />
      <LittlesShowcase />
      <FoundationSection />
      <Footer />
    </div>
  );
};

export default Index;
