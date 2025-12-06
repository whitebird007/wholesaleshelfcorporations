import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Save, Eye, Palette } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function EmailSettings() {
  const { isLoading: authLoading } = useAdminGuard();
  
  const { data: settings, isLoading: settingsLoading } = trpc.admin.getEmailSettings.useQuery();
  const updateSettings = trpc.admin.updateEmailSettings.useMutation({
    onSuccess: () => {
      toast.success("Email template settings saved successfully");
    },
    onError: (error: any) => {
      toast.error(`Failed to save settings: ${error.message}`);
    },
  });

  const [formData, setFormData] = useState({
    primaryColor: "#5B5FFF",
    secondaryColor: "#00FF87",
    accentColor: "#FF6B9D",
    logoUrl: "",
    companyName: "Wholesale Shelf Corporations",
    supportEmail: "support@wholesaleshelfcorporations.com",
    supportPhone: "(555) 123-4567",
    reservationSubject: "Your Corporation Reservation Confirmation",
    reservationGreeting: "Thank you for reserving a corporation with us!",
    analysisSubject: "Free Analysis Request Received",
    analysisGreeting: "Thank you for your interest in our services!",
    followUp24hSubject: "Following Up on Your Analysis Request",
    followUp48hSubject: "Final Reminder: Your Free Analysis Awaits",
  });

  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (settings) {
      setFormData({
        primaryColor: settings.primaryColor,
        secondaryColor: settings.secondaryColor,
        accentColor: settings.accentColor,
        logoUrl: settings.logoUrl || "",
        companyName: settings.companyName,
        supportEmail: settings.supportEmail,
        supportPhone: settings.supportPhone,
        reservationSubject: settings.reservationSubject,
        reservationGreeting: settings.reservationGreeting,
        analysisSubject: settings.analysisSubject,
        analysisGreeting: settings.analysisGreeting,
        followUp24hSubject: settings.followUp24hSubject,
        followUp48hSubject: settings.followUp48hSubject,
      });
    }
  }, [settings]);

  if (authLoading || settingsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleSave = () => {
    updateSettings.mutate(formData);
  };

  const handlePreview = () => {
    setShowPreview(true);
  };

  const generatePreviewHTML = () => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 40px auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
            <!-- Header -->
            <tr>
              <td style="background: linear-gradient(135deg, ${formData.primaryColor} 0%, ${formData.accentColor} 100%); padding: 40px 30px; text-align: center;">
                ${formData.logoUrl ? `<img src="${formData.logoUrl}" alt="${formData.companyName}" style="max-width: 200px; height: auto; margin-bottom: 20px;">` : ''}
                <h1 style="color: white; font-size: 28px; font-weight: 700; margin: 0;">${formData.companyName}</h1>
              </td>
            </tr>
            
            <!-- Content -->
            <tr>
              <td style="padding: 40px 30px;">
                <h2 style="color: #1a1a1a; font-size: 24px; font-weight: 700; margin: 0 0 20px 0;">${formData.reservationSubject}</h2>
                <p style="color: #4a5568; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">${formData.reservationGreeting}</p>
                
                <div style="background: linear-gradient(135deg, ${formData.primaryColor}15 0%, ${formData.secondaryColor}15 100%); border-left: 4px solid ${formData.secondaryColor}; padding: 20px; border-radius: 8px; margin: 30px 0;">
                  <p style="color: #2d3748; font-size: 14px; line-height: 1.6; margin: 0;">
                    <strong>Sample Corporation Details:</strong><br>
                    Corporation Name: ABC Holdings LLC<br>
                    State: Colorado<br>
                    Age: 5 years<br>
                    Funding Capacity: $150,000
                  </p>
                </div>
                
                <p style="color: #4a5568; font-size: 16px; line-height: 1.6; margin: 20px 0;">
                  Our team will contact you shortly to complete the transfer process.
                </p>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="#" style="display: inline-block; background: linear-gradient(135deg, ${formData.primaryColor} 0%, ${formData.accentColor} 100%); color: white; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">View Reservation Details</a>
                </div>
              </td>
            </tr>
            
            <!-- Footer -->
            <tr>
              <td style="background: #f7fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
                <p style="color: #718096; font-size: 14px; margin: 0 0 10px 0;">
                  ${formData.companyName}<br>
                  ${formData.supportEmail} | ${formData.supportPhone}
                </p>
                <p style="color: #a0aec0; font-size: 12px; margin: 10px 0 0 0;">
                  © ${new Date().getFullYear()} ${formData.companyName}. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Email Template Settings
          </h1>
          <p className="text-gray-600 text-lg">
            Customize the appearance and content of automated email notifications
          </p>
        </div>

        {/* Brand Colors */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-purple-600">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Brand Colors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="primaryColor" className="font-bold">Primary Color</Label>
              <div className="flex gap-3 items-center">
                <Input
                  id="primaryColor"
                  type="color"
                  value={formData.primaryColor}
                  onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                  className="h-12 w-20 cursor-pointer"
                />
                <Input
                  type="text"
                  value={formData.primaryColor}
                  onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                  className="border-2 flex-1"
                  placeholder="#5B5FFF"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondaryColor" className="font-bold">Secondary Color</Label>
              <div className="flex gap-3 items-center">
                <Input
                  id="secondaryColor"
                  type="color"
                  value={formData.secondaryColor}
                  onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                  className="h-12 w-20 cursor-pointer"
                />
                <Input
                  type="text"
                  value={formData.secondaryColor}
                  onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                  className="border-2 flex-1"
                  placeholder="#00FF87"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accentColor" className="font-bold">Accent Color</Label>
              <div className="flex gap-3 items-center">
                <Input
                  id="accentColor"
                  type="color"
                  value={formData.accentColor}
                  onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                  className="h-12 w-20 cursor-pointer"
                />
                <Input
                  type="text"
                  value={formData.accentColor}
                  onChange={(e) => setFormData({ ...formData, accentColor: e.target.value })}
                  className="border-2 flex-1"
                  placeholder="#FF6B9D"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Company Information */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Company Information</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="logoUrl" className="font-bold">Logo URL</Label>
              <Input
                id="logoUrl"
                type="url"
                value={formData.logoUrl}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                className="border-2"
                placeholder="https://example.com/logo.png"
              />
              <p className="text-xs text-gray-500">Optional: URL to your company logo for email headers</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="font-bold">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="border-2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supportEmail" className="font-bold">Support Email</Label>
                <Input
                  id="supportEmail"
                  type="email"
                  value={formData.supportEmail}
                  onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                  className="border-2"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supportPhone" className="font-bold">Support Phone</Label>
                <Input
                  id="supportPhone"
                  type="tel"
                  value={formData.supportPhone}
                  onChange={(e) => setFormData({ ...formData, supportPhone: e.target.value })}
                  className="border-2"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Email Content Customization */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-600">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Email Content</h2>
          </div>

          <div className="space-y-6">
            {/* Reservation Email */}
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-bold text-lg mb-4">Reservation Confirmation Email</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reservationSubject" className="font-bold">Subject Line</Label>
                  <Input
                    id="reservationSubject"
                    value={formData.reservationSubject}
                    onChange={(e) => setFormData({ ...formData, reservationSubject: e.target.value })}
                    className="border-2"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reservationGreeting" className="font-bold">Greeting Message</Label>
                  <Textarea
                    id="reservationGreeting"
                    value={formData.reservationGreeting}
                    onChange={(e) => setFormData({ ...formData, reservationGreeting: e.target.value })}
                    className="border-2"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Analysis Request Email */}
            <div className="p-4 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-bold text-lg mb-4">Analysis Request Confirmation Email</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="analysisSubject" className="font-bold">Subject Line</Label>
                  <Input
                    id="analysisSubject"
                    value={formData.analysisSubject}
                    onChange={(e) => setFormData({ ...formData, analysisSubject: e.target.value })}
                    className="border-2"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="analysisGreeting" className="font-bold">Greeting Message</Label>
                  <Textarea
                    id="analysisGreeting"
                    value={formData.analysisGreeting}
                    onChange={(e) => setFormData({ ...formData, analysisGreeting: e.target.value })}
                    className="border-2"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Follow-up Emails */}
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
              <h3 className="font-bold text-lg mb-4">Follow-up Email Subject Lines</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="followUp24hSubject" className="font-bold">24-Hour Follow-up Subject</Label>
                  <Input
                    id="followUp24hSubject"
                    value={formData.followUp24hSubject}
                    onChange={(e) => setFormData({ ...formData, followUp24hSubject: e.target.value })}
                    className="border-2"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="followUp48hSubject" className="font-bold">48-Hour Follow-up Subject</Label>
                  <Input
                    id="followUp48hSubject"
                    value={formData.followUp48hSubject}
                    onChange={(e) => setFormData({ ...formData, followUp48hSubject: e.target.value })}
                    className="border-2"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button
            onClick={handlePreview}
            variant="outline"
            className="gap-2 px-8 border-2"
          >
            <Eye className="w-5 h-5" />
            Preview Email
          </Button>
          <Button
            onClick={handleSave}
            disabled={updateSettings.isPending}
            className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2 px-8"
          >
            <Save className="w-5 h-5" />
            {updateSettings.isPending ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Email Template Preview</DialogTitle>
            <DialogDescription>
              This is how your reservation confirmation email will appear to customers
            </DialogDescription>
          </DialogHeader>
          <div className="border rounded-lg overflow-hidden">
            <iframe
              srcDoc={generatePreviewHTML()}
              className="w-full h-[600px] border-0"
              title="Email Preview"
            />
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
