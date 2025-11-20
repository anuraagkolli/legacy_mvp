import { Button } from "@/components/ui/button";
import facilityVideo from "@/assets/facility_tour.mp4";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={facilityVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 container mx-auto py-20 pt-32">
        <div className="max-w-2xl">
          <p className="text-2xl md:text-3xl lg:text-4xl text-white mb-8 font-light leading-tight">
            Lafayette's premier sports complex with professional coaching and elite facilities
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#littles">
              <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-10 py-7 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Register Now
              </Button>
            </a>
            <a href="#foundation">
              <Button
                size="lg"
                className="border-2 border-white bg-transparent text-white hover:bg-white/10 hover:border-gold hover:text-gold text-lg px-10 py-7 backdrop-blur-sm transition-all hover:scale-105"
              >
                Tour Our Facilities
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
