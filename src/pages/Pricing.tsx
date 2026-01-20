import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import Logo from "@/components/Logo";
import { ArrowLeft, Check, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Pricing = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleUpgrade = (plan: string) => {
    toast({
      title: "Upgrade Initiated",
      description: `You're upgrading to ${plan}. Redirecting to payment...`,
    });
    // In production, this would redirect to payment gateway
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "Up to 20 invoices per month",
        "Basic expense tracking",
        "5 employees max",
        "Email support",
        "Basic analytics",
      ],
      cta: "Current Plan",
      current: true,
    },
    {
      name: "Premium",
      price: "$29",
      period: "per month",
      description: "For growing businesses",
      features: [
        "Unlimited invoices",
        "Advanced expense management",
        "Unlimited employees",
        "Priority support",
        "Advanced analytics & reports",
        "Custom branding",
        "WhatsApp integration",
        "Multi-user access",
        "Automated reminders",
        "Export to Excel/PDF",
      ],
      cta: "Upgrade Now",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "per month",
      description: "For established businesses",
      features: [
        "Everything in Premium",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced security features",
        "API access",
        "Custom workflows",
        "On-premise deployment option",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo />
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 pt-16 pb-12 text-center">
        <div className="inline-block px-4 py-2 bg-primary-light rounded-full mb-4">
          <span className="text-sm font-semibold text-primary">Simple, Transparent Pricing</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Choose the Perfect Plan for Your Business
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Start free and upgrade as you grow. All plans include our core features.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative ${
                plan.popular
                  ? "border-primary border-2 shadow-glow"
                  : plan.current
                  ? "border-muted"
                  : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Zap className="h-4 w-4" />
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">/ {plan.period}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.current ? "outline" : plan.popular ? "default" : "outline"}
                disabled={plan.current}
                onClick={() => handleUpgrade(plan.name)}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ or Additional Info */}
      <section className="container mx-auto px-4 pb-16">
        <Card className="p-8 max-w-4xl mx-auto bg-secondary">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-secondary-foreground mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-secondary-foreground/80 mb-6">
              Our Enterprise plan can be tailored to your specific business needs. Contact our sales
              team for a personalized quote.
            </p>
            <Button size="lg" variant="default">
              Contact Sales Team
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
};

export default Pricing;
