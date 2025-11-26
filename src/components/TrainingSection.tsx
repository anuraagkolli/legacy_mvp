import { Link } from "react-router-dom";
import { Dumbbell, Target, Zap } from "lucide-react";

export const TrainingSection = () => {
  const trainingPrograms = [
    {
      name: "Basketball Training",
      icon: Target,
      path: "/basketball/training",
      description: "Skills development and individual training",
    },
    {
      name: "Soccer Training",
      icon: Target,
      path: "/soccer/training",
      description: "Technical training and position-specific work",
    },
    {
      name: "Volleyball Training",
      icon: Target,
      path: "/volleyball/training",
      description: "Skills training and technique refinement",
    },
    {
      name: "Football Training",
      icon: Target,
      path: "/football/training",
      description: "Position-specific training and skill development",
    },
    {
      name: "Sports Performance",
      icon: Dumbbell,
      path: "/performance-training",
      description: "Strength, speed, and conditioning programs",
    },
    {
      name: "Baseball/Softball",
      icon: Target,
      path: "/baseball/training",
      description: "Hitting, pitching, and fielding instruction",
    },
  ];

  return (
    <section id="training" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Elevate Your Game</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Training Programs</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Expert coaching and personalized training to help athletes reach their full potential
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainingPrograms.map((program) => {
            const Icon = program.icon;
            return (
              <Link key={program.name} to={program.path}>
                <div className="group cursor-pointer bg-gray-50 border border-border hover:border-gold transition-all hover:shadow-lg p-8 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mb-6 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{program.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{program.description}</p>
                  <p className="text-sm font-semibold text-gold group-hover:text-gold-dark transition-colors">
                    Explore Training →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
