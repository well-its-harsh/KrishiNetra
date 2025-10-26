import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { batches, fpos, farmers, Batch } from "@/lib/dummyData";
import { Search, Filter, ShoppingCart, MapPin, Award, Wheat, Bell, Languages, LogOut, X, CreditCard, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Marketplace = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [milletTypeFilter, setMilletTypeFilter] = useState("all");
  const [cart, setCart] = useState<{batch: Batch, quantity: number}[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);
  const [language, setLanguage] = useState("en");

  const filteredBatches = batches.filter(batch => {
    const matchesSearch = batch.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         batch.milletType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = gradeFilter === "all" || batch.grade === gradeFilter;
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    const matchesType = milletTypeFilter === "all" || batch.milletType === milletTypeFilter;
    return matchesSearch && matchesGrade && matchesStatus && matchesType;
  });

  const handleAddToCart = (batch: Batch) => {
    if (batch.status !== "Available") {
      toast({
        title: "Batch Not Available",
        description: "This batch is not currently available for purchase.",
        variant: "destructive"
      });
      return;
    }
    
    const existingItem = cart.find(item => item.batch.id === batch.id);
    if (existingItem) {
      toast({
        title: "Already in Cart",
        description: "This batch is already in your cart."
      });
      return;
    }
    
    setCart([...cart, { batch, quantity: batch.weight }]);
    toast({
      title: "Added to Cart",
      description: `${batch.milletType} batch added to cart!`
    });
  };

  const removeFromCart = (batchId: string) => {
    setCart(cart.filter(item => item.batch.id !== batchId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.batch.pricePerKg * item.quantity), 0);

  const handleCheckout = () => {
    setShowCart(false);
    setShowCheckout(true);
  };

  const handlePayment = () => {
    setShowCheckout(false);
    setShowPaymentSuccess(true);
    setTimeout(() => {
      setShowPaymentSuccess(false);
      setCart([]);
    }, 3000);
  };

  const getGradeBadgeColor = (grade: string) => {
    switch (grade) {
      case "A": return "bg-success text-success-foreground";
      case "B": return "bg-warning text-warning-foreground";
      case "C": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Available": return "bg-success/20 text-success border-success";
      case "Sold": return "bg-muted text-muted-foreground";
      case "Processing": return "bg-warning/20 text-warning border-warning";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const uniqueMilletTypes = [...new Set(batches.map(b => b.milletType))];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Wheat className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-primary">KrishiNetra</h1>
                <p className="text-xs text-muted-foreground">Marketplace</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
                Home
              </Button>
              <Button variant="ghost" size="sm">
                Dashboard
              </Button>
            </nav>
            <div className="flex items-center gap-3">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[100px] h-9">
                  <Languages className="h-4 w-4 mr-1" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">EN</SelectItem>
                  <SelectItem value="hi">हिं</SelectItem>
                </SelectContent>
              </Select>
              <Bell className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
              <Button variant="outline" size="sm" className="relative" onClick={() => setShowCart(true)}>
                <ShoppingCart className="h-4 w-4" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate("/login")}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Millet Marketplace</h1>
          <p className="text-muted-foreground">Browse and purchase premium quality millets directly from farmers</p>
        </div>

        {/* Filters */}
        <Card className="mb-6 border-border">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-5 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by Batch ID or Millet Type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={milletTypeFilter} onValueChange={setMilletTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Millet Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {uniqueMilletTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={gradeFilter} onValueChange={setGradeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  <SelectItem value="A">Grade A</SelectItem>
                  <SelectItem value="B">Grade B</SelectItem>
                  <SelectItem value="C">Grade C</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Sold">Sold</SelectItem>
                  <SelectItem value="Processing">Processing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-4 text-sm text-muted-foreground">
          Showing {filteredBatches.length} of {batches.length} batches
        </div>

        {/* Batch Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBatches.map((batch, index) => {
            const farmer = farmers.find(f => f.id === batch.farmerId);
            const fpo = fpos.find(f => f.id === batch.fpoId);
            
            return (
              <Card key={batch.id} className="border-border hover:border-primary transition-colors hover-lift animate-slide-in" style={{animationDelay: `${index * 0.05}s`}}>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg text-foreground">{batch.milletType}</CardTitle>
                    <Badge className={getGradeBadgeColor(batch.grade)}>
                      <Award className="h-3 w-3 mr-1" />
                      Grade {batch.grade}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Batch ID: {batch.id}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Weight</span>
                      <span className="font-semibold text-foreground">{batch.weight} kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Price</span>
                      <span className="font-semibold text-primary">₹{batch.pricePerKg}/kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total</span>
                      <span className="font-bold text-foreground">₹{(batch.weight * batch.pricePerKg).toLocaleString()}</span>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <div className="text-xs text-muted-foreground mb-1">
                        <MapPin className="h-3 w-3 inline mr-1" />
                        {fpo?.name}, {fpo?.state}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Farmer: {farmer?.name}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <Badge variant="outline" className={getStatusBadgeColor(batch.status)}>
                        {batch.status}
                      </Badge>
                      <Badge variant="outline">
                        Moisture: {batch.moisture}%
                      </Badge>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button 
                        className="flex-1 gradient-primary text-primary-foreground"
                        disabled={batch.status !== "Available"}
                        onClick={() => handleAddToCart(batch)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => navigate(`/trace/${batch.qrCode}`)}
                      >
                        View Trace
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredBatches.length === 0 && (
          <Card className="border-border">
            <CardContent className="py-12 text-center">
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No batches found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Cart Modal */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-2xl animate-scale-in">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Shopping Cart ({cart.length} items)
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {cart.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Your cart is empty
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.batch.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.batch.milletType}</h4>
                      <p className="text-sm text-muted-foreground">Batch: {item.batch.id}</p>
                      <p className="text-sm font-semibold text-primary mt-1">
                        ₹{item.batch.pricePerKg}/kg × {item.quantity}kg = ₹{(item.batch.pricePerKg * item.quantity).toLocaleString()}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.batch.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-primary">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <Button className="w-full gradient-primary text-primary-foreground" size="lg" onClick={handleCheckout}>
                    Proceed to Checkout
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Checkout Modal */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-w-2xl animate-scale-in">
          <DialogHeader>
            <DialogTitle>Checkout - Payment Gateway</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <h3 className="font-semibold">Delivery Address</h3>
              <Input placeholder="Full Name" />
              <Input placeholder="Address Line 1" />
              <Input placeholder="Address Line 2" />
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="City" />
                <Input placeholder="State" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="PIN Code" />
                <Input placeholder="Phone Number" />
              </div>
            </div>
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-4">Payment Method</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Credit/Debit Card
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  UPI Payment
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Net Banking
                </Button>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total Amount:</span>
                <span className="text-2xl font-bold text-primary">₹{cartTotal.toLocaleString()}</span>
              </div>
              <Button className="w-full gradient-primary text-primary-foreground" size="lg" onClick={handlePayment}>
                Complete Payment
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Success Modal */}
      <Dialog open={showPaymentSuccess} onOpenChange={setShowPaymentSuccess}>
        <DialogContent className="max-w-md animate-scale-in">
          <div className="text-center py-8">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-success/20 p-4">
                <CheckCircle2 className="h-16 w-16 text-success animate-bounce-in" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground mb-6">
              Your order has been placed successfully. You will receive a confirmation email shortly.
            </p>
            <Button className="gradient-primary text-primary-foreground" onClick={() => setShowPaymentSuccess(false)}>
              Continue Shopping
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Marketplace;
