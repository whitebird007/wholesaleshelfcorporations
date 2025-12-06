import { useState } from "react";
import { trpc } from "@/lib/trpc";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Trash2, Plus, Edit2, Zap, Gift, Users, Trophy } from "lucide-react";
import { toast } from "sonner";

type RuleType = 
  | "appointment_completed"
  | "referral_join"
  | "referral_purchase"
  | "tier_upgrade"
  | "birthday"
  | "anniversary"
  | "manual_adjustment";

export default function LoyaltyRules() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<any>(null);
  const [formData, setFormData] = useState({
    ruleType: "appointment_completed" as RuleType,
    pointsAwarded: 100,
    description: "",
    isActive: true,
    multiplier: 1,
  });

  const { data: rules, isLoading } = trpc.admin.getLoyaltyRules.useQuery();

  const createRule = trpc.admin.createLoyaltyRule.useMutation({
    onSuccess: () => {
      toast.success("Rule created successfully!");
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create rule");
    },
  });

  const updateRule = trpc.admin.updateLoyaltyRule.useMutation({
    onSuccess: () => {
      toast.success("Rule updated successfully!");
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update rule");
    },
  });

  const deleteRule = trpc.admin.deleteLoyaltyRule.useMutation({
    onSuccess: () => {
      toast.success("Rule deleted successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete rule");
    },
  });

  const resetForm = () => {
    setFormData({
      ruleType: "appointment_completed",
      pointsAwarded: 100,
      description: "",
      isActive: true,
      multiplier: 1,
    });
    setEditingRule(null);
  };

  const handleSubmit = async () => {
    if (!formData.description) {
      toast.error("Please enter a description");
      return;
    }

    if (editingRule) {
      await updateRule.mutateAsync({
        id: editingRule.id,
        ...formData,
      });
    } else {
      await createRule.mutateAsync(formData);
    }
  };

  const handleEdit = (rule: any) => {
    setEditingRule(rule);
    setFormData({
      ruleType: rule.ruleType,
      pointsAwarded: rule.pointsAwarded,
      description: rule.description,
      isActive: rule.isActive === 1,
      multiplier: rule.multiplier,
    });
    setIsDialogOpen(true);
  };

  const getRuleIcon = (type: RuleType) => {
    switch (type) {
      case "appointment_completed":
        return <Trophy className="w-4 h-4" />;
      case "referral_join":
        return <Users className="w-4 h-4" />;
      case "referral_purchase":
        return <Gift className="w-4 h-4" />;
      case "birthday":
        return <Zap className="w-4 h-4" />;
      default:
        return <Gift className="w-4 h-4" />;
    }
  };

  const getRuleLabel = (type: RuleType) => {
    const labels: Record<RuleType, string> = {
      appointment_completed: "Appointment Completed",
      referral_join: "Referral Join",
      referral_purchase: "Referral Purchase",
      tier_upgrade: "Tier Upgrade",
      birthday: "Birthday Bonus",
      anniversary: "Anniversary",
      manual_adjustment: "Manual Adjustment",
    };
    return labels[type];
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Loyalty Point Rules</h1>
          <p className="text-gray-600 mt-2">
            Configure how customers earn loyalty points based on their actions
          </p>
        </div>

        {/* Add Rule Button */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-gradient-to-r from-blue-600 to-purple-600"
              onClick={() => resetForm()}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Rule
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingRule ? "Edit Rule" : "Create New Rule"}
              </DialogTitle>
              <DialogDescription>
                Define how points are awarded for customer actions
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="ruleType">Rule Type</Label>
                <Select
                  value={formData.ruleType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, ruleType: value as RuleType })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="appointment_completed">
                      Appointment Completed
                    </SelectItem>
                    <SelectItem value="referral_join">Referral Join</SelectItem>
                    <SelectItem value="referral_purchase">
                      Referral Purchase
                    </SelectItem>
                    <SelectItem value="tier_upgrade">Tier Upgrade</SelectItem>
                    <SelectItem value="birthday">Birthday Bonus</SelectItem>
                    <SelectItem value="anniversary">Anniversary</SelectItem>
                    <SelectItem value="manual_adjustment">
                      Manual Adjustment
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="pointsAwarded">Points Awarded</Label>
                <Input
                  id="pointsAwarded"
                  type="number"
                  value={formData.pointsAwarded}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      pointsAwarded: parseInt(e.target.value) || 0,
                    })
                  }
                  min="0"
                />
              </div>

              <div>
                <Label htmlFor="multiplier">Multiplier</Label>
                <Input
                  id="multiplier"
                  type="number"
                  value={formData.multiplier}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      multiplier: parseFloat(e.target.value) || 1,
                    })
                  }
                  min="0.1"
                  step="0.1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Multiply points by this value (e.g., 1.5 for 50% bonus)
                </p>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="e.g., Award 100 points when customer completes an appointment"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="isActive">Active</Label>
                <Switch
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, isActive: checked })
                  }
                />
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                disabled={createRule.isPending || updateRule.isPending}
              >
                {editingRule ? "Update Rule" : "Create Rule"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Rules List */}
        <div className="grid gap-6">
          {isLoading ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center text-gray-500">Loading rules...</div>
              </CardContent>
            </Card>
          ) : rules && rules.length > 0 ? (
            rules.map((rule) => (
              <Card key={rule.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        {getRuleIcon(rule.ruleType)}
                      </div>
                      <div>
                        <CardTitle className="text-lg">
                          {getRuleLabel(rule.ruleType)}
                        </CardTitle>
                        <CardDescription>{rule.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge
                        variant={rule.isActive ? "default" : "secondary"}
                      >
                        {rule.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Points</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {rule.pointsAwarded}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Multiplier</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {rule.multiplier}x
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Effective Points</p>
                      <p className="text-2xl font-bold text-green-600">
                        {Math.round(rule.pointsAwarded * rule.multiplier)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(rule)}
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() =>
                        deleteRule.mutate({ id: rule.id })
                      }
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center text-gray-500">
                  No rules configured yet. Create your first rule to get started.
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Default Rules Info */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-base">Default Rules</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <strong>Appointment Completed:</strong> Award points when a customer completes an appointment
            </p>
            <p>
              <strong>Referral Join:</strong> Award points when a referred customer joins
            </p>
            <p>
              <strong>Referral Purchase:</strong> Award points when a referred customer makes a purchase
            </p>
            <p>
              <strong>Birthday Bonus:</strong> Award bonus points on customer's birthday
            </p>
            <p>
              <strong>Tier Upgrade:</strong> Award bonus points when customer reaches a new tier
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
