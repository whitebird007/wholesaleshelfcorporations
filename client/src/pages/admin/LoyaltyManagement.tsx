import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Award, Gift, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function LoyaltyManagement() {
  const { data: tiers, refetch: refetchTiers } = trpc.admin.getLoyaltyTiers.useQuery();
  const { data: rewards, refetch: refetchRewards } = trpc.admin.getLoyaltyRewards.useQuery();
  const { data: analytics } = trpc.admin.getLoyaltyAnalytics.useQuery();

  const [tierDialog, setTierDialog] = useState(false);
  const [rewardDialog, setRewardDialog] = useState(false);
  const [editingTier, setEditingTier] = useState<any>(null);
  const [editingReward, setEditingReward] = useState<any>(null);
  const [deletingTier, setDeletingTier] = useState<string | null>(null);
  const [deletingReward, setDeletingReward] = useState<string | null>(null);

  const [tierForm, setTierForm] = useState({ name: "", minPoints: 0, discountPercent: 0, benefits: "" });
  const [rewardForm, setRewardForm] = useState({ name: "", pointsRequired: 0, description: "", details: "" });

  const createTier = trpc.admin.createLoyaltyTier.useMutation({
    onSuccess: () => {
      toast.success("Tier created successfully");
      setTierDialog(false);
      setTierForm({ name: "", minPoints: 0, discountPercent: 0, benefits: "" });
      refetchTiers();
    },
    onError: (error) => toast.error(error.message),
  });

  const updateTier = trpc.admin.updateLoyaltyTier.useMutation({
    onSuccess: () => {
      toast.success("Tier updated successfully");
      setTierDialog(false);
      setEditingTier(null);
      setTierForm({ name: "", minPoints: 0, discountPercent: 0, benefits: "" });
      refetchTiers();
    },
    onError: (error) => toast.error(error.message),
  });

  const deleteTier = trpc.admin.deleteLoyaltyTier.useMutation({
    onSuccess: () => {
      toast.success("Tier deleted successfully");
      setDeletingTier(null);
      refetchTiers();
    },
    onError: (error) => toast.error(error.message),
  });

  const createReward = trpc.admin.createLoyaltyReward.useMutation({
    onSuccess: () => {
      toast.success("Reward created successfully");
      setRewardDialog(false);
      setRewardForm({ name: "", pointsRequired: 0, description: "", details: "" });
      refetchRewards();
    },
    onError: (error) => toast.error(error.message),
  });

  const updateReward = trpc.admin.updateLoyaltyReward.useMutation({
    onSuccess: () => {
      toast.success("Reward updated successfully");
      setRewardDialog(false);
      setEditingReward(null);
      setRewardForm({ name: "", pointsRequired: 0, description: "", details: "" });
      refetchRewards();
    },
    onError: (error) => toast.error(error.message),
  });

  const deleteReward = trpc.admin.deleteLoyaltyReward.useMutation({
    onSuccess: () => {
      toast.success("Reward deleted successfully");
      setDeletingReward(null);
      refetchRewards();
    },
    onError: (error) => toast.error(error.message),
  });

  const handleSaveTier = () => {
    if (!tierForm.name || tierForm.minPoints < 0) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (editingTier) {
      updateTier.mutate({ id: editingTier.id, ...tierForm });
    } else {
      createTier.mutate(tierForm);
    }
  };

  const handleSaveReward = () => {
    if (!rewardForm.name || rewardForm.pointsRequired <= 0) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (editingReward) {
      updateReward.mutate({ id: editingReward.id, ...rewardForm });
    } else {
      createReward.mutate(rewardForm);
    }
  };

  const handleEditTier = (tier: any) => {
    setEditingTier(tier);
    setTierForm({
      name: tier.name,
      minPoints: tier.minPoints,
      discountPercent: tier.discountPercent,
      benefits: tier.benefits || "",
    });
    setTierDialog(true);
  };

  const handleEditReward = (reward: any) => {
    setEditingReward(reward);
    setRewardForm({
      name: reward.name,
      pointsRequired: reward.pointsRequired,
      description: reward.description,
      details: reward.details || "",
    });
    setRewardDialog(true);
  };

  const handleCloseTierDialog = () => {
    setTierDialog(false);
    setEditingTier(null);
    setTierForm({ name: "", minPoints: 0, discountPercent: 0, benefits: "" });
  };

  const handleCloseRewardDialog = () => {
    setRewardDialog(false);
    setEditingReward(null);
    setRewardForm({ name: "", pointsRequired: 0, description: "", details: "" });
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Loyalty Program Management</h1>
          <p className="text-muted-foreground">Configure tiers, rewards, and loyalty settings</p>
        </div>

        {/* Analytics Cards */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Members</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.activeMembers}</div>
                <p className="text-xs text-muted-foreground">In loyalty program</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Points Issued</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.totalPointsIssued.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">All time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rewards Redeemed</CardTitle>
                <Gift className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{analytics.rewardsRedeemed}</div>
                <p className="text-xs text-muted-foreground">Total redemptions</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tabs */}
        <Tabs defaultValue="tiers" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="tiers">Loyalty Tiers</TabsTrigger>
            <TabsTrigger value="rewards">Rewards Catalog</TabsTrigger>
          </TabsList>

          {/* Tiers Tab */}
          <TabsContent value="tiers" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Manage Loyalty Tiers</h2>
              <Dialog open={tierDialog} onOpenChange={setTierDialog}>
                <DialogTrigger asChild>
                  <Button onClick={() => handleCloseTierDialog()}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Tier
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingTier ? "Edit Tier" : "Create New Tier"}</DialogTitle>
                    <DialogDescription>
                      Configure loyalty tier settings and benefits
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Tier Name</label>
                      <Input
                        value={tierForm.name}
                        onChange={(e) => setTierForm({ ...tierForm, name: e.target.value })}
                        placeholder="e.g., Gold, Platinum"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Minimum Points Required</label>
                      <Input
                        type="number"
                        value={tierForm.minPoints}
                        onChange={(e) => setTierForm({ ...tierForm, minPoints: parseInt(e.target.value) })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Discount Percentage</label>
                      <Input
                        type="number"
                        value={tierForm.discountPercent}
                        onChange={(e) => setTierForm({ ...tierForm, discountPercent: parseInt(e.target.value) })}
                        min="0"
                        max="100"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Benefits</label>
                      <Textarea
                        value={tierForm.benefits}
                        onChange={(e) => setTierForm({ ...tierForm, benefits: e.target.value })}
                        placeholder="List tier benefits..."
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSaveTier}
                        disabled={createTier.isPending || updateTier.isPending}
                        className="flex-1"
                      >
                        {editingTier ? "Update" : "Create"}
                      </Button>
                      <Button onClick={handleCloseTierDialog} variant="outline" className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tiers?.map((tier) => (
                <Card key={tier.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{tier.name}</CardTitle>
                        <CardDescription>{tier.minPoints.toLocaleString()} points minimum</CardDescription>
                      </div>
                      <Badge variant="secondary">{tier.discountPercent}% off</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm">{tier.benefits}</p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditTier(tier)}
                        className="flex-1"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeletingTier(tier.id)}
                        className="flex-1"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {!tiers || tiers.length === 0 && (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No tiers configured yet
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Manage Rewards</h2>
              <Dialog open={rewardDialog} onOpenChange={setRewardDialog}>
                <DialogTrigger asChild>
                  <Button onClick={() => handleCloseRewardDialog()}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Reward
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingReward ? "Edit Reward" : "Create New Reward"}</DialogTitle>
                    <DialogDescription>
                      Add a new reward that customers can redeem with points
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Reward Name</label>
                      <Input
                        value={rewardForm.name}
                        onChange={(e) => setRewardForm({ ...rewardForm, name: e.target.value })}
                        placeholder="e.g., $50 Discount"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Points Required</label>
                      <Input
                        type="number"
                        value={rewardForm.pointsRequired}
                        onChange={(e) => setRewardForm({ ...rewardForm, pointsRequired: parseInt(e.target.value) })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <Input
                        value={rewardForm.description}
                        onChange={(e) => setRewardForm({ ...rewardForm, description: e.target.value })}
                        placeholder="Short description"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Details</label>
                      <Textarea
                        value={rewardForm.details}
                        onChange={(e) => setRewardForm({ ...rewardForm, details: e.target.value })}
                        placeholder="Detailed reward information..."
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleSaveReward}
                        disabled={createReward.isPending || updateReward.isPending}
                        className="flex-1"
                      >
                        {editingReward ? "Update" : "Create"}
                      </Button>
                      <Button onClick={handleCloseRewardDialog} variant="outline" className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rewards?.map((reward) => (
                <Card key={reward.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{reward.name}</CardTitle>
                        <CardDescription>{reward.description}</CardDescription>
                      </div>
                      <Badge>{reward.pointsRequired.toLocaleString()} pts</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm">{reward.details}</p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditReward(reward)}
                        className="flex-1"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setDeletingReward(reward.id)}
                        className="flex-1"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {!rewards || rewards.length === 0 && (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No rewards configured yet
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Delete Tier Dialog */}
        <AlertDialog open={!!deletingTier} onOpenChange={(open) => !open && setDeletingTier(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Tier</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this tier? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex gap-2">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deletingTier && deleteTier.mutate({ id: deletingTier })}
                disabled={deleteTier.isPending}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>

        {/* Delete Reward Dialog */}
        <AlertDialog open={!!deletingReward} onOpenChange={(open) => !open && setDeletingReward(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Reward</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this reward? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex gap-2">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deletingReward && deleteReward.mutate({ id: deletingReward })}
                disabled={deleteReward.isPending}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
}
