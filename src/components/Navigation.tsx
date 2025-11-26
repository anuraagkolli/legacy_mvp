import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/legacysportsclub_logo.png";

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const menuItems = [
    {
      label: "Basketball",
      items: [
        { name: "Little Dribblers", path: "/basketball/little-dribblers" },
        { name: "Legacy Legends", path: "/basketball/legacy-legends" },
        { name: "Legacy Ice / Legacy Force AAU", path: "/basketball/aau" },
        { name: "Leagues", path: "/basketball/leagues" },
        { name: "Tournaments", path: "/basketball/tournaments" },
        { name: "Training", path: "/basketball/training" },
        { name: "Adult Leagues", path: "/basketball/adult-leagues" },
      ],
    },
    {
      label: "Soccer",
      items: [
        { name: "Little Kickers", path: "/soccer/little-kickers" },
        { name: "LFL", path: "/soccer/lfl" },
        { name: "Legacy Blaze FC", path: "/soccer/legacy-blaze" },
        { name: "Leagues", path: "/soccer/leagues" },
        { name: "Tournaments / Friendlies", path: "/soccer/tournaments" },
        { name: "Training", path: "/soccer/training" },
        { name: "Adult Leagues", path: "/soccer/adult-leagues" },
      ],
    },
    {
      label: "Volleyball",
      items: [
        { name: "Little Spikers", path: "/volleyball/little-spikers" },
        { name: "Legacy Heat Volleyball Club", path: "/volleyball/legacy-heat" },
        { name: "Leagues", path: "/volleyball/leagues" },
        { name: "Tournaments", path: "/volleyball/tournaments" },
        { name: "Training", path: "/volleyball/training" },
        { name: "Adult Leagues", path: "/volleyball/adult-leagues" },
      ],
    },
    {
      label: "Football",
      items: [
        { name: "Little Gridiron", path: "/football/little-gridiron" },
        { name: "NFL Flag Football", path: "/football/nfl-flag" },
        { name: "Legacy Lions 7v7", path: "/football/legacy-lions" },
        { name: "Leagues", path: "/football/leagues" },
        { name: "Tournaments", path: "/football/tournaments" },
        { name: "Training", path: "/football/training" },
        { name: "Adult Flag Football Leagues", path: "/football/adult-leagues" },
      ],
    },
    {
      label: "Cheer",
      items: [
        { name: "Little Cheer", path: "/cheer/little-cheer" },
        { name: "Legacy League Cheerleading", path: "/cheer/league-cheer" },
        { name: "Legacy Ultimate Cheer", path: "/cheer/ultimate-cheer" },
        { name: "Classes", path: "/cheer/classes" },
        { name: "Camps", path: "/cheer/camps" },
      ],
    },
    {
      label: "Baseball / Softball",
      items: [
        { name: "Little Sluggers", path: "/baseball/little-sluggers" },
        { name: "Training", path: "/baseball/training" },
      ],
    },
    {
      label: "Littles Programs",
      items: [
        { name: "Little Dribblers", path: "/basketball/little-dribblers" },
        { name: "Little Kickers", path: "/soccer/little-kickers" },
        { name: "Little Spikers", path: "/volleyball/little-spikers" },
        { name: "Little Gridiron", path: "/football/little-gridiron" },
        { name: "Little Sluggers", path: "/baseball/little-sluggers" },
        { name: "Little Cheer", path: "/cheer/little-cheer" },
      ],
    },
    {
      label: "Tournaments",
      items: [
        { name: "Basketball", path: "/tournaments/basketball" },
        { name: "Soccer", path: "/tournaments/soccer" },
        { name: "Volleyball", path: "/tournaments/volleyball" },
        { name: "7v7 Football", path: "/tournaments/football" },
      ],
    },
    {
      label: "About Us",
      items: [
        { name: "People of the Park", path: "/about/people" },
        { name: "Contact Us", path: "/about/contact" },
        { name: "Locations", path: "/about/locations" },
        { name: "Tour our Facility", path: "/about/tour" },
        { name: "Legacy Sports Park Community Foundation", path: "/foundation" },
      ],
    },
  ];

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">
      {/* Top Bar with Contact Info */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex justify-end items-center h-10 text-xs text-white/80">
            <div className="flex items-center gap-6">
              <span>(Call or Text) Lafayette <a href="tel:7654461400" className="text-gold hover:text-gold-dark transition-colors">(765) 446-1400</a></span>
              <span>Kokomo & Marion <a href="tel:7657769700" className="text-gold hover:text-gold-dark transition-colors">(765) 776-9700</a></span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Legacy Sports Park"
              className="h-14 w-auto transition-transform group-hover:scale-105"
            />
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-white">Legacy Sports Park</h1>
              <p className="text-xs text-white/70">Lafayette, Indiana</p>
            </div>
          </Link>

          {/* Desktop Menu - Hamburger Style */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-2 text-white hover:text-gold transition-colors px-4 py-2 text-sm font-medium uppercase tracking-wide">
                <Menu className="w-5 h-5" />
                <span>Menu</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Mega Menu Dropdown */}
              <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-white shadow-2xl min-w-[800px] max-w-4xl">
                <div className="grid grid-cols-3 gap-8 p-8">
                  {menuItems.map((menu) => (
                    <div key={menu.label} className="space-y-3">
                      <h3 className="text-sm font-bold text-primary uppercase tracking-wide border-b border-gold pb-2">
                        {menu.label}
                      </h3>
                      <ul className="space-y-2">
                        {menu.items.map((item) => (
                          <li key={item.name}>
                            <Link
                              to={item.path}
                              className="block text-sm text-muted-foreground hover:text-gold hover:pl-2 transition-all"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {/* Additional Links */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-wide border-b border-gold pb-2">
                      More
                    </h3>
                    <ul className="space-y-2">
                      <li>
                        <Link to="/camps-clinics" className="block text-sm text-muted-foreground hover:text-gold hover:pl-2 transition-all">
                          Camps & Clinics
                        </Link>
                      </li>
                      <li>
                        <Link to="/performance-training" className="block text-sm text-muted-foreground hover:text-gold hover:pl-2 transition-all">
                          Performance Training
                        </Link>
                      </li>
                      <li>
                        <Link to="/hoosier-sports-report" className="block text-sm text-muted-foreground hover:text-gold hover:pl-2 transition-all">
                          Hoosier Sports Report
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/#littles">
              <Button size="sm" className="bg-gold hover:bg-gold-dark text-primary font-bold shadow-md transition-all hover:shadow-lg text-xs uppercase tracking-wide">
                Book a Service
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10 bg-black/90 max-h-[80vh] overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map((menu) => (
                <div key={menu.label}>
                  <button
                    onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
                    className="w-full text-left px-4 py-2 text-white hover:text-gold transition-colors text-sm font-medium flex items-center justify-between"
                  >
                    {menu.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === menu.label ? 'rotate-180' : ''}`} />
                  </button>
                  {openMenu === menu.label && (
                    <div className="pl-8 space-y-1 py-2">
                      {menu.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="block px-4 py-2 text-xs text-white/80 hover:text-gold transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/camps-clinics" className="block px-4 py-2 text-white hover:text-gold transition-colors text-sm font-medium">
                Camps & Clinics
              </Link>
              <Link to="/performance-training" className="block px-4 py-2 text-white hover:text-gold transition-colors text-sm font-medium">
                Performance Training
              </Link>
              <Link to="/hoosier-sports-report" className="block px-4 py-2 text-white hover:text-gold transition-colors text-sm font-medium">
                Hoosier Sports Report
              </Link>
              <Button className="w-full bg-gold hover:bg-gold-dark text-primary font-bold mt-4">Book a Service</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
