import { Link } from "react-router-dom";
import { Trophy } from "lucide-react";

export const TournamentsSection = () => {
  const tournaments = [
    {
      name: "Basketball Tournaments",
      path: "/tournaments/basketball",
      description: "Competitive basketball tournaments year-round",
    },
    {
      name: "Soccer Tournaments",
      path: "/tournaments/soccer",
      description: "Premier soccer tournaments and friendlies",
    },
    {
      name: "Volleyball Tournaments",
      path: "/tournaments/volleyball",
      description: "Elite volleyball tournament competition",
    },
    {
      name: "7v7 Football Tournaments",
      path: "/tournaments/football",
      description: "High-energy 7v7 football tournaments",
    },
  ];

  return (
    <section id="tournaments" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Compete & Win</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Tournaments</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Host your tournament at our world-class facilities or register your team to compete
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tournaments.map((tournament) => (
            <Link key={tournament.name} to={tournament.path}>
              <div className="group cursor-pointer bg-white border border-border hover:border-gold transition-all hover:shadow-lg p-8 text-center h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mx-auto mb-6 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{tournament.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{tournament.description}</p>
                <p className="text-sm font-semibold text-gold group-hover:text-gold-dark transition-colors">
                  Learn More →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
