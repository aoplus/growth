import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProblemSection } from "@/components/problem-section";
import { SolutionSection } from "@/components/solution-section";
import { ERPNextInfo } from "@/components/erpnext-info";
import { Pricing } from "@/components/pricing";
import { Timeline } from "@/components/timeline";
import { WhyUs } from "@/components/why-us";
import { AddOns } from "@/components/add-ons";
import { FAQ } from "@/components/faq";
import { CTAForm } from "@/components/cta-form";
import { Footer } from "@/components/footer";
import { ERPSuggestionTool } from "@/components/erp-assessment";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ProblemSection />
        <SolutionSection />
        
        <section id="assessment" className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">MSME Needs Assessment</h2>
              <p className="text-lg text-muted-foreground">Not sure where to start? Let our AI-powered tool recommend the best ERPNext modules for your business.</p>
            </div>
            <ERPSuggestionTool />
          </div>
        </section>

        <ERPNextInfo />
        <Pricing />
        <Timeline />
        <WhyUs />
        <AddOns />
        <FAQ />
        <CTAForm />
      </main>
      <Footer />
    </div>
  );
}