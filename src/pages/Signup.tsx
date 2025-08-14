import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";

const SignupPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [customerForm, setCustomerForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false
  });

  const [adminForm, setAdminForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    adminCode: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false
  });

  const handleCustomerSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerForm.password !== customerForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!customerForm.agreeToTerms) {
      alert("Please agree to the terms and conditions!");
      return;
    }
    // TODO: Implement customer registration with Supabase
    console.log("Customer signup:", customerForm);
    alert("Account created successfully! Please check your email for verification.");
    navigate("/login");
  };

  const handleAdminSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminForm.password !== adminForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!adminForm.agreeToTerms) {
      alert("Please agree to the terms and conditions!");
      return;
    }
    // TODO: Implement admin registration with Supabase
    console.log("Admin signup:", adminForm);
    alert("Admin account created successfully! Please check your email for verification.");
    navigate("/login");
  };

  const handleCustomerInputChange = (field: string, value: string | boolean) => {
    setCustomerForm(prev => ({ ...prev, [field]: value }));
  };

  const handleAdminInputChange = (field: string, value: string | boolean) => {
    setAdminForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Navigation />
      
      <div className="pt-16 min-h-screen flex items-center justify-center container-padding py-12">
        <div className="w-full max-w-md animate-fade-in">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Join <span className="gold-accent">Flavor Fusion</span>
            </h1>
            <p className="text-muted-foreground">
              Create your account to start your culinary journey
            </p>
          </div>

          <Card className="card-elegant">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl">Create Account</CardTitle>
              <CardDescription>
                Choose your account type to get started
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="customer" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Customer
                  </TabsTrigger>
                  <TabsTrigger value="admin" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Admin
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="customer" className="space-y-4">
                  <form onSubmit={handleCustomerSignup} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="customer-firstName">First Name</Label>
                        <Input
                          id="customer-firstName"
                          placeholder="First name"
                          value={customerForm.firstName}
                          onChange={(e) => handleCustomerInputChange("firstName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="customer-lastName">Last Name</Label>
                        <Input
                          id="customer-lastName"
                          placeholder="Last name"
                          value={customerForm.lastName}
                          onChange={(e) => handleCustomerInputChange("lastName", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="customer-email"
                          type="email"
                          placeholder="Enter your email"
                          value={customerForm.email}
                          onChange={(e) => handleCustomerInputChange("email", e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="customer-phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={customerForm.phone}
                          onChange={(e) => handleCustomerInputChange("phone", e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="customer-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
                          value={customerForm.password}
                          onChange={(e) => handleCustomerInputChange("password", e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customer-confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="customer-confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={customerForm.confirmPassword}
                          onChange={(e) => handleCustomerInputChange("confirmPassword", e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="customer-terms"
                        checked={customerForm.agreeToTerms}
                        onCheckedChange={(checked) => handleCustomerInputChange("agreeToTerms", checked as boolean)}
                      />
                      <Label htmlFor="customer-terms" className="text-sm">
                        I agree to the <Link to="/terms" className="text-primary hover:underline">Terms & Conditions</Link> and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                      </Label>
                    </div>

                    <Button type="submit" className="w-full btn-hero">
                      Create Customer Account
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="admin" className="space-y-4">
                  <form onSubmit={handleAdminSignup} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="admin-firstName">First Name</Label>
                        <Input
                          id="admin-firstName"
                          placeholder="First name"
                          value={adminForm.firstName}
                          onChange={(e) => handleAdminInputChange("firstName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-lastName">Last Name</Label>
                        <Input
                          id="admin-lastName"
                          placeholder="Last name"
                          value={adminForm.lastName}
                          onChange={(e) => handleAdminInputChange("lastName", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="admin-email"
                          type="email"
                          placeholder="Enter admin email"
                          value={adminForm.email}
                          onChange={(e) => handleAdminInputChange("email", e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="admin-phone"
                          type="tel"
                          placeholder="Enter phone number"
                          value={adminForm.phone}
                          onChange={(e) => handleAdminInputChange("phone", e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-code">Admin Code</Label>
                      <Input
                        id="admin-code"
                        placeholder="Enter admin access code"
                        value={adminForm.adminCode}
                        onChange={(e) => handleAdminInputChange("adminCode", e.target.value)}
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Contact restaurant management for admin access code
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="admin-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
                          value={adminForm.password}
                          onChange={(e) => handleAdminInputChange("password", e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="admin-confirmPassword">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="admin-confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          value={adminForm.confirmPassword}
                          onChange={(e) => handleAdminInputChange("confirmPassword", e.target.value)}
                          className="pl-10 pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="admin-terms"
                        checked={adminForm.agreeToTerms}
                        onCheckedChange={(checked) => handleAdminInputChange("agreeToTerms", checked as boolean)}
                      />
                      <Label htmlFor="admin-terms" className="text-sm">
                        I agree to the <Link to="/terms" className="text-primary hover:underline">Terms & Conditions</Link> and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                      </Label>
                    </div>

                    <Button type="submit" className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground">
                      Create Admin Account
                    </Button>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <p className="text-xs text-muted-foreground text-center">
                        Admin accounts require approval from restaurant management.
                      </p>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>

            <CardFooter className="justify-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:text-primary-hover font-medium">
                  Sign in here
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default SignupPage;