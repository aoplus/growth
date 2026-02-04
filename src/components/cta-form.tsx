"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function CTAForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Consultation Booked!",
        description: "We'll call you within 24 hours to discuss your ERP journey.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80 z-0" />
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/bg-pattern/1000/1000')] opacity-5 mix-blend-overlay z-0" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">Ready to Move from Excel to ERP?</h2>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Book a free 30-minute consultation. No sales pitch—we'll genuinely assess if ERP is right for you and recommend the best package.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 text-xl font-medium">
                <span className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">✉️</span>
                <span>growth@aoplus.in</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl font-bold mb-8 text-foreground text-center">Get Your Free Consultation</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Your Name</label>
                  <Input required placeholder="E.g., Rajesh Kumar" className="rounded-xl h-12 bg-muted/30 border-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Company Name</label>
                  <Input required placeholder="E.g., Kumar Manufacturing" className="rounded-xl h-12 bg-muted/30 border-none" />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold">Annual Revenue</label>
                  <Select required>
                    <SelectTrigger className="rounded-xl h-12 bg-muted/30 border-none">
                      <SelectValue placeholder="Select Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under50l">Under ₹50L</SelectItem>
                      <SelectItem value="50l-1cr">₹50L - ₹1Cr</SelectItem>
                      <SelectItem value="1-2cr">₹1 - ₹2Cr</SelectItem>
                      <SelectItem value="2-5cr">₹2 - ₹5Cr</SelectItem>
                      <SelectItem value="5-10cr">₹5 - ₹10Cr</SelectItem>
                      <SelectItem value="over10cr">₹10Cr+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Phone Number</label>
                  <Input required type="tel" placeholder="10-digit mobile" className="rounded-xl h-12 bg-muted/30 border-none" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold">Biggest Challenge</label>
                <Textarea 
                  required 
                  placeholder="E.g., Excel errors, can't track inventory, manual invoicing takes too long" 
                  className="rounded-xl min-h-[100px] bg-muted/30 border-none" 
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 h-14 rounded-xl text-lg font-bold shadow-xl shadow-primary/20 transition-all"
              >
                {isSubmitting ? "Booking..." : "Book Free Consultation"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}