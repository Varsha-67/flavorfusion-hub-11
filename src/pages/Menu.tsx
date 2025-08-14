import Navigation from "@/components/ui/navigation";
import MenuPage from "@/components/MenuPage";
import { useCart } from "@/contexts/CartContext";

const Menu = () => {
  const { getCartCount } = useCart();
  
  return (
    <div className="min-h-screen">
      <Navigation cartItems={getCartCount()} />
      <MenuPage />
    </div>
  );
};

export default Menu;