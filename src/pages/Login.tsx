import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wheat } from "lucide-react";
import { demoUsers } from "@/lib/dummyData";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const user = demoUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      localStorage.setItem("shreeAnnaUser", JSON.stringify(user));
      toast({
        title: "Login Successful",
        description: `Welcome back, ${user.name}!`
      });
      
      // Navigate based on role
      switch (user.role) {
        case "admin":
          navigate("/admin");
          break;
        case "buyer":
          navigate("/buyer");
          break;
        case "fpo":
          navigate("/fpo");
          break;
        case "farmer":
          navigate("/farmer");
          break;
        case "consumer":
          navigate("/consumer");
          break;
        default:
          navigate("/");
      }
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid email or password",
        variant: "destructive"
      });
    }
  };

  const quickLogin = (userEmail: string) => {
    const user = demoUsers.find(u => u.email === userEmail);
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-border">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="rounded-full p-3 bg-primary/10">
              <Wheat className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl">Welcome to Shree Anna</CardTitle>
          <CardDescription>Sign in to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full gradient-primary text-primary-foreground">
              Sign In
            </Button>
          </form>

          <div className="mt-6">
            <p className="text-sm text-muted-foreground mb-3 text-center">Quick Login (Demo):</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("admin@shreeanna.com")}
              >
                Admin
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("buyer@shreeanna.com")}
              >
                Buyer
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("fpo@shreeanna.com")}
              >
                FPO
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickLogin("farmer@shreeanna.com")}
              >
                Farmer
              </Button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Button variant="link" onClick={() => navigate("/")}>
              ← Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
