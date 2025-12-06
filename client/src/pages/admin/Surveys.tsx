import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Star, TrendingUp, CheckCircle, Send } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Surveys() {
  const { data: stats } = trpc.admin.getSurveyStats.useQuery();
  const { data: responses } = trpc.admin.getSurveyResponses.useQuery();

  const StarDisplay = ({ rating }: { rating: number }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  return (
    <AdminLayout>
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Customer Satisfaction Surveys</h1>
        <p className="text-muted-foreground">
          Track customer feedback and satisfaction metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Send className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Surveys Sent</p>
              <p className="text-2xl font-bold">{stats?.totalSent || 0}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
              <p className="text-2xl font-bold">
                {stats?.completionRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Rating</p>
              <p className="text-2xl font-bold">
                {stats?.avgOverallRating.toFixed(1)}/5
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Would Recommend</p>
              <p className="text-2xl font-bold">
                {stats?.recommendRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Feedback</h2>
        <div className="space-y-4">
          {responses?.map((response: any) => (
            <Card key={response.id} className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold">{response.customerName}</p>
                  <p className="text-sm text-muted-foreground">
                    Sales Rep: {response.repName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(response.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Overall</p>
                  <StarDisplay rating={response.overallRating} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Rep Rating</p>
                  <StarDisplay rating={response.repRating} />
                </div>
                {response.communicationRating && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Communication</p>
                    <StarDisplay rating={response.communicationRating} />
                  </div>
                )}
                {response.professionalismRating && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Professionalism</p>
                    <StarDisplay rating={response.professionalismRating} />
                  </div>
                )}
              </div>

              {response.repFeedback && (
                <div className="mb-2">
                  <p className="text-sm font-medium mb-1">Rep Feedback:</p>
                  <p className="text-sm text-muted-foreground">{response.repFeedback}</p>
                </div>
              )}

              {response.generalFeedback && (
                <div className="mb-2">
                  <p className="text-sm font-medium mb-1">General Feedback:</p>
                  <p className="text-sm text-muted-foreground">{response.generalFeedback}</p>
                </div>
              )}

              {response.suggestions && (
                <div>
                  <p className="text-sm font-medium mb-1">Suggestions:</p>
                  <p className="text-sm text-muted-foreground">{response.suggestions}</p>
                </div>
              )}

              <div className="mt-3 pt-3 border-t">
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    response.wouldRecommend === 1
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {response.wouldRecommend === 1 ? "Would Recommend" : "Would Not Recommend"}
                </span>
              </div>
            </Card>
          ))}
          {!responses || responses.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No survey responses yet
            </p>
          )}
        </div>
      </Card>
    </div>
    </AdminLayout>
  );
}
