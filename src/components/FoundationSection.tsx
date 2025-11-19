import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Gift, GraduationCap } from "lucide-react";

export const FoundationSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            No Child Left Behind
          </h2>
          <p className="text-xl text-accent font-semibold mb-2">Legacy Sports Park Foundation</p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our mission: Keep doors open and dreams alive. No child should miss out on sports because of finances.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Financial Assistance</h3>
            <p className="text-muted-foreground mb-4">
              Need-based programs ensuring every child can participate regardless of family finances.
            </p>
            <Button variant="outline">Apply for Assistance</Button>
          </Card>

          <Card className="p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Community Events</h3>
            <p className="text-muted-foreground mb-4">
              Annual Christmas and Back to School events bringing joy and support to families in need.
            </p>
            <Button variant="outline">View Upcoming Events</Button>
          </Card>

          <Card className="p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Impact Stories</h3>
            <p className="text-muted-foreground mb-4">
              Real stories of athletes whose lives were changed through the Foundation's support.
            </p>
            <Button variant="outline">Read Stories</Button>
          </Card>
        </div>

        {/* Impact Stats */}
        <div className="bg-primary text-white rounded-lg p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-gold mb-2">500+</p>
              <p className="text-lg">Kids Helped Annually</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-gold mb-2">$150K</p>
              <p className="text-lg">In Assistance Distributed</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-gold mb-2">100%</p>
              <p className="text-lg">Donations Go to Kids</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold">
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
