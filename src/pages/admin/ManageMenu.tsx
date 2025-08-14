import { useState } from "react";
import { Plus, Edit, Trash2, Search, Filter, ChefHat, Upload } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Navigation from "@/components/ui/navigation";
import Footer from "@/components/ui/footer";
import { useToast } from "@/hooks/use-toast";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  spiceLevel: number;
  isPopular: boolean;
  isAvailable: boolean;
  allergens: string[];
}

const ManageMenu = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Mock menu data
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: '1',
      name: 'Truffle Risotto',
      description: 'Creamy arborio rice with black truffle, parmesan, and wild mushrooms',
      price: 28,
      category: 'Main Course',
      image: '/images/truffle-risotto.jpg',
      isVeg: true,
      spiceLevel: 0,
      isPopular: true,
      isAvailable: true,
      allergens: ['dairy', 'gluten']
    },
    {
      id: '2',
      name: 'Grilled Salmon',
      description: 'Atlantic salmon with herb crust, lemon butter, and seasonal vegetables',
      price: 32,
      category: 'Main Course',
      image: '/images/grilled-salmon.jpg',
      isVeg: false,
      spiceLevel: 1,
      isPopular: true,
      isAvailable: true,
      allergens: ['fish']
    },
    // Add more items as needed
  ]);

  const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSaveItem = (itemData: Partial<MenuItem>) => {
    if (editingItem) {
      // Update existing item
      setMenuItems(prev => prev.map(item => 
        item.id === editingItem.id ? { ...item, ...itemData } : item
      ));
      toast({
        title: "Menu Item Updated",
        description: "The menu item has been updated successfully.",
      });
    } else {
      // Add new item
      const newItem: MenuItem = {
        id: Date.now().toString(),
        name: '',
        description: '',
        price: 0,
        category: 'Main Course',
        image: '',
        isVeg: false,
        spiceLevel: 0,
        isPopular: false,
        isAvailable: true,
        allergens: [],
        ...itemData
      } as MenuItem;
      
      setMenuItems(prev => [...prev, newItem]);
      toast({
        title: "Menu Item Added",
        description: "New menu item has been added successfully.",
      });
    }
    
    setIsDialogOpen(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Menu Item Deleted",
      description: "The menu item has been removed from the menu.",
    });
  };

  const toggleAvailability = (id: string) => {
    setMenuItems(prev => prev.map(item => 
      item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation isLoggedIn={true} userType="admin" />
      
      <div className="pt-16">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-8">
          <div className="max-w-7xl mx-auto container-padding">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ChefHat className="h-8 w-8" />
                <div>
                  <h1 className="text-3xl font-bold">Manage Menu</h1>
                  <p className="text-primary-foreground/80">
                    Add, edit, and organize your restaurant menu items
                  </p>
                </div>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary" onClick={() => setEditingItem(null)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Item
                  </Button>
                </DialogTrigger>
                <MenuItemDialog item={editingItem} onSave={handleSaveItem} />
              </Dialog>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto container-padding py-8">
          {/* Filters */}
          <Card className="card-elegant mb-6">
            <CardHeader>
              <CardTitle>Menu Overview</CardTitle>
              <CardDescription>Total items: {menuItems.length} | Available: {menuItems.filter(item => item.isAvailable).length}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search menu items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Menu Items Table */}
          <Card className="card-elegant">
            <CardHeader>
              <CardTitle>Menu Items</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Popular</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                            <ChefHat className="h-6 w-6 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.description.substring(0, 50)}...</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.category}</Badge>
                      </TableCell>
                      <TableCell className="font-semibold">${item.price}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={item.isAvailable}
                            onCheckedChange={() => toggleAvailability(item.id)}
                          />
                          <span className="text-sm">
                            {item.isAvailable ? 'Available' : 'Unavailable'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {item.isPopular && (
                          <Badge className="bg-secondary text-secondary-foreground">Popular</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setEditingItem(item)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <MenuItemDialog item={item} onSave={handleSaveItem} />
                          </Dialog>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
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

// Menu Item Dialog Component
const MenuItemDialog = ({ item, onSave }: { item: MenuItem | null; onSave: (data: Partial<MenuItem>) => void }) => {
  const [formData, setFormData] = useState({
    name: item?.name || '',
    description: item?.description || '',
    price: item?.price || 0,
    category: item?.category || 'Main Course',
    isVeg: item?.isVeg || false,
    spiceLevel: item?.spiceLevel || 0,
    isPopular: item?.isPopular || false,
    allergens: item?.allergens || []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>{item ? 'Edit Menu Item' : 'Add New Menu Item'}</DialogTitle>
        <DialogDescription>
          {item ? 'Update the details for this menu item.' : 'Create a new menu item for your restaurant.'}
        </DialogDescription>
      </DialogHeader>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            required
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="price">Price ($)</Label>
            <Input
              id="price"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Starters">Starters</SelectItem>
                <SelectItem value="Main Course">Main Course</SelectItem>
                <SelectItem value="Desserts">Desserts</SelectItem>
                <SelectItem value="Drinks">Drinks</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Switch
              checked={formData.isVeg}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isVeg: checked }))}
            />
            <Label>Vegetarian</Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch
              checked={formData.isPopular}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isPopular: checked }))}
            />
            <Label>Popular</Label>
          </div>
        </div>
        
        <Button type="submit" className="w-full">
          {item ? 'Update Item' : 'Add Item'}
        </Button>
      </form>
    </DialogContent>
  );
};

export default ManageMenu;