import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Gift, TrendingUp, Award } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function Loyalty() {
  const { data: customers, isLoading: customersLoading } = trpc.admin.getLoyaltyCustomers.useQuery();
  const { data: referrals, isLoading: referralsLoading } = trpc.admin.getReferrals.useQuery();
  const processAnniversaryMutation = trpc.admin.processAnniversaryEmails.useMutation({
    onSuccess: (data) => {
      toast.success(`Sent ${data.emailsSent} anniversary emails`);
    },
    onError: (error) => {
      toast.error(`Failed to process anniversary emails: ${error.message}`);
    },
  });

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-500';
      case 'gold': return 'bg-yellow-500';
      case 'silver': return 'bg-gray-400';
      default: return 'bg-amber-700';
    }
  };

  const getTierBadge = (tier: string) => {
    return (
      <Badge className={`${getTierColor(tier)} text-white`}>
        {tier.toUpperCase()}
      </Badge>
    );
  };

  const stats = customers ? {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.isActive).length,
    totalPoints: customers.reduce((sum, c) => sum + c.points, 0),
    totalSpent: customers.reduce((sum, c) => sum + c.totalSpent, 0),
  } : null;

  return (
    <AdminLayout>
    <div className="container py-8">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Loyalty Program</h1>
          <p className="text-muted-foreground">Manage customer loyalty and referrals</p>
        </div>
        <Button 
          onClick={() => processAnniversaryMutation.mutate()}
          disabled={processAnniversaryMutation.isPending}
        >
          {processAnniversaryMutation.isPending ? "Processing..." : "Send Anniversary Emails"}
        </Button>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCustomers}</div>
              <p className="text-xs text-muted-foreground">
                {stats.activeCustomers} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Points</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPoints.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across all customers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(stats.totalSpent / 100).toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Lifetime value
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Referrals</CardTitle>
              <Gift className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{referrals?.length || 0}</div>
              <p className="text-xs text-muted-foreground">
                Total referrals
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Loyalty Customers</CardTitle>
            <CardDescription>Top customers by points</CardDescription>
          </CardHeader>
          <CardContent>
            {customersLoading ? (
              <p className="text-center text-muted-foreground py-4">Loading customers...</p>
            ) : !customers || customers.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No loyalty customers yet</p>
            ) : (
              <div className="space-y-4">
                {customers.slice(0, 10).map((customer) => (
                  <div key={customer.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{customer.customerName}</p>
                        {getTierBadge(customer.tier)}
                      </div>
                      <p className="text-sm text-muted-foreground">{customer.customerEmail}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Code: {customer.referralCode}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{customer.points} pts</p>
                      <p className="text-sm text-muted-foreground">
                        ${(customer.totalSpent / 100).toFixed(2)} spent
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Referrals</CardTitle>
            <CardDescription>Customer referral activity</CardDescription>
          </CardHeader>
          <CardContent>
            {referralsLoading ? (
              <p className="text-center text-muted-foreground py-4">Loading referrals...</p>
            ) : !referrals || referrals.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No referrals yet</p>
            ) : (
              <div className="space-y-4">
                {referrals.slice(0, 10).map((referral) => (
                  <div key={referral.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">{referral.referrerName}</p>
                      <Badge variant={
                        referral.status === 'rewarded' ? 'default' :
                        referral.status === 'completed' ? 'secondary' : 'outline'
                      }>
                        {referral.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Referred: {referral.referredCustomerName}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {referral.bonusPoints} bonus points
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
    </AdminLayout>
  );
}
