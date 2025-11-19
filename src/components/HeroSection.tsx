import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-sports-facility.jpg";

export const HeroSection = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image (Video placeholder) */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Legacy Sports Park Facility"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Build Skills, Confidence & Character<br />Through Elite Youth Sports
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gold-light max-w-3xl mx-auto">
          Train, compete, and grow in Lafayette's premier sports complex with professional coaching and state-of-the-art facilities
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-8 py-6">
            Register Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-8 py-6"
          >
            Tour Our Facilities
          </Button>
        </div>

        {/* Email Signup */}
        <div className="max-w-md mx-auto bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
          <p className="text-gold-light mb-3 font-semibold">Get exclusive offers! New families save 10% on first registration</p>
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-primary border-none"
            />
            <Button className="bg-gold hover:bg-gold-dark text-primary font-bold whitespace-nowrap">
              Sign Up
            </Button>
          </div>
        </div>
      </div>

      {/* Video Note Comment */}
      {/* 
        To add video background:
        1. Replace the <img> tag with:
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/path-to-your-video.mp4" type="video/mp4" />
        </video>
        2. Keep the dark overlay for text readability
      */}
    </section>
  );
};
