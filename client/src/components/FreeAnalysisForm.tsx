import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/lib/trpc";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

interface FreeAnalysisFormProps {
  onSubmitSuccess?: () => void;
}

export default function FreeAnalysisForm({ onSubmitSuccess }: FreeAnalysisFormProps = {}) {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsappSameAsPhone: true,
    whatsapp: "",
    consentAccepted: false,
  });

  const submitAnalysis = trpc.analysis.submit.useMutation({
    onSuccess: () => {
      toast.success("Thank you! Redirecting to our inventory...");
      
      // Store session in localStorage (24-hour expiry)
      const expiryTime = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 hours
      localStorage.setItem('inventory_access', JSON.stringify({
        granted: true,
        expiry: expiryTime,
        email: formData.email,
      }));
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        whatsappSameAsPhone: true,
        whatsapp: "",
        consentAccepted: false,
      });
      
      // Redirect to inventory page after short delay
      setTimeout(() => {
        setLocation('/inventory');
      }, 1500);
      
      // Call the callback if provided
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    },
    onError: (error) => {
      toast.error(`Failed to submit request: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consentAccepted) {
      toast.error("Please accept the terms and consent to continue");
      return;
    }

    submitAnalysis.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      businessType: undefined,
    });
  };

  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"></div>
      
      {/* Decorative blur elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>

      <div className="container relative z-10">
        {/* Heading Section */}
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Get Your{" "}
            <span className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Free Corporate Credit Analysis
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed font-medium">
            Discover how much funding you qualify for with an aged corporation. 
            <br className="hidden md:block" />
            No obligation, no cost—just expert insights tailored to your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Why Request a Free Analysis?</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">No-Obligation Consultation</p>
                    <p className="text-gray-600">Get expert advice without any commitment or pressure</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Personalized Funding Strategy</p>
                    <p className="text-gray-600">Receive a customized plan based on your specific needs</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Fast Response Time</p>
                    <p className="text-gray-600">Get your analysis within 24 hours or less</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-7 bg-white/70 backdrop-blur-sm rounded-2xl border-2 border-gray-200 shadow-lg">
              <div className="flex items-start gap-3 mb-3">
                <svg className="w-6 h-6 text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <div>
                  <p className="text-gray-700 italic leading-relaxed">
                    "The free analysis helped me understand exactly what I needed. Within 48 hours, 
                    I had access to $250,000 in business credit!"
                  </p>
                  <p className="mt-3 font-bold text-gray-900">— Michael R., Business Owner</p>
                </div>
              </div>
            </div>

            {/* Trust Badges Below Review */}
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-200 shadow-md hover:shadow-lg hover:scale-105 hover:bg-white/90 hover:border-[oklch(0.75_0.20_160)] transition-all duration-300 cursor-pointer">
                <svg className="h-5 w-5 text-[oklch(0.75_0.20_160)] transition-transform duration-300 group-hover:rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-xs font-semibold text-gray-700">Expert Analysis in 24 Hours</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-200 shadow-md hover:shadow-lg hover:scale-105 hover:bg-white/90 hover:border-[oklch(0.75_0.20_160)] transition-all duration-300 cursor-pointer">
                <svg className="h-5 w-5 text-[oklch(0.75_0.20_160)] transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs font-semibold text-gray-700">No Obligation</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-200 shadow-md hover:shadow-lg hover:scale-105 hover:bg-white/90 hover:border-[oklch(0.75_0.20_160)] transition-all duration-300 cursor-pointer">
                <svg className="h-5 w-5 text-[oklch(0.75_0.20_160)] transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-xs font-semibold text-gray-700">Confidential & Secure</span>
              </div>
            </div>
          </div>

          {/* Right Column - 3D Form */}
          <div className="relative">
            {/* 3D Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-purple-500/30 rounded-3xl blur-2xl opacity-40 transform rotate-3"></div>
            
            {/* Form Container with 3D Effect */}
            <div className="relative bg-white border-2 border-gray-200 rounded-3xl p-8 md:p-10 shadow-2xl transform hover:scale-[1.01] transition-transform duration-300">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-bold">Full Name *</Label>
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
                  <Label htmlFor="email" className="text-sm font-bold">Email Address *</Label>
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
                  <Label htmlFor="phone" className="text-sm font-bold">Phone Number *</Label>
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
                  <Label className="text-sm font-bold">WhatsApp Number</Label>
                  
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
                <div className="space-y-4 pt-4 border-t-2 border-gray-200">
                  <h3 className="font-bold text-sm">eSignature & Consent to Communications</h3>
                  
                  <div className="text-xs text-gray-600 leading-relaxed space-y-2 max-h-48 overflow-y-auto p-4 bg-gray-50 rounded-xl border border-gray-200">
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
                  className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold uppercase text-sm tracking-wide py-7 rounded-xl group shadow-xl hover:shadow-2xl transition-all"
                >
                  Get My Free Analysis Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-xs text-center text-gray-500">
                  🔒 Your information is 100% secure and will never be shared
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
