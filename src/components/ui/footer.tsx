import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Reservations", href: "/reservations" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const customerLinks = [
    { name: "Login", href: "/login" },
    { name: "My Orders", href: "/orders" },
    { name: "My Profile", href: "/profile" },
    { name: "Cart", href: "/cart" },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      text: "123 Culinary Street, Gourmet District, NY 10001"
    },
    {
      icon: Phone,
      text: "+1 (555) 123-4567"
    },
    {
      icon: Mail,
      text: "hello@flavorfusion.com"
    },
    {
      icon: Clock,
      text: "Mon-Thu: 5PM-10PM | Fri-Sat: 5PM-11PM | Sun: 5PM-9PM"
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com/flavorfusion", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com/flavorfusion", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/flavorfusion", label: "Twitter" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center space-x-2 text-2xl font-bold mb-4">
                <span className="text-secondary">Flavor</span>
                <span>Fusion</span>
              </Link>
              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                Where culinary artistry meets exceptional dining. Experience the perfect fusion of flavors, 
                ambiance, and hospitality in every visit.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:scale-110"
                      aria-label={social.label}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-secondary">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-1 h-1 bg-secondary rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Area */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-secondary">Customer Area</h3>
              <ul className="space-y-3">
                {customerLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-1 h-1 bg-secondary rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-secondary">Contact Info</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-5 h-5 mt-1 flex-shrink-0">
                        <Icon className="h-5 w-5 text-secondary" />
                      </div>
                      <span className="text-primary-foreground/80 text-sm leading-relaxed">
                        {info.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4 text-secondary">Stay Updated</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
              Subscribe to our newsletter for exclusive offers, new menu items, and special events.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              />
              <button className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary-hover transition-colors duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-primary-foreground/60 text-sm">
              © {currentYear} Flavor Fusion. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-1 text-primary-foreground/60 text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>for food lovers</span>
            </div>
            
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-primary-foreground/60 hover:text-secondary transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-primary-foreground/60 hover:text-secondary transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;