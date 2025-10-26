import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { fpos, farmers, batches } from "@/lib/dummyData";
import { Users, MapPin, Phone, Mail, Calendar, Package, TrendingUp } from "lucide-react";

const AdminFarmers = () => {
  const navigate = useNavigate();
  const [selectedFPO, setSelectedFPO] = useState<any>(null);
  const [selectedFarmer, setSelectedFarmer] = useState<any>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <DashboardLayout title="FPOs & Farmers Management" role="admin">
      <div className="space-y-6 animate-fade-in">
        {/* FPOs Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Farmer Producer Organizations</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {fpos.map((fpo, index) => (
              <Card 
                key={fpo.id} 
                className="border-border hover-lift cursor-pointer animate-slide-in" 
                style={{animationDelay: `${index * 0.1}s`}}
                onClick={() => setSelectedFPO(fpo)}
              >
                <CardHeader>
                  <CardTitle className="text-foreground">{fpo.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{fpo.region}, {fpo.state}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{fpo.totalFarmers} Farmers</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Contact: {fpo.contact}</p>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Farmers Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Registered Farmers</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {farmers.map((farmer, index) => (
              <Card 
                key={farmer.id} 
                className="border-border hover-lift cursor-pointer animate-bounce-in" 
                style={{animationDelay: `${index * 0.05}s`}}
                onClick={() => setSelectedFarmer(farmer)}
              >
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">{farmer.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">FPO: {farmer.fpoId}</p>
                    <p className="text-xs text-muted-foreground">{farmer.region}, {farmer.state}</p>
                    <p className="text-xs text-primary mt-2">{farmer.farmArea} acres</p>
                    <Button variant="outline" size="sm" className="w-full mt-3">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* FPO Details Modal */}
      <Dialog open={!!selectedFPO} onOpenChange={() => setSelectedFPO(null)}>
        <DialogContent className="max-w-3xl animate-scale-in">
          <DialogHeader>
            <DialogTitle>{selectedFPO?.name}</DialogTitle>
          </DialogHeader>
          {selectedFPO && (
            <div className="space-y-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">Contact Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm">{selectedFPO.region}, {selectedFPO.state}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span className="text-sm">{selectedFPO.contact}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span className="text-sm">{selectedFPO.id.toLowerCase()}@krishinetra.in</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">Statistics</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Farmers</span>
                      <Badge variant="outline">{selectedFPO.totalFarmers}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Active Batches</span>
                      <Badge variant="outline">{batches.filter(b => b.fpoId === selectedFPO.id).length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge className="bg-success text-success-foreground">Active</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-3">Recent Batches</h4>
                <div className="space-y-2">
                  {batches.filter(b => b.fpoId === selectedFPO.id).slice(0, 5).map(batch => (
                    <div key={batch.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-mono text-sm font-semibold">{batch.id}</p>
                        <p className="text-xs text-muted-foreground">{batch.milletType} • {batch.weight} kg</p>
                      </div>
                      <Badge variant="outline">{batch.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full gradient-primary text-primary-foreground" onClick={() => setSelectedFPO(null)}>
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Farmer Details Modal */}
      <Dialog open={!!selectedFarmer} onOpenChange={() => setSelectedFarmer(null)}>
        <DialogContent className="max-w-2xl animate-scale-in">
          <DialogHeader>
            <DialogTitle>{selectedFarmer?.name}</DialogTitle>
          </DialogHeader>
          {selectedFarmer && (
            <div className="space-y-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">Farmer Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-sm">ID: {selectedFarmer.id}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm">{selectedFarmer.region}, {selectedFarmer.state}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-sm">Farm Area: {selectedFarmer.farmArea} acres</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground">FPO & Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">FPO</span>
                      <Badge variant="outline">{selectedFarmer.fpoId}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Batches Created</span>
                      <Badge variant="outline">{batches.filter(b => b.farmerId === selectedFarmer.id).length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge className="bg-success text-success-foreground">Active</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-muted-foreground mb-3">Batches</h4>
                <div className="space-y-2">
                  {batches.filter(b => b.farmerId === selectedFarmer.id).slice(0, 5).map(batch => (
                    <div key={batch.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-mono text-sm font-semibold">{batch.id}</p>
                        <p className="text-xs text-muted-foreground">{batch.milletType} • {batch.weight} kg • Grade {batch.grade}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mb-1">{batch.status}</Badge>
                        <p className="text-xs text-primary font-semibold">₹{(batch.pricePerKg * batch.weight).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button className="w-full gradient-primary text-primary-foreground" onClick={() => setSelectedFarmer(null)}>
                Close
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AdminFarmers;
