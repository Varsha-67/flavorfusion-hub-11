import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format, addYears, startOfToday, isAfter, isBefore } from "date-fns";
import { CalendarIcon, MapPin, CreditCard, Utensils, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const checkoutSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  orderType: z.enum(["delivery", "dine-in"]),
  deliveryAddress: z.string().optional(),
  paymentMethod: z.enum(["cash", "card"]),
  reservationDate: z.date().optional(),
  reservationTime: z.string().optional(),
  specialRequests: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const CheckoutPage = () => {
  const { cartItems, getCartCount, clearCart } = useCart();
  const { user, isLoggedIn } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [dateError, setDateError] = useState("");

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      orderType: "delivery",
      paymentMethod: "cash",
    },
  });

  const orderType = form.watch("orderType");
  const selectedDate = form.watch("reservationDate");

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const deliveryFee = orderType === "delivery" && subtotal < 50 ? 5 : 0;
  const total = subtotal + tax + deliveryFee;

  const timeSlots = [
    "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", 
    "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", 
    "9:00 PM", "9:30 PM", "10:00 PM"
  ];

  const validateDate = (date: Date | undefined) => {
    if (!date) return "";
    
    const today = startOfToday();
    const maxDate = addYears(today, 1);
    
    if (isBefore(date, today)) {
      return "Please select a valid date.";
    }
    
    if (isAfter(date, maxDate)) {
      return "Please select a valid date.";
    }
    
    return "";
  };

  const onSubmit = (data: CheckoutFormData) => {
    if (orderType === "dine-in") {
      const error = validateDate(data.reservationDate);
      if (error) {
        setDateError(error);
        return;
      }
      
      if (!data.reservationTime) {
        return;
      }
    }

    console.log("Order submitted:", {
      ...data,
      items: cartItems,
      total: total,
    });

    setDateError("");
    setIsSubmitted(true);
    clearCart();
  };

  if (cartItems.length === 0 && !isSubmitted) {
    return (
      <div className="min-h-screen">
        <Navigation cartItems={getCartCount()} isLoggedIn={isLoggedIn} userType={user?.type} />
        <div className="flex-1 flex items-center justify-center py-16">
          <div className="text-center max-w-md mx-auto container-padding">
            <div className="text-6xl text-muted-foreground mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">
              Add some items to your cart before proceeding to checkout.
            </p>
            <Button size="lg" onClick={() => window.history.back()}>
              <ShoppingBag className="h-5 w-5 mr-2" />
              Back to Menu
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen">
        <Navigation cartItems={getCartCount()} isLoggedIn={isLoggedIn} userType={user?.type} />
        <div className="flex-1 flex items-center justify-center py-16">
          <div className="text-center max-w-md mx-auto container-padding">
            <div className="text-6xl text-green-600 mb-6">✅</div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {orderType === "dine-in" ? "Reserved successfully!" : "Order placed successfully!"}
            </h2>
            <p className="text-muted-foreground mb-8">
              {orderType === "dine-in" 
                ? "Your table has been reserved. We look forward to serving you!"
                : "Your order has been placed and will be prepared shortly."
              }
            </p>
            <div className="space-y-4">
              <Button size="lg" onClick={() => window.location.href = "/menu"} className="w-full">
                Order Again
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.location.href = "/"} className="w-full">
                Back to Home
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation cartItems={getCartCount()} isLoggedIn={isLoggedIn} userType={user?.type} />
      
      <div className="pt-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto container-padding">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-secondary">Checkout</span>
            </h1>
            <p className="text-xl opacity-90">
              Complete your order details
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto container-padding py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Order Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      {/* Personal Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Personal Information</h3>
                        
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter your full name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="Enter your email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <Input placeholder="Enter your phone number" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>

                      <Separator />

                      {/* Order Type */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Order Type</h3>
                        <FormField
                          control={form.control}
                          name="orderType"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup
                                  value={field.value}
                                  onValueChange={field.onChange}
                                  className="flex flex-col space-y-3"
                                >
                                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                                    <RadioGroupItem value="delivery" id="delivery" />
                                    <Label htmlFor="delivery" className="flex items-center space-x-2 cursor-pointer">
                                      <MapPin className="h-4 w-4" />
                                      <span>Delivery</span>
                                    </Label>
                                  </div>
                                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                                    <RadioGroupItem value="dine-in" id="dine-in" />
                                    <Label htmlFor="dine-in" className="flex items-center space-x-2 cursor-pointer">
                                      <Utensils className="h-4 w-4" />
                                      <span>Dine-in / Eat in the restaurant</span>
                                    </Label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Delivery Address */}
                      {orderType === "delivery" && (
                        <FormField
                          control={form.control}
                          name="deliveryAddress"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Delivery Address</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Enter your complete delivery address"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}

                      {/* Reservation Details */}
                      {orderType === "dine-in" && (
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold">Reservation Details</h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="reservationDate"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Date</FormLabel>
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <FormControl>
                                        <Button
                                          variant="outline"
                                          className={cn(
                                            "w-full pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground"
                                          )}
                                        >
                                          {field.value ? (
                                            format(field.value, "PPP")
                                          ) : (
                                            <span>Pick a date</span>
                                          )}
                                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                      </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                      <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={(date) => {
                                          field.onChange(date);
                                          const error = validateDate(date);
                                          setDateError(error);
                                        }}
                                        disabled={(date) => 
                                          isBefore(date, startOfToday()) || 
                                          isAfter(date, addYears(startOfToday(), 1))
                                        }
                                        initialFocus
                                        className={cn("p-3 pointer-events-auto")}
                                      />
                                    </PopoverContent>
                                  </Popover>
                                  {dateError && (
                                    <p className="text-sm font-medium text-red-500">{dateError}</p>
                                  )}
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="reservationTime"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Time</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select time" />
                                      </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                      {timeSlots.map((time) => (
                                        <SelectItem key={time} value={time}>
                                          {time}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </div>
                      )}

                      <Separator />

                      {/* Payment Method */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Payment Method</h3>
                        <FormField
                          control={form.control}
                          name="paymentMethod"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup
                                  value={field.value}
                                  onValueChange={field.onChange}
                                  className="flex flex-col space-y-3"
                                >
                                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                                    <RadioGroupItem value="cash" id="cash" />
                                    <Label htmlFor="cash" className="flex items-center space-x-2 cursor-pointer">
                                      <span>💵</span>
                                      <span>Cash on Delivery</span>
                                    </Label>
                                  </div>
                                  <div className="flex items-center space-x-3 p-4 border rounded-lg">
                                    <RadioGroupItem value="card" id="card" />
                                    <Label htmlFor="card" className="flex items-center space-x-2 cursor-pointer">
                                      <CreditCard className="h-4 w-4" />
                                      <span>Credit/Debit Card</span>
                                    </Label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Special Requests */}
                      <FormField
                        control={form.control}
                        name="specialRequests"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Special Requests (Optional)</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Any special instructions or dietary requirements..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full btn-hero" size="lg">
                        {orderType === "dine-in" ? "Reserve Now" : "Place Order"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <div className="flex-1">
                          <span className="font-medium">{item.name}</span>
                          <span className="text-muted-foreground ml-2">x{item.quantity}</span>
                        </div>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Pricing */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal ({getCartCount()} items)</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    
                    {orderType === "delivery" && (
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>
                          {deliveryFee === 0 ? (
                            <span className="text-green-600 font-medium">FREE</span>
                          ) : (
                            `$${deliveryFee.toFixed(2)}`
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>

                  <div className="text-xs text-muted-foreground text-center">
                    By proceeding, you agree to our Terms of Service and Privacy Policy
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CheckoutPage;