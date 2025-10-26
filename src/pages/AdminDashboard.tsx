import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { kpiData, priceTrendData, gradeDistribution, fpoProduction, ordersOverTime } from "@/lib/dummyData";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, DollarSign, Package, Clock, CheckCircle } from "lucide-react";

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))'];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState("6months");
  const [selectedMillet, setSelectedMillet] = useState("all");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("shreeAnnaUser") || "{}");
    if (!user.email) {
      navigate("/login");
    }
  }, [navigate]);

  const kpiCards = [
    { title: "Total Transactions", value: kpiData.totalTransactions, icon: Package, color: "text-primary" },
    { title: "Avg Price Uplift", value: `+${kpiData.avgPriceUplift}%`, icon: TrendingUp, color: "text-success" },
    { title: "Avg Time to Payment", value: `${kpiData.avgTimeToPayment} days`, icon: Clock, color: "text-warning" },
    { title: "Traceable Batches", value: `${kpiData.traceableBatches}%`, icon: CheckCircle, color: "text-success" },
    { title: "Active Farmers", value: kpiData.activeFarmers, icon: Users, color: "text-primary" },
    { title: "Total Revenue", value: `₹${(kpiData.totalRevenue / 100000).toFixed(1)}L`, icon: DollarSign, color: "text-accent" }
  ];

  return (
    <DashboardLayout title="Admin Dashboard" role="admin">
      <div className="space-y-6 animate-fade-in">
        {/* Filters */}
        <div className="flex gap-3 flex-wrap items-center">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 rounded-md border-2 border-primary bg-background text-foreground font-semibold cursor-pointer transition-all"
            style={{
              boxShadow: '0 0 0 3px rgba(46, 125, 50, 0.2), 0 0 15px rgba(46, 125, 50, 0.3)'
            }}
          >
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
          
          <select 
            value={selectedMillet} 
            onChange={(e) => setSelectedMillet(e.target.value)}
            className="px-4 py-2 rounded-md border-2 border-primary bg-background text-foreground font-semibold cursor-pointer transition-all"
            style={{
              boxShadow: '0 0 0 3px rgba(46, 125, 50, 0.2), 0 0 15px rgba(46, 125, 50, 0.3)'
            }}
          >
            <option value="all">All Millets</option>
            <option value="foxtail">Foxtail Millet</option>
            <option value="pearl">Pearl Millet</option>
            <option value="finger">Finger Millet</option>
          </select>

          <Button 
            variant="outline" 
            onClick={() => window.print()}
            className="border-2 border-primary bg-background hover:bg-primary/5 font-semibold transition-all"
            style={{
              boxShadow: '0 0 0 3px rgba(46, 125, 50, 0.2), 0 0 15px rgba(46, 125, 50, 0.3)'
            }}
          >
            Download Report
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpiCards.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card key={index} className="border-border hover-lift animate-bounce-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-6 w-6 ${kpi.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{kpi.title}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Price Trend */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Price Trend (Last 6 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={priceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    name="Price (₹/kg)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Orders Over Time */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Orders Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ordersOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="orders" fill="hsl(var(--primary))" name="Total Orders" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Grade Distribution */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Grade Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gradeDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.grade}: ${((entry.count / gradeDistribution.reduce((sum, item) => sum + item.count, 0)) * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* FPO Production Comparison */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">FPO Production Comparison (kg)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={fpoProduction}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="fpo" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="production" fill="hsl(var(--accent))" name="Production (kg)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
