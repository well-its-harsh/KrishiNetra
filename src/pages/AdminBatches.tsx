import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { batches } from "@/lib/dummyData";
import { Package, Calendar, Award } from "lucide-react";
import { format } from "date-fns";

const AdminBatches = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <DashboardLayout title="Batch Management" role="admin">
      <div className="space-y-6 animate-fade-in">
        <h2 className="text-2xl font-bold text-foreground">All Batches</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {batches.map((batch) => (
            <Card key={batch.id} className="border-border">
              <CardContent className="pt-6 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-muted-foreground">Batch ID</p>
                    <p className="font-mono text-sm font-semibold text-foreground">{batch.id}</p>
                  </div>
                  <Badge variant={batch.grade === "A" ? "default" : "secondary"}>
                    Grade {batch.grade}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{batch.milletType}</span>
                  <span className="text-muted-foreground">• {batch.weight} kg</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Moisture: {batch.moisture}% | Impurity: {batch.impurity ? "Yes" : "No"}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {format(new Date(batch.createdAt), "MMM dd, yyyy")}
                  </span>
                </div>

                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">Farmer ID: {batch.farmerId}</p>
                  <p className="text-xs text-muted-foreground">FPO ID: {batch.fpoId}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminBatches;
