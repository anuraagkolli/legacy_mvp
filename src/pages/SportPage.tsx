import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SportPageProps {
  sportName: string;
  heroImage: string;
  programs: {
    travel: string[];
    youth: string[];
    adult: string[];
    littles?: string[];
  };
}

export const SportPage = ({ sportName, heroImage, programs }: SportPageProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt={`${sportName} at Legacy Sports Park`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">{sportName}</h1>
          <p className="text-xl text-gold max-w-2xl mx-auto">
            Elite training, competitive leagues, and developmental programs for all ages
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="travel" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12 h-auto p-1 bg-muted/50">
              <TabsTrigger value="travel" className="text-base font-medium py-3">Travel & Clubs</TabsTrigger>
              <TabsTrigger value="youth" className="text-base font-medium py-3">Youth Leagues</TabsTrigger>
              <TabsTrigger value="adult" className="text-base font-medium py-3">Adult Leagues</TabsTrigger>
              {programs.littles && <TabsTrigger value="littles" className="text-base font-medium py-3">Littles Program</TabsTrigger>}
            </TabsList>

            <TabsContent value="travel" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Travel & Local Clubs</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  High-level competitive programs for dedicated athletes looking to take their game to the next level.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  {programs.travel.map((program, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <h3 className="text-xl font-bold mb-2">{program}</h3>
                      <p className="text-muted-foreground mb-4">
                        Professional coaching, competitive tournaments, and skill development
                      </p>
                      <Button className="bg-gold hover:bg-gold-dark text-primary">Learn More</Button>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="youth" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Youth Leagues</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Age-appropriate programs focusing on skill development, teamwork, and fun.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  {programs.youth.map((ageGroup, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <h3 className="text-xl font-bold mb-2">{ageGroup}</h3>
                      <p className="text-muted-foreground mb-4">
                        Structured leagues with trained coaches
                      </p>
                      <Button variant="outline" className="border-gold text-foreground hover:bg-gold/10">Register</Button>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="adult" className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Adult Leagues</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Competitive and recreational leagues for adults of all skill levels.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  {programs.adult.map((league, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <h3 className="text-xl font-bold mb-2">{league}</h3>
                      <p className="text-muted-foreground mb-4">
                        Stay active and competitive
                      </p>
                      <Button variant="outline" className="border-gold text-foreground hover:bg-gold/10">Join League</Button>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {programs.littles && (
              <TabsContent value="littles" className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Littles Program (Ages 2-8)</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Where champions begin! Introduction to {sportName.toLowerCase()} fundamentals in a fun, supportive environment.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    {programs.littles.map((program, index) => (
                      <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                        <h3 className="text-xl font-bold mb-2">{program}</h3>
                        <p className="text-muted-foreground mb-4">
                          Building confidence and basic skills
                        </p>
                        <Button className="bg-gold hover:bg-gold-dark text-primary">Enroll Now</Button>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            )}
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};
