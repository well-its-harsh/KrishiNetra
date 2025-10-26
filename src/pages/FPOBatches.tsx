import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { batches as initialBatches } from "@/lib/dummyData";
import { Package, CheckCircle, XCircle, Search, Filter, Award } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const FPOBatches = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fpoUser, setFpoUser] = useState<any>(null);
  const [batches, setBatches] = useState(initialBatches);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email || user.role !== "fpo") {
      navigate("/login");
    } else {
      setFpoUser(user);
    }
  }, [navigate]);

  const fpoId = fpoUser?.fpoId || "";
  const fpoBatches = batches.filter(b => b.fpoId === fpoId);

  const filteredBatches = fpoBatches.filter(batch => {
    const matchesSearch = 
      batch.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.milletType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingBatches = fpoBatches.filter(b => b.status === "pending");
  const approvedBatches = fpoBatches.filter(b => b.status === "approved" || b.status === "Available");

  const handleApprove = (batchId: string) => {
    setBatches(batches.map(b => 
      b.id === batchId ? { ...b, status: "approved" as const } : b
    ));
    toast({
      title: "Batch Approved",
      description: "Batch has been approved and is now available for buyers."
    });
  };

  const handleReject = (batchId: string) => {
    setBatches(batches.map(b => 
      b.id === batchId ? { ...b, status: "rejected" as const } : b
    ));
    toast({
      title: "Batch Rejected",
      description: "Batch has been rejected. Farmer will be notified.",
      variant: "destructive"
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary" className="bg-warning/20 text-warning">Pending</Badge>;
      case "approved":
      case "Available":
        return <Badge variant="default" className="bg-success/20 text-success">Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const stats = [
    { title: "Total Batches", value: fpoBatches.length, icon: Package, color: "text-primary" },
    { title: "Pending Approval", value: pendingBatches.length, icon: Filter, color: "text-warning" },
    { title: "Approved", value: approvedBatches.length, icon: CheckCircle, color: "text-success" },
  ];

  return (
    <DashboardLayout title="Batch Management" role="fpo">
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

        {/* Filters */}
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1">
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
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Batches List */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">All Batches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredBatches.map(batch => (
                <div key={batch.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-mono text-sm font-semibold text-foreground">{batch.id}</p>
                      {getStatusBadge(batch.status)}
                      <Badge variant="outline">
                        <Award className="h-3 w-3 mr-1" />
                        Grade {batch.grade}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {batch.milletType} • {batch.weight} kg • Moisture: {batch.moisture}%
                    </p>
                    <p className="text-sm font-semibold text-success mt-1">
                      ₹{batch.pricePerKg}/kg • Total: ₹{(batch.pricePerKg * batch.weight).toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Created: {format(new Date(batch.createdAt), "MMM dd, yyyy HH:mm")}
                    </p>
                  </div>
                  {batch.status === "pending" && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleApprove(batch.id)}
                        className="text-success border-success hover:bg-success/10"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReject(batch.id)}
                        className="text-destructive border-destructive hover:bg-destructive/10"
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                  {(batch.status === "approved" || batch.status === "Available") && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/trace/${batch.qrCode}`)}
                    >
                      View Details
                    </Button>
                  )}
                </div>
              ))}
              {filteredBatches.length === 0 && (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No batches found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default FPOBatches;
