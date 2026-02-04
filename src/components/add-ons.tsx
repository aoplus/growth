import { Cloud, Bot, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function AddOns() {
  const services = [
    {
      icon: <Cloud className="w-8 h-8 text-secondary" />,
      title: "Cloud Migration",
      price: "₹75k - ₹2.5L",
      desc: "Move email, files, and apps to AWS/Azure. Secure and accessible from anywhere."
    },
    {
      icon: <Bot className="w-8 h-8 text-secondary" />,
      title: "Process Automation",
      price: "₹50k - ₹1.5L",
      desc: "Automate repetitive tasks like invoice generation. Save 10-20 hours every week."
    },
    {
      icon: <RefreshCw className="w-8 h-8 text-secondary" />,
      title: "Tally Migration",
      price: "₹25k - ₹75k",
      desc: "We move your chart of accounts and historical data (1-3 years) to ERPNext smoothly."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Additional Services</h2>
          <p className="text-xl text-muted-foreground">Power up your digital infrastructure</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col bg-muted/30 p-8 rounded-3xl border border-transparent hover:border-secondary/20 transition-all">
              <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <div className="text-secondary font-bold mb-4">{service.price}</div>
              <p className="text-muted-foreground mb-8 flex-grow">{service.desc}</p>
              <Button asChild variant="link" className="text-secondary p-0 h-auto font-bold justify-start group">
                <Link href="#contact">Learn More <span className="group-hover:translate-x-1 transition-transform ml-1">→</span></Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-muted-foreground text-sm">
          Looking for Digital Marketing? Check out our sister brand: <Link href="https://digiads.click" className="text-primary font-bold hover:underline">DigiAds.click →</Link>
        </div>
      </div>
    </section>
  );
}