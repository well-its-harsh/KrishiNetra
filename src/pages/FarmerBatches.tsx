import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { batches as initialBatches, orders } from "@/lib/dummyData";
import { Package, QrCode, Plus } from "lucide-react";
import { format } from "date-fns";
import { QRCodeSVG } from "qrcode.react";
import { BatchCreationModal } from "@/components/farmer/BatchCreationModal";

const FarmerBatches = () => {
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

  return (
    <DashboardLayout title="My Batches" role="farmer">
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">My Batches</h2>
            <p className="text-muted-foreground mt-1">Manage all your millet batches</p>
          </div>
          <Button onClick={() => setShowBatchModal(true)} size="lg" className="gradient-primary text-primary-foreground">
            <Plus className="h-5 w-5 mr-2" />
            Create New Batch
          </Button>
        </div>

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

        {/* All Batches */}
        <div className="space-y-4">
          {myBatches.length === 0 ? (
            <Card className="border-border">
              <CardContent className="py-12 text-center">
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No batches yet</h3>
                <p className="text-muted-foreground mb-4">Create your first batch to get started</p>
                <Button onClick={() => setShowBatchModal(true)} className="gradient-primary text-primary-foreground">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Batch
                </Button>
              </CardContent>
            </Card>
          ) : (
            myBatches.map((batch, index) => {
              const isApproved = batch.status === "Available" || batch.status === "approved";
              const isPending = batch.status === "Processing" || batch.status === "pending";
              const isRejected = batch.status === "rejected";
              const batchOrders = myOrders.filter(o => o.batchId === batch.id);
              const hasBuyer = batchOrders.length > 0;
              
              return (
                <Card key={batch.id} className="border-border hover-lift animate-slide-in" style={{animationDelay: `${index * 0.05}s`}}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Package className="h-5 w-5 text-primary" />
                        {batch.milletType}
                      </CardTitle>
                      <Badge 
                        className={
                          isApproved ? "bg-success text-success-foreground" : 
                          isPending ? "bg-warning text-warning-foreground" :
                          isRejected ? "bg-destructive text-destructive-foreground" : ""
                        }
                      >
                        {isApproved ? "✓ Approved" : isPending ? "⏳ Pending" : isRejected ? "✗ Rejected" : batch.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Batch Details */}
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Batch ID</p>
                          <p className="font-mono font-semibold">{batch.id}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Weight</p>
                            <p className="font-semibold">{batch.weight} kg</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Grade</p>
                            <Badge variant="outline">Grade {batch.grade}</Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Price/kg</p>
                            <p className="font-semibold text-primary">₹{batch.pricePerKg}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Created</p>
                            <p className="text-sm">{format(new Date(batch.createdAt), "MMM dd, yyyy")}</p>
                          </div>
                        </div>
                      </div>

                      {/* Status & Earnings */}
                      <div className="space-y-3">
                        {isApproved && (
                          <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                            <p className="text-sm text-muted-foreground mb-1">Total Value</p>
                            <p className="text-2xl font-bold text-success">
                              ₹{(batch.pricePerKg * batch.weight).toLocaleString()}
                            </p>
                          </div>
                        )}
                        
                        {hasBuyer && (
                          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                            <p className="text-sm font-semibold text-foreground mb-2">Buyer Information</p>
                            {batchOrders.map(order => (
                              <div key={order.id} className="text-sm">
                                <p className="text-muted-foreground">Order: {order.id}</p>
                                <p className="text-muted-foreground">Quantity: {order.quantity} kg</p>
                                <p className="font-semibold text-primary">Amount: ₹{order.totalPrice.toLocaleString()}</p>
                                <Badge variant="outline" className="mt-1">{order.status}</Badge>
                              </div>
                            ))}
                          </div>
                        )}

                        {!isApproved && !isRejected && (
                          <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                            <p className="text-sm text-warning font-semibold">Awaiting FPO Approval</p>
                            <p className="text-xs text-muted-foreground mt-1">Your batch is under review</p>
                          </div>
                        )}

                        {isRejected && (
                          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                            <p className="text-sm text-destructive font-semibold">Batch Rejected</p>
                            <p className="text-xs text-muted-foreground mt-1">Please contact your FPO for details</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4 pt-4 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowQR(showQR === batch.qrCode ? null : batch.qrCode)}
                      >
                        <QrCode className="h-4 w-4 mr-2" />
                        QR Code
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/trace/${batch.qrCode}`)}
                      >
                        View Traceability
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* QR Code Modal */}
        {showQR && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowQR(null)}>
            <Card className="w-80 animate-scale-in" onClick={(e) => e.stopPropagation()}>
              <CardHeader>
                <CardTitle className="text-center">Batch QR Code</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <QRCodeSVG value={showQR} size={200} />
                <p className="text-sm text-muted-foreground mt-4 text-center">
                  Scan this QR code for full traceability
                </p>
                <Button onClick={() => setShowQR(null)} className="mt-4" variant="outline">
                  Close
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default FarmerBatches;
