import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

export function Pricing() {
  const packages = [
    {
      name: "Starter",
      badge: "Best for Small MSMEs",
      price: "₹1,49,000",
      revenue: "₹50L-₹2Cr businesses",
      timeline: "6 weeks to go-live",
      features: [
        "Basic modules (Accounts, Sales, Stock)",
        "Up to 10 users",
        "Data migration (500 records)",
        "2 training sessions",
        "1 month post-launch support",
        "Mobile app setup"
      ],
      for: "Ideal for trading or small manufacturing moving from Excel/Tally",
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Growth",
      badge: "⭐ Most Popular",
      price: "₹2,49,000",
      revenue: "₹2-₹6Cr businesses",
      timeline: "8 weeks to go-live",
      features: [
        "Everything in Starter, PLUS:",
        "Advanced (MFG, CRM, HR, Projects)",
        "Up to 25 users",
        "Data migration (2,000 records)",
        "15 custom fields & 5 reports",
        "Payment gateway (Razorpay)",
        "4 training sessions",
        "2 months support"
      ],
      for: "Growing manufacturers needing full ERP suite",
      cta: "Choose Growth",
      highlight: true
    },
    {
      name: "Scale",
      badge: "Best for Established MSMEs",
      price: "₹3,99,000+",
      revenue: "₹6-₹15Cr businesses",
      timeline: "10-12 weeks",
      features: [
        "Everything in Growth, PLUS:",
        "Full suite (all modules)",
        "Unlimited users",
        "Data migration (10,000+ records)",
        "Custom app development",
        "E-commerce integration",
        "On-site visit (1-2 days)",
        "3 months post-launch support"
      ],
      for: "Multi-location or complex manufacturing operations",
      cta: "Contact Us",
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Choose Your Package</h2>
          <p className="text-xl text-muted-foreground">Fixed pricing. Clear deliverables. Predictable timelines.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div 
              key={pkg.name} 
              className={`relative bg-white rounded-3xl p-8 flex flex-col border-2 transition-all duration-300 ${pkg.highlight ? "border-primary shadow-2xl scale-105 z-10" : "border-border shadow-sm hover:border-primary/50"}`}
            >
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-6 w-fit ${pkg.highlight ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                {pkg.badge}
              </div>
              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-extrabold">{pkg.price}</span>
                <span className="text-muted-foreground text-sm font-medium">(One-time)</span>
              </div>
              <div className="space-y-1 mb-8">
                <p className="text-sm font-medium text-foreground">{pkg.revenue}</p>
                <p className="text-sm text-primary font-semibold">{pkg.timeline}</p>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <Check className={`w-5 h-5 shrink-0 ${pkg.highlight ? "text-primary" : "text-secondary"}`} />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground italic mb-6 leading-relaxed h-10">{pkg.for}</p>
                <Button asChild variant={pkg.highlight ? "default" : "outline"} className={`w-full rounded-full h-12 text-lg font-semibold ${pkg.highlight ? "bg-primary shadow-lg shadow-primary/20" : "border-primary text-primary hover:bg-primary/5"}`}>
                  <Link href="#contact">{pkg.cta}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground">
            Not sure which package? <Link href="#contact" className="text-primary font-bold hover:underline">Book a free consultation</Link> and we'll recommend the right fit.
          </p>
        </div>
      </div>
    </section>
  );
}