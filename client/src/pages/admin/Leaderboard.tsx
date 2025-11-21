import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trophy, TrendingUp, DollarSign, Star, Medal } from "lucide-react";
import { toast } from "sonner";

export default function Leaderboard() {
  const [period, setPeriod] = useState<'monthly' | 'quarterly' | 'yearly' | 'all_time'>('monthly');
  
  const { data: leaderboard, isLoading, refetch } = trpc.admin.getLeaderboard.useQuery({ period });
  const calculateMutation = trpc.admin.calculateLeaderboard.useMutation({
    onSuccess: () => {
      toast.success("Leaderboard calculated successfully");
      refetch();
    },
    onError: (error) => {
      toast.error(`Failed to calculate leaderboard: ${error.message}`);
    },
  });

  const handleCalculate = () => {
    const now = new Date();
    let periodStart: string;
    let periodEnd: string;

    if (period === 'monthly') {
      periodStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
      periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
    } else if (period === 'quarterly') {
      const quarter = Math.floor(now.getMonth() / 3);
      periodStart = new Date(now.getFullYear(), quarter * 3, 1).toISOString().split('T')[0];
      periodEnd = new Date(now.getFullYear(), (quarter + 1) * 3, 0).toISOString().split('T')[0];
    } else if (period === 'yearly') {
      periodStart = new Date(now.getFullYear(), 0, 1).toISOString().split('T')[0];
      periodEnd = new Date(now.getFullYear(), 11, 31).toISOString().split('T')[0];
    } else {
      periodStart = '2020-01-01';
      periodEnd = now.toISOString().split('T')[0];
    }

    calculateMutation.mutate({ period, periodStart, periodEnd });
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <Medal className="h-6 w-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Medal className="h-6 w-6 text-amber-600" />;
    return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
  };

  return (
    <AdminLayout>
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Sales Rep Leaderboard</h1>
        <p className="text-muted-foreground">Track and compare sales rep performance</p>
      </div>

      <div className="flex gap-4 mb-6">
        <Select value={period} onValueChange={(value: any) => setPeriod(value)}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
            <SelectItem value="yearly">Yearly</SelectItem>
            <SelectItem value="all_time">All Time</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleCalculate} disabled={calculateMutation.isPending}>
          {calculateMutation.isPending ? "Calculating..." : "Recalculate Rankings"}
        </Button>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-muted-foreground">Loading leaderboard...</p>
          </CardContent>
        </Card>
      ) : !leaderboard || leaderboard.length === 0 ? (
        <Card>
          <CardContent className="py-8">
            <p className="text-center text-muted-foreground">
              No leaderboard data available. Click "Recalculate Rankings" to generate.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {leaderboard.map((stat) => (
            <Card key={stat.id} className={stat.overallRank && stat.overallRank <= 3 ? "border-primary" : ""}>
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <div className="flex-shrink-0 w-16 flex justify-center">
                    {getRankBadge(stat.overallRank || 999)}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-4">{stat.salesRepName}</h3>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-blue-500" />
                        <div>
                          <p className="text-sm text-muted-foreground">Bookings</p>
                          <p className="text-lg font-semibold">{stat.bookingsCount}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-green-500" />
                        <div>
                          <p className="text-sm text-muted-foreground">Completed</p>
                          <p className="text-lg font-semibold">{stat.completedBookings}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                        <div>
                          <p className="text-sm text-muted-foreground">Revenue</p>
                          <p className="text-lg font-semibold">${(stat.totalRevenue / 100).toFixed(2)}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <div>
                          <p className="text-sm text-muted-foreground">Satisfaction</p>
                          <p className="text-lg font-semibold">{(stat.avgSatisfactionScore / 100).toFixed(2)}/5</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
    </AdminLayout>
  );
}
