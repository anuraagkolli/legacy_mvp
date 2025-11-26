import { Link } from "react-router-dom";
import { Calendar, Users, Star } from "lucide-react";

export const CampsClinicsSection = () => {
  return (
    <section id="camps" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">Learn From The Best</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Camps & Clinics</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Intensive training camps and specialized clinics to develop skills and build confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="bg-white border border-border p-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mb-6 flex items-center justify-center">
              <Calendar className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Seasonal Camps</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Summer camps, spring break programs, and holiday camps for all sports. Full-day and half-day options available.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <Star className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Basketball, Soccer, Volleyball camps</span>
              </li>
              <li className="flex items-start">
                <Star className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Multi-sport options available</span>
              </li>
              <li className="flex items-start">
                <Star className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Ages 5-18 welcome</span>
              </li>
            </ul>
            <Link to="/camps-clinics">
              <p className="text-sm font-semibold text-gold hover:text-gold-dark transition-colors">
                View Camps →
              </p>
            </Link>
          </div>

          <div className="bg-white border border-border p-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#d8c1aa] to-[#e8dacc] mb-6 flex items-center justify-center">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-foreground">Specialized Clinics</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Position-specific clinics and skill development sessions led by experienced coaches and professional athletes.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <Star className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Position-specific training</span>
              </li>
              <li className="flex items-start">
                <Star className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Skills development focus</span>
              </li>
              <li className="flex items-start">
                <Star className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Small group instruction</span>
              </li>
            </ul>
            <Link to="/camps-clinics">
              <p className="text-sm font-semibold text-gold hover:text-gold-dark transition-colors">
                View Clinics →
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
