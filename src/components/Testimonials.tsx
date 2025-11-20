import { Card } from "@/components/ui/card";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Basketball Mom",
      quote: "The coaches at Legacy are incredible. My son has grown so much in confidence and skill. This organization truly cares about every child.",
      image: null // Placeholder for future image
    },
    {
      name: "Mike Torres",
      role: "Soccer Dad",
      quote: "Amazing facilities and even better people. The whole family loves being part of the Legacy community. Great organization from top to bottom.",
      image: null
    },
    {
      name: "Jennifer Williams",
      role: "Volleyball Parent",
      quote: "We tried other programs, but Legacy is on another level. Professional coaching, fantastic facilities, and they genuinely care about developing the whole athlete.",
      image: null
    }
  ];

  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">What Our Families Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            Real feedback from families who are part of the Legacy Sports Park community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 border border-border transition-shadow hover:shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-gold font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-base">{testimonial.name}</h3>
                  <p className="text-accent text-xs uppercase tracking-wide">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-xl font-semibold text-foreground mb-4">
            Ready to join the Legacy family?
          </p>
          <button className="bg-gold hover:bg-gold-dark text-primary font-bold px-8 py-4 rounded-lg text-lg transition-all hover:scale-105 shadow-lg">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};
