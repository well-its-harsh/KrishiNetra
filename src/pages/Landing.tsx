import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Wheat, Users, TrendingUp, Shield, Zap, Globe, Bell, QrCode, Languages, ShoppingCart, Sprout, Award, Leaf } from "lucide-react";
import { useState } from "react";

const Landing = () => {
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showTraceModal, setShowTraceModal] = useState(false);
  const [showTraceDetails, setShowTraceDetails] = useState(false);
  const [language, setLanguage] = useState("en");

  const features = [
    {
      icon: Users,
      title: "Farmer & SHG Linkage",
      description: "Digital onboarding with e-KYC and multilingual pricing dashboard"
    },
    {
      icon: ShoppingCart,
      title: "Digital Marketplace",
      description: "B2B/B2C modules with SHG storefronts and bulk procurement"
    },
    {
      icon: Shield,
      title: "Complete Traceability",
      description: "QR-based tracking with blockchain transaction logs"
    },
    {
      icon: Globe,
      title: "Accessibility & Inclusivity",
      description: "Voice navigation and offline-first design for rural areas"
    },
    {
      icon: TrendingUp,
      title: "Data Intelligence",
      description: "Market insights, production vs demand analytics, and trend forecasting"
    },
    {
      icon: Wheat,
      title: "Value Chain Integration",
      description: "Warehouse management and logistics aggregation"
    }
  ];

  const usps = [
    {
      icon: Sprout,
      title: "Millet-Mitra AI Advisory",
      description: "Personalized farming advice powered by AI"
    },
    {
      icon: Award,
      title: "Gamified Training",
      description: "Digital literacy programs with reward points for SHGs"
    },
    {
      icon: Leaf,
      title: "Carbon Credit Aggregation",
      description: "Monetize sustainable farming practices"
    },
    {
      icon: Zap,
      title: "Byproduct Marketplace",
      description: "Trade millet husk, bran, and biofuel materials"
    }
  ];

  const stats = [
    { value: "142+", label: "Active Farmers" },
    { value: "312", label: "Transactions" },
    { value: "₹23.4L", label: "Total Revenue" },
    { value: "87%", label: "Traceable Batches" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 animate-slide-in-left">
              <Wheat className="h-10 w-10 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-primary">KrishiNetra</h1>
                <p className="text-xs text-muted-foreground">Empowering Farmers with Data-Driven Vision</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
              <a href="#usps" className="text-sm font-medium hover:text-primary transition-colors">USPs</a>
              <a href="#solutions" className="text-sm font-medium hover:text-primary transition-colors">Solutions</a>
            </nav>
            <div className="flex items-center gap-3 animate-slide-in-right">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[120px]">
                  <Languages className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="te">తెలుగు</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                  <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
                </SelectContent>
              </Select>
              <Bell className="h-5 w-5 text-muted-foreground cursor-pointer hover:text-primary transition-colors" />
              <Button onClick={() => navigate("/login")} className="gradient-primary text-primary-foreground">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&h=1080&fit=crop" 
            alt="Millet farm field" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 py-20 text-center relative z-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white animate-fade-in">
              KrishiNetra – Empowering Farmers with <span className="text-secondary">Data-Driven Vision</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.2s'}}>
              Digital solutions for farmers, SHGs, and FPOs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in" style={{animationDelay: '0.4s'}}>
              <Button 
                size="lg" 
                onClick={() => setShowLoginModal(true)}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
              >
                Explore Marketplace →
              </Button>
              <Button 
                size="lg" 
                onClick={() => setShowTraceModal(true)}
                className="bg-white/20 text-white border-2 border-white hover:bg-white/30 text-lg px-8 py-6 backdrop-blur-sm"
              >
                <QrCode className="mr-2 h-5 w-5" />
                Traceability
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="border-border hover-lift animate-bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="pt-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-4 text-foreground">
            Platform Features
          </h3>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Comprehensive solutions connecting the entire millet value chain
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border hover:border-primary transition-all hover-lift animate-slide-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="pt-6">
                    <div className="rounded-full w-14 h-14 bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h4>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* USPs Section */}
      <section id="usps" className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-4 text-foreground">
            Our Unique Value Propositions
          </h3>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Innovation that sets us apart in agricultural technology
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {usps.map((usp, index) => {
              const Icon = usp.icon;
              return (
                <Card key={index} className="border-border hover:border-secondary transition-all hover-lift animate-bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="pt-6 text-center">
                    <div className="rounded-full w-16 h-16 bg-secondary/20 flex items-center justify-center mb-4 mx-auto">
                      <Icon className="h-8 w-8 text-secondary-foreground" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-foreground">{usp.title}</h4>
                    <p className="text-muted-foreground text-sm">{usp.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Government Schemes Section */}
      <section id="solutions" className="py-20">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-4 text-foreground">
            Government Scheme Integration
          </h3>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Seamlessly connected with national agricultural initiatives
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-border hover-lift">
              <CardContent className="pt-6">
                <h4 className="text-lg font-semibold mb-2 text-primary">PMFME</h4>
                <p className="text-sm text-muted-foreground">PM Formalization of Micro Food Processing Enterprises scheme integration</p>
              </CardContent>
            </Card>
            <Card className="border-border hover-lift">
              <CardContent className="pt-6">
                <h4 className="text-lg font-semibold mb-2 text-primary">POSHAN Abhiyaan</h4>
                <p className="text-sm text-muted-foreground">Nutrition awareness and millet promotion programs</p>
              </CardContent>
            </Card>
            <Card className="border-border hover-lift">
              <CardContent className="pt-6">
                <h4 className="text-lg font-semibold mb-2 text-primary">FPO Subsidies</h4>
                <p className="text-sm text-muted-foreground">Direct access to farmer producer organization benefits</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-4xl font-bold mb-6">
              Ready to Transform Agriculture?
            </h3>
            <p className="text-xl mb-8 text-white/90">
              Join thousands of farmers, FPOs, buyers, and consumers building a sustainable millet ecosystem.
            </p>
            <Button 
              size="lg"
              onClick={() => navigate("/login")}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 shadow-lg"
            >
              Join KrishiNetra Platform
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Wheat className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-primary">KrishiNetra</span>
              </div>
              <p className="text-sm text-muted-foreground">Empowering Farmers with Data-Driven Vision</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#usps" className="hover:text-primary transition-colors">USPs</a></li>
                <li><a href="#solutions" className="hover:text-primary transition-colors">Solutions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Government Schemes</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>PMFME</li>
                <li>POSHAN Abhiyaan</li>
                <li>FPO Subsidies</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-sm text-muted-foreground">support@krishinetra.in</p>
              <p className="text-sm text-muted-foreground">+91 1800-XXX-XXXX</p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 KrishiNetra - Empowering Farmers Through Technology. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
        <DialogContent className="animate-scale-in">
          <DialogHeader>
            <DialogTitle>Buyer Login - Demo Mode</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <input 
                type="email" 
                className="w-full px-3 py-2 border rounded-md" 
                value="buyer@demo.com" 
                readOnly 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <input 
                type="password" 
                className="w-full px-3 py-2 border rounded-md" 
                value="demo123" 
                readOnly 
              />
            </div>
            <Button 
              className="w-full gradient-primary text-primary-foreground" 
              onClick={() => {
                setShowLoginModal(false);
                navigate("/marketplace");
              }}
            >
              Continue to Marketplace
            </Button>
            <p className="text-xs text-center text-muted-foreground">Demo credentials auto-filled for testing</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Traceability Modal - Step 1: Input */}
      <Dialog open={showTraceModal && !showTraceDetails} onOpenChange={(open) => {
        setShowTraceModal(open);
        if (!open) setShowTraceDetails(false);
      }}>
        <DialogContent className="animate-scale-in">
          <DialogHeader>
            <DialogTitle>Product Traceability</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4 text-center">
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <QrCode className="h-24 w-24 text-muted-foreground" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">Scan QR code or enter batch ID to trace product journey</p>
            <input 
              type="text" 
              placeholder="Enter Batch ID (e.g., DEMO-BATCH-001)" 
              className="w-full px-3 py-2 border rounded-md" 
              defaultValue=""
            />
            <Button 
              className="w-full gradient-primary text-primary-foreground"
              onClick={() => setShowTraceDetails(true)}
            >
              View Traceability
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Traceability Modal - Step 2: Demo Batch Details */}
      <Dialog open={showTraceDetails} onOpenChange={(open) => {
        setShowTraceDetails(open);
        if (!open) {
          setShowTraceModal(false);
        }
      }}>
        <DialogContent className="animate-scale-in max-w-3xl">
          <DialogHeader>
            <DialogTitle>Product Traceability - Demo Batch</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {/* Demo Batch Info */}
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-lg">Batch ID: DEMO-BATCH-001</h3>
                <Badge className="bg-success text-success-foreground">Verified</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Foxtail Millet • 500 kg • Grade A</p>
            </div>

            {/* Farm-to-Fork Timeline */}
            <div className="space-y-4">
              <h4 className="font-semibold">Farm-to-Fork Journey</h4>
              
              {/* Timeline */}
              <div className="relative pl-8 space-y-6">
                {/* Vertical Line */}
                <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-primary/30"></div>
                
                {/* Step 1: Farming */}
                <div className="relative">
                  <div className="absolute -left-6 w-4 h-4 rounded-full bg-success border-2 border-background"></div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-sm">🌾 Farming</h5>
                      <span className="text-xs text-muted-foreground">Oct 1, 2024</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Farmer: Ramesh Kumar</p>
                    <p className="text-sm text-muted-foreground">Location: Anantapur, Andhra Pradesh</p>
                  </div>
                </div>

                {/* Step 2: Harvesting */}
                <div className="relative">
                  <div className="absolute -left-6 w-4 h-4 rounded-full bg-success border-2 border-background"></div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-sm">✂️ Harvesting</h5>
                      <span className="text-xs text-muted-foreground">Oct 15, 2024</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Quality Check: Passed</p>
                    <p className="text-sm text-muted-foreground">Moisture: 12%</p>
                  </div>
                </div>

                {/* Step 3: FPO Processing */}
                <div className="relative">
                  <div className="absolute -left-6 w-4 h-4 rounded-full bg-success border-2 border-background"></div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-sm">🏭 FPO Processing</h5>
                      <span className="text-xs text-muted-foreground">Oct 18, 2024</span>
                    </div>
                    <p className="text-sm text-muted-foreground">FPO: Anantapur Millet Farmers Collective</p>
                    <p className="text-sm text-muted-foreground">Grading: A • Cleaning & Packaging</p>
                  </div>
                </div>

                {/* Step 4: Quality Certification */}
                <div className="relative">
                  <div className="absolute -left-6 w-4 h-4 rounded-full bg-success border-2 border-background"></div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-sm">✅ Quality Certification</h5>
                      <span className="text-xs text-muted-foreground">Oct 20, 2024</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Certified by: FSSAI</p>
                    <p className="text-sm text-muted-foreground">Certificate: #FSSAI-2024-001</p>
                  </div>
                </div>

                {/* Step 5: Marketplace */}
                <div className="relative">
                  <div className="absolute -left-6 w-4 h-4 rounded-full bg-warning border-2 border-background"></div>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-sm">🛒 Listed on Marketplace</h5>
                      <span className="text-xs text-muted-foreground">Oct 22, 2024</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Status: Available for Purchase</p>
                    <p className="text-sm text-muted-foreground">Price: ₹65/kg</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                className="flex-1 gradient-primary text-primary-foreground"
                onClick={() => {
                  setShowTraceDetails(false);
                  setShowTraceModal(false);
                  navigate("/trace/DEMO-BATCH-001");
                }}
              >
                View Full Details
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setShowTraceDetails(false);
                  setShowTraceModal(false);
                }}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Landing;
