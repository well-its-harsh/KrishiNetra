import { ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wheat, LogOut, Home, BarChart3, ShoppingCart, Users, Package, Bell, Languages } from "lucide-react";
import { NotificationBell } from "./NotificationBell";

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  role: string;
}

const DashboardLayout = ({ children, title, role }: DashboardLayoutProps) => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("en");

  const handleLogout = () => {
    localStorage.removeItem("shreeAnnaUser");
    navigate("/login");
  };

  const navItems = {
    admin: [
      { icon: Home, label: "Dashboard", path: "/admin" },
      { icon: BarChart3, label: "Analytics", path: "/admin/analytics" },
      { icon: Users, label: "FPOs & Farmers", path: "/admin/farmers" },
      { icon: Package, label: "Batches", path: "/admin/batches" }
    ],
    buyer: [
      { icon: Home, label: "Dashboard", path: "/buyer" },
      { icon: ShoppingCart, label: "Marketplace", path: "/marketplace" },
      { icon: Package, label: "My Orders", path: "/buyer/orders" }
    ],
    fpo: [
      { icon: Home, label: "Dashboard", path: "/fpo" },
      { icon: Users, label: "Farmers", path: "/fpo/farmers" },
      { icon: Package, label: "Batches", path: "/fpo/batches" }
    ],
    farmer: [
      { icon: Home, label: "Dashboard", path: "/farmer" },
      { icon: Package, label: "My Batches", path: "/farmer/batches" }
    ],
    consumer: [
      { icon: Home, label: "Home", path: "/consumer" },
      { icon: ShoppingCart, label: "Shop", path: "/consumer/shop" }
    ]
  };

  const currentNavItems = navItems[role as keyof typeof navItems] || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo & Brand */}
            <div className="flex items-center gap-3">
              <Wheat className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-primary">KrishiNetra</h1>
                <p className="text-xs text-muted-foreground">{title}</p>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="hidden md:flex items-center gap-2">
              {currentNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = window.location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={isActive ? "gradient-primary text-primary-foreground" : ""}
                    onClick={() => navigate(item.path)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[100px] h-9">
                  <Languages className="h-4 w-4 mr-1" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">EN</SelectItem>
                  <SelectItem value="hi">हिं</SelectItem>
                  <SelectItem value="te">తె</SelectItem>
                  <SelectItem value="ta">த</SelectItem>
                  <SelectItem value="kn">ಕ</SelectItem>
                </SelectContent>
              </Select>
              <NotificationBell />
              <Button onClick={handleLogout} variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="md:hidden flex gap-2 mt-3 overflow-x-auto pb-2">
            {currentNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = window.location.pathname === item.path;
              return (
                <Button
                  key={item.path}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className={isActive ? "gradient-primary text-primary-foreground" : ""}
                  onClick={() => navigate(item.path)}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
