import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import kidsImage from "@/assets/kids-soccer.jpg";

export const LittlesShowcase = () => {
  const littlesPrograms = [
    { name: "Little Dribblers", sport: "Basketball", ages: "2-8" },
    { name: "Little Kickers", sport: "Soccer", ages: "2-8" },
    { name: "Little Sluggers", sport: "Baseball/Softball", ages: "3-8" },
    { name: "Little Spikers", sport: "Volleyball", ages: "4-8" },
    { name: "Little Gridiron", sport: "Football", ages: "4-8" },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Start Young, Dream Big
          </h2>
          <p className="text-xl text-accent font-semibold mb-2">Our Littles Programs (Ages 2-8)</p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The perfect introduction to sports. Lock in the fundamentals early and graduate to excellence.
          </p>
        </div>

        {/* Visual Progression */}
        <div className="mb-12 flex items-center justify-center gap-4 flex-wrap">
          <div className="bg-white rounded-lg px-6 py-4 shadow-md">
            <p className="font-bold text-foreground">Ages 2-8</p>
            <p className="text-sm text-muted-foreground">Littles Programs</p>
          </div>
          <ArrowRight className="text-accent" size={32} />
          <div className="bg-white rounded-lg px-6 py-4 shadow-md">
            <p className="font-bold text-foreground">Ages 8-12</p>
            <p className="text-sm text-muted-foreground">Youth Leagues</p>
          </div>
          <ArrowRight className="text-accent" size={32} />
          <div className="bg-white rounded-lg px-6 py-4 shadow-md">
            <p className="font-bold text-foreground">Ages 13-18</p>
            <p className="text-sm text-muted-foreground">Travel & Competitive</p>
          </div>
          <ArrowRight className="text-accent" size={32} />
          <div className="bg-gold rounded-lg px-6 py-4 shadow-md">
            <p className="font-bold text-primary">College & Beyond</p>
            <p className="text-sm text-primary/80">Elite Athletes</p>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {littlesPrograms.map((program) => (
            <Card key={program.name} className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-foreground mb-2">{program.name}</h3>
              <p className="text-accent font-semibold mb-1">{program.sport}</p>
              <p className="text-muted-foreground mb-4">Ages {program.ages}</p>
              <Button variant="outline" className="w-full">
                Learn More
              </Button>
            </Card>
          ))}
        </div>

        {/* Feature Image */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Where Champions Begin Their Journey
            </h3>
            <p className="text-muted-foreground mb-4">
              Our Littles programs focus on fundamental skills, confidence building, and most importantly - having fun! 
              Professional coaches create a welcoming environment where young athletes develop a love for the game.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span>Professional coaching, not volunteers</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span>Age-appropriate skill development</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span>Focus on fun and fundamentals</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                <span>Clear progression to competitive programs</span>
              </li>
            </ul>
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold">
              Register Your Little Athlete
            </Button>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img src={kidsImage} alt="Happy kids playing sports" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};
