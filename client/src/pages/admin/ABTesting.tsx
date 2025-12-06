import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TestTube, Plus, Trophy, TrendingUp, Send } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";

export default function AdminABTesting() {
  const { isLoading: authLoading } = useAdminGuard();
  
  const { data: variants, isLoading, refetch } = trpc.admin.getCampaignVariants.useQuery();
  const [isCreating, setIsCreating] = useState(false);
  const [newVariant, setNewVariant] = useState<{
    campaignType: '7day_followup' | '30day_engagement' | 'custom';
    variantName: string;
    messageTemplate: string;
    notes: string;
  }>({
    campaignType: '7day_followup',
    variantName: '',
    messageTemplate: '',
    notes: '',
  });

  const createVariantMutation = trpc.admin.createCampaignVariant.useMutation({
    onSuccess: () => {
      toast.success('Variant created successfully');
      setIsCreating(false);
      setNewVariant({
        campaignType: '7day_followup',
        variantName: '',
        messageTemplate: '',
        notes: '',
      });
      refetch();
    },
    onError: (error: any) => {
      toast.error('Failed to create variant: ' + error.message);
    },
  });

  const toggleVariantMutation = trpc.admin.toggleCampaignVariant.useMutation({
    onSuccess: () => {
      toast.success('Variant status updated');
      refetch();
    },
    onError: (error: any) => {
      toast.error('Failed to update variant: ' + error.message);
    },
  });

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleCreateVariant = () => {
    if (!newVariant.variantName || !newVariant.messageTemplate) {
      toast.error('Please fill in all required fields');
      return;
    }
    createVariantMutation.mutate(newVariant);
  };

  const handleToggleVariant = (variantId: number, currentStatus: number) => {
    toggleVariantMutation.mutate({
      variantId,
      isActive: currentStatus === 1 ? 0 : 1,
    });
  };

  // Group variants by campaign type
  const variantsByType = variants ? {
    '7day_followup': variants.filter((v: any) => v.campaignType === '7day_followup'),
    '30day_engagement': variants.filter((v: any) => v.campaignType === '30day_engagement'),
    'custom': variants.filter((v: any) => v.campaignType === 'custom'),
  } : { '7day_followup': [], '30day_engagement': [], 'custom': [] };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              A/B Testing
            </h1>
            <p className="text-gray-600 mt-1">Test and optimize SMS campaign messages</p>
          </div>
          <Button
            onClick={() => setIsCreating(!isCreating)}
            className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            {isCreating ? 'Cancel' : 'Create Variant'}
          </Button>
        </div>

        {/* Create Variant Form */}
        {isCreating && (
          <Card className="p-6 border-2 border-primary shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TestTube className="w-5 h-5" />
              Create New Message Variant
            </h2>
            <div className="space-y-4">
              <div>
                <Label>Campaign Type</Label>
                <Select
                  value={newVariant.campaignType}
                  onValueChange={(value: '7day_followup' | '30day_engagement' | 'custom') => setNewVariant({ ...newVariant, campaignType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7day_followup">7-Day Follow-up</SelectItem>
                    <SelectItem value="30day_engagement">30-Day Engagement</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Variant Name</Label>
                <Input
                  value={newVariant.variantName}
                  onChange={(e) => setNewVariant({ ...newVariant, variantName: e.target.value })}
                  placeholder="e.g., Variant A - Friendly Tone"
                />
              </div>

              <div>
                <Label>Message Template</Label>
                <Textarea
                  value={newVariant.messageTemplate}
                  onChange={(e) => setNewVariant({ ...newVariant, messageTemplate: e.target.value })}
                  placeholder="Use {{name}} and {{corporationName}} as placeholders..."
                  className="min-h-[120px]"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Available placeholders: {"{{name}}"}, {"{{corporationName}}"}
                </p>
              </div>

              <div>
                <Label>Notes (Optional)</Label>
                <Textarea
                  value={newVariant.notes}
                  onChange={(e) => setNewVariant({ ...newVariant, notes: e.target.value })}
                  placeholder="Testing hypothesis, target audience, etc..."
                  className="min-h-[80px]"
                />
              </div>

              <Button
                onClick={handleCreateVariant}
                disabled={createVariantMutation.isPending}
                className="w-full"
              >
                {createVariantMutation.isPending ? 'Creating...' : 'Create Variant'}
              </Button>
            </div>
          </Card>
        )}

        {/* Variants by Campaign Type */}
        {Object.entries(variantsByType).map(([type, typeVariants]: [string, any]) => {
          const typeName = type === '7day_followup' ? '7-Day Follow-up' : type === '30day_engagement' ? '30-Day Engagement' : 'Custom';
          
          return (
            <Card key={type} className="p-6 border-2 border-gray-200 shadow-lg bg-white">
              <h2 className="text-xl font-bold mb-4">{typeName} Variants</h2>
              
              {typeVariants.length > 0 ? (
                <div className="space-y-4">
                  {typeVariants.map((variant: any) => {
                    const responseRate = variant.timesSent > 0 ? (variant.responsesReceived / variant.timesSent * 100).toFixed(1) : 0;
                    const positiveRate = variant.responsesReceived > 0 ? (variant.positiveResponses / variant.responsesReceived * 100).toFixed(1) : 0;
                    
                    return (
                      <div
                        key={variant.id}
                        className={`p-4 border-2 rounded-lg ${
                          variant.isActive === 1 ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-gray-900">{variant.variantName}</h3>
                            <p className="text-xs text-gray-500">
                              Created {new Date(variant.createdAt).toLocaleDateString()}
                              {variant.createdBy && ` by ${variant.createdBy}`}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              variant.isActive === 1
                                ? 'bg-green-100 text-green-700 border-2 border-green-200'
                                : 'bg-gray-100 text-gray-700 border-2 border-gray-200'
                            }`}>
                              {variant.isActive === 1 ? 'Active' : 'Inactive'}
                            </span>
                            <Button
                              onClick={() => handleToggleVariant(variant.id, variant.isActive)}
                              variant="outline"
                              size="sm"
                            >
                              {variant.isActive === 1 ? 'Deactivate' : 'Activate'}
                            </Button>
                          </div>
                        </div>

                        <div className="p-3 bg-white rounded-lg border border-gray-200 mb-3">
                          <p className="text-sm text-gray-800">{variant.messageTemplate}</p>
                        </div>

                        {variant.notes && (
                          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-3">
                            <p className="text-xs font-bold text-blue-900 mb-1">Notes:</p>
                            <p className="text-sm text-blue-800">{variant.notes}</p>
                          </div>
                        )}

                        <div className="grid grid-cols-4 gap-3">
                          <div className="p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <Send className="w-4 h-4 text-blue-600" />
                              <p className="text-xs text-gray-600 font-bold">Sent</p>
                            </div>
                            <p className="text-xl font-black text-blue-600">{variant.timesSent}</p>
                          </div>

                          <div className="p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <TrendingUp className="w-4 h-4 text-green-600" />
                              <p className="text-xs text-gray-600 font-bold">Responses</p>
                            </div>
                            <p className="text-xl font-black text-green-600">{variant.responsesReceived}</p>
                          </div>

                          <div className="p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <Trophy className="w-4 h-4 text-purple-600" />
                              <p className="text-xs text-gray-600 font-bold">Response Rate</p>
                            </div>
                            <p className="text-xl font-black text-purple-600">{responseRate}%</p>
                          </div>

                          <div className="p-3 bg-white rounded-lg border border-gray-200">
                            <div className="flex items-center gap-2 mb-1">
                              <Trophy className="w-4 h-4 text-pink-600" />
                              <p className="text-xs text-gray-600 font-bold">Positive Rate</p>
                            </div>
                            <p className="text-xl font-black text-pink-600">{positiveRate}%</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-8">No variants created for this campaign type</p>
              )}
            </Card>
          );
        })}

        {/* Info Card */}
        <Card className="p-6 border-2 border-blue-200 bg-blue-50">
          <h3 className="font-bold text-blue-900 mb-2">How A/B Testing Works</h3>
          <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
            <li>Create multiple message variants for each campaign type (7-day, 30-day, custom)</li>
            <li>When a campaign is scheduled, the system randomly selects an active variant</li>
            <li>Track performance metrics: times sent, responses received, response rate, positive sentiment rate</li>
            <li>Compare variants to identify which messages generate better engagement</li>
            <li>Deactivate underperforming variants and keep only the winners</li>
            <li>Use placeholders {"{{name}}"} and {"{{corporationName}}"} for personalization</li>
          </ul>
        </Card>
      </div>
    </AdminLayout>
  );
}
