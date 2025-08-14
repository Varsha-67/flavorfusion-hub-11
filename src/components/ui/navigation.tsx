import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingCart, User, LogOut, ChevronDown } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";

interface NavigationProps {
  cartItems?: number;
  isLoggedIn?: boolean;
  userType?: 'customer' | 'admin';
}

const Navigation = ({ cartItems = 0, isLoggedIn: propIsLoggedIn, userType: propUserType }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn: contextIsLoggedIn, logout } = useAuth();
  
  // Use context values if available, otherwise fall back to props
  const isLoggedIn = contextIsLoggedIn || propIsLoggedIn;
  const userType = user?.type || propUserType;

  const isActive = (path: string) => location.pathname === path;

  const publicLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/reservations", label: "Reservations" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const customerLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/cart", label: "Cart" },
    { href: "/orders", label: "Orders" },
    { href: "/reservations", label: "Reservations" },
    { href: "/profile", label: "Profile" },
  ];

  const adminLinks = [
    { href: "/admin/dashboard", label: "Dashboard" },
  ];

  const getNavigationLinks = () => {
    if (!isLoggedIn) return publicLinks;
    if (userType === 'admin') return adminLinks;
    return customerLinks;
  };

  const links = getNavigationLinks();

  const handleLogout = () => {
    logout();
    // If admin, redirect to login page, otherwise redirect to home
    if (userType === 'admin') {
      navigate('/login');
    } else {
      navigate('/');
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-2xl font-bold text-primary hover:text-primary-hover transition-colors"
          >
            <span className="gold-accent">Flavor</span>
            <span>Fusion</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-foreground hover:text-primary transition-colors relative py-2",
                  isActive(link.href) && "text-primary font-medium"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Cart Icon - Only visible for non-admin users */}
            {userType !== 'admin' && (
              <Link to="/cart" className="relative">
                <Button variant="ghost" size="sm" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce-gentle">
                      {cartItems}
                    </span>
                  )}
                </Button>
              </Link>
            )}
            
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <User className="h-5 w-5 mr-2" />
                    {userType === 'admin' ? 'Admin' : user?.name || 'Profile'}
                    <ChevronDown className="h-4 w-4 ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="py-4 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-4 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors",
                    isActive(link.href) && "text-primary bg-muted font-medium"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Actions */}
              <div className="px-4 pt-4 border-t border-border space-y-2">
                {userType !== 'admin' && (
                  <Link 
                    to="/cart" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-2 text-foreground hover:text-primary"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Cart ({cartItems})</span>
                  </Link>
                )}
                
                {!isLoggedIn && (
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;