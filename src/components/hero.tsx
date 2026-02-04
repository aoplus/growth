import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
              Enterprise ERP. MSME Pricing.
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              Enterprise ERP Solutions.<br />
              <span className="text-primary">At MSME-Friendly Prices.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Go from Excel chaos to organized ERP in 8 weeks. ERPNext implementation for ₹1-3 Lakhs (not the ₹10-50 Lakhs big consultants charge). Built specifically for ₹50L-₹10Cr Indian businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg font-semibold shadow-lg shadow-primary/20">
                <Link href="#contact">Book Free Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg font-semibold border-2">
                <Link href="#pricing">See Our Packages</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground italic">
              * Trusted by growing Indian MSMEs across manufacturing and trading.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
            
            <div className="relative bg-white rounded-2xl shadow-2xl p-2 border border-border overflow-hidden">
               <Image 
                src="https://picsum.photos/seed/erp-dash/800/600" 
                alt="ERPNext Dashboard" 
                width={800} 
                height={600}
                className="rounded-xl"
                data-ai-hint="dashboard business"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-xl border border-primary/20 max-w-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div className="font-bold text-foreground">Excel Chaos Fixed</div>
                </div>
                <p className="text-sm text-muted-foreground">All your stock, sales, and accounts in one real-time dashboard. No more manual entry.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}