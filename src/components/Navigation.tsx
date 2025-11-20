import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import logo from "@/assets/legacysportsclub_logo.png";

export const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sports = [
    { name: "Basketball", path: "/basketball" },
    { name: "Soccer", path: "/soccer" },
    { name: "Volleyball", path: "/volleyball" },
    { name: "Baseball", path: "/baseball" },
    { name: "Softball", path: "/softball" },
    { name: "Football", path: "/football" },
    { name: "Cheer", path: "/cheer" },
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
              className="h-16 w-auto transition-transform group-hover:scale-105"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-white">Legacy Sports Park</h1>
              <p className="text-xs text-white/70">Lafayette, Indiana</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium text-white hover:text-gold uppercase tracking-wide bg-transparent">Sports</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-6 bg-popover">
                      <div className="grid grid-cols-2 gap-3">
                        {sports.map((sport) => (
                          <Link key={sport.name} to={sport.path}>
                            <NavigationMenuLink className="block px-4 py-3 text-foreground hover:bg-gold/20 hover:text-primary transition-all cursor-pointer font-medium">
                              {sport.name}
                            </NavigationMenuLink>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-sm font-medium text-white px-4 py-2 hover:text-gold cursor-pointer transition-colors uppercase tracking-wide">
                    Littles Programs
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-sm font-medium text-white px-4 py-2 hover:text-gold cursor-pointer transition-colors uppercase tracking-wide">
                    Foundation
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-sm font-medium text-white px-4 py-2 hover:text-gold cursor-pointer transition-colors uppercase tracking-wide">
                    Tournaments
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-sm font-medium text-white px-4 py-2 hover:text-gold cursor-pointer transition-colors uppercase tracking-wide">
                    Contact & Locations
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Link to="/#littles">
              <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold shadow-md transition-all hover:shadow-lg text-sm uppercase tracking-wide">
                Book a Service
              </Button>
            </Link>
          </div>

          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10 bg-black/90">
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-sm font-medium text-white">Sports</Button>
              <Button variant="ghost" className="w-full justify-start text-sm font-medium text-white">Littles Programs</Button>
              <Button variant="ghost" className="w-full justify-start text-sm font-medium text-white">Foundation</Button>
              <Button variant="ghost" className="w-full justify-start text-sm font-medium text-white">Tournaments</Button>
              <Button variant="ghost" className="w-full justify-start text-sm font-medium text-white">Contact & Locations</Button>
              <Button className="w-full bg-gold hover:bg-gold-dark text-primary font-bold mt-4">Book a Service</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
