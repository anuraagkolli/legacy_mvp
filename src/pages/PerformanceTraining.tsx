import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dumbbell, Zap, Target, TrendingUp } from "lucide-react";

const PerformanceTraining = () => {
  const programs = [
    {
      icon: Dumbbell,
      title: "Strength & Conditioning",
      description: "Build power, strength, and endurance with sport-specific strength training programs designed for athletes of all ages.",
    },
    {
      icon: Zap,
      title: "Speed & Agility",
      description: "Improve foot speed, reaction time, and explosiveness with our cutting-edge speed and agility training methods.",
    },
    {
      icon: Target,
      title: "Sport-Specific Training",
      description: "Customized training programs tailored to your sport's demands, movements, and performance requirements.",
    },
    {
      icon: TrendingUp,
      title: "Performance Assessment",
      description: "Comprehensive testing and evaluation to track progress and identify areas for improvement.",
    },
  ];

  const ageGroups = [
    {
      title: "Youth Athletes (Ages 8-13)",
      features: [
        "Age-appropriate strength training",
        "Movement quality and mechanics",
        "Fun, engaging training environment",
        "Building a foundation for athletic success",
      ],
    },
    {
      title: "High School Athletes (Ages 14-18)",
      features: [
        "Advanced strength and conditioning",
        "Sport-specific power development",
        "Injury prevention protocols",
        "College recruitment preparation",
      ],
    },
    {
      title: "Adult Athletes (Ages 18+)",
      features: [
        "Performance optimization",
        "Functional fitness training",
        "Mobility and recovery work",
        "Personalized programming",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden mt-24 bg-gradient-to-br from-black to-gray-900">
        <div className="relative z-10 px-4 container mx-auto text-center">
          <Dumbbell className="w-24 h-24 text-gold mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            Sports Performance Training
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Elite strength, speed, and conditioning programs to help athletes reach their full potential
          </p>
          <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-10 py-7">
            Start Training
          </Button>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Our Programs</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Training Programs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive training solutions for athletes of all sports and skill levels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <div key={program.title} className="bg-gray-50 border border-border p-8 text-center hover:border-gold transition-all hover:shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mx-auto mb-6 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{program.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{program.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Age Groups Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Programs by Age</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Age-appropriate training programs designed for optimal development and safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ageGroups.map((group) => (
              <div key={group.title} className="bg-white border border-border p-8">
                <h3 className="text-2xl font-bold mb-6 text-foreground">{group.title}</h3>
                <ul className="space-y-3">
                  {group.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <span className="text-gold mr-2">✓</span>
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-gold hover:bg-gold-dark text-primary font-bold">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">State-of-the-Art Training Facility</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Equipment & Space</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Full weight room with Olympic lifting platforms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Turf area for speed and agility work</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Resistance training equipment and bands</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Plyometric boxes and hurdles</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Training Approach</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Certified strength and conditioning coaches</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Science-based programming</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Small group training sessions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gold mr-2">✓</span>
                    <span className="text-muted-foreground">Progress tracking and assessments</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Elevate Your Game?</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join our performance training programs and unlock your athletic potential
          </p>
          <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-10 py-7">
            Schedule a Consultation
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PerformanceTraining;
