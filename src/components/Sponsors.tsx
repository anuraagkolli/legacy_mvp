import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Sponsors = () => {
  const sponsorTiers = [
    {
      tier: "Platinum Partners",
      sponsors: ["Sponsor Name 1", "Sponsor Name 2", "Sponsor Name 3"]
    },
    {
      tier: "Gold Partners",
      sponsors: ["Sponsor Name 4", "Sponsor Name 5", "Sponsor Name 6", "Sponsor Name 7"]
    },
    {
      tier: "Silver Partners",
      sponsors: ["Sponsor Name 8", "Sponsor Name 9", "Sponsor Name 10", "Sponsor Name 11", "Sponsor Name 12"]
    }
  ];

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Partners</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thank you to our amazing sponsors who make Legacy Sports Park possible
          </p>
        </div>

        <div className="space-y-12">
          {sponsorTiers.map((tier, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold mb-6 text-center">{tier.tier}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {tier.sponsors.map((sponsor, sponsorIndex) => (
                  <Card 
                    key={sponsorIndex} 
                    className="aspect-video flex items-center justify-center p-6 hover:shadow-lg transition-all hover:scale-105 cursor-pointer bg-background"
                  >
                    <div className="text-center">
                      <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-3" />
                      <p className="font-medium text-sm">{sponsor}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto p-8 bg-gradient-to-br from-gold/10 to-gold/5 border-gold/20">
            <h3 className="text-2xl font-bold mb-4">Become a Partner</h3>
            <p className="text-muted-foreground mb-6">
              Join our family of sponsors and help support youth sports in Lafayette
            </p>
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold">
              Learn More About Sponsorship
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};
