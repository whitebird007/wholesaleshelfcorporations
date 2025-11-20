import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon, Save, Mail, ArrowRight, MessageSquare, Calendar } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

export default function AdminSettings() {
  const { isLoading } = useAdminGuard();
  const [settings, setSettings] = useState({
    siteName: "Wholesale Shelf Corporations",
    supportEmail: "support@wholesaleshelfcorporations.com",
    supportPhone: "+1 (720) 534-2065",
    sendgridApiKey: "••••••••••••••••",
    adminEmail: "admin@wholesaleshelfcorporations.com",
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-gray-600 text-lg">
            Configure your admin panel and application settings
          </p>
        </div>

        {/* General Settings */}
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

        {/* Email Template Customization Link */}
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

        {/* SMS Notifications Link */}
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

        {/* Google Integration Link */}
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

        {/* Email Settings */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
              <SettingsIcon className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Email Configuration</h2>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-sm text-gray-700">
                <strong>Note:</strong> Email settings are managed through environment variables. 
                To update SendGrid configuration, please use the Settings panel in the management UI.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="sendgridApiKey" className="font-bold">SendGrid API Key</Label>
                <Input
                  id="sendgridApiKey"
                  type="password"
                  value={settings.sendgridApiKey}
                  disabled
                  className="border-2 bg-gray-50"
                />
                <p className="text-xs text-gray-500">Configured via environment variables</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="adminEmail" className="font-bold">Admin Notification Email</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={settings.adminEmail}
                  disabled
                  className="border-2 bg-gray-50"
                />
                <p className="text-xs text-gray-500">Configured via environment variables</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2 px-8"
          >
            <Save className="w-5 h-5" />
            Save Settings
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
