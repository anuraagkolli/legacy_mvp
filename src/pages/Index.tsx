import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { BannerSection } from "@/components/BannerSection";
import { LittlesShowcase } from "@/components/LittlesShowcase";
import { ClubSection } from "@/components/ClubSection";
import { LeaguesSection } from "@/components/LeaguesSection";
import { TournamentsSection } from "@/components/TournamentsSection";
import { TrainingSection } from "@/components/TrainingSection";
import { CampsClinicsSection } from "@/components/CampsClinicsSection";
import { Testimonials } from "@/components/Testimonials";
import { Sponsors } from "@/components/Sponsors";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <BannerSection />
      <LittlesShowcase />
      <ClubSection />
      <LeaguesSection />
      <TournamentsSection />
      <TrainingSection />
      <CampsClinicsSection />
      <Testimonials />
      <Sponsors />
      <Footer />
    </div>
  );
};

export default Index;
