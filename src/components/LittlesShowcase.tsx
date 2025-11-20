import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import kidsImage from "@/assets/kids-soccer.jpg";
import littleDribblers from "@/assets/Little-Dribblers.jpg";
import littleKickers from "@/assets/Little-Kicker.jpg";
import littleSluggersImg from "@/assets/Little-Sluggers.jpg";
import littleSpikersImg from "@/assets/Little-Spikers.jpg";
import littleGridironImg from "@/assets/Little-Gridiron.jpg";

export const LittlesShowcase = () => {
  const littlesPrograms = [
    { name: "Little Dribblers", sport: "Basketball", ages: "2-8", image: littleDribblers, path: "/basketball#littles" },
    { name: "Little Kickers", sport: "Soccer", ages: "2-8", image: littleKickers, path: "/soccer#littles" },
    { name: "Little Sluggers", sport: "Baseball/Softball", ages: "3-8", image: littleSluggersImg, path: "/baseball#littles" },
    { name: "Little Spikers", sport: "Volleyball", ages: "4-8", image: littleSpikersImg, path: "/volleyball#littles" },
    { name: "Little Gridiron", sport: "Football", ages: "4-8", image: littleGridironImg, path: "/football#littles" },
  ];

  return (
    <section id="littles" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">Ages 2-8</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Start Young, Dream Big
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            The perfect introduction to sports. Lock in the fundamentals early and graduate to excellence.
          </p>
        </div>

        {/* Visual Progression */}
        <div className="mb-16 flex items-center justify-center gap-3 flex-wrap max-w-4xl mx-auto">
          <div className="bg-white border border-border px-6 py-3 rounded-sm">
            <p className="font-semibold text-foreground text-sm">Ages 2-8</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Littles</p>
          </div>
          <ArrowRight className="text-muted-foreground" size={20} />
          <div className="bg-white border border-border px-6 py-3 rounded-sm">
            <p className="font-semibold text-foreground text-sm">Ages 8-12</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Youth</p>
          </div>
          <ArrowRight className="text-muted-foreground" size={20} />
          <div className="bg-white border border-border px-6 py-3 rounded-sm">
            <p className="font-semibold text-foreground text-sm">Ages 13-18</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Travel</p>
          </div>
          <ArrowRight className="text-muted-foreground" size={20} />
          <div className="bg-primary border border-primary px-6 py-3 rounded-sm">
            <p className="font-semibold text-gold text-sm">College & Beyond</p>
            <p className="text-xs text-gold/80 uppercase tracking-wide">Elite</p>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-20">
          {littlesPrograms.map((program) => (
            <Link key={program.name} to={program.path}>
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] p-6 flex items-center justify-center h-40 mb-4 transition-transform group-hover:scale-105">
                  <img
                    src={program.image}
                    alt={program.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-base font-semibold text-foreground mb-1">{program.name}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">{program.sport}</p>
                </div>
              </div>
            </Link>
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
