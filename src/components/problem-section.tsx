import { BarChart3, Package, FileText, TrendingUp } from "lucide-react";

export function ProblemSection() {
  const problems = [
    {
      icon: <BarChart3 className="w-8 h-8 text-primary" />,
      headline: "Excel Chaos",
      text: "Ten different versions of the same file. Formulas breaking when someone edits. No idea which is the latest. Sound familiar?"
    },
    {
      icon: <Package className="w-8 h-8 text-primary" />,
      headline: "Inventory Nightmares",
      text: "Stockouts when customers want to buy. Overstocking products that don't sell. Can't track what's in which warehouse."
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      headline: "Manual Invoicing",
      text: "Spending 4-5 hours every week creating invoices in Excel, copying data from orders, chasing payments manually."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      headline: "Can't Scale",
      text: "You hired 5 new people to handle growth. Instead of getting organized, chaos increased 10x. More WhatsApp groups, more confusion."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Is Your Business Running on Excel and WhatsApp?</h2>
          <p className="text-lg text-muted-foreground">You're not alone. 80% of Indian MSMEs struggle with these exact challenges every single day.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div key={index} className="p-8 rounded-2xl bg-muted/30 border border-transparent hover:border-primary/20 hover:bg-muted/50 transition-all duration-300 group">
              <div className="mb-6 p-4 rounded-xl bg-white w-fit shadow-sm group-hover:shadow-md transition-shadow">
                {problem.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{problem.headline}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.text}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-block p-6 rounded-2xl bg-primary/5 border border-primary/10">
            <p className="text-lg font-medium text-foreground italic">
              "We get it. You started small, Excel worked fine. But now you're growing, and manual processes are holding you back. There's a better way."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}