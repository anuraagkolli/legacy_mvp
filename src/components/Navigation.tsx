import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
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

  const sportsMenu = [
    {
      name: "Basketball",
      subcategories: [
        { title: "Travel & Local Clubs", items: ["Legacy Elite Basketball", "Legacy Local Basketball Club"] },
        { title: "Youth Leagues", items: ["Ages 8-10", "Ages 11-13", "Ages 14-17"] },
        { title: "Adult Leagues", items: ["Men's League", "Women's League", "Co-Ed League"] },
        { title: "Little Dribblers", items: ["Ages 2-8"] },
      ],
    },
    {
      name: "Soccer",
      subcategories: [
        { title: "Travel & Local Clubs", items: ["Legacy Elite Soccer", "Legacy Local Soccer Club"] },
        { title: "Youth Leagues", items: ["Ages 6-8", "Ages 9-12", "Ages 13-17"] },
        { title: "Adult Leagues", items: ["Men's League", "Women's League"] },
      ],
    },
    { name: "Volleyball", subcategories: [] },
    { name: "Football", subcategories: [] },
    { name: "Baseball", subcategories: [] },
    { name: "Softball", subcategories: [] },
    { name: "Cheer", subcategories: [] },
  ];

  const littlesPrograms = [
    "Little Dribblers (Basketball)",
    "Little Kickers (Soccer)",
    "Little Sluggers (Baseball/Softball)",
    "Little Spikers (Volleyball)",
    "Little Gridiron (Football)",
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary flex items-center justify-center rounded">
              <span className="text-gold font-bold text-xl">LSP</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-foreground">Legacy Sports Park</h1>
              <p className="text-xs text-muted-foreground">Lafayette, Indiana</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <NavigationMenu>
              <NavigationMenuList>
                {/* Sports Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-base">Sports</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[600px] p-4 bg-popover">
                      <div className="grid grid-cols-2 gap-4">
                        {sportsMenu.map((sport) => (
                          <div key={sport.name} className="space-y-2">
                            <h3 className="font-bold text-foreground">{sport.name}</h3>
                            {sport.subcategories.map((sub) => (
                              <div key={sub.title} className="ml-2">
                                <p className="text-sm font-semibold text-muted-foreground">{sub.title}</p>
                                {sub.items?.map((item) => (
                                  <NavigationMenuLink
                                    key={item}
                                    className="block text-sm text-foreground hover:text-accent py-1 hover:underline cursor-pointer"
                                  >
                                    {item}
                                  </NavigationMenuLink>
                                ))}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Littles Programs */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-base">Littles Programs</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-4 bg-popover">
                      <p className="text-sm text-muted-foreground mb-3">Ages 2-8 - Where Champions Begin</p>
                      {littlesPrograms.map((program) => (
                        <NavigationMenuLink
                          key={program}
                          className="block text-foreground hover:text-accent py-2 hover:underline cursor-pointer"
                        >
                          {program}
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Other Menu Items */}
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base px-4 py-2 hover:text-accent cursor-pointer">
                    Foundation
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base px-4 py-2 hover:text-accent cursor-pointer">
                    Tournaments
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base px-4 py-2 hover:text-accent cursor-pointer">
                    Training
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base px-4 py-2 hover:text-accent cursor-pointer">
                    Camps & Clinics
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink className="text-base px-4 py-2 hover:text-accent cursor-pointer">
                    About Us
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Button variant="default" size="lg" className="bg-gold hover:bg-gold-dark text-primary font-bold">
              Register Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start text-base">Sports</Button>
              <Button variant="ghost" className="w-full justify-start text-base">Littles Programs</Button>
              <Button variant="ghost" className="w-full justify-start text-base">Foundation</Button>
              <Button variant="ghost" className="w-full justify-start text-base">Tournaments</Button>
              <Button variant="ghost" className="w-full justify-start text-base">Training</Button>
              <Button variant="ghost" className="w-full justify-start text-base">Camps & Clinics</Button>
              <Button variant="ghost" className="w-full justify-start text-base">About Us</Button>
              <Button className="w-full bg-gold hover:bg-gold-dark text-primary font-bold mt-4">
                Register Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
