import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { batches as initialBatches, orders, notifications } from "@/lib/dummyData";
import { Package, QrCode, IndianRupee, TrendingUp, Calendar, Bell, Plus } from "lucide-react";
import { format } from "date-fns";
import { QRCodeSVG } from "qrcode.react";
import { BatchCreationModal } from "@/components/farmer/BatchCreationModal";

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const [farmer, setFarmer] = useState<any>(null);
  const [showQR, setShowQR] = useState<string | null>(null);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [batches, setBatches] = useState(initialBatches);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email) {
      navigate("/login");
    } else {
      setFarmer(user);
    }
  }, [navigate]);

  const farmerId = farmer?.farmerId || farmer?.id || "F001";
  const myBatches = batches.filter(b => b.farmerId === farmerId || b.farmerId === farmer?.id);
  const myOrders = orders.filter(o => 
    myBatches.some(b => b.id === o.batchId)
  );
  const myNotifications = notifications.filter(n => !n.read).slice(0, 3);

  const totalEarnings = myOrders
    .filter(o => o.status === "Delivered" || o.status === "Payment Released")
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const pendingBatches = myBatches.filter(b => b.status === "Processing" || b.status === "pending").length;
  const approvedBatches = myBatches.filter(b => b.status === "Available" || b.status === "Sold" || b.status === "approved").length;

  const stats = [
    { title: "My Batches", value: myBatches.length, icon: Package, color: "text-primary" },
    { title: "Approved", value: approvedBatches, icon: TrendingUp, color: "text-success" },
    { title: "Pending Approval", value: pendingBatches, icon: Calendar, color: "text-warning" },
    { title: "Total Earnings", value: `₹${totalEarnings.toLocaleString()}`, icon: IndianRupee, color: "text-accent" }
  ];

  return (
    <DashboardLayout title="Farmer Dashboard" role="farmer">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome Banner */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Welcome back, {farmer?.name}!</h2>
                <p className="text-muted-foreground mt-1">Manage your batches and track payments</p>
              </div>
              <Button onClick={() => setShowBatchModal(true)} size="lg" className="gradient-primary text-primary-foreground">
                <Plus className="h-5 w-5 mr-2" />
                Create New Batch
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-border hover-lift animate-bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-6 w-6 ${stat.color}`} />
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
                <CardTitle className="text-lg">Recent Notifications</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {myNotifications.map(notif => (
                  <div key={notif.id} className="flex items-start gap-3 p-3 bg-background rounded-lg">
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-foreground">{notif.title}</p>
                      <p className="text-xs text-muted-foreground">{notif.message}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {format(new Date(notif.timestamp), "MMM dd")}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Batch Creation Modal */}
        {farmer && (
          <BatchCreationModal
            open={showBatchModal}
            onClose={() => setShowBatchModal(false)}
            farmerId={farmer.farmerId}
            farmerName={farmer.name}
            fpoId={farmer.fpoId || "FPO001"}
            onBatchCreated={(newBatch) => {
              setBatches([newBatch, ...batches]);
            }}
          />
        )}

        {/* Quick Actions */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button 
                onClick={() => navigate("/farmer/batches")} 
                className="gradient-primary text-primary-foreground h-24 flex flex-col gap-2"
              >
                <Package className="h-8 w-8" />
                <span>View All Batches</span>
              </Button>
              <Button 
                onClick={() => setShowBatchModal(true)} 
                variant="outline"
                className="h-24 flex flex-col gap-2 border-2 hover:border-primary"
              >
                <Plus className="h-8 w-8" />
                <span>Create New Batch</span>
              </Button>
              <Button 
                onClick={() => navigate("/marketplace")} 
                variant="outline"
                className="h-24 flex flex-col gap-2 border-2 hover:border-primary"
              >
                <TrendingUp className="h-8 w-8" />
                <span>View Market Prices</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myOrders.filter(o => o.status === "Delivered" || o.status === "Payment Released").slice(0, 5).map(order => {
                const batch = batches.find(b => b.id === order.batchId);
                return (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-success/5 border border-success/20 rounded-lg">
                    <div>
                      <p className="font-semibold text-sm text-foreground">Order {order.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {batch?.milletType} • {order.quantity} kg
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-success">₹{order.totalPrice.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(order.createdAt), "MMM dd")}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FarmerDashboard;
