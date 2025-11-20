import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function Survey() {
  const { token } = useParams();
  const [, setLocation] = useLocation();
  const [submitted, setSubmitted] = useState(false);

  const [overallRating, setOverallRating] = useState(0);
  const [repRating, setRepRating] = useState(0);
  const [repFeedback, setRepFeedback] = useState("");
  const [communicationRating, setCommunicationRating] = useState(0);
  const [professionalismRating, setProfessionalismRating] = useState(0);
  const [knowledgeRating, setKnowledgeRating] = useState(0);
  const [generalFeedback, setGeneralFeedback] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(null);

  const { data: survey, isLoading } = trpc.surveys.getSurveyByToken.useQuery(
    { token: token || "" },
    { enabled: !!token }
  );

  const submitSurvey = trpc.surveys.submitSurveyResponse.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Thank you for your feedback!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!token || overallRating === 0 || repRating === 0 || wouldRecommend === null) {
      toast.error("Please complete all required fields");
      return;
    }

    submitSurvey.mutate({
      token,
      overallRating,
      repRating,
      repFeedback,
      communicationRating: communicationRating || undefined,
      professionalismRating: professionalismRating || undefined,
      knowledgeRating: knowledgeRating || undefined,
      generalFeedback,
      suggestions,
      wouldRecommend,
    });
  };

  const StarRating = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="focus:outline-none"
        >
          <Star
            className={`w-8 h-8 ${
              star <= value ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        </button>
      ))}
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading survey...</p>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Survey Not Found</h2>
          <p className="text-muted-foreground">
            This survey link is invalid or has expired.
          </p>
        </Card>
      </div>
    );
  }

  if (survey.isCompleted === 1 || submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
        <Card className="p-8 max-w-md text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
          <p className="text-muted-foreground">
            Your feedback has been submitted successfully. We appreciate your time!
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">We'd Love Your Feedback!</h1>
            <p className="text-muted-foreground">
              Hi {survey.customerName}, please take 2 minutes to share your experience
              with {survey.repName}.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <Label className="text-lg">Overall Experience *</Label>
              <p className="text-sm text-muted-foreground mb-2">
                How would you rate your overall experience?
              </p>
              <StarRating value={overallRating} onChange={setOverallRating} />
            </div>

            <div>
              <Label className="text-lg">Sales Representative *</Label>
              <p className="text-sm text-muted-foreground mb-2">
                How would you rate {survey.repName}?
              </p>
              <StarRating value={repRating} onChange={setRepRating} />
            </div>

            <div>
              <Label>Feedback about {survey.repName}</Label>
              <Textarea
                value={repFeedback}
                onChange={(e) => setRepFeedback(e.target.value)}
                placeholder="Tell us about your experience..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm">Communication</Label>
                <StarRating value={communicationRating} onChange={setCommunicationRating} />
              </div>
              <div>
                <Label className="text-sm">Professionalism</Label>
                <StarRating value={professionalismRating} onChange={setProfessionalismRating} />
              </div>
              <div>
                <Label className="text-sm">Knowledge</Label>
                <StarRating value={knowledgeRating} onChange={setKnowledgeRating} />
              </div>
            </div>

            <div>
              <Label>General Feedback</Label>
              <Textarea
                value={generalFeedback}
                onChange={(e) => setGeneralFeedback(e.target.value)}
                placeholder="Any additional comments..."
                rows={3}
              />
            </div>

            <div>
              <Label>Suggestions for Improvement</Label>
              <Textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                placeholder="How can we improve?"
                rows={3}
              />
            </div>

            <div>
              <Label className="text-lg">Would you recommend us? *</Label>
              <div className="flex gap-4 mt-2">
                <Button
                  type="button"
                  variant={wouldRecommend === true ? "default" : "outline"}
                  onClick={() => setWouldRecommend(true)}
                  className="flex-1"
                >
                  Yes
                </Button>
                <Button
                  type="button"
                  variant={wouldRecommend === false ? "default" : "outline"}
                  onClick={() => setWouldRecommend(false)}
                  className="flex-1"
                >
                  No
                </Button>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={submitSurvey.isPending}
              className="w-full"
              size="lg"
            >
              {submitSurvey.isPending ? "Submitting..." : "Submit Feedback"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
