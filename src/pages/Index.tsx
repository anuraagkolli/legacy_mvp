import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { LittlesShowcase } from "@/components/LittlesShowcase";
import { FacilitiesShowcase } from "@/components/FacilitiesShowcase";
import { FoundationSection } from "@/components/FoundationSection";
import { Testimonials } from "@/components/Testimonials";
import { Sponsors } from "@/components/Sponsors";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <LittlesShowcase />
      <FacilitiesShowcase />
      <FoundationSection />
      <Testimonials />
      <Sponsors />
      <Footer />
    </div>
  );
};

export default Index;
