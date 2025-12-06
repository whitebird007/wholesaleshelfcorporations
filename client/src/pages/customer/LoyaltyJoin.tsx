import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Gift, Star, Trophy, Zap, Users, TrendingUp, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function LoyaltyJoin() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ")[1] || "",
    email: user?.email || "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const joinLoyalty = trpc.customer.joinLoyaltyProgram.useMutation({
    onSuccess: () => {
      toast.success("Welcome to our loyalty program!");
      setLocation("/loyalty");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to join loyalty program");
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await joinLoyalty.mutateAsync({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const tiers = [
    {
      name: "Bronze",
      icon: "🎯",
      minPoints: 0,
      benefits: ["Earn 1 point per $1 spent", "Birthday bonus", "Early access to sales"],
      color: "from-amber-700 to-amber-600",
    },
    {
      name: "Silver",
      icon: "⭐",
      minPoints: 500,
      benefits: ["Earn 1.5 points per $1 spent", "5% discount", "Priority support"],
      color: "from-gray-500 to-gray-300",
    },
    {
      name: "Gold",
      icon: "🏆",
      minPoints: 1500,
      benefits: ["Earn 2 points per $1 spent", "10% discount", "VIP events"],
      color: "from-yellow-600 to-yellow-400",
    },
    {
      name: "Platinum",
      icon: "💎",
      minPoints: 3000,
      benefits: ["Earn 3 points per $1 spent", "15% discount", "Concierge service"],
      color: "from-purple-600 to-purple-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Join Our Loyalty Program
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Earn points on every purchase, unlock exclusive rewards, and enjoy VIP benefits
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Benefits Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">1:1</div>
                  <p className="text-sm text-gray-600">Points per dollar</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-green-600 mb-2">4</div>
                  <p className="text-sm text-gray-600">Loyalty tiers</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-purple-600 mb-2">15%</div>
                  <p className="text-sm text-gray-600">Max discount</p>
                </CardContent>
              </Card>
            </div>

            {/* How It Works */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-500" />
                  How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Join the Program</h3>
                    <p className="text-sm text-gray-600">Sign up and start earning points immediately</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Earn Points</h3>
                    <p className="text-sm text-gray-600">Get 1 point for every dollar spent, plus bonuses</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Unlock Rewards</h3>
                    <p className="text-sm text-gray-600">Redeem points for discounts and exclusive perks</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                      4
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Level Up</h3>
                    <p className="text-sm text-gray-600">Reach higher tiers for better benefits and multipliers</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tiers Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Loyalty Tiers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {tiers.map((tier) => (
                    <div
                      key={tier.name}
                      className={`p-4 rounded-lg bg-gradient-to-br ${tier.color} text-white text-center`}
                    >
                      <div className="text-3xl mb-2">{tier.icon}</div>
                      <h3 className="font-bold text-lg">{tier.name}</h3>
                      <p className="text-sm opacity-90">{tier.minPoints}+ pts</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Enrollment Form */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Get Started Today</CardTitle>
                <CardDescription>Join in just a few seconds</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      placeholder="John"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      placeholder="Doe"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Joining..." : "Join Now"}
                  </Button>

                  <div className="text-xs text-gray-500 text-center">
                    By joining, you agree to our loyalty program terms
                  </div>
                </form>

                {/* Quick Benefits */}
                <div className="mt-6 pt-6 border-t space-y-3">
                  <h4 className="font-semibold text-sm">Instant Benefits:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span>500 welcome points</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span>Birthday bonus</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span>Exclusive offers</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
