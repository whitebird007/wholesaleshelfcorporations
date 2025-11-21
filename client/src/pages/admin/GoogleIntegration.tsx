import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';
import { Loader2, Calendar, Video, CheckCircle2, XCircle } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';

export default function GoogleIntegration() {
  useAdminGuard();

  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [calendarEnabled, setCalendarEnabled] = useState(false);
  const [meetEnabled, setMeetEnabled] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const { data: settings, isLoading, refetch } = trpc.admin.getGoogleSettings.useQuery();
  const updateSettings = trpc.admin.updateGoogleSettings.useMutation();
  const getAuthUrl = trpc.admin.getGoogleAuthUrl.useMutation();

  useEffect(() => {
    if (settings) {
      setClientId(settings.googleClientId || '');
      setClientSecret(settings.googleClientSecret || '');
      setCalendarEnabled(!!settings.googleCalendarEnabled);
      setMeetEnabled(!!settings.googleMeetEnabled);
      setIsAuthorized(!!settings.googleRefreshToken);
    }
  }, [settings]);

  const handleSaveCredentials = async () => {
    try {
      await updateSettings.mutateAsync({
        googleClientId: clientId,
        googleClientSecret: clientSecret,
      });
      toast.success('Google credentials saved successfully');
      refetch();
    } catch (error) {
      toast.error('Failed to save credentials');
    }
  };

  const handleAuthorize = async () => {
    try {
      const result = await getAuthUrl.mutateAsync();
      // Open Google OAuth in new window
      window.open(result.authUrl, '_blank', 'width=600,height=700');
      toast.info('Please complete authorization in the popup window');
      
      // Poll for authorization completion
      const checkAuth = setInterval(async () => {
        const updated = await refetch();
        if (updated.data?.googleRefreshToken) {
          setIsAuthorized(true);
          toast.success('Authorization successful!');
          clearInterval(checkAuth);
        }
      }, 2000);

      // Stop polling after 5 minutes
      setTimeout(() => clearInterval(checkAuth), 300000);
    } catch (error: any) {
      toast.error(error.message || 'Failed to get authorization URL');
    }
  };

  const handleToggleCalendar = async (enabled: boolean) => {
    try {
      await updateSettings.mutateAsync({
        googleCalendarEnabled: enabled ? 1 : 0,
      });
      setCalendarEnabled(enabled);
      toast.success(`Google Calendar ${enabled ? 'enabled' : 'disabled'}`);
    } catch (error) {
      toast.error('Failed to update Calendar setting');
    }
  };

  const handleToggleMeet = async (enabled: boolean) => {
    try {
      await updateSettings.mutateAsync({
        googleMeetEnabled: enabled ? 1 : 0,
      });
      setMeetEnabled(enabled);
      toast.success(`Google Meet ${enabled ? 'enabled' : 'disabled'}`);
    } catch (error) {
      toast.error('Failed to update Meet setting');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <AdminLayout>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Google Integration</h1>
          <p className="text-slate-600 mt-2">
            Connect your Google account to automatically sync appointments to Google Calendar and generate Google Meet links
          </p>
        </div>

        {/* Authorization Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {isAuthorized ? (
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              Authorization Status
            </CardTitle>
            <CardDescription>
              {isAuthorized
                ? 'Your Google account is connected and authorized'
                : 'You need to authorize access to your Google account'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isAuthorized ? (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div>
                  <p className="font-medium text-green-900">Connected</p>
                  <p className="text-sm text-green-700">
                    Google Calendar and Meet integration is active
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <XCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div>
                  <p className="font-medium text-amber-900">Not Connected</p>
                  <p className="text-sm text-amber-700">
                    Configure your credentials below and authorize access
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Google API Credentials */}
        <Card>
          <CardHeader>
            <CardTitle>Google API Credentials</CardTitle>
            <CardDescription>
              Enter your Google Cloud Project credentials. You can get these from the{' '}
              <a
                href="https://console.cloud.google.com/apis/credentials"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Google Cloud Console
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="clientId">Client ID</Label>
              <Input
                id="clientId"
                type="text"
                placeholder="123456789-abc123def456.apps.googleusercontent.com"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="clientSecret">Client Secret</Label>
              <Input
                id="clientSecret"
                type="password"
                placeholder="GOCSPX-..."
                value={clientSecret}
                onChange={(e) => setClientSecret(e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleSaveCredentials}
                disabled={!clientId || !clientSecret || updateSettings.isPending}
              >
                {updateSettings.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Save Credentials
              </Button>

              {clientId && clientSecret && (
                <Button
                  onClick={handleAuthorize}
                  variant="outline"
                  disabled={getAuthUrl.isPending}
                >
                  {getAuthUrl.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Authorize Google Account
                </Button>
              )}
            </div>

            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900 font-medium mb-2">Setup Instructions:</p>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Go to Google Cloud Console and create a new project</li>
                <li>Enable Google Calendar API</li>
                <li>Create OAuth 2.0 credentials (Web application)</li>
                <li>Add authorized redirect URI: <code className="bg-blue-100 px-1 rounded">{window.location.origin}/api/google/callback</code></li>
                <li>Copy the Client ID and Client Secret here</li>
                <li>Click "Authorize Google Account" and complete the OAuth flow</li>
              </ol>
            </div>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        {isAuthorized && (
          <Card>
            <CardHeader>
              <CardTitle>Integration Features</CardTitle>
              <CardDescription>
                Enable or disable specific Google integration features
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Google Calendar Sync</p>
                    <p className="text-sm text-slate-600">
                      Automatically create calendar events for new appointments
                    </p>
                  </div>
                </div>
                <Switch
                  checked={calendarEnabled}
                  onCheckedChange={handleToggleCalendar}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Video className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Google Meet Links</p>
                    <p className="text-sm text-slate-600">
                      Generate Google Meet video conference links for appointments
                    </p>
                  </div>
                </div>
                <Switch
                  checked={meetEnabled}
                  onCheckedChange={handleToggleMeet}
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
    </AdminLayout>
  );
}
