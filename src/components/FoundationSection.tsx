import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Gift, GraduationCap } from "lucide-react";

export const FoundationSection = () => {
  return (
    <section id="foundation" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">Foundation</p>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
            No Child Left Behind
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Our mission: Keep doors open and dreams alive. No child should miss out on sports because of finances.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 text-center border border-border transition-shadow hover:shadow-md">
            <div className="w-12 h-12 bg-primary flex items-center justify-center mx-auto mb-4">
              <Heart className="text-gold" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Financial Assistance</h3>
            <p className="text-muted-foreground mb-4 text-sm font-light">
              Need-based programs ensuring every child can participate regardless of family finances.
            </p>
            <Button variant="outline" className="text-sm">Apply for Assistance</Button>
          </div>

          <div className="bg-white p-8 text-center border border-border transition-shadow hover:shadow-md">
            <div className="w-12 h-12 bg-primary flex items-center justify-center mx-auto mb-4">
              <Gift className="text-gold" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Community Events</h3>
            <p className="text-muted-foreground mb-4 text-sm font-light">
              Annual Christmas and Back to School events bringing joy and support to families in need.
            </p>
            <Button variant="outline" className="text-sm">View Upcoming Events</Button>
          </div>

          <div className="bg-white p-8 text-center border border-border transition-shadow hover:shadow-md">
            <div className="w-12 h-12 bg-primary flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="text-gold" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Impact Stories</h3>
            <p className="text-muted-foreground mb-4 text-sm font-light">
              Real stories of athletes whose lives were changed through the Foundation's support.
            </p>
            <Button variant="outline" className="text-sm">Read Stories</Button>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="bg-primary text-white p-12 md:p-16">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <p className="text-6xl font-bold text-gold mb-2 tracking-tight">500+</p>
              <p className="text-sm uppercase tracking-wider">Kids Helped Annually</p>
            </div>
            <div>
              <p className="text-6xl font-bold text-gold mb-2 tracking-tight">$150K</p>
              <p className="text-sm uppercase tracking-wider">In Assistance Distributed</p>
            </div>
            <div>
              <p className="text-6xl font-bold text-gold mb-2 tracking-tight">100%</p>
              <p className="text-sm uppercase tracking-wider">Donations Go to Kids</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold px-8 py-6">
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
