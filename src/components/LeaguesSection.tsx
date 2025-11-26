import { Link } from "react-router-dom";
import { Users, Trophy, Calendar } from "lucide-react";

export const LeaguesSection = () => {
  const leagues = [
    {
      name: "Basketball Leagues",
      icon: Users,
      path: "/basketball/leagues",
      description: "Youth and adult basketball leagues for all skill levels",
    },
    {
      name: "Soccer Leagues",
      icon: Users,
      path: "/soccer/leagues",
      description: "Competitive and recreational soccer leagues",
    },
    {
      name: "Volleyball Leagues",
      icon: Users,
      path: "/volleyball/leagues",
      description: "Indoor volleyball leagues year-round",
    },
    {
      name: "Football Leagues",
      icon: Users,
      path: "/football/leagues",
      description: "Flag football leagues for all ages",
    },
  ];

  return (
    <section id="leagues" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Join the Competition</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Leagues</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Find the perfect league for your skill level and compete with teams across Lafayette
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leagues.map((league) => {
            const Icon = league.icon;
            return (
              <Link key={league.name} to={league.path}>
                <div className="group cursor-pointer bg-gray-50 border border-border hover:border-gold transition-all hover:shadow-lg p-8 text-center h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mx-auto mb-6 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{league.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{league.description}</p>
                  <p className="text-sm font-semibold text-gold group-hover:text-gold-dark transition-colors">
                    View Leagues →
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
