import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import Logo from "@/components/Logo";
import {
  FileText,
  Receipt,
  Users,
  BarChart3,
  FileCheck,
  CreditCard,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: FileText,
      title: "Smart Invoicing",
      description: "Create and send professional invoices instantly via WhatsApp or email",
    },
    {
      icon: Receipt,
      title: "Expense Tracking",
      description: "Monitor all business expenses with categorized insights",
    },
    {
      icon: FileCheck,
      title: "Quick Quotations",
      description: "Generate quotes and convert them to invoices with one click",
    },
    {
      icon: Users,
      title: "Payroll Management",
      description: "Automate employee payslips with tax calculations",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Real-time insights on revenue, expenses, and profit margins",
    },
    {
      icon: CreditCard,
      title: "Financial Reports",
      description: "Comprehensive reports to track your business health",
    },
  ];

  const benefits = [
    "Professional invoices in seconds",
    "Automated expense categorization",
    "WhatsApp integration for instant delivery",
    "Real-time financial analytics",
    "Employee payroll automation",
    "Multi-currency support",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo />
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              Sign In
            </Button>
            <Button onClick={() => navigate("/auth")}>
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-block px-4 py-2 bg-primary-light rounded-full mb-4">
            <span className="text-sm font-semibold text-primary">
              All-in-One Business Management
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
            Manage Your Business
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Like a Pro
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            TendaBiz helps SMEs streamline invoicing, expenses, payroll, and analytics—all in one
            powerful platform. Save time, reduce errors, and grow faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button size="lg" className="text-lg px-8" onClick={() => navigate("/auth")}>
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Run Your Business
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed specifically for small and medium enterprises
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-shadow duration-300 border-border"
            >
              <div className="bg-primary-light rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground mb-6">
                Why Choose TendaBiz?
              </h2>
              <p className="text-secondary-foreground/80 text-lg mb-8">
                Built for entrepreneurs who want to focus on growth, not paperwork. Our platform
                automates the boring stuff so you can focus on what matters.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-secondary-foreground text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card className="p-8 shadow-lg">
              <div className="space-y-6">
                <div>
                  <p className="text-4xl font-bold text-foreground">30 Days</p>
                  <p className="text-muted-foreground">Free trial, no credit card required</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-foreground">10,000+</p>
                  <p className="text-muted-foreground">Invoices processed monthly</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-foreground">98%</p>
                  <p className="text-muted-foreground">Customer satisfaction rate</p>
                </div>
                <Button className="w-full" size="lg" onClick={() => navigate("/auth")}>
                  Get Started Now
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto p-12 text-center bg-gradient-primary border-0">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of SMEs using TendaBiz to save time and grow their business
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-lg px-8"
            onClick={() => navigate("/auth")}
          >
            Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <Logo className="justify-center mb-4" />
          <p className="text-sm">© 2025 TendaBiz by Tenda Labs. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
