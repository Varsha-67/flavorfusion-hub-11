import { useState } from "react";
import { Package, Clock, CheckCircle, XCircle, Eye, Filter, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { useToast } from "@/hooks/use-toast";

interface Order {
  id: string;
  customer: string;
  email: string;
  phone: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'Placed' | 'Preparing' | 'Ready' | 'Delivered' | 'Cancelled';
  orderTime: string;
  estimatedTime?: string;
  notes?: string;
}

const AdminOrders = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  
  // Mock orders data
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      customer: "John Doe",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      items: [
        { name: "Truffle Risotto", quantity: 1, price: 28 },
        { name: "Grilled Salmon", quantity: 1, price: 32 }
      ],
      total: 60,
      status: "Preparing",
      orderTime: "2024-01-15T14:30:00Z",
      estimatedTime: "25 mins",
      notes: "Please make sure salmon is well done"
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      email: "jane@example.com",
      phone: "+1 (555) 987-6543",
      items: [
        { name: "Caesar Salad", quantity: 2, price: 16 },
        { name: "Chocolate Lava Cake", quantity: 1, price: 14 }
      ],
      total: 46,
      status: "Ready",
      orderTime: "2024-01-15T14:15:00Z",
      estimatedTime: "Ready now"
    },
    {
      id: "ORD-003",
      customer: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1 (555) 456-7890",
      items: [
        { name: "Beef Wellington", quantity: 1, price: 45 },
        { name: "Craft Beer", quantity: 2, price: 8 }
      ],
      total: 61,
      status: "Delivered",
      orderTime: "2024-01-15T13:45:00Z"
    },
  ]);

  const statusOptions = ["All", "Placed", "Preparing", "Ready", "Delivered", "Cancelled"];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    
    toast({
      title: "Order Status Updated",
      description: `Order ${orderId} status changed to ${newStatus}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Placed": return "bg-blue-500";
      case "Preparing": return "bg-orange-500";
      case "Ready": return "bg-green-500";
      case "Delivered": return "bg-gray-500";
      case "Cancelled": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusActions = (order: Order) => {
    switch (order.status) {
      case "Placed":
        return (
          <div className="flex space-x-2">
            <Button size="sm" onClick={() => updateOrderStatus(order.id, "Preparing")}>
              Start Preparing
            </Button>
            <Button size="sm" variant="destructive" onClick={() => updateOrderStatus(order.id, "Cancelled")}>
              Cancel
            </Button>
          </div>
        );
      case "Preparing":
        return (
          <Button size="sm" onClick={() => updateOrderStatus(order.id, "Ready")}>
            Mark Ready
          </Button>
        );
      case "Ready":
        return (
          <Button size="sm" onClick={() => updateOrderStatus(order.id, "Delivered")}>
            Mark Delivered
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation isLoggedIn={true} userType="admin" />
      
      <div className="pt-16">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-8">
          <div className="max-w-7xl mx-auto container-padding">
            <div className="flex items-center space-x-3">
              <Package className="h-8 w-8" />
              <div>
                <h1 className="text-3xl font-bold">Order Management</h1>
                <p className="text-primary-foreground/80">
                  Track and manage customer orders in real-time
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto container-padding py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Clock className="h-8 w-8 text-orange-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold">{orders.filter(o => o.status === 'Placed').length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Package className="h-8 w-8 text-blue-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Preparing</p>
                    <p className="text-2xl font-bold">{orders.filter(o => o.status === 'Preparing').length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Ready</p>
                    <p className="text-2xl font-bold">{orders.filter(o => o.status === 'Ready').length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <CheckCircle className="h-8 w-8 text-gray-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Delivered</p>
                    <p className="text-2xl font-bold">{orders.filter(o => o.status === 'Delivered').length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="card-elegant mb-6">
            <CardHeader>
              <CardTitle>Filter Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search by customer name or order ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Orders Table */}
          <Card className="card-elegant">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>
                {filteredOrders.length} orders found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="text-sm text-muted-foreground">{order.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {order.items.map((item, index) => (
                            <p key={index} className="text-sm">
                              {item.quantity}x {item.name}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">${order.total}</TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(order.status)} text-white`}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{new Date(order.orderTime).toLocaleTimeString()}</p>
                          {order.estimatedTime && (
                            <p className="text-xs text-muted-foreground">{order.estimatedTime}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <OrderDetailsDialog order={order} />
                          </Dialog>
                          {getStatusActions(order)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

// Order Details Dialog
const OrderDetailsDialog = ({ order }: { order: Order }) => {
  return (
    <DialogContent className="max-w-lg">
      <DialogHeader>
        <DialogTitle>Order Details - {order.id}</DialogTitle>
        <DialogDescription>
          Complete information about this order
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Customer Information</h4>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Name:</span> {order.customer}</p>
            <p><span className="font-medium">Email:</span> {order.email}</p>
            <p><span className="font-medium">Phone:</span> {order.phone}</p>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-2">Order Items</h4>
          <div className="space-y-2">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-2">Order Information</h4>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Status:</span> 
              <Badge className={`ml-2 ${getStatusColor(order.status)} text-white`}>
                {order.status}
              </Badge>
            </p>
            <p><span className="font-medium">Order Time:</span> {new Date(order.orderTime).toLocaleString()}</p>
            {order.estimatedTime && (
              <p><span className="font-medium">Estimated Time:</span> {order.estimatedTime}</p>
            )}
          </div>
        </div>
        
        {order.notes && (
          <div>
            <h4 className="font-semibold mb-2">Special Notes</h4>
            <p className="text-sm bg-muted p-3 rounded-lg">{order.notes}</p>
          </div>
        )}
      </div>
    </DialogContent>
  );
};

function getStatusColor(status: string) {
  switch (status) {
    case "Placed": return "bg-blue-500";
    case "Preparing": return "bg-orange-500";
    case "Ready": return "bg-green-500";
    case "Delivered": return "bg-gray-500";
    case "Cancelled": return "bg-red-500";
    default: return "bg-gray-500";
  }
}

export default AdminOrders;