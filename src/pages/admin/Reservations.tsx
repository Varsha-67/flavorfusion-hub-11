import { useState } from "react";
import { Calendar, Clock, Users, CheckCircle, XCircle, Eye, Filter, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { useToast } from "@/hooks/use-toast";

interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed' | 'No Show';
  specialRequests?: string;
  createdAt: string;
}

const AdminReservations = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  
  // Mock reservations data
  const [reservations, setReservations] = useState<Reservation[]>([
    {
      id: "RES-001",
      name: "Emily Davis",
      email: "emily@example.com",
      phone: "+1 (555) 234-5678",
      date: "2024-01-16",
      time: "19:00",
      guests: 4,
      status: "Pending",
      specialRequests: "Birthday celebration, need a quiet table",
      createdAt: "2024-01-15T10:30:00Z"
    },
    {
      id: "RES-002",
      name: "Robert Brown",
      email: "robert@example.com",
      phone: "+1 (555) 345-6789",
      date: "2024-01-16",
      time: "20:30",
      guests: 2,
      status: "Confirmed",
      createdAt: "2024-01-14T15:45:00Z"
    },
    {
      id: "RES-003",
      name: "Lisa Garcia",
      email: "lisa@example.com",
      phone: "+1 (555) 456-7890",
      date: "2024-01-17",
      time: "18:00",
      guests: 6,
      status: "Confirmed",
      specialRequests: "Anniversary dinner, vegetarian options needed",
      createdAt: "2024-01-13T09:15:00Z"
    },
    {
      id: "RES-004",
      name: "David Wilson",
      email: "david@example.com",
      phone: "+1 (555) 567-8901",
      date: "2024-01-15",
      time: "19:30",
      guests: 3,
      status: "Completed",
      createdAt: "2024-01-12T14:20:00Z"
    }
  ]);

  const statusOptions = ["All", "Pending", "Confirmed", "Cancelled", "Completed", "No Show"];
  const dateOptions = ["All", "Today", "Tomorrow", "This Week"];

  const filteredReservations = reservations.filter(reservation => {
    const matchesSearch = reservation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reservation.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || reservation.status === statusFilter;
    
    let matchesDate = true;
    if (dateFilter === "Today") {
      const today = new Date().toISOString().split('T')[0];
      matchesDate = reservation.date === today;
    } else if (dateFilter === "Tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      matchesDate = reservation.date === tomorrow.toISOString().split('T')[0];
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const updateReservationStatus = (reservationId: string, newStatus: Reservation['status']) => {
    setReservations(prev => prev.map(reservation =>
      reservation.id === reservationId ? { ...reservation, status: newStatus } : reservation
    ));
    
    toast({
      title: "Reservation Status Updated",
      description: `Reservation ${reservationId} status changed to ${newStatus}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-orange-500";
      case "Confirmed": return "bg-green-500";
      case "Cancelled": return "bg-red-500";
      case "Completed": return "bg-blue-500";
      case "No Show": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusActions = (reservation: Reservation) => {
    switch (reservation.status) {
      case "Pending":
        return (
          <div className="flex space-x-2">
            <Button size="sm" onClick={() => updateReservationStatus(reservation.id, "Confirmed")}>
              Confirm
            </Button>
            <Button size="sm" variant="destructive" onClick={() => updateReservationStatus(reservation.id, "Cancelled")}>
              Cancel
            </Button>
          </div>
        );
      case "Confirmed":
        return (
          <div className="flex space-x-2">
            <Button size="sm" onClick={() => updateReservationStatus(reservation.id, "Completed")}>
              Complete
            </Button>
            <Button size="sm" variant="outline" onClick={() => updateReservationStatus(reservation.id, "No Show")}>
              No Show
            </Button>
          </div>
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
              <Calendar className="h-8 w-8" />
              <div>
                <h1 className="text-3xl font-bold">Reservation Management</h1>
                <p className="text-primary-foreground/80">
                  Manage customer reservations and table bookings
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
                    <p className="text-2xl font-bold">{reservations.filter(r => r.status === 'Pending').length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Confirmed</p>
                    <p className="text-2xl font-bold">{reservations.filter(r => r.status === 'Confirmed').length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-blue-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Today's Guests</p>
                    <p className="text-2xl font-bold">
                      {reservations
                        .filter(r => r.date === new Date().toISOString().split('T')[0] && r.status === 'Confirmed')
                        .reduce((sum, r) => sum + r.guests, 0)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="card-elegant">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Calendar className="h-8 w-8 text-purple-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">This Week</p>
                    <p className="text-2xl font-bold">{reservations.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="card-elegant mb-6">
            <CardHeader>
              <CardTitle>Filter Reservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search by name, email, or reservation ID..."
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
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by date" />
                  </SelectTrigger>
                  <SelectContent>
                    {dateOptions.map((date) => (
                      <SelectItem key={date} value={date}>
                        {date}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Reservations Table */}
          <Card className="card-elegant">
            <CardHeader>
              <CardTitle>Reservations</CardTitle>
              <CardDescription>
                {filteredReservations.length} reservations found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reservation ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReservations.map((reservation) => (
                    <TableRow key={reservation.id}>
                      <TableCell className="font-medium">{reservation.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{reservation.name}</p>
                          <p className="text-sm text-muted-foreground">{reservation.email}</p>
                          <p className="text-sm text-muted-foreground">{reservation.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{new Date(reservation.date).toLocaleDateString()}</p>
                          <p className="text-sm text-muted-foreground">{reservation.time}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                          {reservation.guests}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(reservation.status)} text-white`}>
                          {reservation.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <ReservationDetailsDialog reservation={reservation} />
                          </Dialog>
                          {getStatusActions(reservation)}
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

// Reservation Details Dialog
const ReservationDetailsDialog = ({ reservation }: { reservation: Reservation }) => {
  return (
    <DialogContent className="max-w-lg">
      <DialogHeader>
        <DialogTitle>Reservation Details - {reservation.id}</DialogTitle>
        <DialogDescription>
          Complete information about this reservation
        </DialogDescription>
      </DialogHeader>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Customer Information</h4>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Name:</span> {reservation.name}</p>
            <p><span className="font-medium">Email:</span> {reservation.email}</p>
            <p><span className="font-medium">Phone:</span> {reservation.phone}</p>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold mb-2">Reservation Details</h4>
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Date:</span> {new Date(reservation.date).toLocaleDateString()}</p>
            <p><span className="font-medium">Time:</span> {reservation.time}</p>
            <p><span className="font-medium">Guests:</span> {reservation.guests}</p>
            <p><span className="font-medium">Status:</span> 
              <Badge className={`ml-2 ${getStatusColor(reservation.status)} text-white`}>
                {reservation.status}
              </Badge>
            </p>
            <p><span className="font-medium">Created:</span> {new Date(reservation.createdAt).toLocaleString()}</p>
          </div>
        </div>
        
        {reservation.specialRequests && (
          <div>
            <h4 className="font-semibold mb-2">Special Requests</h4>
            <p className="text-sm bg-muted p-3 rounded-lg">{reservation.specialRequests}</p>
          </div>
        )}
        
        <div>
          <h4 className="font-semibold mb-2">Add Notes</h4>
          <Textarea placeholder="Add internal notes about this reservation..." rows={3} />
          <Button className="mt-2" size="sm">Save Notes</Button>
        </div>
      </div>
    </DialogContent>
  );
};

function getStatusColor(status: string) {
  switch (status) {
    case "Pending": return "bg-orange-500";
    case "Confirmed": return "bg-green-500";
    case "Cancelled": return "bg-red-500";
    case "Completed": return "bg-blue-500";
    case "No Show": return "bg-gray-500";
    default: return "bg-gray-500";
  }
}

export default AdminReservations;