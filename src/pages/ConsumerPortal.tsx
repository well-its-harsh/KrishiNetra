import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/dummyData";
import { Star, ShoppingCart, Heart, QrCode } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const ConsumerPortal = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (productId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
      toast({ title: "Removed from favorites" });
    } else {
      newFavorites.add(productId);
      toast({ title: "Added to favorites" });
    }
    setFavorites(newFavorites);
  };

  const handleAddToCart = (productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart!`
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-3">Shree Anna Consumer Store</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium millet-based products with complete farm-to-fork traceability. 
            Every product comes with a story from the farmer who grew it.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="border-border hover:border-primary transition-colors overflow-hidden group">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart 
                    className={`h-5 w-5 ${favorites.has(product.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
                  />
                </Button>
                <Badge className="absolute bottom-2 left-2 bg-primary text-primary-foreground">
                  {product.category}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-foreground">{product.name}</CardTitle>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-muted'}`}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">({product.rating})</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-2xl font-bold text-primary">
                    ₹{product.price}
                    <span className="text-sm text-muted-foreground font-normal">/pack</span>
                  </div>
                  
                  <div className="bg-secondary/30 p-3 rounded-lg">
                    <div className="text-xs font-semibold text-foreground mb-1">Farm Story</div>
                    <div className="text-xs text-muted-foreground line-clamp-2">
                      {product.story}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 gradient-primary text-primary-foreground"
                      onClick={() => handleAddToCart(product.name)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button 
                      variant="outline"
                      size="icon"
                      onClick={() => navigate(`/trace/QR-${product.id}`)}
                      title="View traceability"
                    >
                      <QrCode className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <Card className="border-border text-center">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <QrCode className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">100% Traceable</h3>
              <p className="text-sm text-muted-foreground">
                Scan QR code to see the complete journey from farm to your plate
              </p>
            </CardContent>
          </Card>
          <Card className="border-border text-center">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Star className="h-6 w-6 text-success" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Premium Quality</h3>
              <p className="text-sm text-muted-foreground">
                All products are made from Grade A certified millets
              </p>
            </CardContent>
          </Card>
          <Card className="border-border text-center">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Support Farmers</h3>
              <p className="text-sm text-muted-foreground">
                Your purchase directly supports small-scale millet farmers
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ConsumerPortal;
