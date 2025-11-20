import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Eye, Lock, CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function InventoryPreview() {
  const [, setLocation] = useLocation();
  const [showFormModal, setShowFormModal] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
  });

  const submitAnalysis = trpc.analysis.submit.useMutation({
    onSuccess: () => {
      // Store access in localStorage with 24-hour expiry
      const expiry = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 hours
      localStorage.setItem('inventory_access', JSON.stringify({
        granted: true,
        expiry,
        timestamp: new Date().toISOString()
      }));
      
      setHasAccess(true);
      setShowFormModal(false);
      toast.success("Access granted! Redirecting to inventory...");
      
      // Redirect to inventory page
      setTimeout(() => {
        setLocation("/inventory");
      }, 1000);
    },
    onError: (error) => {
      toast.error(`Failed to submit: ${error.message}`);
    },
  });

  // Check localStorage on mount
  useEffect(() => {
    const checkAccess = () => {
      const accessData = localStorage.getItem('inventory_access');
      if (accessData) {
        try {
          const { granted, expiry } = JSON.parse(accessData);
          const now = new Date().getTime();
          
          if (granted && expiry > now) {
            setHasAccess(true);
          } else {
            localStorage.removeItem('inventory_access');
          }
        } catch (error) {
          localStorage.removeItem('inventory_access');
        }
      }
    };
    
    checkAccess();
  }, []);

  const handleViewInventory = () => {
    if (hasAccess) {
      // Redirect directly if already has access
      setLocation("/inventory");
    } else {
      // Show form modal
      setShowFormModal(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAnalysis.mutate(formData);
  };

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-gray-50 via-purple-50/30 to-pink-50/30 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border-2 border-primary/20 mb-6">
              <Lock className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-gray-700">
                {hasAccess ? "Access Granted" : "Exclusive Access Required"}
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Browse Our Premium
              </span>
              <br />
              Corporation Inventory
            </h2>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              View our exclusive selection of aged shelf corporations ready for immediate purchase.
              {!hasAccess && " Submit your information to unlock instant access."}
            </p>

            {/* Preview Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { count: "20+", label: "Available Corps", icon: "🏢" },
                { count: "7", label: "US States", icon: "📍" },
                { count: "3-8", label: "Years Aged", icon: "⏳" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/60 backdrop-blur-sm border-2 border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all"
                >
                  <div className="text-4xl mb-3">{stat.icon}</div>
                  <div className="text-3xl font-black bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.count}
                  </div>
                  <div className="text-sm font-semibold text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-primary via-purple-600 to-pink-600 hover:shadow-2xl hover:scale-105 transition-all"
              onClick={handleViewInventory}
            >
              {hasAccess ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  View Full Inventory
                </>
              ) : (
                <>
                  <Eye className="w-5 h-5 mr-2" />
                  Unlock Inventory Access
                </>
              )}
            </Button>

            {hasAccess && (
              <p className="text-sm text-gray-500 mt-4">
                Your access expires in 24 hours from first submission
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Form Modal */}
      <Dialog open={showFormModal} onOpenChange={setShowFormModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Unlock Inventory Access
            </DialogTitle>
            <DialogDescription>
              Submit your information to view our exclusive corporation inventory.
              Access valid for 24 hours.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
              />
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <Label htmlFor="businessType">Business Type</Label>
              <Input
                id="businessType"
                value={formData.businessType}
                onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                placeholder="E-commerce, Consulting, etc."
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-purple-600"
              disabled={submitAnalysis.isPending}
            >
              {submitAnalysis.isPending ? "Submitting..." : "Get Instant Access"}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              By submitting, you agree to receive information about our services.
              Access expires after 24 hours.
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
