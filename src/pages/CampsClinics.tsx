import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Star } from "lucide-react";

const CampsClinics = () => {
  const camps = [
    {
      title: "Summer Basketball Camp",
      ages: "Ages 6-16",
      description: "Full-day basketball camp focused on skill development, games, and fun throughout the summer",
    },
    {
      title: "Soccer Skills Camp",
      ages: "Ages 5-14",
      description: "Technical training and skill development camp for soccer players of all levels",
    },
    {
      title: "Volleyball Camp",
      ages: "Ages 8-18",
      description: "Position-specific training and team building for volleyball players",
    },
    {
      title: "Multi-Sport Camp",
      ages: "Ages 5-12",
      description: "Introductory camp covering basketball, soccer, volleyball, and more",
    },
  ];

  const clinics = [
    {
      title: "Point Guard Development",
      sport: "Basketball",
      description: "Position-specific clinic for point guards focusing on ball-handling, decision-making, and leadership",
    },
    {
      title: "Shooting Clinic",
      sport: "Basketball",
      description: "Form, mechanics, and repetition-based shooting clinic for all skill levels",
    },
    {
      title: "Goalkeeper Clinic",
      sport: "Soccer",
      description: "Specialized training for soccer goalkeepers covering positioning, diving, and distribution",
    },
    {
      title: "Setting & Hitting Clinic",
      sport: "Volleyball",
      description: "Skills clinic for setters and hitters working on technique and timing",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden mt-24 bg-gradient-to-br from-gold to-gold-dark">
        <div className="relative z-10 px-4 container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 tracking-tight">
            Camps & Clinics
          </h1>
          <p className="text-xl md:text-2xl text-primary/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Intensive training camps and specialized clinics to develop skills and build confidence
          </p>
          <Button size="lg" className="bg-primary text-gold hover:bg-primary/90 font-bold text-lg px-10 py-7">
            Register Today
          </Button>
        </div>
      </section>

      {/* Camps Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Calendar className="w-16 h-16 text-gold mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Seasonal Camps</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Summer camps, spring break programs, and holiday camps for all sports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {camps.map((camp) => (
              <div key={camp.title} className="bg-gray-50 border border-border p-6 hover:border-gold transition-all hover:shadow-lg">
                <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">{camp.ages}</p>
                <h3 className="text-xl font-bold mb-3 text-foreground">{camp.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{camp.description}</p>
                <Button size="sm" className="bg-gold hover:bg-gold-dark text-primary font-bold w-full">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinics Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Users className="w-16 h-16 text-gold mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Specialized Clinics</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Position-specific clinics and skill development sessions led by experienced coaches
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {clinics.map((clinic) => (
              <div key={clinic.title} className="bg-white border border-border p-8 hover:border-gold transition-all hover:shadow-lg">
                <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">{clinic.sport}</p>
                <h3 className="text-2xl font-bold mb-3 text-foreground">{clinic.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{clinic.description}</p>
                <Button variant="outline" className="border-gold text-foreground hover:bg-gold/10">
                  Register
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">What to Expect</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Star className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Expert Coaching</h3>
                  <p className="text-muted-foreground">Led by experienced coaches and professional athletes</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Star className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Small Group Sizes</h3>
                  <p className="text-muted-foreground">Personalized attention with low athlete-to-coach ratios</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Star className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">World-Class Facilities</h3>
                  <p className="text-muted-foreground">Train in our professional-grade sports complex</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Star className="w-6 h-6 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Flexible Options</h3>
                  <p className="text-muted-foreground">Full-day, half-day, and multi-week programs available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CampsClinics;
