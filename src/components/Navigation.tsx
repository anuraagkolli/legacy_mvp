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
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg transition-transform group-hover:scale-105">
              <span className="text-gold font-bold text-xl">LSP</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-foreground">Legacy Sports Park</h1>
              <p className="text-xs text-muted-foreground">Lafayette, Indiana</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-base font-medium">Sports</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-6 bg-popover">
                      <div className="grid grid-cols-2 gap-3">
                        {sports.map((sport) => (
                          <Link key={sport.name} to={sport.path}>
                            <NavigationMenuLink className="block px-4 py-3 rounded-lg text-foreground hover:bg-accent/10 hover:text-accent transition-all cursor-pointer font-medium">
                              {sport.name}
                            </NavigationMenuLink>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base font-medium px-4 py-2 hover:text-accent cursor-pointer transition-colors">
                    Littles Programs
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base font-medium px-4 py-2 hover:text-accent cursor-pointer transition-colors">
                    Foundation
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base font-medium px-4 py-2 hover:text-accent cursor-pointer transition-colors">
                    Tournaments
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base font-medium px-4 py-2 hover:text-accent cursor-pointer transition-colors">
                    About Us
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold shadow-md transition-all hover:shadow-lg hover:scale-105">
              Register Now
            </Button>
          </div>

          <button className="lg:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-base font-medium">Sports</Button>
              <Button variant="ghost" className="w-full justify-start text-base font-medium">Littles Programs</Button>
              <Button variant="ghost" className="w-full justify-start text-base font-medium">Foundation</Button>
              <Button variant="ghost" className="w-full justify-start text-base font-medium">Tournaments</Button>
              <Button variant="ghost" className="w-full justify-start text-base font-medium">About Us</Button>
              <Button className="w-full bg-gold hover:bg-gold-dark text-primary font-bold mt-4">Register Now</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
