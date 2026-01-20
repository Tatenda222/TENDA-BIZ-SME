import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, Users, FileText, Receipt } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Analytics = () => {
  const monthlyData = [
    { month: "Jan", revenue: 45000, expenses: 28000, profit: 17000 },
    { month: "Feb", revenue: 52000, expenses: 32000, profit: 20000 },
    { month: "Mar", revenue: 48000, expenses: 29000, profit: 19000 },
    { month: "Apr", revenue: 61000, expenses: 35000, profit: 26000 },
    { month: "May", revenue: 55000, expenses: 31000, profit: 24000 },
    { month: "Jun", revenue: 67000, expenses: 38000, profit: 29000 },
  ];

  const categoryData = [
    { name: "Utilities", value: 12000, color: "#f97316" },
    { name: "Marketing", value: 18000, color: "#0f172a" },
    { name: "Software", value: 8500, color: "#64748b" },
    { name: "Supplies", value: 6200, color: "#94a3b8" },
    { name: "Other", value: 5300, color: "#cbd5e1" },
  ];

  const topClients = [
    { name: "Acme Corp", revenue: "$45,200", invoices: 28 },
    { name: "TechStart Ltd", revenue: "$38,450", invoices: 22 },
    { name: "BuildIt Inc", revenue: "$32,900", invoices: 19 },
    { name: "Design Co", revenue: "$28,100", invoices: 15 },
    { name: "Marketing Plus", revenue: "$24,750", invoices: 12 },
  ];

  const kpis = [
    {
      icon: DollarSign,
      label: "Total Revenue",
      value: "$328,000",
      change: "+18.2%",
      positive: true,
    },
    {
      icon: Receipt,
      label: "Total Expenses",
      value: "$193,000",
      change: "+5.4%",
      positive: false,
    },
    {
      icon: TrendingUp,
      label: "Net Profit",
      value: "$135,000",
      change: "+32.8%",
      positive: true,
    },
    {
      icon: FileText,
      label: "Avg Invoice Value",
      value: "$3,245",
      change: "+12.1%",
      positive: true,
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Comprehensive insights into your business performance</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map((kpi, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-primary-light rounded-lg p-3">
                  <kpi.icon className="h-6 w-6 text-primary" />
                </div>
                <div className={`flex items-center text-sm font-medium ${kpi.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {kpi.positive ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
                  {kpi.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{kpi.label}</p>
            </Card>
          ))}
        </div>

        {/* Revenue vs Expenses Chart */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Revenue, Expenses & Profit Trends</h2>
            <p className="text-sm text-muted-foreground mt-1">6-month comparison</p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" name="Revenue" />
              <Bar dataKey="expenses" fill="hsl(var(--destructive))" name="Expenses" />
              <Bar dataKey="profit" fill="#10b981" name="Profit" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Expense Categories */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground">Expense Breakdown</h2>
              <p className="text-sm text-muted-foreground mt-1">By category</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Top Clients */}
          <Card className="p-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground">Top Clients</h2>
              <p className="text-sm text-muted-foreground mt-1">By total revenue</p>
            </div>
            <div className="space-y-4">
              {topClients.map((client, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-light rounded-full w-10 h-10 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.invoices} invoices</p>
                    </div>
                  </div>
                  <p className="font-bold text-foreground">{client.revenue}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
