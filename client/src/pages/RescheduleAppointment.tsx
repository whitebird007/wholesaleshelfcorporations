import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function RescheduleAppointment() {
  const [, params] = useRoute("/reschedule/:token");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reschedule = trpc.customer.rescheduleAppointmentByToken.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      toast.error("Please select both date and time");
      return;
    }

    setLoading(true);
    try {
      const appointmentDateTime = `${selectedDate}T${selectedTime}:00`;
      
      await reschedule.mutateAsync({
        token: params?.token || "",
        newDate: appointmentDateTime,
      });

      setSubmitted(true);
      toast.success("Appointment rescheduled successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to reschedule appointment");
      toast.error(err.message || "Failed to reschedule appointment");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
        <Card className="p-8 max-w-md text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">Appointment Rescheduled</h1>
          <p className="text-muted-foreground mb-6">
            Your appointment has been successfully rescheduled to {selectedDate} at {selectedTime}.
          </p>
          <p className="text-sm text-muted-foreground">
            You'll receive a confirmation email shortly.
          </p>
        </Card>
      </div>
    );
  }

  if (error && error.includes("expired")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
        <Card className="p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">Link Expired</h1>
          <p className="text-muted-foreground">
            This reschedule link has expired. Please contact support to reschedule your appointment.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4 py-12">
      <Card className="p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2">Reschedule Your Appointment</h1>
        <p className="text-muted-foreground mb-6">
          Select a new date and time for your strategy call.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">New Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">New Time</label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">Select a time</option>
              {[
                "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
                "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
                "15:00", "15:30", "16:00", "16:30", "17:00"
              ].map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Rescheduling...
              </>
            ) : (
              "Reschedule Appointment"
            )}
          </Button>
        </form>
      </Card>
    </div>
  );
}
