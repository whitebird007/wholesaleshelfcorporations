import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Download, Calendar, TrendingUp, DollarSign, Users, Target } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function AdminReports() {
  const { isLoading: authLoading } = useAdminGuard();
  
  const { data: stats, isLoading: statsLoading } = trpc.admin.getStats.useQuery();
  
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  const COLORS = ['#5B5FFF', '#00FF87', '#FF6B9D', '#9333EA', '#EC4899', '#F59E0B'];

  if (authLoading || statsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-gray-600">No data available</p>
        </div>
      </AdminLayout>
    );
  }

  // Filter data based on date range
  const filteredReservationTrends = useMemo(() => {
    const startDate = new Date(dateRange.startDate);
    const endDate = new Date(dateRange.endDate);
    
    return stats.reservationTrends.filter((item: any) => {
      const itemDate = new Date(item.month);
      return itemDate >= startDate && itemDate <= endDate;
    });
  }, [stats.reservationTrends, dateRange]);

  const filteredRevenueData = useMemo(() => {
    const startDate = new Date(dateRange.startDate);
    const endDate = new Date(dateRange.endDate);
    
    return stats.revenueData.filter((item: any) => {
      const itemDate = new Date(item.month);
      return itemDate >= startDate && itemDate <= endDate;
    });
  }, [stats.revenueData, dateRange]);

  // Calculate key metrics
  const totalRevenue = useMemo(() => {
    return filteredRevenueData.reduce((sum: number, item: any) => sum + item.revenue, 0);
  }, [filteredRevenueData]);

  const averageRevenuePerReservation = useMemo(() => {
    const totalReservations = filteredReservationTrends.reduce((sum: number, item: any) => sum + item.reservations, 0);
    return totalReservations > 0 ? Math.round(totalRevenue / totalReservations) : 0;
  }, [totalRevenue, filteredReservationTrends]);

  const conversionData = useMemo(() => {
    return [
      { name: 'Analysis Requests', value: stats.totalAnalysisRequests, fill: '#5B5FFF' },
      { name: 'Conversions', value: stats.totalReservations, fill: '#00FF87' },
      { name: 'Completed', value: stats.completedReservations, fill: '#FF6B9D' },
    ];
  }, [stats]);

  const handleExportCSV = () => {
    try {
      // Prepare CSV data
      const csvContent = [
        ['Wholesale Shelf Corporations - Business Report'],
        ['Generated:', new Date().toLocaleDateString()],
        ['Date Range:', `${dateRange.startDate} to ${dateRange.endDate}`],
        [],
        ['KEY METRICS'],
        ['Total Revenue', `$${totalRevenue.toLocaleString()}`],
        ['Total Reservations', stats.totalReservations],
        ['Completed Reservations', stats.completedReservations],
        ['Analysis Requests', stats.totalAnalysisRequests],
        ['Conversion Rate', `${stats.conversionRate.toFixed(2)}%`],
        ['Average Revenue per Reservation', `$${averageRevenuePerReservation.toLocaleString()}`],
        [],
        ['MONTHLY RESERVATIONS'],
        ['Month', 'Reservations'],
        ...filteredReservationTrends.map((item: any) => [item.month, item.reservations]),
        [],
        ['MONTHLY REVENUE'],
        ['Month', 'Revenue'],
        ...filteredRevenueData.map((item: any) => [item.month, `$${item.revenue.toLocaleString()}`]),
      ]
        .map(row => row.map(cell => `"${cell}"`).join(','))
        .join('\n');

      // Create blob and download
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wsc-report-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Business Reports
          </h1>
          <p className="text-gray-600 text-lg">
            Track reservations, revenue trends, and conversion analytics
          </p>
        </div>

        {/* Date Range Filter */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Date Range Filter</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="font-bold">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value })}
                className="border-2"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate" className="font-bold">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value })}
                className="border-2"
              />
            </div>

            <Button
              onClick={handleExportCSV}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2 px-8"
            >
              <Download className="w-5 h-5" />
              Export CSV
            </Button>
          </div>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Total Revenue</p>
                <p className="text-3xl font-black text-primary mt-2">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-500">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Total Reservations</p>
                <p className="text-3xl font-black text-green-600 mt-2">
                  {stats.totalReservations}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-500">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Conversion Rate</p>
                <p className="text-3xl font-black text-purple-600 mt-2">
                  {stats.conversionRate.toFixed(2)}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-500">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-pink-50 to-pink-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-bold">Avg per Reservation</p>
                <p className="text-3xl font-black text-pink-600 mt-2">
                  ${averageRevenuePerReservation.toLocaleString()}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-pink-500">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Reservation Trends */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <h3 className="text-xl font-bold mb-6">Reservation Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={filteredReservationTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="reservations" fill="#5B5FFF" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Revenue Trends */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
            <h3 className="text-xl font-bold mb-6">Revenue Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={filteredRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="revenue" stroke="#00FF87" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Conversion Funnel */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <h3 className="text-xl font-bold mb-6">Conversion Funnel</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={conversionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {conversionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-600 font-bold">Analysis Requests</p>
                <p className="text-2xl font-black text-blue-600 mt-1">{stats.totalAnalysisRequests}</p>
                <p className="text-xs text-gray-500 mt-2">Total requests submitted</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <p className="text-sm text-gray-600 font-bold">Conversions (Reservations)</p>
                <p className="text-2xl font-black text-green-600 mt-1">{stats.totalReservations}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {stats.totalAnalysisRequests > 0 
                    ? `${((stats.totalReservations / stats.totalAnalysisRequests) * 100).toFixed(1)}% conversion rate`
                    : 'No analysis requests yet'}
                </p>
              </div>

              <div className="p-4 bg-pink-50 rounded-lg border-l-4 border-pink-500">
                <p className="text-sm text-gray-600 font-bold">Completed Sales</p>
                <p className="text-2xl font-black text-pink-600 mt-1">{stats.completedReservations}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {stats.totalReservations > 0
                    ? `${((stats.completedReservations / stats.totalReservations) * 100).toFixed(1)}% completion rate`
                    : 'No reservations yet'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Summary Statistics */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <h3 className="text-xl font-bold mb-6">Summary Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 font-bold">Avg Monthly Reservations</p>
              <p className="text-2xl font-black text-gray-800 mt-2">
                {filteredReservationTrends.length > 0
                  ? Math.round(
                      filteredReservationTrends.reduce((sum: number, item: any) => sum + item.reservations, 0) /
                        filteredReservationTrends.length
                    )
                  : 0}
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 font-bold">Avg Monthly Revenue</p>
              <p className="text-2xl font-black text-gray-800 mt-2">
                ${filteredRevenueData.length > 0
                  ? Math.round(
                      filteredRevenueData.reduce((sum: number, item: any) => sum + item.revenue, 0) /
                        filteredRevenueData.length
                    ).toLocaleString()
                  : 0}
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 font-bold">Pending Reservations</p>
              <p className="text-2xl font-black text-gray-800 mt-2">
                {stats.totalReservations - stats.completedReservations}
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 font-bold">Completion Rate</p>
              <p className="text-2xl font-black text-gray-800 mt-2">
                {stats.totalReservations > 0
                  ? `${((stats.completedReservations / stats.totalReservations) * 100).toFixed(1)}%`
                  : '0%'}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
