import { IndianRupee, Zap, Target } from "lucide-react";

export function SolutionSection() {
  const benefits = [
    {
      icon: <IndianRupee className="w-10 h-10 text-secondary" />,
      headline: "Affordable",
      paragraph: "₹1-3 Lakhs for complete implementation (not ₹10-50 Lakhs big consultants charge). No annual license fees—ERPNext is open-source. Just hosting costs (₹1-5K/month)."
    },
    {
      icon: <Zap className="w-10 h-10 text-secondary" />,
      headline: "Fast",
      paragraph: "Go live in 6-8 weeks (not 6-12 months). We don't just consult—we implement, migrate your data, train your team, and support you after launch."
    },
    {
      icon: <Target className="w-10 h-10 text-secondary" />,
      headline: "Simple",
      paragraph: "Built for MSMEs, not Fortune 500 companies. You don't need an IT team. We handle the technical stuff, train your staff, and provide ongoing support."
    }
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">One System. Complete Business Control.</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            AO+ Growth implements ERPNext—a powerful, open-source ERP used by 5,000+ companies worldwide. It handles accounting, inventory, sales, purchases, manufacturing, HR—everything in one place. No more juggling between Excel, Tally, WhatsApp, and emails.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-10 rounded-3xl shadow-sm border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="mb-8 p-5 rounded-2xl bg-secondary/10 w-fit">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{benefit.headline}</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">{benefit.paragraph}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}