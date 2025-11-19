import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import basketballImage from "@/assets/basketball-action.jpg";
import soccerImage from "@/assets/kids-soccer.jpg";
import volleyballImage from "@/assets/volleyball-action.jpg";

export const SportsOverview = () => {
  const sports = [
    {
      name: "Basketball",
      ageRange: "Ages 2-Adult",
      programs: "Travel, Local Clubs, Youth & Adult Leagues",
      image: basketballImage,
      featured: true,
    },
    {
      name: "Soccer",
      ageRange: "Ages 2-Adult",
      programs: "Travel, Local Clubs, Youth & Adult Leagues",
      image: soccerImage,
      featured: true,
    },
    {
      name: "Volleyball",
      ageRange: "Ages 8-Adult",
      programs: "Travel, Local Clubs, Youth & Adult Leagues",
      image: volleyballImage,
      featured: false,
    },
    {
      name: "Football",
      ageRange: "Ages 5-17",
      programs: "Youth Leagues, Flag Football",
      image: null,
      featured: false,
    },
    {
      name: "Baseball",
      ageRange: "Ages 4-Adult",
      programs: "Youth & Adult Leagues",
      image: null,
      featured: false,
    },
    {
      name: "Softball",
      ageRange: "Ages 6-Adult",
      programs: "Youth & Adult Leagues",
      image: null,
      featured: false,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Path to Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From recreational to elite competitive programs, we offer opportunities for every athlete
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sports.map((sport) => (
            <Card
              key={sport.name}
              className={`overflow-hidden hover:shadow-xl transition-all duration-300 ${
                sport.featured ? "md:col-span-1 lg:col-span-1" : ""
              }`}
            >
              <div className="relative h-64 overflow-hidden bg-muted">
                {sport.image ? (
                  <img
                    src={sport.image}
                    alt={sport.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary to-gold flex items-center justify-center">
                    <span className="text-6xl font-bold text-white opacity-20">{sport.name[0]}</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{sport.name}</h3>
                <p className="text-accent font-semibold mb-1">{sport.ageRange}</p>
                <p className="text-muted-foreground mb-4">{sport.programs}</p>
                <Button variant="outline" className="w-full border-primary hover:bg-primary hover:text-primary-foreground">
                  Learn More
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
