import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import StrategyCallBooking from "@/components/StrategyCallBooking";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function BookWithRep() {
  const [, params] = useRoute("/book/:repSlug");
  const [salesRep, setSalesRep] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { data: allReps } = trpc.customer.getActiveSalesReps.useQuery();

  useEffect(() => {
    if (allReps && params?.repSlug) {
      const rep = allReps.find((r: any) => r.slug === params.repSlug);
      setSalesRep(rep || null);
      setLoading(false);
      
      if (rep) {
        fetch('/api/track-booking-click', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            repId: rep.id,
            repSlug: params.repSlug,
            referrerUrl: document.referrer,
            userAgent: navigator.userAgent,
          }),
        }).catch(err => console.error('Failed to track click:', err));
      }
    } else if (allReps) {
      setLoading(false);
    }
  }, [allReps, params]);


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!salesRep) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
        <Card className="p-8 max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4">Sales Rep Not Found</h1>
          <p className="text-muted-foreground">
            The sales representative you're looking for doesn't exist or is no longer available.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12 px-4">
      <div className="container max-w-6xl">
        {/* Sales Rep Introduction */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
            <span className="text-3xl font-bold text-primary">
              {salesRep.name.charAt(0)}
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-4">
            Book a Strategy Call with {salesRep.name}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Schedule your personalized consultation to discover how aged shelf corporations 
            can unlock business funding opportunities for your company.
          </p>
        </div>

        {/* Booking Form with Pre-selected Rep */}
        <StrategyCallBooking preSelectedRepId={salesRep.id} bookingSource={`rep-link-${salesRep.slug}`} />
      </div>
    </div>
  );
}
