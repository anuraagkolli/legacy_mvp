import basketballCourt from "@/assets/2H3A3056-scaled.jpg";
import { Button } from "@/components/ui/button";

export const FacilitiesShowcase = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <img
              src={basketballCourt}
              alt="Legacy Courts - Professional Basketball Facility"
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <p className="text-sm uppercase tracking-wider text-gold font-semibold mb-3">World-Class Facilities</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              State-of-the-Art Courts & Fields
            </h2>
            <p className="text-gray-300 mb-6 font-light leading-relaxed">
              Train like the pros at Legacy Courts featuring 40,000 sq ft of premium hardwood flooring,
              NBA-quality Robbins Bio-Channel surfaces, and professional-grade lighting systems.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <span className="text-gold mt-1">•</span>
                <span className="text-gray-300 font-light">4 full-sized maple hardwood courts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-1">•</span>
                <span className="text-gray-300 font-light">Climate-controlled indoor turf facility</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-1">•</span>
                <span className="text-gray-300 font-light">ProVision scoring & LED lighting systems</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gold mt-1">•</span>
                <span className="text-gray-300 font-light">10,000 sq ft clubhouse with amenities</span>
              </li>
            </ul>
            <Button className="bg-gold hover:bg-gold-dark text-primary font-semibold">
              Schedule a Facility Tour
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
