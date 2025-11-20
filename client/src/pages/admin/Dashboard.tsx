import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { FileText, MessageSquare, Package, TrendingUp } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function AdminDashboard() {
  const { isLoading } = useAdminGuard();
  const { data: stats } = trpc.admin.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Reservations",
      value: stats?.totalReservations || 0,
      icon: FileText,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
    },
    {
      title: "Pending Reservations",
      value: stats?.pendingReservations || 0,
      icon: TrendingUp,
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
    },
    {
      title: "Analysis Requests",
      value: stats?.totalAnalysisRequests || 0,
      icon: MessageSquare,
      gradient: "from-pink-500 to-pink-600",
      bgGradient: "from-pink-50 to-pink-100",
    },
    {
      title: "Available Inventory",
      value: stats?.availableInventory || 20,
      icon: Package,
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 text-lg">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.title}
                className={`p-6 border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all hover:scale-105 bg-gradient-to-br ${stat.bgGradient}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-md`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">{stat.title}</p>
                  <p className="text-4xl font-black text-gray-900">{stat.value}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Reservations */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Recent Reservations</h2>
            </div>
            <div className="space-y-3">
              {stats?.recentReservations && stats.recentReservations.length > 0 ? (
                stats.recentReservations.map((reservation: any) => (
                  <div
                    key={reservation.id}
                    className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-gray-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-gray-900">{reservation.corporationName}</p>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        reservation.status === 'pending' 
                          ? 'bg-yellow-100 text-yellow-700'
                          : reservation.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {reservation.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{reservation.customerName}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(reservation.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No recent reservations</p>
              )}
            </div>
          </Card>

          {/* Recent Analysis Requests */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gradient-to-br from-pink-500 to-pink-600">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Recent Analysis Requests</h2>
            </div>
            <div className="space-y-3">
              {stats?.recentAnalysisRequests && stats.recentAnalysisRequests.length > 0 ? (
                stats.recentAnalysisRequests.map((request: any) => (
                  <div
                    key={request.id}
                    className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-gray-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-gray-900">{request.name}</p>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        request.status === 'new' 
                          ? 'bg-blue-100 text-blue-700'
                          : request.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {request.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{request.email}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No recent analysis requests</p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
