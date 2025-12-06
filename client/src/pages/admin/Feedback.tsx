import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, ThumbsUp, ThumbsDown, Minus, AlertCircle, CheckCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";

export default function AdminFeedback() {
  const { isLoading: authLoading } = useAdminGuard();
  
  const { data: feedbackList, isLoading, refetch } = trpc.admin.getSmsFeedback.useQuery();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [adminNotes, setAdminNotes] = useState("");
  
  const updateFeedbackMutation = trpc.admin.updateSmsFeedback.useMutation({
    onSuccess: () => {
      toast.success('Feedback updated successfully');
      setEditingId(null);
      setAdminNotes("");
      refetch();
    },
    onError: (error: any) => {
      toast.error('Failed to update feedback: ' + error.message);
    },
  });

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleSaveNotes = (feedbackId: number) => {
    updateFeedbackMutation.mutate({
      feedbackId,
      adminNotes,
      followedUpAt: new Date().toISOString(),
    });
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <ThumbsUp className="w-5 h-5 text-green-600" />;
      case 'negative':
        return <ThumbsDown className="w-5 h-5 text-red-600" />;
      case 'neutral':
        return <Minus className="w-5 h-5 text-yellow-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'negative':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'neutral':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Calculate stats
  const stats = feedbackList ? {
    total: feedbackList.length,
    positive: feedbackList.filter((f: any) => f.sentiment === 'positive').length,
    negative: feedbackList.filter((f: any) => f.sentiment === 'negative').length,
    neutral: feedbackList.filter((f: any) => f.sentiment === 'neutral').length,
    requiresFollowUp: feedbackList.filter((f: any) => f.requiresFollowUp === 1 && !f.followedUpAt).length,
  } : null;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Customer Feedback
          </h1>
          <p className="text-gray-600 mt-1">SMS responses and sentiment analysis</p>
        </div>

        {/* Statistics */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Total Responses</p>
                  <p className="text-3xl font-black text-blue-600 mt-1">{stats.total}</p>
                </div>
                <MessageCircle className="w-8 h-8 text-blue-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Positive</p>
                  <p className="text-3xl font-black text-green-600 mt-1">{stats.positive}</p>
                </div>
                <ThumbsUp className="w-8 h-8 text-green-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-red-50 to-red-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Negative</p>
                  <p className="text-3xl font-black text-red-600 mt-1">{stats.negative}</p>
                </div>
                <ThumbsDown className="w-8 h-8 text-red-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Neutral</p>
                  <p className="text-3xl font-black text-yellow-600 mt-1">{stats.neutral}</p>
                </div>
                <Minus className="w-8 h-8 text-yellow-500" />
              </div>
            </Card>

            <Card className="p-4 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-bold">Needs Follow-up</p>
                  <p className="text-3xl font-black text-orange-600 mt-1">{stats.requiresFollowUp}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-orange-500" />
              </div>
            </Card>
          </div>
        )}

        {/* Feedback List */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <h2 className="text-xl font-bold mb-4">Customer Responses</h2>
          <div className="space-y-4">
            {feedbackList && feedbackList.length > 0 ? (
              feedbackList.map((feedback: any) => (
                <div
                  key={feedback.id}
                  className={`p-4 border-2 rounded-lg ${
                    feedback.requiresFollowUp === 1 && !feedback.followedUpAt
                      ? 'border-orange-300 bg-orange-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getSentimentIcon(feedback.sentiment)}
                      <div>
                        <p className="font-bold text-gray-900">
                          {feedback.customerName || 'Unknown Customer'}
                        </p>
                        <p className="text-sm text-gray-600">{feedback.customerPhone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getSentimentColor(feedback.sentiment)}`}>
                        {feedback.sentiment}
                      </span>
                      {feedback.requiresFollowUp === 1 && !feedback.followedUpAt && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700 border-2 border-orange-200">
                          Needs Follow-up
                        </span>
                      )}
                      {feedback.followedUpAt && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border-2 border-green-200 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Followed Up
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg mb-3">
                    <p className="text-gray-800 italic">"{feedback.responseText}"</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span>Received: {new Date(feedback.receivedAt).toLocaleString()}</span>
                    {feedback.campaignId && <span>Campaign ID: {feedback.campaignId}</span>}
                  </div>

                  {editingId === feedback.id ? (
                    <div className="space-y-2">
                      <Textarea
                        value={adminNotes}
                        onChange={(e) => setAdminNotes(e.target.value)}
                        placeholder="Add admin notes about this feedback..."
                        className="min-h-[80px]"
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSaveNotes(feedback.id)}
                          disabled={updateFeedbackMutation.isPending}
                          size="sm"
                        >
                          {updateFeedbackMutation.isPending ? 'Saving...' : 'Save & Mark Followed Up'}
                        </Button>
                        <Button
                          onClick={() => {
                            setEditingId(null);
                            setAdminNotes("");
                          }}
                          variant="outline"
                          size="sm"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {feedback.adminNotes && (
                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-2">
                          <p className="text-sm font-bold text-blue-900 mb-1">Admin Notes:</p>
                          <p className="text-sm text-blue-800">{feedback.adminNotes}</p>
                          {feedback.followedUpAt && (
                            <p className="text-xs text-blue-600 mt-1">
                              Followed up: {new Date(feedback.followedUpAt).toLocaleString()}
                            </p>
                          )}
                        </div>
                      )}
                      {feedback.requiresFollowUp === 1 && !feedback.followedUpAt && (
                        <Button
                          onClick={() => {
                            setEditingId(feedback.id);
                            setAdminNotes(feedback.adminNotes || "");
                          }}
                          variant="outline"
                          size="sm"
                        >
                          Add Follow-up Notes
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No customer feedback yet</p>
            )}
          </div>
        </Card>

        {/* Info Card */}
        <Card className="p-6 border-2 border-blue-200 bg-blue-50">
          <h3 className="font-bold text-blue-900 mb-2">How Feedback Collection Works</h3>
          <ul className="text-sm text-blue-800 space-y-1 ml-4 list-disc">
            <li>Customers can reply to any SMS campaign message</li>
            <li>Responses are automatically captured via Twilio webhook at /api/twilio/sms</li>
            <li>Sentiment is analyzed using keyword matching (positive, negative, neutral, unknown)</li>
            <li>Responses with negative sentiment or certain keywords are flagged for follow-up</li>
            <li>Admins can add notes and mark feedback as followed up</li>
            <li>Configure your Twilio number's webhook URL to point to: https://your-domain.com/api/twilio/sms</li>
          </ul>
        </Card>
      </div>
    </AdminLayout>
  );
}
