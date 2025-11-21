import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, CheckCircle, ArrowRight, User } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface StrategyCallBookingProps {
  preSelectedRepId?: number;
  bookingSource?: string;
}

export default function StrategyCallBooking({ preSelectedRepId, bookingSource }: StrategyCallBookingProps = {}) {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    companyName: "",
    appointmentDate: "",
    appointmentTime: "",
    customerNotes: "",
    preferredSalesRepId: preSelectedRepId ? preSelectedRepId.toString() : "",
  });

  // Fetch active sales reps for dropdown
  const { data: salesReps } = trpc.admin.getSalesReps.useQuery();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const bookAppointmentMutation = trpc.customer.bookStrategyCall.useMutation({
    onSuccess: (data) => {
      // Store confirmation data in sessionStorage
      sessionStorage.setItem("appointmentConfirmation", JSON.stringify({
        ...formData,
        appointmentDate: `${formData.appointmentDate}T${formData.appointmentTime}:00`,
        salesRepName: data.salesRepName,
        googleMeetLink: data.googleMeetLink,
      }));
      
      // Redirect to confirmation page
      setLocation(`/confirmation/${data.appointmentId}`);
      toast.success("Strategy call scheduled successfully!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to schedule appointment");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.appointmentDate || !formData.appointmentTime) {
      toast.error("Please select a date and time for your strategy call");
      return;
    }

    // Combine date and time into a single datetime string
    const appointmentDateTime = `${formData.appointmentDate}T${formData.appointmentTime}:00`;

    bookAppointmentMutation.mutate({
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerPhone: formData.customerPhone,
      companyName: formData.companyName || null,
      appointmentDate: appointmentDateTime,
      customerNotes: formData.customerNotes || null,
      preferredSalesRepId: (formData.preferredSalesRepId && formData.preferredSalesRepId !== 'auto') ? parseInt(formData.preferredSalesRepId) : null,
      bookingSource: bookingSource || undefined,
    });
  };

  if (isSubmitted) {
    return (
      <section id="booking" className="py-20 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container max-w-2xl">
          <Card className="p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Strategy Call Scheduled!</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Thank you for scheduling your strategy call. We've sent a confirmation email to{" "}
              <span className="font-semibold text-foreground">{formData.customerEmail}</span>.
            </p>
            <p className="text-muted-foreground mb-8">
              You'll receive an SMS reminder 24 hours before your appointment. We look forward to discussing
              how we can help grow your business!
            </p>
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  customerName: "",
                  customerEmail: "",
                  customerPhone: "",
                  companyName: "",
                  appointmentDate: "",
                  appointmentTime: "",
                  customerNotes: "",
                });
              }}
              variant="outline"
            >
              Schedule Another Call
            </Button>
          </Card>
        </div>
      </section>
    );
  }

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];
  
  // Generate time slots from 9 AM to 5 PM
  const timeSlots = [];
  for (let hour = 9; hour <= 17; hour++) {
    for (let minute of [0, 30]) {
      if (hour === 17 && minute === 30) break; // Don't go past 5:00 PM
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      const displayTime = new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      timeSlots.push({ value: time, label: displayTime });
    }
  }

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-gradient-primary">Schedule Your</span> Strategy Call
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Book a complimentary 30-minute strategy session with our business credit experts.
            We'll discuss your goals and create a customized plan to help you access up to $750K in funding.
          </p>
        </div>

        <Card className="p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="customerName">Full Name *</Label>
                <Input
                  id="customerName"
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="John Smith"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customerEmail">Email Address *</Label>
                <Input
                  id="customerEmail"
                  type="email"
                  required
                  value={formData.customerEmail}
                  onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customerPhone">Phone Number *</Label>
                <Input
                  id="customerPhone"
                  type="tel"
                  required
                  value={formData.customerPhone}
                  onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name (Optional)</Label>
                <Input
                  id="companyName"
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Your Company LLC"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="appointmentDate" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Preferred Date *
                </Label>
                <Input
                  id="appointmentDate"
                  type="date"
                  required
                  min={today}
                  value={formData.appointmentDate}
                  onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointmentTime" className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Preferred Time (EST) *
                </Label>
                <select
                  id="appointmentTime"
                  required
                  value={formData.appointmentTime}
                  onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select a time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {salesReps && salesReps.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="preferredSalesRep" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Preferred Sales Representative (Optional)
                </Label>
                <Select
                  value={formData.preferredSalesRepId}
                  onValueChange={(value) => setFormData({ ...formData, preferredSalesRepId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Auto-assign (recommended)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Auto-assign (recommended)</SelectItem>
                    {salesReps
                      .filter((rep: any) => rep.status === 'active')
                      .map((rep: any) => (
                        <SelectItem key={rep.id} value={rep.id.toString()}>
                          {rep.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Leave as auto-assign for the next available representative
                </p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="customerNotes">What would you like to discuss? (Optional)</Label>
              <Textarea
                id="customerNotes"
                value={formData.customerNotes}
                onChange={(e) => setFormData({ ...formData, customerNotes: e.target.value })}
                placeholder="Tell us about your business goals, funding needs, or any specific questions you have..."
                rows={4}
              />
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base py-6 group"
                disabled={bookAppointmentMutation.isPending}
              >
                {bookAppointmentMutation.isPending ? (
                  "Scheduling..."
                ) : (
                  <>
                    SCHEDULE MY STRATEGY CALL
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>

            <p className="text-sm text-muted-foreground text-center">
              By scheduling a call, you agree to receive appointment reminders via email and SMS.
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
}
