import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const BannerSection = () => {
  return (
    <section id="news" className="py-16 bg-gradient-to-r from-gold to-gold-dark">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">Stay Updated</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-primary">Legacy Sports Park News</h2>
          <p className="text-lg text-primary/90 mb-8 leading-relaxed">
            Get the latest updates on programs, tournaments, and events at Lafayette's premier sports complex
          </p>
          <Link to="/news">
            <Button
              size="lg"
              className="bg-primary text-gold hover:bg-primary/90 font-bold text-lg px-10 py-7 shadow-lg hover:shadow-xl transition-all hover:scale-105"
            >
              View All News
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
