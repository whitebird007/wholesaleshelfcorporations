import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Calendar, Clock, User, Video, Mail, Phone, Download, ArrowLeft, RefreshCw } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Confirmation() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/confirmation/:id");
  const [appointmentData, setAppointmentData] = useState<any>(null);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  
  const rescheduleMutation = trpc.customer.rescheduleAppointment.useMutation({
    onSuccess: () => {
      toast.success("Appointment rescheduled successfully!");
      setRescheduleOpen(false);
      // Update stored data
      const updated = { ...appointmentData, appointmentDate: `${newDate}T${newTime}:00` };
      setAppointmentData(updated);
      sessionStorage.setItem("appointmentConfirmation", JSON.stringify(updated));
    },
    onError: (error) => {
      toast.error(error.message || "Failed to reschedule appointment");
    },
  });
  
  const handleReschedule = () => {
    if (!newDate || !newTime) {
      toast.error("Please select both date and time");
      return;
    }
    rescheduleMutation.mutate({
      appointmentId: appointmentData.id,
      newDate: `${newDate}T${newTime}:00`,
    });
  };

  useEffect(() => {
    // Get appointment data from sessionStorage
    const storedData = sessionStorage.getItem("appointmentConfirmation");
    if (storedData) {
      setAppointmentData(JSON.parse(storedData));
    }
  }, []);

  if (!appointmentData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <Card className="p-8 max-w-md text-center">
          <p className="text-muted-foreground">Loading confirmation details...</p>
        </Card>
      </div>
    );
  }

  const appointmentDate = new Date(appointmentData.appointmentDate);
  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = appointmentDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  // Generate calendar download links
  const generateGoogleCalendarLink = () => {
    const startTime = appointmentDate.toISOString().replace(/-|:|\.\d+/g, '');
    const endTime = new Date(appointmentDate.getTime() + 30 * 60000).toISOString().replace(/-|:|\.\d+/g, '');
    const title = encodeURIComponent('Strategy Call - Wholesale Shelf Corporations');
    const details = encodeURIComponent(`Strategy call with ${appointmentData.salesRepName || 'our team'}\n\n${appointmentData.googleMeetLink || ''}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}`;
  };

  const generateICSFile = () => {
    const startTime = appointmentDate.toISOString().replace(/-|:|\.\d+/g, '');
    const endTime = new Date(appointmentDate.getTime() + 30 * 60000).toISOString().replace(/-|:|\.\d+/g, '');
    
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${startTime}
DTEND:${endTime}
SUMMARY:Strategy Call - Wholesale Shelf Corporations
DESCRIPTION:Strategy call with ${appointmentData.salesRepName || 'our team'}\\n\\n${appointmentData.googleMeetLink || ''}
LOCATION:${appointmentData.googleMeetLink || 'Phone Call'}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'strategy-call.ics';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12 px-4">
      <div className="container max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-gradient-primary">Strategy Call</span> Confirmed!
          </h1>
          <p className="text-xl text-muted-foreground">
            We're excited to discuss how we can help grow your business
          </p>
        </div>

        {/* Appointment Details Card */}
        <Card className="p-8 mb-6">
          <h2 className="text-2xl font-bold mb-6">Appointment Details</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <Calendar className="w-6 h-6 text-primary mt-1" />
              <div>
                <p className="font-semibold text-lg">{formattedDate}</p>
                <p className="text-muted-foreground">Date</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-primary mt-1" />
              <div>
                <p className="font-semibold text-lg">{formattedTime} EST</p>
                <p className="text-muted-foreground">Time (30 minutes)</p>
              </div>
            </div>

            {appointmentData.salesRepName && (
              <div className="flex items-start gap-4">
                <User className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-semibold text-lg">{appointmentData.salesRepName}</p>
                  <p className="text-muted-foreground">Your Sales Representative</p>
                </div>
              </div>
            )}

            {appointmentData.googleMeetLink && (
              <div className="flex items-start gap-4">
                <Video className="w-6 h-6 text-primary mt-1" />
                <div className="flex-1">
                  <a 
                    href={appointmentData.googleMeetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lg text-primary hover:underline break-all"
                  >
                    Join Video Call
                  </a>
                  <p className="text-muted-foreground">Google Meet Link</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-primary mt-1" />
              <div>
                <p className="font-semibold text-lg">{appointmentData.customerEmail}</p>
                <p className="text-muted-foreground">Confirmation sent to this email</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-primary mt-1" />
              <div>
                <p className="font-semibold text-lg">{appointmentData.customerPhone}</p>
                <p className="text-muted-foreground">We'll send SMS reminders to this number</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Add to Calendar Section */}
        <Card className="p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">Add to Your Calendar</h2>
          <p className="text-muted-foreground mb-6">
            Don't miss your appointment! Add it to your calendar now.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => window.open(generateGoogleCalendarLink(), '_blank')}
              variant="outline"
              className="w-full"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Google Calendar
            </Button>
            
            <Button
              onClick={generateICSFile}
              variant="outline"
              className="w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Outlook Calendar
            </Button>
            
            <Button
              onClick={generateICSFile}
              variant="outline"
              className="w-full"
            >
              <Download className="w-4 h-4 mr-2" />
              Apple Calendar
            </Button>
          </div>
        </Card>

        {/* What to Expect Section */}
        <Card className="p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">What to Expect</h2>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-1">Confirmation & Reminders</h3>
                <p className="text-muted-foreground">
                  You'll receive email and SMS reminders 24 hours and 1 hour before your call.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-1">Prepare Your Questions</h3>
                <p className="text-muted-foreground">
                  Think about your business goals, funding needs, and any specific questions you'd like to discuss.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-1">Join the Call</h3>
                <p className="text-muted-foreground">
                  {appointmentData.googleMeetLink 
                    ? "Click the Google Meet link above at your scheduled time to join the video call."
                    : "We'll call you at the phone number you provided at your scheduled time."}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold mb-1">Get Your Custom Plan</h3>
                <p className="text-muted-foreground">
                  After the call, we'll send you a customized plan with next steps to help you access business funding.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setLocation("/")}
            variant="outline"
            size="lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <Dialog open={rescheduleOpen} onOpenChange={setRescheduleOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="lg">
                <RefreshCw className="w-4 h-4 mr-2" />
                Reschedule
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Reschedule Your Appointment</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <label className="block text-sm font-medium mb-2">New Date</label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">New Time</label>
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <Button
                  onClick={handleReschedule}
                  disabled={rescheduleMutation.isPending}
                  className="w-full"
                >
                  {rescheduleMutation.isPending ? "Rescheduling..." : "Confirm Reschedule"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button
            onClick={() => window.print()}
            variant="default"
            size="lg"
          >
            <Download className="w-4 h-4 mr-2" />
            Print Confirmation
          </Button>
        </div>
      </div>
    </div>
  );
}
