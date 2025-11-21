import { useAuth } from "@/contexts/AuthContext";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gift, TrendingUp, Users, Copy, Award, Zap } from "lucide-react";
import { toast } from "sonner";

export default function LoyaltyDashboard() {
  const { user } = useAuth();
  const { data: loyaltyData, isLoading } = trpc.customer.getLoyaltyStatus.useQuery();
  const { data: rewards } = trpc.customer.getAvailableRewards.useQuery();
  const { data: pointsHistory } = trpc.customer.getPointsHistory.useQuery();
  const redeemReward = trpc.customer.redeemReward.useMutation({
    onSuccess: () => {
      toast.success("Reward redeemed successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to redeem reward");
    },
  });

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "platinum":
        return "from-purple-600 to-purple-400";
      case "gold":
        return "from-yellow-600 to-yellow-400";
      case "silver":
        return "from-gray-500 to-gray-300";
      default:
        return "from-amber-700 to-amber-600";
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "platinum":
        return "💎";
      case "gold":
        return "🏆";
      case "silver":
        return "⭐";
      default:
        return "🎯";
    }
  };

  const copyReferralLink = () => {
    if (loyaltyData?.referralCode) {
      const link = `${window.location.origin}/join?ref=${loyaltyData.referralCode}`;
      navigator.clipboard.writeText(link);
      toast.success("Referral link copied to clipboard!");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-32 bg-slate-200 rounded-lg" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-slate-200 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!loyaltyData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <Card className="border-2 border-dashed">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Join Our Loyalty Program</CardTitle>
              <CardDescription>
                Earn points on every purchase and unlock exclusive rewards
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button size="lg">Join Now</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const pointsPercentage = (loyaltyData.currentPoints / loyaltyData.pointsToNextTier) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header with Tier Status */}
        <div
          className={`bg-gradient-to-r ${getTierColor(
            loyaltyData.tier
          )} rounded-lg p-8 text-white shadow-lg`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl">{getTierIcon(loyaltyData.tier)}</span>
                <div>
                  <h1 className="text-3xl font-bold">{loyaltyData.tier.toUpperCase()} Member</h1>
                  <p className="text-white/80">Welcome back, {user?.name || "Valued Customer"}!</p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{loyaltyData.currentPoints.toLocaleString()}</div>
              <p className="text-white/80">Points Available</p>
            </div>
          </div>
        </div>

        {/* Progress to Next Tier */}
        {loyaltyData.tier !== "platinum" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Progress to {loyaltyData.nextTier?.toUpperCase()}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{loyaltyData.currentPoints.toLocaleString()} / {loyaltyData.pointsToNextTier.toLocaleString()} points</span>
                  <span className="text-sm font-medium">{Math.round(pointsPercentage)}%</span>
                </div>
                <Progress value={pointsPercentage} className="h-2" />
              </div>
              <p className="text-sm text-muted-foreground">
                Earn {(loyaltyData.pointsToNextTier - loyaltyData.currentPoints).toLocaleString()} more points to reach {loyaltyData.nextTier?.toUpperCase()} status
              </p>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lifetime Points</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loyaltyData.lifetimePoints.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Total earned</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Referral Rewards</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loyaltyData.referralCount}</div>
              <p className="text-xs text-muted-foreground">Successful referrals</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rewards Redeemed</CardTitle>
              <Gift className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loyaltyData.rewardsRedeemed}</div>
              <p className="text-xs text-muted-foreground">Total redeemed</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for Rewards and Referrals */}
        <Tabs defaultValue="rewards" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="rewards">Available Rewards</TabsTrigger>
            <TabsTrigger value="history">Points History</TabsTrigger>
            <TabsTrigger value="referral">Referral Program</TabsTrigger>
          </TabsList>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rewards?.map((reward) => (
                <Card key={reward.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{reward.name}</CardTitle>
                        <CardDescription>{reward.description}</CardDescription>
                      </div>
                      <Badge variant="secondary">{reward.pointsRequired.toLocaleString()} pts</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <p className="text-sm text-muted-foreground mb-4">{reward.details}</p>
                    <Button
                      onClick={() => redeemReward.mutate({ rewardId: reward.id })}
                      disabled={
                        loyaltyData.currentPoints < reward.pointsRequired ||
                        redeemReward.isPending
                      }
                      className="w-full"
                    >
                      {loyaltyData.currentPoints < reward.pointsRequired
                        ? `Need ${(reward.pointsRequired - loyaltyData.currentPoints).toLocaleString()} more points`
                        : "Redeem Now"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            {!rewards || rewards.length === 0 && (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No rewards available at this time
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Points History Tab */}
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Points Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pointsHistory?.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between pb-4 border-b last:border-0">
                      <div>
                        <p className="font-medium">{entry.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(entry.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className={`font-bold ${entry.points > 0 ? "text-green-600" : "text-red-600"}`}>
                        {entry.points > 0 ? "+" : ""}{entry.points}
                      </div>
                    </div>
                  ))}
                </div>
                {!pointsHistory || pointsHistory.length === 0 && (
                  <p className="text-center text-muted-foreground">No points activity yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referral Tab */}
          <TabsContent value="referral" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Share and Earn</CardTitle>
                <CardDescription>
                  Invite friends and earn bonus points for each successful referral
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-lg border">
                  <p className="text-sm text-muted-foreground mb-2">Your Referral Link</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={`${window.location.origin}/join?ref=${loyaltyData.referralCode}`}
                      readOnly
                      className="flex-1 px-3 py-2 border rounded-md bg-white text-sm"
                    />
                    <Button onClick={copyReferralLink} size="sm" variant="outline">
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Referral Rewards</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                      <span className="text-sm">Friend joins program</span>
                      <Badge>+500 points</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                      <span className="text-sm">Friend makes first purchase</span>
                      <Badge>+1000 points</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                      <span className="text-sm">Friend reaches Gold tier</span>
                      <Badge>+2000 points</Badge>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm font-medium mb-2">Your Referrals ({loyaltyData.referralCount})</p>
                  <p className="text-sm text-muted-foreground">
                    You've earned {(loyaltyData.referralCount * 500).toLocaleString()} points from referrals
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
