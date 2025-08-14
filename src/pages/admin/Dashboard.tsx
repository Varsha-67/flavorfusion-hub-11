import { 
  BarChart3, 
  Users, 
  ShoppingBag, 
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  Star,
  ChefHat,
  Settings,
  LogOut
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    // Clear admin session (in real app this would clear tokens/cookies)
    localStorage.removeItem('adminSession');
    sessionStorage.clear();
    
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of the admin panel.",
    });
    
    // Redirect to home page
    navigate('/');
  };
  // Mock data - in real app this would come from Supabase
  const stats = {
    todayOrders: 47,
    pendingReservations: 12,
    revenue: 2847,
    avgRating: 4.8
  };

  const recentOrders = [
    { id: "ORD-001", customer: "John Doe", items: 3, total: 89, status: "Preparing", time: "2 min ago" },
    { id: "ORD-002", customer: "Jane Smith", items: 2, total: 56, status: "Ready", time: "5 min ago" },
    { id: "ORD-003", customer: "Mike Johnson", items: 4, total: 124, status: "Delivered", time: "10 min ago" },
    { id: "ORD-004", customer: "Sarah Wilson", items: 1, total: 32, status: "Placed", time: "15 min ago" },
  ];

  const pendingReservations = [
    { id: "RES-001", name: "Emily Davis", guests: 4, date: "Today", time: "7:00 PM", status: "Pending" },
    { id: "RES-002", name: "Robert Brown", guests: 2, date: "Today", time: "8:30 PM", status: "Pending" },
    { id: "RES-003", name: "Lisa Garcia", guests: 6, date: "Tomorrow", time: "6:00 PM", status: "Confirmed" },
  ];

  const topItems = [
    { name: "Truffle Risotto", orders: 23, revenue: 644 },
    { name: "Grilled Salmon", orders: 18, revenue: 576 },
    { name: "Beef Wellington", orders: 12, revenue: 540 },
    { name: "Chocolate Lava Cake", orders: 31, revenue: 434 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Preparing": return "bg-orange-500";
      case "Ready": return "bg-green-500";
      case "Delivered": return "bg-blue-500";
      case "Placed": return "bg-yellow-500";
      case "Pending": return "bg-orange-500";
      case "Confirmed": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation isLoggedIn={true} userType="admin" />
      
      <div className="pt-16">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-8">
          <div className="max-w-7xl mx-auto container-padding">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-primary-foreground/80">
                  Welcome back! Here's what's happening at Flavor Fusion today.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/admin/menu">
                  <Button variant="secondary">
                    <ChefHat className="h-4 w-4 mr-2" />
                    Manage Menu
                  </Button>
                </Link>
                <Link to="/admin/orders">
                  <Button variant="secondary">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    View All Orders
                  </Button>
                </Link>
                <Link to="/admin/reservations">
                  <Button variant="secondary">
                    <Calendar className="h-4 w-4 mr-2" />
                    View All Reservations
                  </Button>
                </Link>
                <Link to="/admin/settings">
                  <Button variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="border-red-300 text-red-100 hover:bg-red-100 hover:text-red-700"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Admin Logout
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto container-padding py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-elegant">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Orders</CardTitle>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{stats.todayOrders}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 inline mr-1" />
                  +12% from yesterday
                </p>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Reservations</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary">{stats.pendingReservations}</div>
                <p className="text-xs text-muted-foreground">
                  Awaiting confirmation
                </p>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">${stats.revenue}</div>
                <p className="text-xs text-muted-foreground">
                  <TrendingUp className="h-3 w-3 inline mr-1" />
                  +8% from yesterday
                </p>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                <Star className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{stats.avgRating}</div>
                <div className="flex text-xs text-muted-foreground">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3 w-3 ${i < Math.floor(stats.avgRating) ? 'fill-current text-accent' : 'text-muted-foreground'}`} 
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Recent Orders */}
            <Card className="card-elegant">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest customer orders and their status</CardDescription>
                  </div>
                  <Link to="/admin/orders">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div>
                            <p className="font-medium text-foreground">{order.customer}</p>
                            <p className="text-sm text-muted-foreground">{order.id} • {order.items} items</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">${order.total}</p>
                        <div className="flex items-center space-x-2">
                          <Badge className={`${getStatusColor(order.status)} text-white text-xs`}>
                            {order.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{order.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pending Reservations */}
            <Card className="card-elegant">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Pending Reservations</CardTitle>
                    <CardDescription>Reservations requiring confirmation</CardDescription>
                  </div>
                  <Link to="/admin/reservations">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingReservations.map((reservation) => (
                    <div key={reservation.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{reservation.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {reservation.guests} guests • {reservation.date} at {reservation.time}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getStatusColor(reservation.status)} text-white text-xs`}>
                          {reservation.status}
                        </Badge>
                        {reservation.status === "Pending" && (
                          <Button size="sm" variant="outline">Confirm</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Items */}
          <Card className="card-elegant">
            <CardHeader>
              <CardTitle>Top Performing Items</CardTitle>
              <CardDescription>Most ordered items today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {topItems.map((item, index) => (
                  <div key={item.name} className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{item.name}</span>
                      <Badge variant="outline">#{index + 1}</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">{item.orders} orders</p>
                      <p className="text-sm font-semibold text-primary">${item.revenue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminDashboard;