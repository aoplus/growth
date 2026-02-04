import { GraduationCap, Lightbulb, Users } from "lucide-react";

export function WhyUs() {
  const reasons = [
    {
      number: "01",
      icon: <GraduationCap className="w-8 h-8 text-primary" />,
      headline: "Proven Expertise",
      text: "Led by Om Prakash Singh (16+ years managing 20,000+ servers at Nomura). We've built infrastructure for global giants—we know what works for you."
    },
    {
      number: "02",
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      headline: "MSME-First Approach",
      text: "We don't treat you like a small client. Fixed pricing, clear timelines, and straightforward communication. We speak your language."
    },
    {
      number: "03",
      icon: <Users className="w-8 h-8 text-primary" />,
      headline: "We Don't Disappear",
      text: "Many consultants vanish after launch. We provide 1-3 months included support, plus optional monthly help so you're never stuck."
    }
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Why MSMEs Trust AO+ Growth</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white p-10 rounded-3xl shadow-sm border border-border group hover:border-primary transition-all duration-300">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 rounded-2xl bg-primary/5 group-hover:bg-primary/10 transition-colors">
                  {reason.icon}
                </div>
                <span className="text-5xl font-black text-muted/30 group-hover:text-primary/10 transition-colors">
                  {reason.number}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{reason.headline}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{reason.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 rounded-3xl bg-white border border-border shadow-sm max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6">Real MSMEs. Real Results.</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div>
              <div className="text-4xl font-black text-primary mb-2">Pilot phase</div>
              <div className="text-sm font-medium text-muted-foreground">Launching Q1 2026</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">100%</div>
              <div className="text-sm font-medium text-muted-foreground">Fixed Price Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">8 Weeks</div>
              <div className="text-sm font-medium text-muted-foreground">Standard Implementation</div>
            </div>
          </div>
          <div className="mt-10 p-6 bg-muted/30 rounded-2xl italic text-muted-foreground">
            "Case studies from our first MSME pilot customers will be published soon. Join our early adopter program for exclusive discounts."
          </div>
        </div>
      </div>
    </section>
  );
}