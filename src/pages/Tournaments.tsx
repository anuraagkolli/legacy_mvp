import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Trophy } from "lucide-react";

const Tournaments = () => {
  const tournamentTypes = [
    {
      name: "Basketball Tournaments",
      path: "/tournaments/basketball",
      description: "Premier basketball tournaments year-round for all age groups and skill levels",
    },
    {
      name: "Soccer Tournaments",
      path: "/tournaments/soccer",
      description: "Competitive soccer tournaments and friendlies throughout the season",
    },
    {
      name: "Volleyball Tournaments",
      path: "/tournaments/volleyball",
      description: "Elite volleyball tournament competition for club and recreational teams",
    },
    {
      name: "7v7 Football Tournaments",
      path: "/tournaments/football",
      description: "High-energy 7v7 football tournaments for all ages",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden mt-24 bg-gradient-to-br from-black to-gray-900">
        <div className="relative z-10 px-4 container mx-auto text-center">
          <Trophy className="w-24 h-24 text-gold mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            Tournaments
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Host your tournament at our world-class facilities or register your team to compete
          </p>
          <Link to="#tournaments">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-10 py-7">
              View Tournaments
            </Button>
          </Link>
        </div>
      </section>

      {/* Tournaments Section */}
      <section id="tournaments" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Compete & Win</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Tournament Options</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find the perfect tournament for your team at Legacy Sports Park
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {tournamentTypes.map((tournament) => (
              <Link key={tournament.name} to={tournament.path}>
                <div className="group cursor-pointer bg-gray-50 border border-border hover:border-gold transition-all hover:shadow-lg p-8 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mb-6 flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{tournament.name}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{tournament.description}</p>
                  <p className="text-sm font-semibold text-gold group-hover:text-gold-dark transition-colors">
                    Learn More →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hosting Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Host Your Tournament</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Looking to host a tournament? Our world-class facilities can accommodate events of all sizes with professional courts, ample parking, and full amenities.
            </p>
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold text-lg px-10 py-7">
              Contact Us About Hosting
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tournaments;
