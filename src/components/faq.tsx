import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "What is ERPNext? Is it reliable?",
      a: "ERPNext is the world's #1 open-source ERP, used by 5,000+ companies globally. It's stable, mature, and actively developed. There are no license fees—you only pay for hosting and implementation."
    },
    {
      q: "Why ERPNext instead of Tally or Zoho?",
      a: "Tally is great for accounting but limited for inventory/manufacturing. Zoho is SaaS with recurring monthly per-user fees. ERPNext gives you full enterprise capabilities with zero recurring license costs—just ₹1-5K/month for hosting."
    },
    {
      q: "Can you customize it for our business?",
      a: "Yes! We include custom fields and reports in Growth/Scale packages. If you need complex bespoke modules, we can develop those as well."
    },
    {
      q: "What happens after go-live?",
      a: "You get 1-3 months included support. After that, you can manage it yourself or subscribe to our support retainer (₹9,999-₹29,999/month) for ongoing help."
    },
    {
      q: "How long does it really take?",
      a: "Starter: 6 weeks. Growth: 8 weeks. Scale: 10-12 weeks. This assumes you provide necessary data and access on time. We stick to our timelines."
    },
    {
      q: "Do you charge annual license fees?",
      a: "No. ERPNext is free (open-source). You only pay our one-time implementation fee and small monthly hosting costs."
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-2xl px-6 border-none shadow-sm overflow-hidden">
              <AccordionTrigger className="text-lg font-bold text-left hover:no-underline py-6">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-lg leading-relaxed pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}