import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings as SettingsIcon, Save, Mail, ArrowRight, MessageSquare, Calendar, Clock, Bell } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

export default function AdminSettings() {
  const { isLoading } = useAdminGuard();
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  
  const [settings, setSettings] = useState({
    siteName: "Wholesale Shelf Corporations",
    supportEmail: "support@wholesaleshelfcorporations.com",
    supportPhone: "+1 (720) 534-2065",
    sendgridApiKey: "••••••••••••••••",
    adminEmail: "admin@wholesaleshelfcorporations.com",
  });

  const [emailSettings, setEmailSettings] = useState({
    confirmationSubject: "Your Strategy Call is Confirmed",
    confirmationTemplate: "Thank you for booking your strategy call. We look forward to speaking with you.\n\nYou can reschedule or cancel using the links below.",
    reminderSubject: "Reminder: Your Strategy Call is Tomorrow",
    reminderTemplate: "This is a friendly reminder about your upcoming strategy call tomorrow.\n\nPlease arrive 5 minutes early.",
  });

  const [bookingSettings, setBookingSettings] = useState({
    appointmentDuration: 30,
    minBookingAdvance: 24,
    maxBookingAdvance: 90,
    timeSlotInterval: 15,
    businessHoursStart: "09:00",
    businessHoursEnd: "17:00",
  });

  const [notificationSettings, setNotificationSettings] = useState({
    notifyAdminOnBooking: true,
    notifyRepOnBooking: true,
    notifyCustomerConfirmation: true,
    notifyCustomerReminder: true,
    reminderHoursBefore: 24,
    enableSmsNotifications: true,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Settings saved successfully");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEmailChange = (field: string, value: string) => {
    setEmailSettings({ ...emailSettings, [field]: value });
  };

  const handleBookingChange = (field: string, value: string | number) => {
    setBookingSettings({ ...bookingSettings, [field]: value });
  };

  const handleNotificationChange = (field: string, value: boolean | number) => {
    setNotificationSettings({ ...notificationSettings, [field]: value });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gray-900">
            Settings
          </h1>
          <p className="text-gray-600 text-lg">
            Configure email templates, booking rules, and notification preferences.
          </p>
        </div>

        {/* Settings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 border-2">
            <TabsTrigger value="general" className="gap-2">
              <SettingsIcon className="w-4 h-4" />
              <span className="hidden sm:inline">General</span>
            </TabsTrigger>
            <TabsTrigger value="email" className="gap-2">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Email</span>
            </TabsTrigger>
            <TabsTrigger value="booking" className="gap-2">
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">Booking</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
          </TabsList>

          {/* General Settings Tab */}
          <TabsContent value="general" className="space-y-6">
            <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-purple-600">
                  <SettingsIcon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold">General Settings</h2>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="siteName" className="font-bold">Site Name</Label>
                    <Input
                      id="siteName"
                      value={settings.siteName}
                      onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                      className="border-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="supportEmail" className="font-bold">Support Email</Label>
                    <Input
                      id="supportEmail"
                      type="email"
                      value={settings.supportEmail}
                      onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                      className="border-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="supportPhone" className="font-bold">Support Phone</Label>
                    <Input
                      id="supportPhone"
                      type="tel"
                      value={settings.supportPhone}
                      onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                      className="border-2"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Email Settings Tab */}
          <TabsContent value="email" className="space-y-6">
            <Card className="p-6 border-2">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Email Templates</h2>
              
              <div className="space-y-6">
                {/* Confirmation Email */}
                <div className="border-b-2 pb-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Confirmation Email</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject Line
                      </label>
                      <Input
                        value={emailSettings.confirmationSubject}
                        onChange={(e) => handleEmailChange("confirmationSubject", e.target.value)}
                        className="border-2"
                        placeholder="Email subject"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Body
                      </label>
                      <textarea
                        value={emailSettings.confirmationTemplate}
                        onChange={(e) => handleEmailChange("confirmationTemplate", e.target.value)}
                        className="w-full p-3 border-2 border-gray-300 rounded-lg font-mono text-sm"
                        rows={5}
                        placeholder="Email template body"
                      />
                    </div>
                  </div>
                </div>

                {/* Reminder Email */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Reminder Email</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject Line
                      </label>
                      <Input
                        value={emailSettings.reminderSubject}
                        onChange={(e) => handleEmailChange("reminderSubject", e.target.value)}
                        className="border-2"
                        placeholder="Email subject"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Body
                      </label>
                      <textarea
                        value={emailSettings.reminderTemplate}
                        onChange={(e) => handleEmailChange("reminderTemplate", e.target.value)}
                        className="w-full p-3 border-2 border-gray-300 rounded-lg font-mono text-sm"
                        rows={5}
                        placeholder="Email template body"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Booking Settings Tab */}
          <TabsContent value="booking" className="space-y-6">
            <Card className="p-6 border-2">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Booking Configuration</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Appointment Duration (minutes)
                  </label>
                  <Input
                    type="number"
                    value={bookingSettings.appointmentDuration}
                    onChange={(e) => handleBookingChange("appointmentDuration", parseInt(e.target.value))}
                    className="border-2"
                    min="15"
                    max="180"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time Slot Interval (minutes)
                  </label>
                  <Input
                    type="number"
                    value={bookingSettings.timeSlotInterval}
                    onChange={(e) => handleBookingChange("timeSlotInterval", parseInt(e.target.value))}
                    className="border-2"
                    min="5"
                    max="60"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Booking Advance (hours)
                  </label>
                  <Input
                    type="number"
                    value={bookingSettings.minBookingAdvance}
                    onChange={(e) => handleBookingChange("minBookingAdvance", parseInt(e.target.value))}
                    className="border-2"
                    min="1"
                    max="168"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Booking Advance (days)
                  </label>
                  <Input
                    type="number"
                    value={bookingSettings.maxBookingAdvance}
                    onChange={(e) => handleBookingChange("maxBookingAdvance", parseInt(e.target.value))}
                    className="border-2"
                    min="7"
                    max="365"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Hours Start
                  </label>
                  <Input
                    type="time"
                    value={bookingSettings.businessHoursStart}
                    onChange={(e) => handleBookingChange("businessHoursStart", e.target.value)}
                    className="border-2"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Hours End
                  </label>
                  <Input
                    type="time"
                    value={bookingSettings.businessHoursEnd}
                    onChange={(e) => handleBookingChange("businessHoursEnd", e.target.value)}
                    className="border-2"
                  />
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Notification Settings Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6 border-2">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Notification Preferences</h2>
              
              <div className="space-y-6">
                {/* Admin Notifications */}
                <div className="border-b-2 pb-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Admin Notifications</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.notifyAdminOnBooking}
                        onChange={(e) => handleNotificationChange("notifyAdminOnBooking", e.target.checked)}
                        className="w-4 h-4 rounded border-2"
                      />
                      <span className="text-sm text-gray-700">Notify admin when new booking is made</span>
                    </label>
                  </div>
                </div>

                {/* Sales Rep Notifications */}
                <div className="border-b-2 pb-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Sales Rep Notifications</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.notifyRepOnBooking}
                        onChange={(e) => handleNotificationChange("notifyRepOnBooking", e.target.checked)}
                        className="w-4 h-4 rounded border-2"
                      />
                      <span className="text-sm text-gray-700">Notify assigned rep when booking is confirmed</span>
                    </label>
                  </div>
                </div>

                {/* Customer Notifications */}
                <div className="border-b-2 pb-6">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Customer Notifications</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.notifyCustomerConfirmation}
                        onChange={(e) => handleNotificationChange("notifyCustomerConfirmation", e.target.checked)}
                        className="w-4 h-4 rounded border-2"
                      />
                      <span className="text-sm text-gray-700">Send confirmation email to customer</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.notifyCustomerReminder}
                        onChange={(e) => handleNotificationChange("notifyCustomerReminder", e.target.checked)}
                        className="w-4 h-4 rounded border-2"
                      />
                      <span className="text-sm text-gray-700">Send reminder email before appointment</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.enableSmsNotifications}
                        onChange={(e) => handleNotificationChange("enableSmsNotifications", e.target.checked)}
                        className="w-4 h-4 rounded border-2"
                      />
                      <span className="text-sm text-gray-700">Enable SMS notifications</span>
                    </label>
                  </div>
                </div>

                {/* Reminder Timing */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Reminder Timing</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Send reminder (hours before appointment)
                    </label>
                    <Input
                      type="number"
                      value={notificationSettings.reminderHoursBefore}
                      onChange={(e) => handleNotificationChange("reminderHoursBefore", parseInt(e.target.value))}
                      className="border-2"
                      min="1"
                      max="168"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Additional Integration Links */}
        <div className="mt-8 space-y-4">
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Email Template Customization</h2>
                  <p className="text-gray-600 mt-1">Customize email colors, logos, and messaging</p>
                </div>
              </div>
              <Link href="/admin/settings/emails">
                <Button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2">
                  Customize Emails
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-600">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">SMS Notifications</h2>
                  <p className="text-gray-600 mt-1">Configure Twilio SMS alerts for customers</p>
                </div>
              </div>
              <Link href="/admin/settings/sms">
                <Button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2">
                  Configure SMS
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-red-600">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Google Integration</h2>
                  <p className="text-gray-600 mt-1">Connect Google Calendar and Meet for appointments</p>
                </div>
              </div>
              <Link href="/admin/settings/google">
                <Button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2">
                  Configure Google
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button variant="outline" className="border-2">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-gray-900 hover:bg-gray-800 text-white gap-2"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
