import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function CancelAppointment() {
  const [, params] = useRoute("/cancel/:token");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cancel = trpc.customer.cancelAppointmentByToken.useMutation();

  const handleCancel = async () => {
    setLoading(true);
    try {
      await cancel.mutateAsync({
        token: params?.token || "",
      });

      setSubmitted(true);
      toast.success("Appointment cancelled successfully!");
    } catch (err: any) {
      setError(err.message || "Failed to cancel appointment");
      toast.error(err.message || "Failed to cancel appointment");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
        <Card className="p-8 max-w-md text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-4">Appointment Cancelled</h1>
          <p className="text-muted-foreground mb-6">
            Your appointment has been successfully cancelled.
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
            This cancellation link has expired. Please contact support to cancel your appointment.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <Card className="p-8 max-w-md text-center">
        <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-4">Cancel Appointment?</h1>
        <p className="text-muted-foreground mb-6">
          Are you sure you want to cancel your strategy call? This action cannot be undone.
        </p>

        {error && (
          <div className="p-3 bg-red-50 text-red-700 rounded-md text-sm mb-4">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="flex-1"
          >
            Keep Appointment
          </Button>
          <Button
            variant="destructive"
            onClick={handleCancel}
            disabled={loading}
            className="flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Cancelling...
              </>
            ) : (
              "Cancel Appointment"
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
}
