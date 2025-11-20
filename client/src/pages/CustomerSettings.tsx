import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings, MessageSquare, Bell, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";

export default function CustomerSettings() {
  const [, setLocation] = useLocation();
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Get reservation ID from URL query params
  const params = new URLSearchParams(window.location.search);
  const reservationId = params.get('reservationId');
  const email = params.get('email');

  const { data: reservation, isLoading } = trpc.customer.getReservationByEmail.useQuery(
    { email: email || '' },
    { enabled: !!email }
  );

  const updatePreferencesMutation = trpc.customer.updateSMSPreferences.useMutation({
    onSuccess: () => {
      toast.success('SMS preferences updated successfully');
      setIsSaving(false);
    },
    onError: (error) => {
      toast.error('Failed to update preferences: ' + error.message);
      setIsSaving(false);
    },
  });

  useEffect(() => {
    if (reservation) {
      setSmsEnabled(reservation.smsNotificationsEnabled ?? true);
    }
  }, [reservation]);

  const handleSave = async () => {
    if (!reservation) {
      toast.error('No reservation found');
      return;
    }

    setIsSaving(true);
    updatePreferencesMutation.mutate({
      reservationId: reservation.id,
      smsNotificationsEnabled: smsEnabled,
    });
  };

  if (!email || !reservationId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center">
          <p className="text-gray-600">Invalid access link. Please use the link from your reservation email.</p>
          <Button
            onClick={() => setLocation('/')}
            className="mt-6 bg-gradient-to-r from-primary to-purple-600"
          >
            Go to Homepage
          </Button>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!reservation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center">
          <p className="text-gray-600">Reservation not found.</p>
          <Button
            onClick={() => setLocation('/')}
            className="mt-6 bg-gradient-to-r from-primary to-purple-600"
          >
            Go to Homepage
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-purple-600">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Notification Settings
              </h1>
              <p className="text-gray-600">Manage your communication preferences</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="space-y-6">
          {/* Reservation Info */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Your Reservation</h2>
            </div>
            <div className="space-y-2">
              <p className="text-gray-700">
                <span className="font-bold">Corporation:</span> {reservation.corporationName}
              </p>
              <p className="text-gray-700">
                <span className="font-bold">Customer:</span> {reservation.customerName}
              </p>
              <p className="text-gray-700">
                <span className="font-bold">Email:</span> {reservation.customerEmail}
              </p>
              <p className="text-gray-700">
                <span className="font-bold">Phone:</span> {reservation.customerPhone}
              </p>
              <p className="text-gray-700">
                <span className="font-bold">Status:</span>{' '}
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  reservation.status === 'pending' 
                    ? 'bg-yellow-100 text-yellow-700'
                    : reservation.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {reservation.status}
                </span>
              </p>
            </div>
          </Card>

          {/* SMS Preferences */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-600">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">SMS Notifications</h2>
            </div>

            <div className="space-y-6">
              <p className="text-gray-600">
                Control how you receive updates about your reservation. We'll send you important notifications via SMS to keep you informed.
              </p>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="sms-toggle" className="text-lg font-bold cursor-pointer">
                      Enable SMS Notifications
                    </Label>
                    <p className="text-sm text-gray-600 mt-1">
                      Receive text messages for reservation status updates and document uploads
                    </p>
                  </div>
                  <Switch
                    id="sms-toggle"
                    checked={smsEnabled}
                    onCheckedChange={setSmsEnabled}
                    className="ml-4"
                  />
                </div>
              </div>

              {smsEnabled && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-700 font-bold mb-2">You will receive SMS for:</p>
                  <ul className="text-sm text-green-700 ml-4 space-y-1 list-disc">
                    <li>Reservation status changes (pending → in progress → completed)</li>
                    <li>New document uploads to your reservation</li>
                    <li>Important updates from our team</li>
                  </ul>
                </div>
              )}

              {!smsEnabled && (
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-700 font-bold mb-2">SMS notifications are disabled</p>
                  <p className="text-sm text-yellow-700">
                    You will still receive email notifications, but you won't get text message alerts.
                  </p>
                </div>
              )}

              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2 py-6 text-lg"
              >
                <Save className="w-5 h-5" />
                {isSaving ? 'Saving...' : 'Save Preferences'}
              </Button>
            </div>
          </Card>

          {/* Privacy Notice */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <h3 className="font-bold text-lg mb-3">Privacy & Communication</h3>
            <div className="text-sm text-gray-600 space-y-2">
              <p>
                We respect your privacy and will only send you notifications related to your reservation. Your phone number will never be shared with third parties.
              </p>
              <p>
                Standard messaging rates may apply from your carrier. You can opt out of SMS notifications at any time by returning to this page.
              </p>
              <p>
                For questions about your reservation or communication preferences, please contact our support team.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
