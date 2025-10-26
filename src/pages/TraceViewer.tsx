import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { batches, farmers, fpos, orders } from "@/lib/dummyData";
import { CheckCircle, MapPin, Calendar, Wheat, Award, TrendingUp, ArrowLeft } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const TraceViewer = () => {
  const { qrCode } = useParams();
  const navigate = useNavigate();
  
  const batch = batches.find(b => b.qrCode === qrCode);
  const farmer = batch ? farmers.find(f => f.id === batch.farmerId) : null;
  const fpo = batch ? fpos.find(f => f.id === batch.fpoId) : null;
  const order = batch ? orders.find(o => o.batchId === batch.id) : null;

  if (!batch || !farmer || !fpo) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="border-border max-w-md">
          <CardContent className="py-12 text-center">
            <div className="text-4xl mb-4">❌</div>
            <h2 className="text-xl font-bold text-foreground mb-2">Batch Not Found</h2>
            <p className="text-muted-foreground mb-4">Invalid QR code or batch ID</p>
            <Button onClick={() => navigate("/")}>
              Go to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const journeySteps = [
    {
      title: "Farm",
      description: `Grown by ${farmer.name}`,
      location: `${farmer.region}, ${farmer.state}`,
      date: batch.createdAt,
      completed: true
    },
    {
      title: "Aggregator",
      description: `Collected by ${fpo.name}`,
      location: `${fpo.region}, ${fpo.state}`,
      date: batch.createdAt,
      completed: true
    },
    {
      title: "Quality Check",
      description: `Grade ${batch.grade} certified`,
      location: "Quality Assurance Center",
      date: batch.createdAt,
      completed: true
    },
    {
      title: "Marketplace",
      description: batch.status === "Sold" ? "Sold to processor" : "Available for sale",
      location: "Digital Marketplace",
      date: batch.createdAt,
      completed: batch.status === "Sold"
    }
  ];

  const traceabilityLevel = batch.grade === "A" ? "L2" : batch.grade === "B" ? "L1" : "L0";
  const levelColor = batch.grade === "A" ? "bg-success" : batch.grade === "B" ? "bg-warning" : "bg-destructive";

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Column - QR & Basic Info */}
          <div className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Batch QR Code</CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <QRCodeSVG value={batch.qrCode} size={200} />
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Certification</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/20 mb-2">
                    <CheckCircle className="h-8 w-8 text-success" />
                  </div>
                  <div className="text-lg font-bold text-foreground">Shree Anna Certified</div>
                  <Badge className="bg-primary text-primary-foreground">
                    Grade {batch.grade}
                  </Badge>
                  <div className="pt-3 border-t border-border">
                    <div className="text-sm text-muted-foreground mb-2">Traceability Level</div>
                    <div className={`inline-flex px-3 py-1 rounded-full ${levelColor} text-white font-semibold`}>
                      {traceabilityLevel}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      {traceabilityLevel === "L2" ? "Complete farm-to-fork traceability" : 
                       traceabilityLevel === "L1" ? "Batch-level traceability" : 
                       "Basic traceability"}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Column - Batch Details */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border-border">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl text-foreground">{batch.milletType}</CardTitle>
                    <p className="text-muted-foreground mt-1">Batch ID: {batch.id}</p>
                  </div>
                  <Badge variant="outline" className={batch.status === "Available" ? "border-success text-success" : "border-muted text-muted-foreground"}>
                    {batch.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Weight</div>
                    <div className="text-lg font-semibold text-foreground">{batch.weight} kg</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Price per kg</div>
                    <div className="text-lg font-semibold text-primary">₹{batch.pricePerKg}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Moisture Content</div>
                    <div className="text-lg font-semibold text-foreground">{batch.moisture}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Impurity</div>
                    <div className="text-lg font-semibold text-foreground">
                      {batch.impurity ? "Present" : "None"}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Farmer Details */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Farmer Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <img 
                    src={farmer.photo} 
                    alt={farmer.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{farmer.name}</h4>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {farmer.region}, {farmer.state}
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <Wheat className="h-3 w-3 mr-1" />
                        {farmer.farmArea} hectares
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Member of: <span className="font-medium text-foreground">{fpo.name}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Traceability Level */}
            <Card className="border-border bg-gradient-to-r from-primary/5 to-accent/5">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Traceability Level: L{batch.traceabilityLevel || 0}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-full h-2 rounded-full ${(batch.traceabilityLevel || 0) >= 0 ? 'bg-success' : 'bg-muted'}`} />
                    <div className={`w-full h-2 rounded-full ${(batch.traceabilityLevel || 0) >= 1 ? 'bg-success' : 'bg-muted'}`} />
                    <div className={`w-full h-2 rounded-full ${(batch.traceabilityLevel || 0) >= 2 ? 'bg-success' : 'bg-muted'}`} />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle className={`h-5 w-5 ${(batch.traceabilityLevel || 0) >= 0 ? 'text-success' : 'text-muted-foreground'}`} />
                      <div>
                        <p className="font-semibold text-sm text-foreground">Level 0: Basic Traceability</p>
                        <p className="text-xs text-muted-foreground">QR Code + Batch Photos + Manual Attestation</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <CheckCircle className={`h-5 w-5 ${(batch.traceabilityLevel || 0) >= 1 ? 'text-success' : 'text-muted-foreground'}`} />
                      <div>
                        <p className="font-semibold text-sm text-foreground">Level 1: Verified Traceability</p>
                        <p className="text-xs text-muted-foreground">Third-party Auditor Verification</p>
                        {batch.auditorVerified && (
                          <Badge variant="default" className="mt-1">Auditor Verified ✓</Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <CheckCircle className={`h-5 w-5 ${(batch.traceabilityLevel || 0) >= 2 ? 'text-success' : 'text-muted-foreground'}`} />
                      <div>
                        <p className="font-semibold text-sm text-foreground">Level 2: Premium Traceability</p>
                        <p className="text-xs text-muted-foreground">IoT Sensors + Blockchain Anchoring</p>
                        {batch.iotEnabled && (
                          <div className="mt-1 space-y-1">
                            <Badge variant="default">IoT Enabled</Badge>
                            {batch.blockchainHash && (
                              <p className="text-xs font-mono text-muted-foreground">
                                Blockchain: {batch.blockchainHash}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Journey Timeline */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Farm-to-Fork Journey</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {journeySteps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed ? 'bg-success' : 'bg-muted'
                        }`}>
                          {step.completed ? (
                            <CheckCircle className="h-5 w-5 text-white" />
                          ) : (
                            <div className="w-3 h-3 rounded-full bg-white" />
                          )}
                        </div>
                        {index < journeySteps.length - 1 && (
                          <div className={`w-0.5 h-12 ${step.completed ? 'bg-success' : 'bg-border'}`} />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <h5 className="font-semibold text-foreground">{step.title}</h5>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        <div className="flex gap-4 mt-1 text-xs text-muted-foreground">
                          <span className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {step.location}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(step.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quality Metrics */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Quality Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">Grade {batch.grade}</div>
                    <div className="text-xs text-muted-foreground">Quality Grade</div>
                  </div>
                  <div>
                    <TrendingUp className="h-8 w-8 text-success mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">{(100 - batch.moisture * 5).toFixed(0)}%</div>
                    <div className="text-xs text-muted-foreground">Quality Score</div>
                  </div>
                  <div>
                    <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground">100%</div>
                    <div className="text-xs text-muted-foreground">Traceable</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraceViewer;
