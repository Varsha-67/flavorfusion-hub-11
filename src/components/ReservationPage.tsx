import { useState } from "react";
import { CalendarDays, Clock, Users, MessageSquare, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Footer from "@/components/ui/footer";
import Navigation from "@/components/ui/navigation";

const ReservationPage = () => {
  const [reservationForm, setReservationForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    specialRequests: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", 
    "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Submit reservation to Supabase database
    console.log("Reservation submitted:", reservationForm);
    setIsSubmitted(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setReservationForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
        <Navigation />
        <div className="pt-16 min-h-screen flex items-center justify-center container-padding">
          <Card className="card-elegant max-w-md w-full text-center animate-fade-in">
            <CardContent className="pt-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-success rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-success-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Reservation Confirmed!
              </h2>
              <p className="text-muted-foreground mb-6">
                Thank you for choosing Flavor Fusion. We've received your reservation and will contact you shortly to confirm the details.
              </p>
              <Button onClick={() => setIsSubmitted(false)} className="btn-hero">
                Make Another Reservation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Navigation />
      
      <div className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-4xl mx-auto container-padding text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Reserve Your <span className="text-secondary">Table</span>
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Experience exceptional dining in our elegant atmosphere. Book your table for an unforgettable culinary journey.
            </p>
          </div>
        </section>

        {/* Reservation Form */}
        <section className="section-padding">
          <div className="max-w-2xl mx-auto container-padding">
            <Card className="card-elegant animate-fade-in">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Table Reservation</CardTitle>
                <CardDescription>
                  Fill out the form below to reserve your table
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={reservationForm.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={reservationForm.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={reservationForm.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date *</Label>
                      <div className="relative">
                        <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="date"
                          type="date"
                          value={reservationForm.date}
                          onChange={(e) => handleInputChange("date", e.target.value)}
                          className="pl-10"
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="time">Time *</Label>
                      <Select value={reservationForm.time} onValueChange={(value) => handleInputChange("time", value)}>
                        <SelectTrigger>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                            <SelectValue placeholder="Select time" />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="guests">Guests *</Label>
                      <Select value={reservationForm.guests} onValueChange={(value) => handleInputChange("guests", value)}>
                        <SelectTrigger>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                            <SelectValue placeholder="Select guests" />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialRequests">Special Requests</Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 text-muted-foreground h-4 w-4" />
                      <Textarea
                        id="specialRequests"
                        placeholder="Any dietary restrictions, celebration notes, or special requests..."
                        value={reservationForm.specialRequests}
                        onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                        className="pl-10 min-h-[100px]"
                      />
                    </div>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Reservation Policy</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Reservations are held for 15 minutes past the reserved time</li>
                      <li>• For parties of 6 or more, a deposit may be required</li>
                      <li>• Cancellations must be made at least 2 hours in advance</li>
                      <li>• We'll confirm your reservation via email or phone</li>
                    </ul>
                  </div>

                  <Button type="submit" className="w-full btn-hero">
                    Reserve Table
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
      
      <Footer />
    </div>
  );
};

export default ReservationPage;