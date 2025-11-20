import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MessageSquare, AlertCircle, CheckCircle, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function SMSSettings() {
  const { isLoading: authLoading } = useAdminGuard();
  
  const [testPhone, setTestPhone] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleSendTestSMS = async () => {
    if (!testPhone.trim()) {
      toast.error("Please enter a phone number");
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch("/api/admin/test-sms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phoneNumber: testPhone,
          message: "Test SMS from Wholesale Shelf Corporations. If you received this, SMS notifications are working!",
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setTestResult({ success: true, message: "Test SMS sent successfully!" });
        toast.success("Test SMS sent successfully");
      } else {
        setTestResult({ success: false, message: data.error || "Failed to send test SMS" });
        toast.error("Failed to send test SMS");
      }
    } catch (error) {
      setTestResult({ success: false, message: "Error sending test SMS" });
      toast.error("Error sending test SMS");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            SMS Notifications Settings
          </h1>
          <p className="text-gray-600 text-lg">
            Configure and test SMS notifications for customer alerts
          </p>
        </div>

        {/* Configuration Status */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Configuration Status</h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-bold text-blue-900">Twilio Integration Required</p>
                  <p className="text-sm text-blue-700 mt-1">
                    To enable SMS notifications, you need to configure Twilio credentials in your environment variables:
                  </p>
                  <ul className="text-sm text-blue-700 mt-2 ml-4 space-y-1 list-disc">
                    <li><code className="bg-blue-100 px-2 py-1 rounded">TWILIO_ACCOUNT_SID</code> - Your Twilio Account SID</li>
                    <li><code className="bg-blue-100 px-2 py-1 rounded">TWILIO_AUTH_TOKEN</code> - Your Twilio Auth Token</li>
                    <li><code className="bg-blue-100 px-2 py-1 rounded">TWILIO_PHONE_NUMBER</code> - Your Twilio phone number (e.g., +1234567890)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-bold text-green-900">SMS Features Enabled</p>
                  <p className="text-sm text-green-700 mt-1">
                    Once Twilio is configured, the following SMS notifications will be sent automatically:
                  </p>
                  <ul className="text-sm text-green-700 mt-2 ml-4 space-y-1 list-disc">
                    <li>Reservation confirmation SMS to customers</li>
                    <li>Reservation status update SMS when status changes</li>
                    <li>Document upload notification SMS</li>
                    <li>Analysis request confirmation SMS</li>
                    <li>Follow-up SMS at 24 and 48 hours</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Test SMS */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600">
              <Send className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Test SMS Notification</h2>
          </div>

          <div className="space-y-6">
            <p className="text-gray-600">
              Send a test SMS to verify that your Twilio configuration is working correctly.
            </p>

            <div className="space-y-2">
              <Label htmlFor="testPhone" className="font-bold">Phone Number</Label>
              <Input
                id="testPhone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value)}
                className="border-2"
              />
              <p className="text-xs text-gray-500">
                Include country code (e.g., +1 for USA, +44 for UK)
              </p>
            </div>

            <Button
              onClick={handleSendTestSMS}
              disabled={isSending}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2 px-8"
            >
              <Send className="w-5 h-5" />
              {isSending ? "Sending..." : "Send Test SMS"}
            </Button>

            {testResult && (
              <div className={`p-4 rounded-lg border-2 ${
                testResult.success
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}>
                <div className="flex items-start gap-3">
                  {testResult.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  )}
                  <p className={testResult.success ? "text-green-700" : "text-red-700"}>
                    {testResult.message}
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* SMS Message Templates */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">SMS Message Templates</h2>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg mb-2">Reservation Confirmation</h3>
              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                "Hi [Name]! Your reservation for [Corporation] has been confirmed. Price: $[Amount]. Our team will contact you soon. - Wholesale Shelf Corporations"
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg mb-2">Status Update</h3>
              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                "Hi [Name]! Your reservation status has been updated to [Status]. Corporation: [Corporation]. - Wholesale Shelf Corporations"
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg mb-2">Document Upload</h3>
              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                "Hi [Name]! A new document has been uploaded: [Document]. Log in to your portal to view it. - Wholesale Shelf Corporations"
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg mb-2">Analysis Request Confirmation</h3>
              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                "Hi [Name]! We received your free corporation analysis request. Our team will contact you within 24 hours with personalized recommendations. - Wholesale Shelf Corporations"
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg mb-2">Follow-up (24 hours)</h3>
              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                "Hi [Name]! Just checking in on your free corporation analysis. Our team is ready to help you get started. Reply CALL to schedule a consultation. - Wholesale Shelf Corporations"
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="font-bold text-lg mb-2">Follow-up (48 hours)</h3>
              <p className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                "Hi [Name]! This is your final reminder about your free analysis. Limited inventory available! Call us today to secure your aged corporation. - Wholesale Shelf Corporations"
              </p>
            </div>
          </div>
        </Card>

        {/* Setup Instructions */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <h2 className="text-2xl font-bold mb-6">Setup Instructions</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-2">1. Create a Twilio Account</h3>
              <p className="text-gray-600 mb-2">
                Visit <a href="https://www.twilio.com/try-twilio" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">twilio.com</a> and sign up for a free trial account.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">2. Get Your Credentials</h3>
              <p className="text-gray-600 mb-2">
                From your Twilio dashboard, find and copy:
              </p>
              <ul className="text-sm text-gray-600 ml-4 space-y-1 list-disc">
                <li>Account SID</li>
                <li>Auth Token</li>
                <li>Phone Number (assigned to your account)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">3. Add Environment Variables</h3>
              <p className="text-gray-600 mb-2">
                Update your environment variables in the Management Dashboard Settings panel:
              </p>
              <div className="bg-gray-100 p-3 rounded font-mono text-sm space-y-1">
                <p>TWILIO_ACCOUNT_SID=your_account_sid</p>
                <p>TWILIO_AUTH_TOKEN=your_auth_token</p>
                <p>TWILIO_PHONE_NUMBER=+1234567890</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">4. Test the Integration</h3>
              <p className="text-gray-600">
                Use the test SMS form above to verify that your configuration is working correctly.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
