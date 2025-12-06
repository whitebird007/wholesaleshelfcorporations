import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import type { Corporation } from "@/data/inventory";

interface ReservationModalProps {
  corporation: Corporation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ReservationModal({ corporation, open, onOpenChange }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    consent: false,
  });

  const createReservation = trpc.reservations.create.useMutation({
    onSuccess: () => {
      toast.success(`Reservation request submitted for ${corporation?.name}! Check your email for confirmation.`);
      setFormData({
        name: "",
        email: "",
        phone: "",
        consent: false,
      });
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(`Failed to submit reservation: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast.error("Please accept the terms and consent to continue");
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!corporation) return;

    createReservation.mutate({
      corporationId: corporation.id,
      corporationName: corporation.name,
      state: corporation.state,
      age: corporation.age,
      fundingCapacity: corporation.fundingCapacity,
      price: corporation.price,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (!corporation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Reserve Corporation
          </DialogTitle>
          <DialogDescription>
            Complete the form below to reserve this aged shelf corporation. Our team will contact you to finalize the purchase.
          </DialogDescription>
        </DialogHeader>

        {/* Corporation Details */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-gray-200 space-y-3">
          <h3 className="font-bold text-lg text-gray-900">{corporation.name}</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">State:</span>
              <span className="ml-2 font-semibold text-gray-900">{corporation.state}</span>
            </div>
            <div>
              <span className="text-gray-600">Age:</span>
              <span className="ml-2 font-semibold text-gray-900">{corporation.age} years</span>
            </div>
            <div>
              <span className="text-gray-600">Date Filed:</span>
              <span className="ml-2 font-semibold text-gray-900">{corporation.dateFiled}</span>
            </div>
            <div>
              <span className="text-gray-600">Funding Capacity:</span>
              <span className="ml-2 font-semibold text-[oklch(0.75_0.20_160)]">{formatCurrency(corporation.fundingCapacity)}</span>
            </div>
          </div>
          <div className="pt-3 border-t-2 border-gray-300">
            <span className="text-gray-600">Price:</span>
            <span className="ml-2 text-2xl font-bold text-gray-900">{formatCurrency(corporation.price)}</span>
          </div>
        </div>

        {/* Reservation Form */}
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="res-name" className="text-sm font-bold">Full Name *</Label>
            <Input
              id="res-name"
              type="text"
              placeholder="Your full name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="res-email" className="text-sm font-bold">Email Address *</Label>
            <Input
              id="res-email"
              type="email"
              placeholder="your@email.com"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="res-phone" className="text-sm font-bold">Phone Number *</Label>
            <Input
              id="res-phone"
              type="tel"
              placeholder="+1 (720) 534-2065"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="h-12 rounded-xl border-2 focus:border-primary transition-colors"
            />
          </div>

          {/* Consent */}
          <div className="space-y-4 pt-4 border-t-2 border-gray-200">
            <h3 className="font-bold text-sm">Terms & Consent</h3>
            
            <div className="text-xs text-gray-600 leading-relaxed space-y-2 max-h-24 overflow-y-auto p-4 bg-gray-50 rounded-xl border border-gray-200">
              <p>
                By submitting this reservation request, you confirm your agreement to our Terms of Use and Privacy Policy. 
                You consent to be contacted regarding this reservation and future offerings via phone, SMS, email, and other methods. 
                This reservation is not a binding purchase agreement and is subject to availability and final approval.
              </p>
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="res-consent"
                required
                checked={formData.consent}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, consent: checked as boolean })
                }
                className="mt-1"
              />
              <label
                htmlFor="res-consent"
                className="text-sm font-medium leading-relaxed cursor-pointer"
              >
                Yes, I agree to the Terms and authorize contact as described above. *
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 h-12 rounded-xl border-2"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold uppercase text-sm tracking-wide h-12 rounded-xl shadow-xl hover:shadow-2xl transition-all"
            >
              Submit Reservation
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
