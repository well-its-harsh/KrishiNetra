import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { farmers as initialFarmers } from "@/lib/dummyData";
import { User, Phone, MapPin, Search, UserPlus } from "lucide-react";
import { format } from "date-fns";
import { AddFarmerModal } from "@/components/fpo/AddFarmerModal";

const FPOFarmers = () => {
  const navigate = useNavigate();
  const [fpoUser, setFpoUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [farmers, setFarmers] = useState(initialFarmers);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email || user.role !== "fpo") {
      navigate("/login");
    } else {
      setFpoUser(user);
    }
  }, [navigate]);

  const fpoId = fpoUser?.fpoId || "";
  const fpoFarmers = farmers.filter(f => f.fpoId === fpoId);

  const filteredFarmers = fpoFarmers.filter(farmer => 
    farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maleFarmers = fpoFarmers.filter(f => f.gender === "Male").length;
  const femaleFarmers = fpoFarmers.filter(f => f.gender === "Female").length;
  const totalArea = fpoFarmers.reduce((sum, f) => sum + f.farmArea, 0);

  const stats = [
    { title: "Total Farmers", value: fpoFarmers.length, icon: User, color: "text-primary" },
    { title: "Women Farmers", value: femaleFarmers, icon: User, color: "text-accent" },
    { title: "Total Farm Area", value: `${totalArea.toFixed(1)} acres`, icon: MapPin, color: "text-success" },
  ];

  return (
    <DashboardLayout title="Farmer Management" role="fpo">
      <div className="space-y-6 animate-fade-in">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.title}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search & Actions */}
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search farmers by name, ID, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button className="gradient-primary text-primary-foreground" onClick={() => setShowAddModal(true)}>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Farmer
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Farmers List */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">All Farmers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredFarmers.map(farmer => (
                <div key={farmer.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <img 
                      src={farmer.photo} 
                      alt={farmer.name}
                      className="h-12 w-12 rounded-full"
                    />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-foreground">{farmer.name}</p>
                        <Badge variant="outline" className="text-xs">
                          {farmer.id}
                        </Badge>
                        {farmer.gender === "Female" && (
                          <Badge variant="secondary" className="text-xs bg-accent/20 text-accent">
                            Woman Farmer
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {farmer.region}, {farmer.state}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {farmer.contact}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                        <span>Farm: {farmer.farmArea} acres</span>
                        <span>•</span>
                        <span>Joined: {format(new Date(farmer.joinedDate), "MMM dd, yyyy")}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                </div>
              ))}
              {filteredFarmers.length === 0 && (
                <div className="text-center py-12">
                  <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No farmers found</h3>
                  <p className="text-muted-foreground">Try adjusting your search</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Add Farmer Modal */}
        {fpoUser && (
          <AddFarmerModal
            open={showAddModal}
            onClose={() => setShowAddModal(false)}
            fpoId={fpoUser.fpoId}
            onFarmerAdded={(newFarmer) => {
              setFarmers([newFarmer, ...farmers]);
            }}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default FPOFarmers;
