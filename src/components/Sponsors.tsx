import cdhLogo from "@/assets/Rem Sponsors/cdh-logo.png";
import hustonLogo from "@/assets/Rem Sponsors/Huston-Electric.png";
import blevinsLogo from "@/assets/Rem Sponsors/blevins-insurance-agency-inc.png";
import wabashLogo from "@/assets/Rem Sponsors/wabash-_primary_blue_rgb-1.png";
import ouacLogo from "@/assets/Rem Sponsors/OUAC-e1687875234134.png";
import hotworxLogo from "@/assets/Rem Sponsors/Hotworx.svg";
import thayersLogo from "@/assets/Rem Sponsors/IMG_5212.jpg";

export const Sponsors = () => {
  const sponsors = [
    { name: "CDH Resurfacing Solutions", logo: cdhLogo },
    { name: "Huston Electric", logo: hustonLogo },
    { name: "Blevins Insurance", logo: blevinsLogo },
    { name: "Wabash", logo: wabashLogo },
    { name: "Once Upon A Child", logo: ouacLogo },
    { name: "Hotworx", logo: hotworxLogo },
    { name: "Thayer's", logo: thayersLogo },
  ];

  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider text-accent font-semibold mb-3">Partners</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Thank You to Our Amazing Partners</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            These local businesses help make Legacy Sports Park possible
          </p>
        </div>

        {/* Simple logo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 items-center justify-items-center mb-16">
          {sponsors.map((sponsor, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-w-full h-auto max-h-24 object-contain"
              />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-white border border-border p-12 max-w-3xl mx-auto">
          <h3 className="text-3xl font-semibold mb-4 tracking-tight">Join Our Sponsor Family</h3>
          <p className="text-muted-foreground mb-8 text-base font-light">
            Partner with Legacy Sports Park and support youth athletics in Lafayette.
            Your sponsorship helps us provide exceptional facilities and programs to our community.
          </p>
          <button className="bg-gold hover:bg-gold-dark text-primary font-semibold px-8 py-4 text-base transition-all">
            Become a Sponsor
          </button>
        </div>
      </div>
    </section>
  );
};
