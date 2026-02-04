"use client";

import { useState } from "react";
import { generateErpSuggestions, type GenerateErpSuggestionsOutput } from "@/ai/flows/generate-erp-suggestions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sparkles, CheckCircle } from "lucide-react";

export function ERPSuggestionTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateErpSuggestionsOutput | null>(null);

  const [formData, setFormData] = useState({
    companyName: "",
    annualRevenue: "",
    biggestChallenge: "",
    industry: ""
  });

  async function handleAssessment(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await generateErpSuggestions(formData);
      setResult(output);
    } catch (error) {
      console.error("Assessment failed:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="shadow-xl border-2 border-primary/10 overflow-hidden bg-white">
      <CardHeader className="bg-primary/5 border-b border-primary/10 py-8">
        <CardTitle className="text-center flex items-center justify-center gap-2 text-2xl">
          <Sparkles className="text-primary w-6 h-6" />
          Get Personalized ERP Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        {!result ? (
          <form onSubmit={handleAssessment} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground">Company Name</label>
                <Input 
                  required 
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  placeholder="E.g., Super Star Garments" 
                  className="rounded-xl h-12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground">Industry</label>
                <Select 
                  required 
                  onValueChange={(val) => setFormData({...formData, industry: val})}
                >
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Select Industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="trading">Trading/Retail</SelectItem>
                    <SelectItem value="services">Professional Services</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground">Annual Revenue</label>
                <Select 
                  required 
                  onValueChange={(val) => setFormData({...formData, annualRevenue: val})}
                >
                  <SelectTrigger className="rounded-xl h-12">
                    <SelectValue placeholder="Select Revenue Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<₹50L">Under ₹50L</SelectItem>
                    <SelectItem value="₹50L-1Cr">₹50L - ₹1Cr</SelectItem>
                    <SelectItem value="₹1-2Cr">₹1 - ₹2Cr</SelectItem>
                    <SelectItem value="₹2-5Cr">₹2 - ₹5Cr</SelectItem>
                    <SelectItem value="₹5-10Cr">₹5 - ₹10Cr</SelectItem>
                    <SelectItem value="₹10Cr+">₹10Cr+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground">Biggest Challenge</label>
                <Input 
                  required 
                  value={formData.biggestChallenge}
                  onChange={(e) => setFormData({...formData, biggestChallenge: e.target.value})}
                  placeholder="E.g., Stock mismatch, slow billing" 
                  className="rounded-xl h-12"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 h-14 rounded-xl text-lg font-bold shadow-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Business Needs...
                </>
              ) : "Generate AI Recommendations"}
            </Button>
          </form>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-6 rounded-2xl bg-secondary/10 border border-secondary/20">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-secondary">
                <CheckCircle className="w-6 h-6" />
                Suggested ERPNext Modules
              </h3>
              <p className="text-lg leading-relaxed text-foreground whitespace-pre-line">
                {result.suggestedModules}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20">
              <h3 className="text-xl font-bold mb-4 text-primary">Strategic Reasoning</h3>
              <p className="text-lg leading-relaxed text-muted-foreground italic">
                {result.reasoning}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="flex-1 bg-primary h-12 rounded-xl text-lg font-bold">
                <a href="#contact">Discuss This Plan</a>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setResult(null)} 
                className="flex-1 border-2 h-12 rounded-xl text-lg"
              >
                Reset Assessment
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}