import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminFarmers from "./pages/AdminFarmers";
import AdminBatches from "./pages/AdminBatches";
import FPODashboard from "./pages/FPODashboard";
import FPOFarmers from "./pages/FPOFarmers";
import FPOBatches from "./pages/FPOBatches";
import FarmerDashboard from "./pages/FarmerDashboard";
import FarmerBatches from "./pages/FarmerBatches";
import Marketplace from "./pages/Marketplace";
import TraceViewer from "./pages/TraceViewer";
import ConsumerPortal from "./pages/ConsumerPortal";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/farmers" element={<AdminFarmers />} />
          <Route path="/admin/batches" element={<AdminBatches />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/trace/:qrCode" element={<TraceViewer />} />
          <Route path="/consumer" element={<ConsumerPortal />} />
          <Route path="/buyer" element={<Marketplace />} />
          <Route path="/fpo" element={<FPODashboard />} />
          <Route path="/fpo/farmers" element={<FPOFarmers />} />
          <Route path="/fpo/batches" element={<FPOBatches />} />
          <Route path="/farmer" element={<FarmerDashboard />} />
          <Route path="/farmer/batches" element={<FarmerBatches />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
