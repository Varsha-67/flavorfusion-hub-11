import { useState } from "react";
import { Search, Filter, ShoppingCart, Star, Leaf, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/ui/footer";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  spiceLevel: number;
  isPopular: boolean;
  allergens?: string[];
}

// Import the new food images
import truffleRisotto from "@/assets/truffle-risotto.jpg";
import grilledSalmon from "@/assets/grilled-salmon.jpg";
import burrataCaprese from "@/assets/burrata-caprese.jpg";
import chocolateLavaCake from "@/assets/chocolate-lava-cake.jpg";
import craftBeer from "@/assets/craft-beer.jpg";
import caesarSalad from "@/assets/caesar-salad.jpg";
import beefWellington from "@/assets/beef-wellington.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import mojito from "@/assets/mojito.jpg";
import lobsterBisque from "@/assets/lobster-bisque.jpg";
import duckBreast from "@/assets/duck-breast.jpg";

// Mock data for the menu - expanded with more items
const menuItems: MenuItem[] = [
  // Starters
  {
    id: '1',
    name: 'Burrata Caprese',
    description: 'Fresh burrata with heirloom tomatoes, basil oil, and aged balsamic',
    price: 18,
    category: 'Starters',
    image: burrataCaprese,
    isVeg: true,
    spiceLevel: 0,
    isPopular: false,
    allergens: ['dairy']
  },
  {
    id: '2',
    name: 'Caesar Salad',
    description: 'Crispy romaine lettuce, parmesan cheese, croutons, and classic caesar dressing',
    price: 16,
    category: 'Starters',
    image: caesarSalad,
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
    allergens: ['dairy', 'eggs']
  },
  {
    id: '3',
    name: 'Lobster Bisque',
    description: 'Rich and creamy lobster soup with a hint of cognac and fresh herbs',
    price: 22,
    category: 'Starters',
    image: lobsterBisque,
    isVeg: false,
    spiceLevel: 0,
    isPopular: true,
    allergens: ['shellfish', 'dairy']
  },
  
  // Main Courses
  {
    id: '4',
    name: 'Truffle Risotto',
    description: 'Creamy arborio rice with black truffle, parmesan, and wild mushrooms',
    price: 28,
    category: 'Main Course',
    image: truffleRisotto,
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
    allergens: ['dairy', 'gluten']
  },
  {
    id: '5',
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with herb crust, lemon butter, and seasonal vegetables',
    price: 32,
    category: 'Main Course',
    image: grilledSalmon,
    isVeg: false,
    spiceLevel: 1,
    isPopular: true,
    allergens: ['fish']
  },
  {
    id: '6',
    name: 'Beef Wellington',
    description: 'Tender beef fillet wrapped in puff pastry with mushroom duxelles',
    price: 45,
    category: 'Main Course',
    image: beefWellington,
    isVeg: false,
    spiceLevel: 0,
    isPopular: true,
    allergens: ['gluten', 'eggs']
  },
  {
    id: '7',
    name: 'Duck Breast',
    description: 'Pan-seared duck breast with orange glaze and roasted root vegetables',
    price: 38,
    category: 'Main Course',
    image: duckBreast,
    isVeg: false,
    spiceLevel: 1,
    isPopular: false,
    allergens: []
  },
  
  // Desserts
  {
    id: '8',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center, vanilla ice cream, and berry coulis',
    price: 14,
    category: 'Desserts',
    image: chocolateLavaCake,
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
    allergens: ['dairy', 'eggs', 'gluten']
  },
  {
    id: '9',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream',
    price: 12,
    category: 'Desserts',
    image: tiramisu,
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
    allergens: ['dairy', 'eggs', 'gluten']
  },
  
  // Drinks
  {
    id: '10',
    name: 'Craft Beer Selection',
    description: 'Local craft beer on tap - ask your server for today\'s selection',
    price: 8,
    category: 'Drinks',
    image: craftBeer,
    isVeg: true,
    spiceLevel: 0,
    isPopular: false,
    allergens: ['gluten']
  },
  {
    id: '11',
    name: 'Classic Mojito',
    description: 'Fresh mint, lime, white rum, and soda water served over ice',
    price: 12,
    category: 'Drinks',
    image: mojito,
    isVeg: true,
    spiceLevel: 0,
    isPopular: true,
    allergens: []
  }
];

const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'];

const MenuPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addToCart, getCartCount } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showPopularOnly, setShowPopularOnly] = useState(false);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVeg = !showVegOnly || item.isVeg;
    const matchesPopular = !showPopularOnly || item.isPopular;
    
    return matchesCategory && matchesSearch && matchesVeg && matchesPopular;
  });

  const handleAddToCart = (itemId: string) => {
    const item = menuItems.find(item => item.id === itemId);
    if (item) {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category
      });
      
      toast({
        title: "Item Added to Cart",
        description: `${item.name} has been added to your cart.`,
      });
    }
  };

  const getSpiceIcons = (level: number) => {
    return Array.from({ length: 3 }, (_, i) => (
      <Flame 
        key={i} 
        className={cn(
          "h-4 w-4",
          i < level ? "text-red-500 fill-current" : "text-gray-300"
        )}
      />
    ));
  };


  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-secondary">Menu</span>
          </h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Discover our carefully crafted dishes made with the finest ingredients and exceptional culinary artistry.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto container-padding py-12">
        {/* Filters and Search */}
        <div className="mb-8 space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-200"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Additional Filters */}
          <div className="flex flex-wrap gap-4">
            <Button
              variant={showVegOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowVegOnly(!showVegOnly)}
              className="flex items-center gap-2"
            >
              <Leaf className="h-4 w-4" />
              Vegetarian Only
            </Button>
            <Button
              variant={showPopularOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowPopularOnly(!showPopularOnly)}
              className="flex items-center gap-2"
            >
              <Star className="h-4 w-4" />
              Popular Items
            </Button>
          </div>
        </div>

        {/* Cart Summary */}
        {getCartCount() > 0 && (
          <div className="fixed bottom-6 right-6 z-50">
            <Button onClick={() => navigate('/cart')} className="btn-hero shadow-2xl">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Cart ({getCartCount()})
            </Button>
          </div>
        )}

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id}
              className="food-card group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative">
                <img 
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.isVeg && (
                    <Badge className="bg-green-500 text-white">
                      <Leaf className="h-3 w-3 mr-1" />
                      Veg
                    </Badge>
                  )}
                  {item.isPopular && (
                    <Badge className="bg-secondary text-secondary-foreground">
                      <Star className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full font-semibold">
                    ${item.price}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {item.name}
                  </h3>
                  {item.spiceLevel > 0 && (
                    <div className="flex gap-1">
                      {getSpiceIcons(item.spiceLevel)}
                    </div>
                  )}
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
                
                {item.allergens && item.allergens.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-1">Contains:</p>
                    <div className="flex flex-wrap gap-1">
                      {item.allergens.map((allergen) => (
                        <Badge key={allergen} variant="outline" className="text-xs">
                          {allergen}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    ${item.price}
                  </span>
                  <Button 
                    onClick={() => handleAddToCart(item.id)}
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl text-muted-foreground mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No items found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default MenuPage;