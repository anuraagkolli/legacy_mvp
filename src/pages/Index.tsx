import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { LittlesShowcase } from "@/components/LittlesShowcase";
import { FoundationSection } from "@/components/FoundationSection";
import { Sponsors } from "@/components/Sponsors";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <LittlesShowcase />
      <FoundationSection />
      <Sponsors />
      <Footer />
    </div>
  );
};

export default Index;
