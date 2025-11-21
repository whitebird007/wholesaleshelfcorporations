import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { FileText, MessageSquare, Package, TrendingUp, BarChart3, DollarSign, TrendingUp as TrendingUpIcon, ArrowRight, Send, Trophy, Gift, MailWarning } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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
      iconColor: "text-gray-700",
    },
    {
      title: "Pending Reservations",
      value: stats?.pendingReservations || 0,
      icon: TrendingUp,
      iconColor: "text-gray-700",
    },
    {
      title: "Analysis Requests",
      value: stats?.totalAnalysisRequests || 0,
      icon: MessageSquare,
      iconColor: "text-gray-700",
    },
    {
      title: "Available Inventory",
      value: stats?.availableInventory || 20,
      icon: Package,
      iconColor: "text-gray-700",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-gray-900">
              Dashboard Overview
            </h1>
            <p className="text-gray-600 text-lg">
              Welcome back! Here's what's happening with your business today.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/admin/team">
              <Button variant="outline" className="gap-2 px-6">
                <Send className="w-4 h-4" />
                Team
              </Button>
            </Link>
            <Link href="/admin/availability">
              <Button variant="outline" className="gap-2 px-6">
                <Send className="w-4 h-4" />
                Availability
              </Button>
            </Link>
            <Link href="/admin/appointments">
              <Button variant="outline" className="gap-2 px-6">
                <Send className="w-4 h-4" />
                Appointments
              </Button>
            </Link>
            <Link href="/admin/follow-ups">
              <Button variant="outline" className="gap-2 px-6">
                <Send className="w-4 h-4" />
                Follow-ups
              </Button>
            </Link>
            <Link href="/admin/campaigns">
              <Button variant="outline" className="gap-2 px-6">
                <Send className="w-4 h-4" />
                SMS Campaigns
              </Button>
            </Link>
            <Link href="/admin/reports">
              <Button className="bg-gray-900 hover:bg-gray-800 text-white gap-2 px-6">
                <BarChart3 className="w-4 h-4" />
                View Reports
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.title}
                className="p-6 border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-gray-100">
                    <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Reservation Trends Chart */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gray-100">
                <BarChart3 className="w-5 h-5 text-gray-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Reservation Trends</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats?.reservationTrends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Line type="monotone" dataKey="reservations" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Revenue Analytics Chart */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gray-100">
                <DollarSign className="w-5 h-5 text-gray-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Revenue Analytics</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats?.revenueData || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '2px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Conversion Rate Chart */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gray-100">
                <TrendingUpIcon className="w-5 h-5 text-gray-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Conversion Funnel</h2>
            <p className="ml-auto text-sm text-gray-600">
              Conversion Rate: <span className="font-bold text-primary">{stats?.conversionRate || 0}%</span>
            </p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats?.conversionData || []} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="stage" type="category" stroke="#6b7280" width={150} />
              <Tooltip
                contentStyle={{ backgroundColor: '#fff', border: '2px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                {(stats?.conversionData || []).map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={['#3b82f6', '#8b5cf6', '#ec4899'][index % 3]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        {/* Quick Access Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <Link href="/admin/team">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Team & Booking Links</p>
                  <p className="text-xs text-gray-500">Manage sales reps</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/commissions">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Commission Tracking</p>
                  <p className="text-xs text-gray-500">Manage payments</p>
                </div>
                <DollarSign className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/surveys">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Customer Surveys</p>
                  <p className="text-xs text-gray-500">View feedback</p>
                </div>
                <Send className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/analytics">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Booking Analytics</p>
                  <p className="text-xs text-gray-500">View metrics</p>
                </div>
                <BarChart3 className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/leaderboard">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Sales Leaderboard</p>
                  <p className="text-xs text-gray-500">Rep rankings</p>
                </div>
                <Trophy className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/loyalty">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Loyalty Program</p>
                  <p className="text-xs text-gray-500">Customer rewards</p>
                </div>
                <Gift className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/retention">
            <Card className="p-6 hover:shadow-md transition-shadow cursor-pointer bg-white border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 font-semibold mb-1">Retention Campaigns</p>
                  <p className="text-xs text-gray-500">Win back customers</p>
                </div>
                <MailWarning className="w-5 h-5 text-gray-400" />
              </div>
            </Card>
          </Link>
        </div>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">    {/* Recent Reservations */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-gray-100">
                <FileText className="w-5 h-5 text-gray-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Recent Reservations</h2>
            </div>
            <div className="space-y-3">
              {stats?.recentReservations && stats.recentReservations.length > 0 ? (
                stats.recentReservations.map((reservation: any) => (
                  <div
                    key={reservation.id}
                    className="p-4 bg-gray-50 rounded-xl border border-gray-200"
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
              <div className="p-2 rounded-lg bg-gray-100">
                <MessageSquare className="w-5 h-5 text-gray-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Recent Analysis Requests</h2>
            </div>
            <div className="space-y-3">
              {stats?.recentAnalysisRequests && stats.recentAnalysisRequests.length > 0 ? (
                stats.recentAnalysisRequests.map((request: any) => (
                  <div
                    key={request.id}
                    className="p-4 bg-gray-50 rounded-xl border border-gray-200"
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
