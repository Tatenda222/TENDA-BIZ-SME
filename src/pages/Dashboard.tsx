import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { FileText, Receipt, DollarSign, TrendingUp, Users, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Dashboard = () => {
  const stats = [
    {
      icon: FileText,
      label: "Total Invoices",
      value: "248",
      change: "+12.5%",
      positive: true,
    },
    {
      icon: Receipt,
      label: "Total Expenses",
      value: "$32,450",
      change: "-8.2%",
      positive: true,
    },
    {
      icon: DollarSign,
      label: "Monthly Revenue",
      value: "$125,600",
      change: "+23.1%",
      positive: true,
    },
    {
      icon: Users,
      label: "Employees",
      value: "42",
      change: "+3",
      positive: true,
    },
  ];

  const chartData = [
    { month: "Jan", revenue: 45000, expenses: 28000 },
    { month: "Feb", revenue: 52000, expenses: 32000 },
    { month: "Mar", revenue: 48000, expenses: 29000 },
    { month: "Apr", revenue: 61000, expenses: 35000 },
    { month: "May", revenue: 55000, expenses: 31000 },
    { month: "Jun", revenue: 67000, expenses: 38000 },
    { month: "Jul", revenue: 72000, expenses: 42000 },
    { month: "Aug", revenue: 68000, expenses: 39000 },
    { month: "Sep", revenue: 78000, expenses: 45000 },
    { month: "Oct", revenue: 85000, expenses: 48000 },
    { month: "Nov", revenue: 92000, expenses: 52000 },
    { month: "Dec", revenue: 98000, expenses: 55000 },
  ];

  const recentInvoices = [
    { id: "INV-001", client: "Acme Corp", amount: "$5,200", status: "Paid", date: "2025-10-20" },
    { id: "INV-002", client: "TechStart Ltd", amount: "$3,450", status: "Pending", date: "2025-10-19" },
    { id: "INV-003", client: "BuildIt Inc", amount: "$8,900", status: "Paid", date: "2025-10-18" },
    { id: "INV-004", client: "Design Co", amount: "$2,100", status: "Overdue", date: "2025-10-15" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your business overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="bg-primary-light rounded-lg p-3">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.positive ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Revenue Chart */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground">Revenue vs Expenses</h2>
            <p className="text-sm text-muted-foreground mt-1">Monthly comparison for the year</p>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="month" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--primary))' }}
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="hsl(var(--destructive))" 
                strokeWidth={2}
                dot={{ fill: 'hsl(var(--destructive))' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Invoices */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Recent Invoices</h2>
              <p className="text-sm text-muted-foreground mt-1">Latest transactions from your clients</p>
            </div>
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div className="space-y-4">
            {recentInvoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{invoice.id}</p>
                  <p className="text-sm text-muted-foreground">{invoice.client}</p>
                </div>
                <div className="flex-1 text-center">
                  <p className="font-medium text-foreground">{invoice.amount}</p>
                </div>
                <div className="flex-1 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      invoice.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : invoice.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {invoice.status}
                  </span>
                </div>
                <div className="flex-1 text-right">
                  <p className="text-sm text-muted-foreground">{invoice.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
