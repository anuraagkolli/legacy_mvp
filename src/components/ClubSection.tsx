import { Link } from "react-router-dom";

export const ClubSection = () => {
  const clubs = [
    {
      name: "Legacy Legends Basketball",
      sport: "Basketball",
      path: "/basketball/legacy-legends",
      description: "Elite basketball club program",
    },
    {
      name: "Legacy Ice / Legacy Force AAU",
      sport: "Basketball",
      path: "/basketball/aau",
      description: "Competitive AAU basketball teams",
    },
    {
      name: "Legacy Blaze FC",
      sport: "Soccer",
      path: "/soccer/legacy-blaze",
      description: "Premier soccer club",
    },
    {
      name: "Legacy Heat Volleyball Club",
      sport: "Volleyball",
      path: "/volleyball/legacy-heat",
      description: "Competitive volleyball club",
    },
    {
      name: "Legacy Lions 7v7",
      sport: "Football",
      path: "/football/legacy-lions",
      description: "Elite 7v7 football program",
    },
    {
      name: "Legacy Ultimate Cheer",
      sport: "Cheer",
      path: "/cheer/ultimate-cheer",
      description: "All-star cheer program",
    },
  ];

  return (
    <section id="clubs" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Elite Programs</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Club Programs</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join our competitive club teams and take your game to the next level with expert coaching and elite competition
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clubs.map((club) => (
            <Link key={club.name} to={club.path}>
              <div className="group cursor-pointer bg-white border border-border hover:border-gold transition-all hover:shadow-lg h-full">
                <div className="bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] h-48 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-wider text-primary/70 font-semibold mb-2">{club.sport}</p>
                    <h3 className="text-2xl font-bold text-primary px-4">{club.name}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground text-sm leading-relaxed">{club.description}</p>
                  <p className="mt-4 text-sm font-semibold text-gold group-hover:text-gold-dark transition-colors">
                    Learn More →
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
