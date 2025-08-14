import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/ui/footer";
import Navigation from "@/components/ui/navigation";

const ContactPage = () => {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Submit contact form to backend
    console.log("Contact form submitted:", contactForm);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["123 Culinary Street", "Gourmet District", "New York, NY 10001"],
      color: "text-primary"
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568"],
      color: "text-secondary"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["hello@flavorfusion.com", "reservations@flavorfusion.com"],
      color: "text-accent"
    },
    {
      icon: Clock,
      title: "Hours",
      details: ["Mon-Thu: 5:00 PM - 10:00 PM", "Fri-Sat: 5:00 PM - 11:00 PM", "Sun: 5:00 PM - 9:00 PM"],
      color: "text-primary"
    }
  ];

  const socialLinks = [
    { name: "Instagram", url: "https://instagram.com/flavorfusion", handle: "@flavorfusion" },
    { name: "Facebook", url: "https://facebook.com/flavorfusion", handle: "Flavor Fusion Restaurant" },
    { name: "Twitter", url: "https://twitter.com/flavorfusion", handle: "@flavorfusion" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-4xl mx-auto container-padding text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in <span className="text-secondary">Touch</span>
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Have questions, feedback, or special requests? We'd love to hear from you and help make your experience exceptional.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="section-padding bg-muted/30">
          <div className="max-w-6xl mx-auto container-padding">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card 
                    key={info.title}
                    className="card-elegant text-center animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 mx-auto mb-4 ${info.color} bg-current/10 rounded-full flex items-center justify-center`}>
                        <Icon className={`h-6 w-6 ${info.color}`} />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">
                        {info.title}
                      </h3>
                      <div className="space-y-1">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="section-padding">
          <div className="max-w-6xl mx-auto container-padding">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="animate-fade-in">
                <Card className="card-elegant">
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center">
                      <MessageSquare className="h-6 w-6 mr-2 text-primary" />
                      Send us a Message
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    {isSubmitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 mx-auto mb-4 bg-success rounded-full flex items-center justify-center">
                          <Send className="h-8 w-8 text-success-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          Message Sent!
                        </h3>
                        <p className="text-muted-foreground">
                          Thank you for reaching out. We'll get back to you within 24 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Name *</Label>
                            <Input
                              id="name"
                              placeholder="Your full name"
                              value={contactForm.name}
                              onChange={(e) => handleInputChange("name", e.target.value)}
                              required
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="your@email.com"
                              value={contactForm.email}
                              onChange={(e) => handleInputChange("email", e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="Your phone number"
                              value={contactForm.phone}
                              onChange={(e) => handleInputChange("phone", e.target.value)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="subject">Subject *</Label>
                            <Input
                              id="subject"
                              placeholder="What's this about?"
                              value={contactForm.subject}
                              onChange={(e) => handleInputChange("subject", e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea
                            id="message"
                            placeholder="Tell us how we can help..."
                            value={contactForm.message}
                            onChange={(e) => handleInputChange("message", e.target.value)}
                            className="min-h-[120px]"
                            required
                          />
                        </div>

                        <Button type="submit" className="w-full btn-hero">
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Map and Additional Info */}
              <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {/* Google Maps Embed */}
                <Card className="card-elegant overflow-hidden">
                  <CardHeader>
                    <CardTitle className="text-xl">Find Us</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="aspect-w-16 aspect-h-12">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280809495!2d-74.11976373946229!3d40.69766374856575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Flavor Fusion Location"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media */}
                <Card className="card-elegant">
                  <CardHeader>
                    <CardTitle className="text-xl">Follow Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Stay connected with us on social media for the latest updates, special offers, and behind-the-scenes content.
                    </p>
                    <div className="space-y-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                        >
                          <span className="font-medium text-foreground">
                            {social.name}
                          </span>
                          <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                            {social.handle}
                          </span>
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Contact */}
                <Card className="card-elegant bg-primary text-primary-foreground">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-4">
                      Need Immediate Assistance?
                    </h3>
                    <p className="opacity-90 mb-6">
                      For urgent inquiries or same-day reservations, give us a call directly.
                    </p>
                    <a href="tel:+15551234567">
                      <Button variant="secondary" className="w-full">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now: (555) 123-4567
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
};

export default ContactPage;