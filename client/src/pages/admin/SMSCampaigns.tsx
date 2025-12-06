import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Send, XCircle, CheckCircle, Clock, AlertCircle, MessageCircle, TestTube } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function AdminSMSCampaigns() {
  const { isLoading: authLoading } = useAdminGuard();
  
  const { data: campaigns, isLoading, refetch } = trpc.admin.getSmsCampaigns.useQuery();
  const { data: stats } = trpc.admin.getSmsCampaignStats.useQuery();
  
  const processCampaignsMutation = trpc.admin.processPendingSmsCampaigns.useMutation({
    onSuccess: () => {
      toast.success('SMS campaigns processed successfully');
      refetch();
    },
    onError: (error) => {
      toast.error('Failed to process campaigns: ' + error.message);
    },
  });

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleProcessCampaigns = () => {
    processCampaignsMutation.mutate();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              SMS Campaigns
            </h1>
            <p className="text-gray-600 mt-1">Manage automated follow-up SMS campaigns</p>
          </div>
          <div className="flex gap-3">
            <Link href="/admin/abtesting">
              <Button variant="outline" className="gap-2">
                <TestTube className="w-4 h-4" />
                A/B Testing
              </Button>
            </Link>
            <Link href="/admin/feedback">
              <Button variant="outline" className="gap-2">
                <MessageCircle className="w-4 h-4" />
                View Feedback
              </Button>
            </Link>
            <Button
              onClick={handleProcessCampaigns}
              disabled={processCampaignsMutation.isPending}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2"
            >
              <Send className="w-4 h-4" />
              {processCampaignsMutation.isPending ? 'Processing...' : 'Process Pending Campaigns'}
            </Button>
          </div>
        </div>

        {/* Statistics */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Total Campaigns</p>
                  <p className="text-3xl font-black text-blue-600 mt-1">{stats.total}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-blue-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Pending</p>
                  <p className="text-3xl font-black text-yellow-600 mt-1">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Sent</p>
                  <p className="text-3xl font-black text-green-600 mt-1">{stats.sent}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-red-50 to-red-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Failed</p>
                  <p className="text-3xl font-black text-red-600 mt-1">{stats.failed}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Cancelled</p>
                  <p className="text-3xl font-black text-gray-600 mt-1">{stats.cancelled}</p>
                </div>
                <XCircle className="w-8 h-8 text-gray-500" />
              </div>
            </Card>
          </div>
        )}

        {/* Campaign Type Breakdown */}
        {stats && (
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <h2 className="text-xl font-bold mb-4">Campaign Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                <p className="text-sm font-bold text-gray-700">7-Day Follow-up</p>
                <p className="text-2xl font-black text-purple-600 mt-2">{stats.byType['7day_followup']}</p>
                <p className="text-xs text-gray-500 mt-1">Post-purchase engagement</p>
              </div>

              <div className="p-4 bg-cyan-50 rounded-lg border-2 border-cyan-200">
                <p className="text-sm font-bold text-gray-700">30-Day Engagement</p>
                <p className="text-2xl font-black text-cyan-600 mt-2">{stats.byType['30day_engagement']}</p>
                <p className="text-xs text-gray-500 mt-1">Long-term retention</p>
              </div>

              <div className="p-4 bg-pink-50 rounded-lg border-2 border-pink-200">
                <p className="text-sm font-bold text-gray-700">Custom Campaigns</p>
                <p className="text-2xl font-black text-pink-600 mt-2">{stats.byType.custom}</p>
                <p className="text-xs text-gray-500 mt-1">Manual campaigns</p>
              </div>
            </div>
          </Card>
        )}

        {/* Campaigns List */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <h2 className="text-xl font-bold mb-4">Recent Campaigns</h2>
          <div className="space-y-3">
            {campaigns && campaigns.length > 0 ? (
              campaigns.slice(0, 20).map((campaign: any) => (
                <div
                  key={campaign.id}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-bold text-gray-700">
                          {campaign.customerName}
                        </span>
                        <span className="text-xs text-gray-500">
                          {campaign.customerPhone}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          campaign.status === 'sent'
                            ? 'bg-green-100 text-green-700'
                            : campaign.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : campaign.status === 'failed'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {campaign.status}
                        </span>
                        <span className="px-2 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
                          {campaign.campaignType.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{campaign.messageTemplate}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Scheduled: {new Date(campaign.scheduledFor).toLocaleString()}</span>
                        {campaign.sentAt && (
                          <span>Sent: {new Date(campaign.sentAt).toLocaleString()}</span>
                        )}
                      </div>
                      {campaign.errorMessage && (
                        <p className="text-xs text-red-600 mt-2">Error: {campaign.errorMessage}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No campaigns found</p>
            )}
          </div>
        </Card>

        {/* Info Card */}
        <Card className="p-6 border-2 border-blue-200 bg-blue-50">
          <h3 className="font-bold text-blue-900 mb-2">How SMS Campaigns Work</h3>
          <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
            <li>Campaigns are automatically scheduled when a reservation is created</li>
            <li>7-day follow-up: Sent one week after purchase to check customer satisfaction</li>
            <li>30-day engagement: Sent one month after purchase to encourage repeat business</li>
            <li>Campaigns respect customer SMS preferences (can be disabled in customer settings)</li>
            <li>Click "Process Pending Campaigns" to manually trigger sending of due campaigns</li>
            <li>Failed campaigns can be retried or cancelled from this dashboard</li>
          </ul>
        </Card>
      </div>
    </AdminLayout>
  );
}
