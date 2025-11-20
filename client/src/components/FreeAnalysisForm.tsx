import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function FreeAnalysisForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsappSameAsPhone: true,
    whatsapp: "",
    consentAccepted: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consentAccepted) {
      toast.error("Please accept the terms and consent to continue");
      return;
    }

    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    toast.success("Thank you! We'll contact you shortly with your free analysis.");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      whatsappSameAsPhone: true,
      whatsapp: "",
      consentAccepted: false,
    });
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm font-bold text-primary uppercase tracking-wide">Free Analysis</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Get Your <span className="text-gradient-primary">Free Corporate Credit Analysis</span>
            </h2>
            
            <p className="text-lg text-muted-foreground">
              Discover how much funding you qualify for with an aged shelf corporation. Our experts will analyze your situation and provide personalized recommendations at no cost.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">No Obligation</h3>
                  <p className="text-sm text-muted-foreground">Free consultation with no pressure to buy</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Expert Guidance</h3>
                  <p className="text-sm text-muted-foreground">20+ years of experience helping businesses</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Fast Response</h3>
                  <p className="text-sm text-muted-foreground">Get your analysis within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - 3D Form */}
          <div className="relative">
            {/* 3D Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl opacity-50 transform rotate-6"></div>
            
            {/* Form Container with 3D Effect */}
            <div className="relative bg-card border-2 border-border rounded-3xl p-8 shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-semibold">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (720) 534-2065"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-semibold">WhatsApp Number</Label>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="whatsapp-same"
                      checked={formData.whatsappSameAsPhone}
                      onCheckedChange={(checked) => 
                        setFormData({ ...formData, whatsappSameAsPhone: checked as boolean, whatsapp: "" })
                      }
                    />
                    <label
                      htmlFor="whatsapp-same"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      Same as phone number
                    </label>
                  </div>

                  {!formData.whatsappSameAsPhone && (
                    <Input
                      id="whatsapp"
                      type="tel"
                      placeholder="WhatsApp number"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
                    />
                  )}
                </div>

                {/* eSignature & Consent */}
                <div className="space-y-4 pt-4 border-t-2 border-border">
                  <h3 className="font-bold text-sm">eSignature & Consent to Communications</h3>
                  
                  <div className="text-xs text-muted-foreground leading-relaxed space-y-2 max-h-48 overflow-y-auto p-4 bg-muted/30 rounded-xl">
                    <p>
                      By submitting this form, you confirm your agreement to our Terms of Use, Privacy Policy, Refund Policy (No Refunds), FTC Disclosures, Legal Terms Acknowledgment, and Dispute Resolution Policy.
                    </p>
                    <p>
                      You authorize us and our affiliates to contact you via phone, SMS, email, and other methods—including AI, autodialers, and prerecorded messages—regarding this and future offerings. Communications may be live, automated, recorded, or AI-assisted.
                    </p>
                    <p>
                      Consent applies across all brands and future interactions. To withdraw consent, contact us at Support@WholesaleShelfCorporations.com or call (720) 534-2065.
                    </p>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="consent"
                      required
                      checked={formData.consentAccepted}
                      onCheckedChange={(checked) => 
                        setFormData({ ...formData, consentAccepted: checked as boolean })
                      }
                      className="mt-1"
                    />
                    <label
                      htmlFor="consent"
                      className="text-sm font-medium leading-relaxed cursor-pointer"
                    >
                      Yes, I agree to the Terms and authorize contact as described above. *
                    </label>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase text-sm tracking-wide py-6 rounded-xl group shadow-lg hover:shadow-xl transition-all"
                >
                  Get My Free Analysis
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
