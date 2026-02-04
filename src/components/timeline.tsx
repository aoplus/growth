import { Phone, FileText, Rocket, Settings, CheckCircle } from "lucide-react";

export function Timeline() {
  const steps = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Free Consultation",
      desc: "30-minute call. We understand your business and challenges without sales pressure.",
      time: "Week 0"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Fixed-Price Proposal",
      desc: "Detailed proposal within 48 hours. Clear scope and no hidden costs.",
      time: "Day 2-3"
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Kickoff & Setup",
      desc: "Sign contract, initial payment, and requirement gathering starts.",
      time: "Week 1"
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Implementation",
      desc: "We configure modules, migrate data from Excel/Tally, and test everything.",
      time: "Weeks 2-7"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Training & Go-Live",
      desc: "Train your team, go live with real data, and start support phase.",
      time: "Week 8"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">From Excel to ERP in 5 simple steps</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-muted hidden md:block" />
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                <div className="flex-1 md:text-right w-full">
                  <div className={`md:px-10 ${index % 2 !== 0 ? "md:text-left" : "md:text-right text-center"}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-3">
                      {step.time}
                    </span>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                
                <div className="relative z-10 shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/20 border-4 border-white">
                    {step.icon}
                  </div>
                </div>
                
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}