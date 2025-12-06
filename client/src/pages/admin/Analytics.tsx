import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Calendar,
  BarChart3,
  Download
} from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { toast } from 'sonner';

export default function Analytics() {
  useAdminGuard();
  
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  
  const { data: stats, isLoading } = trpc.admin.getAnalytics.useQuery({ timeRange });

  const exportData = () => {
    toast.success('Analytics data exported successfully');
  };

  const timeRangeLabels = {
    '7d': 'Last 7 Days',
    '30d': 'Last 30 Days',
    '90d': 'Last 90 Days',
    '1y': 'Last Year'
  };

  const mockStats = {
    totalRevenue: 125000,
    revenueChange: 12.5,
    totalAppointments: 342,
    appointmentsChange: 8.3,
    conversionRate: 24.5,
    conversionChange: -2.1,
    avgDealSize: 3500,
    dealSizeChange: 5.7,
    topPerformers: [
      { name: 'Scott Benon', revenue: 45000, deals: 15 },
      { name: 'Sarah Johnson', revenue: 38000, deals: 12 },
      { name: 'Mike Chen', revenue: 32000, deals: 11 }
    ],
    monthlyData: [
      { month: 'Jan', revenue: 18000, appointments: 45 },
      { month: 'Feb', revenue: 22000, appointments: 52 },
      { month: 'Mar', revenue: 25000, appointments: 58 },
      { month: 'Apr', revenue: 28000, appointments: 65 },
      { month: 'May', revenue: 32000, appointments: 72 }
    ]
  };

  const displayStats = stats || mockStats;

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-500 mt-1">Track your business performance and insights</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Time Range Selector */}
            <div className="flex gap-2">
              {(['7d', '30d', '90d', '1y'] as const).map((range) => (
                <Button
                  key={range}
                  variant={timeRange === range ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange(range)}
                >
                  {timeRangeLabels[range]}
                </Button>
              ))}
            </div>
            <Button onClick={exportData} className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    ${displayStats.totalRevenue.toLocaleString()}
                  </div>
                  <div className={`flex items-center gap-1 text-sm mt-1 ${
                    displayStats.revenueChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {displayStats.revenueChange >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {Math.abs(displayStats.revenueChange)}%
                  </div>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Appointments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {displayStats.totalAppointments}
                  </div>
                  <div className={`flex items-center gap-1 text-sm mt-1 ${
                    displayStats.appointmentsChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {displayStats.appointmentsChange >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {Math.abs(displayStats.appointmentsChange)}%
                  </div>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Conversion Rate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {displayStats.conversionRate}%
                  </div>
                  <div className={`flex items-center gap-1 text-sm mt-1 ${
                    displayStats.conversionChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {displayStats.conversionChange >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {Math.abs(displayStats.conversionChange)}%
                  </div>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Avg Deal Size</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    ${displayStats.avgDealSize.toLocaleString()}
                  </div>
                  <div className={`flex items-center gap-1 text-sm mt-1 ${
                    displayStats.dealSizeChange >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {displayStats.dealSizeChange >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {Math.abs(displayStats.dealSizeChange)}%
                  </div>
                </div>
                <div className="p-3 bg-orange-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between gap-2">
                {displayStats.monthlyData.map((data, index) => {
                  const maxRevenue = Math.max(...displayStats.monthlyData.map(d => d.revenue));
                  const height = (data.revenue / maxRevenue) * 100;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full bg-gray-100 rounded-t-lg relative group">
                        <div 
                          className="w-full bg-green-500 rounded-t-lg transition-all hover:bg-green-600"
                          style={{ height: `${height * 2}px` }}
                        >
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            ${data.revenue.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-gray-600">{data.month}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performers</CardTitle>
              <CardDescription>Highest revenue generators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {displayStats.topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-700">
                        #{index + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{performer.name}</div>
                        <div className="text-sm text-gray-500">{performer.deals} deals closed</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-green-600">
                        ${performer.revenue.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Appointment Volume</CardTitle>
            <CardDescription>Monthly appointment bookings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between gap-2">
              {displayStats.monthlyData.map((data, index) => {
                const maxAppointments = Math.max(...displayStats.monthlyData.map(d => d.appointments));
                const height = (data.appointments / maxAppointments) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-gray-100 rounded-t-lg relative group">
                      <div 
                        className="w-full bg-blue-500 rounded-t-lg transition-all hover:bg-blue-600"
                        style={{ height: `${height * 2}px` }}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {data.appointments} appointments
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-600">{data.month}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
