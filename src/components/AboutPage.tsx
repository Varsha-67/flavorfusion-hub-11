import { Award, Users, Heart, ChefHat, Clock, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/ui/footer";
import Navigation from "@/components/ui/navigation";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import chefCooking from "@/assets/chef-cooking.jpg";

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Excellence",
      description: "Every dish is crafted with love and attention to detail, ensuring an exceptional dining experience."
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "We believe in bringing people together through the universal language of great food."
    },
    {
      icon: Award,
      title: "Quality Ingredients",
      description: "We source only the finest, freshest ingredients from local farms and trusted suppliers."
    },
    {
      icon: ChefHat,
      title: "Culinary Innovation",
      description: "Our chefs blend traditional techniques with modern creativity to create unique flavors."
    }
  ];

  const stats = [
    { number: "2015", label: "Established" },
    { number: "50+", label: "Team Members" },
    { number: "15", label: "Awards Won" },
    { number: "10k+", label: "Happy Customers" }
  ];

  const team = [
    {
      name: "Chef Marcus Rodriguez",
      role: "Executive Chef",
      description: "With over 15 years of experience in Michelin-starred restaurants, Chef Marcus brings innovation and passion to every dish.",
      image: chefCooking
    },
    {
      name: "Isabella Chen",
      role: "Pastry Chef",
      description: "Award-winning pastry chef specializing in modern desserts that perfectly balance tradition with creativity.",
      image: chefCooking
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${restaurantInterior})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
          </div>
          
          <div className="relative z-10 text-center max-w-4xl mx-auto container-padding animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Our <span className="gold-accent">Story</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              A culinary journey that began with a simple dream: to create extraordinary dining experiences 
              that bring people together through exceptional food.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto container-padding">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  From Vision to <span className="gold-accent">Reality</span>
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2015 by culinary enthusiasts Maria and James Thompson, Flavor Fusion 
                    was born from their shared passion for creating unforgettable dining experiences. 
                    What started as a small neighborhood bistro has grown into one of the city's most 
                    beloved fine dining destinations.
                  </p>
                  <p>
                    Our philosophy is simple yet profound: exceptional food should tell a story. Every 
                    dish we serve is a chapter in our ongoing narrative of culinary innovation, where 
                    traditional techniques meet contemporary creativity.
                  </p>
                  <p>
                    Today, we're proud to serve over 10,000 guests annually, each leaving with memories 
                    of flavors that linger long after the last bite. Our commitment to excellence has 
                    earned us numerous awards and, more importantly, the loyalty of our community.
                  </p>
                </div>
              </div>
              
              <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <img 
                  src={restaurantInterior}
                  alt="Flavor Fusion Restaurant Interior"
                  className="rounded-xl shadow-2xl w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <Star className="h-6 w-6 fill-current" />
                    <div>
                      <div className="text-2xl font-bold">4.9</div>
                      <div className="text-sm opacity-90">Customer Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="section-padding bg-muted/30">
          <div className="max-w-6xl mx-auto container-padding">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our <span className="gold-accent">Journey</span> in Numbers
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="section-padding">
          <div className="max-w-6xl mx-auto container-padding">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our <span className="gold-accent">Values</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do, from sourcing ingredients to serving our guests.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card 
                    key={value.title}
                    className="card-elegant p-6 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">
                            {value.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="section-padding bg-muted/30">
          <div className="max-w-6xl mx-auto container-padding">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Meet Our <span className="gold-accent">Culinary Team</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The talented individuals who bring our culinary vision to life every day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {team.map((member, index) => (
                <Card 
                  key={member.name}
                  className="card-elegant overflow-hidden animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-w-16 aspect-h-9">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="gold-accent font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center container-padding">
            <Clock className="h-16 w-16 mx-auto mb-6 text-secondary" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience Our Story?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join us for an unforgettable dining experience where every dish tells our story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/reservations" className="inline-block">
                <button className="bg-secondary text-secondary-foreground hover:bg-secondary-hover px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                  Make a Reservation
                </button>
              </a>
              <a href="/menu" className="inline-block">
                <button className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 rounded-xl font-semibold transition-all duration-300">
                  View Our Menu
                </button>
              </a>
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
};

export default AboutPage;