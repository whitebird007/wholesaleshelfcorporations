import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { RefreshCw, Mail, TrendingUp, Users, Percent } from "lucide-react";

export default function Retention() {
  const { data: campaigns, refetch: refetchCampaigns } = trpc.admin.getRetentionCampaigns.useQuery();
  const { data: inactiveCustomers } = trpc.admin.getInactiveCustomers.useQuery();
  const { data: analytics } = trpc.admin.getCampaignAnalytics.useQuery();
  const processCampaigns = trpc.admin.processRetentionCampaigns.useMutation();

  const handleProcessCampaigns = async () => {
    try {
      const result = await processCampaigns.mutateAsync();
      toast.success(`Processed ${result.processed} customers, sent ${result.emailsSent} emails`);
      refetchCampaigns();
    } catch (error) {
      toast.error('Failed to process campaigns');
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'stage_1': return 'bg-blue-500';
      case 'stage_2': return 'bg-orange-500';
      case 'stage_3': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStageName = (stage: string) => {
    switch (stage) {
      case 'stage_1': return '90 Days (10% Off)';
      case 'stage_2': return '120 Days (15% Off)';
      case 'stage_3': return '180 Days (20% Off)';
      default: return stage;
    }
  };

  return (
    <AdminLayout>
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Customer Retention Campaigns</h1>
          <p className="text-muted-foreground">Win back inactive customers with automated email sequences</p>
        </div>
        <Button onClick={handleProcessCampaigns} disabled={processCampaigns.isPending}>
          <RefreshCw className={`mr-2 h-4 w-4 ${processCampaigns.isPending ? 'animate-spin' : ''}`} />
          Process Campaigns Now
        </Button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-500" />
              Total Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.total_campaigns || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              Reactivations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.reactivations || 0}</div>
            <p className="text-xs text-muted-foreground">
              {analytics?.total_campaigns > 0 
                ? `${((analytics.reactivations / analytics.total_campaigns) * 100).toFixed(1)}% success rate`
                : '0% success rate'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Percent className="h-4 w-4 text-purple-500" />
              Discount Codes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics?.codes_used || 0}/{analytics?.total_codes || 0}</div>
            <p className="text-xs text-muted-foreground">Codes used</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Mail className="h-4 w-4 text-orange-500" />
              Inactive Customers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inactiveCustomers?.length || 0}</div>
            <p className="text-xs text-muted-foreground">90+ days inactive</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Campaigns */}
      <Card>
        <CardHeader>
          <CardTitle>Active Campaigns</CardTitle>
          <CardDescription>Customers currently in win-back sequences</CardDescription>
        </CardHeader>
        <CardContent>
          {campaigns && campaigns.length > 0 ? (
            <div className="space-y-4">
              {campaigns.filter((c: any) => c.status === 'active').map((campaign: any) => (
                <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{campaign.customer_name || campaign.customer_email}</div>
                    <div className="text-sm text-muted-foreground">{campaign.customer_email}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Last booking: {new Date(campaign.last_booking_date).toLocaleDateString()} 
                      ({campaign.days_inactive} days ago)
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={getStageColor(campaign.campaign_stage)}>
                      {getStageName(campaign.campaign_stage)}
                    </Badge>
                    {campaign.discount_code && (
                      <div className="text-sm font-mono bg-muted px-2 py-1 rounded">
                        {campaign.discount_code}
                      </div>
                    )}
                    <div className="text-xs text-muted-foreground">
                      Last email: {campaign.last_email_sent 
                        ? new Date(campaign.last_email_sent).toLocaleDateString()
                        : 'Never'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No active campaigns. Click "Process Campaigns Now" to start.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Inactive Customers */}
      <Card>
        <CardHeader>
          <CardTitle>Inactive Customers</CardTitle>
          <CardDescription>Customers who haven't booked in 90+ days</CardDescription>
        </CardHeader>
        <CardContent>
          {inactiveCustomers && inactiveCustomers.length > 0 ? (
            <div className="space-y-2">
              {inactiveCustomers.slice(0, 10).map((customer: any) => (
                <div key={customer.email} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <div className="font-medium">{customer.name || customer.email}</div>
                    <div className="text-sm text-muted-foreground">{customer.email}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{customer.days_inactive} days inactive</div>
                    <div className="text-xs text-muted-foreground">
                      Last booking: {new Date(customer.last_booking_date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
              {inactiveCustomers.length > 10 && (
                <div className="text-center text-sm text-muted-foreground pt-2">
                  And {inactiveCustomers.length - 10} more...
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No inactive customers found.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reactivated Customers */}
      <Card>
        <CardHeader>
          <CardTitle>Reactivated Customers</CardTitle>
          <CardDescription>Customers who returned after receiving win-back emails</CardDescription>
        </CardHeader>
        <CardContent>
          {campaigns && campaigns.filter((c: any) => c.reactivated).length > 0 ? (
            <div className="space-y-2">
              {campaigns.filter((c: any) => c.reactivated).map((campaign: any) => (
                <div key={campaign.id} className="flex items-center justify-between p-3 border rounded bg-green-50">
                  <div>
                    <div className="font-medium">{campaign.customer_name || campaign.customer_email}</div>
                    <div className="text-sm text-muted-foreground">{campaign.customer_email}</div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-500">Reactivated</Badge>
                    <div className="text-xs text-muted-foreground mt-1">
                      {campaign.reactivation_date 
                        ? new Date(campaign.reactivation_date).toLocaleDateString()
                        : 'Recently'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No reactivations yet.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
    </AdminLayout>
  );
}
