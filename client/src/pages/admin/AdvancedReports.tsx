import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { trpc } from '@/lib/trpc';
import { Loader2, TrendingUp, DollarSign, Users, BarChart3, Download } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';

export default function AdvancedReports() {
  useAdminGuard();

  const [dateRange, setDateRange] = useState(30);

  const { data: funnelData, isLoading: funnelLoading } = trpc.admin.getBookingFunnel.useQuery({ dateRange });
  const { data: revenueData, isLoading: revenueLoading } = trpc.admin.getRevenueByRep.useQuery({ dateRange });
  const { data: metricsData, isLoading: metricsLoading } = trpc.admin.getCampaignMetrics.useQuery({ dateRange });

  const handleExportCSV = () => {
    try {
      let csv = 'Sales Rep,Clicks,Bookings,Completed,CTR %,Conversion %,ROI %\n';
      
      metricsData?.forEach(metric => {
        csv += `${metric.repName},${metric.clicks},${metric.bookings},${metric.completed},${metric.ctr},${metric.conversionRate},${metric.roi}\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `campaign-metrics-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      
      toast.success('Report exported successfully');
    } catch (error) {
      toast.error('Failed to export report');
    }
  };

  const isLoading = funnelLoading || revenueLoading || metricsLoading;

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Advanced Reports</h1>
            <p className="text-slate-600 mt-2">
              Comprehensive analytics for booking funnel, revenue, and campaign performance
            </p>
          </div>
          <div className="flex gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(Number(e.target.value))}
              className="px-3 py-2 border rounded-lg text-sm"
            >
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
              <option value={365}>Last year</option>
            </select>
            <Button onClick={handleExportCSV} className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Booking Funnel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Booking Funnel
            </CardTitle>
            <CardDescription>
              Conversion rates through each stage of the booking process
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {funnelData && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {funnelData.funnel.map((stage, index) => (
                    <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                      <div className="text-sm font-medium text-slate-600">{stage.stage}</div>
                      <div className="text-3xl font-bold text-slate-900 mt-2">{stage.count}</div>
                      <div className="text-sm text-slate-500 mt-1">{stage.percentage.toFixed(1)}%</div>
                    </div>
                  ))}
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={funnelData.funnel}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="stage" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#667eea" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="text-sm text-slate-600">Conversion Rate</div>
                    <div className="text-2xl font-bold text-slate-900 mt-1">
                      {funnelData.summary.conversionRate.toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="text-sm text-slate-600">Completion Rate</div>
                    <div className="text-2xl font-bold text-slate-900 mt-1">
                      {funnelData.summary.completionRate.toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="text-sm text-slate-600">Total Completed</div>
                    <div className="text-2xl font-bold text-slate-900 mt-1">
                      {funnelData.summary.totalCompleted}
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Revenue by Rep */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Revenue by Sales Rep
            </CardTitle>
            <CardDescription>
              Total revenue generated from completed appointments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {revenueData && (
              <>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="repName" />
                      <YAxis />
                      <Tooltip formatter={(value) => `$${value}`} />
                      <Bar dataKey="revenue" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sales Rep</TableHead>
                        <TableHead className="text-right">Completed Appointments</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {revenueData.map((rep) => (
                        <TableRow key={rep.repId}>
                          <TableCell className="font-medium">{rep.repName}</TableCell>
                          <TableCell className="text-right">{rep.completedAppointments}</TableCell>
                          <TableCell className="text-right font-semibold text-green-600">
                            ${rep.revenue.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Campaign Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Campaign Performance Metrics
            </CardTitle>
            <CardDescription>
              CTR, conversion rate, and ROI for each sales rep
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sales Rep</TableHead>
                    <TableHead className="text-right">Clicks</TableHead>
                    <TableHead className="text-right">Bookings</TableHead>
                    <TableHead className="text-right">Completed</TableHead>
                    <TableHead className="text-right">CTR %</TableHead>
                    <TableHead className="text-right">Conversion %</TableHead>
                    <TableHead className="text-right">ROI %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {metricsData?.map((metric) => (
                    <TableRow key={metric.repId}>
                      <TableCell className="font-medium">{metric.repName}</TableCell>
                      <TableCell className="text-right">{metric.clicks}</TableCell>
                      <TableCell className="text-right">{metric.bookings}</TableCell>
                      <TableCell className="text-right">{metric.completed}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">{metric.ctr}%</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">{metric.conversionRate}%</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                          {metric.roi}%
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
