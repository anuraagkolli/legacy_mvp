import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-sports-facility.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Legacy Sports Park facilities"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto py-20">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Build Skills, Confidence & Character
        </h1>
        <p className="text-xl md:text-2xl text-gold mb-12 max-w-3xl mx-auto font-light">
          Lafayette's premier sports complex with professional coaching and elite facilities
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-10 py-7 shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Register Now
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-white/80 text-white hover:bg-white hover:text-primary text-lg px-10 py-7 backdrop-blur-sm transition-all hover:scale-105"
          >
            Tour Our Facilities
          </Button>
        </div>
      </div>
    </section>
  );
};
