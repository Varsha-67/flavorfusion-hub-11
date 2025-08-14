import { ArrowRight, Clock, Star, Users, ChefHat } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/ui/footer";
import heroImage from "@/assets/hero-dish.jpg";
import restaurantInterior from "@/assets/restaurant-interior.jpg";

const HomePage = () => {
  const quickModes = [
    {
      title: "View Menu",
      description: "Explore our delicious selection of gourmet dishes",
      href: "/menu",
      icon: ChefHat,
      color: "from-primary to-primary-hover"
    },
    {
      title: "Make Reservation",
      description: "Book your table for an unforgettable dining experience",
      href: "/reservations",
      icon: Users,
      color: "from-secondary to-secondary-hover"
    },
    {
      title: "Order Online",
      description: "Get your favorite dishes delivered or ready for pickup",
      href: "/order",
      icon: Clock,
      color: "from-accent to-secondary"
    },
    {
      title: "Customer Login",
      description: "Access your account, orders, and preferences",
      href: "/login",
      icon: Star,
      color: "from-primary-glow to-accent"
    },
  ];

  const highlights = [
    {
      title: "Award-Winning Cuisine",
      description: "Recognized by culinary experts worldwide for exceptional taste and presentation.",
      icon: Star
    },
    {
      title: "Fresh Local Ingredients",
      description: "We source the finest seasonal ingredients from local farms and trusted suppliers.",
      icon: ChefHat
    },
    {
      title: "Perfect Atmosphere",
      description: "Elegant ambiance perfect for romantic dinners, business meetings, or celebrations.",
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto container-padding animate-fade-in">
          <h1 className="hero-text mb-6">
            Welcome to Flavor Fusion
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Where culinary artistry meets exceptional dining. Experience the perfect fusion of flavors, 
            ambiance, and hospitality in every visit.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu">
              <Button className="btn-hero">
                Explore Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/reservations">
              <Button className="btn-secondary-outline">
                Book Table
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Modes Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Quick <span className="gold-accent">Actions</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose your preferred way to experience Flavor Fusion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickModes.map((mode, index) => {
              const Icon = mode.icon;
              return (
                <Link 
                  key={mode.title}
                  to={mode.href}
                  className="block"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="food-card group h-full p-6 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${mode.color} flex items-center justify-center`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {mode.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {mode.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our <span className="gold-accent">Story</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Since 2015, Flavor Fusion has been redefining the culinary landscape with our 
                innovative approach to combining traditional techniques with modern creativity. 
                Our award-winning chefs craft each dish with passion and precision.
              </p>
              <p className="text-muted-foreground mb-8">
                From farm-to-table freshness to artisanal presentation, every detail is carefully 
                curated to provide you with an extraordinary dining experience that engages all your senses.
              </p>
              <Link to="/about">
                <Button variant="outline">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <img 
                src={restaurantInterior}
                alt="Flavor Fusion Restaurant Interior"
                className="rounded-xl shadow-2xl w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose <span className="gold-accent">Flavor Fusion</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div 
                  key={highlight.title}
                  className="card-elegant p-8 text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {highlight.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center container-padding">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for an Unforgettable Experience?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join us today and discover why Flavor Fusion is the destination for exceptional dining.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reservations">
              <Button variant="secondary" size="lg">
                Make Reservation
              </Button>
            </Link>
            <Link to="/menu">
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                View Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default HomePage;