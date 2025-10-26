import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { batches, farmers, orders, notifications } from "@/lib/dummyData";
import { Package, Users, CheckCircle, XCircle, TrendingUp, BarChart3, Bell } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const FPODashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fpo, setFpo] = useState<any>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email) {
      navigate("/login");
    } else {
      setFpo(user);
    }
  }, [navigate]);

  const fpoId = fpo?.fpoId || "FPO001";
  const myBatches = batches.filter(b => b.fpoId === fpoId);
  const myFarmers = farmers.filter(f => f.fpoId === fpoId);
  const myOrders = orders.filter(o => 
    myBatches.some(b => b.id === o.batchId)
  );
  const myNotifications = notifications.filter(n => !n.read);

  const pendingApprovals = myBatches.filter(b => b.status === "Processing" || b.status === "pending");
  const approvedBatches = myBatches.filter(b => b.status === "Available" || b.status === "approved");
  const totalRevenue = myOrders
    .filter(o => o.status === "Delivered" || o.status === "Payment Released")
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const stats = [
    { title: "Total Farmers", value: myFarmers.length, icon: Users, color: "text-primary" },
    { title: "Total Batches", value: myBatches.length, icon: Package, color: "text-accent" },
    { title: "Pending Approvals", value: pendingApprovals.length, icon: Bell, color: "text-warning" },
    { title: "Total Revenue", value: `₹${(totalRevenue / 100000).toFixed(1)}L`, icon: TrendingUp, color: "text-success" }
  ];

  const handleApprove = (batchId: string) => {
    toast({
      title: "Batch Approved",
      description: `Batch ${batchId} has been approved and is ready for marketplace`,
    });
  };

  const handleReject = (batchId: string) => {
    toast({
      title: "Batch Rejected",
      description: `Batch ${batchId} has been rejected. Farmer will be notified.`,
      variant: "destructive"
    });
  };

  return (
    <DashboardLayout title="FPO Dashboard" role="fpo">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Banner */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">FPO Management Portal</h2>
                <p className="text-muted-foreground mt-1">
                  Managing {myFarmers.length} farmers and {myBatches.length} batches
                </p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => navigate("/fpo/farmers")} variant="outline">
                  <Users className="h-5 w-5 mr-2" />
                  Farmers
                </Button>
                <Button onClick={() => navigate("/fpo/batches")} variant="outline">
                  <Package className="h-5 w-5 mr-2" />
                  Batches
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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

        {/* Notifications */}
        {myNotifications.length > 0 && (
          <Card className="border-warning/30 bg-warning/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-warning" />
                <CardTitle className="text-lg">Pending Actions ({myNotifications.length})</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {myNotifications.slice(0, 3).map(notif => (
                  <div key={notif.id} className="flex items-start gap-3 p-3 bg-background rounded-lg">
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-foreground">{notif.title}</p>
                      <p className="text-xs text-muted-foreground">{notif.message}</p>
                    </div>
                    {notif.actionUrl && (
                      <Button size="sm" variant="outline" onClick={() => navigate(notif.actionUrl!)}>
                        View
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pending Batch Approvals */}
        {pendingApprovals.length > 0 && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                Pending Batch Approvals ({pendingApprovals.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map(batch => {
                  const farmer = farmers.find(f => f.id === batch.farmerId);
                  return (
                    <div key={batch.id} className="p-4 bg-muted/50 rounded-lg border border-warning/30">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-mono text-sm font-semibold text-foreground">{batch.id}</p>
                          <p className="text-xs text-muted-foreground">
                            Farmer: {farmer?.name} • {format(new Date(batch.createdAt), "MMM dd, yyyy")}
                          </p>
                        </div>
                        <Badge variant="secondary">Pending Review</Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Millet Type</p>
                          <p className="text-sm font-semibold text-foreground">{batch.milletType}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Weight</p>
                          <p className="text-sm font-semibold text-foreground">{batch.weight} kg</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Moisture</p>
                          <p className="text-sm font-semibold text-foreground">{batch.moisture}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Grade</p>
                          <Badge variant={batch.grade === "A" ? "default" : "secondary"}>
                            Grade {batch.grade}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => handleApprove(batch.id)}
                          className="flex-1"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleReject(batch.id)}
                          className="flex-1"
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => navigate(`/trace/${batch.qrCode}`)}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Approved Batches */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">
              Approved Batches ({approvedBatches.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {approvedBatches.slice(0, 5).map(batch => {
                const farmer = farmers.find(f => f.id === batch.farmerId);
                return (
                  <div key={batch.id} className="flex items-center justify-between p-3 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-mono text-sm font-semibold text-foreground">{batch.id}</p>
                        <Badge variant="default">Approved</Badge>
                        <Badge variant={batch.grade === "A" ? "default" : "secondary"}>
                          Grade {batch.grade}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {farmer?.name} • {batch.milletType} • {batch.weight} kg
                      </p>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => navigate(`/trace/${batch.qrCode}`)}
                    >
                      View
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="border-border cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/fpo/farmers")}>
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-foreground">Manage Farmers</h3>
              <p className="text-xs text-muted-foreground mt-1">View and manage {myFarmers.length} farmers</p>
            </CardContent>
          </Card>
          
          <Card className="border-border cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/fpo/batches")}>
            <CardContent className="pt-6 text-center">
              <Package className="h-8 w-8 text-accent mx-auto mb-2" />
              <h3 className="font-semibold text-foreground">All Batches</h3>
              <p className="text-xs text-muted-foreground mt-1">View all {myBatches.length} batches</p>
            </CardContent>
          </Card>
          
          <Card className="border-border cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate("/marketplace")}>
            <CardContent className="pt-6 text-center">
              <TrendingUp className="h-8 w-8 text-success mx-auto mb-2" />
              <h3 className="font-semibold text-foreground">Marketplace</h3>
              <p className="text-xs text-muted-foreground mt-1">Browse buyer orders</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FPODashboard;
