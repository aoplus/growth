import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export function ERPNextInfo() {
  const modules = [
    { title: "Inventory", desc: "Track stock, reorder levels, auto POs" },
    { title: "Sales", desc: "Quotes, orders, invoices in minutes" },
    { title: "Accounting", desc: "GST-ready, P&L, automatic books" },
    { title: "Manufacturing", desc: "BOMs, work orders, scheduling" },
    { title: "HR & Payroll", desc: "Attendance, leave, salary slips" },
    { title: "Projects", desc: "Tasks, milestones, timesheets" },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-3xl" />
            <Image 
              src="https://picsum.photos/seed/erp-modules/800/800" 
              alt="ERPNext Modules Diagram" 
              width={800} 
              height={800}
              className="relative rounded-3xl shadow-lg border border-border"
              data-ai-hint="business architecture"
            />
          </div>
          
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">What is ERPNext?</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              ERPNext is the world's #1 open-source ERP system. Think of it as one central system where you manage your entire business real-time, accessible from your phone or laptop.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {modules.map((module) => (
                <div key={module.title} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground">{module.title}</h4>
                    <p className="text-sm text-muted-foreground">{module.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button asChild variant="outline" size="lg" className="rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all">
                <Link href="https://erpnext.com/demo" target="_blank">See ERPNext Demo →</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}