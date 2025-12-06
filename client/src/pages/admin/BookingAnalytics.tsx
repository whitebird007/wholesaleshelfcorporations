import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import { Loader2, Download, TrendingUp, BarChart3, Percent, DollarSign } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { toast } from 'sonner';

export default function BookingAnalytics() {
  useAdminGuard();

  const [dateRange, setDateRange] = useState<'7' | '30' | '90'>('30');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { data: analytics, isLoading } = trpc.admin.getBookingAnalytics.useQuery({
    dateRange: parseInt(dateRange),
  });

  const handleExportCSV = () => {
    if (!analytics) return;

    const headers = ['Sales Rep', 'Booking Link', 'Clicks', 'Conversions', 'CTR %', 'Conversion Rate %', 'Revenue'];
    const rows = analytics.map((rep) => [
      rep.repName,
      `/book/${rep.repSlug}`,
      rep.totalClicks,
      rep.conversions,
      rep.clickThroughRate.toFixed(2),
      rep.conversionRate.toFixed(2),
      `$${rep.estimatedRevenue.toFixed(2)}`,
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `booking-analytics-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Analytics exported as CSV');
  };

  const totalClicks = analytics?.reduce((sum, rep) => sum + rep.totalClicks, 0) || 0;
  const totalConversions = analytics?.reduce((sum, rep) => sum + rep.conversions, 0) || 0;
  const totalRevenue = analytics?.reduce((sum, rep) => sum + rep.estimatedRevenue, 0) || 0;
  const avgConversionRate = analytics && analytics.length > 0
    ? analytics.reduce((sum, rep) => sum + rep.conversionRate, 0) / analytics.length
    : 0;

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin" />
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
            <h1 className="text-3xl font-bold text-slate-900">Booking Link Analytics</h1>
            <p className="text-slate-600 mt-2">
              Track performance and ROI of sales rep booking links
            </p>
          </div>
          <Button onClick={handleExportCSV} className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>

        {/* Date Range Filter */}
        <div className="flex gap-2">
          {(['7', '30', '90'] as const).map((range) => (
            <Button
              key={range}
              variant={dateRange === range ? 'default' : 'outline'}
              onClick={() => setDateRange(range)}
            >
              Last {range} Days
            </Button>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Total Clicks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{totalClicks.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Conversions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{totalConversions.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Percent className="w-4 h-4" />
                Avg Conv. Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{avgConversionRate.toFixed(1)}%</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Est. Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-600">${totalRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}</div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Table */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Rep Performance</CardTitle>
            <CardDescription>
              Click-through rates, conversion rates, and revenue attribution per booking link
            </CardDescription>
          </CardHeader>
          <CardContent>
            {analytics && analytics.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sales Rep</TableHead>
                      <TableHead>Booking Link</TableHead>
                      <TableHead className="text-right">Clicks</TableHead>
                      <TableHead className="text-right">Conversions</TableHead>
                      <TableHead className="text-right">CTR %</TableHead>
                      <TableHead className="text-right">Conv. Rate %</TableHead>
                      <TableHead className="text-right">Est. Revenue</TableHead>
                      <TableHead className="text-right">Rank</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analytics.map((rep, index) => (
                      <TableRow key={rep.repId}>
                        <TableCell className="font-medium">{rep.repName}</TableCell>
                        <TableCell>
                          <code className="text-sm bg-slate-100 px-2 py-1 rounded">
                            /book/{rep.repSlug}
                          </code>
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          {rep.totalClicks.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant="outline" className="bg-green-50">
                            {rep.conversions}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-blue-600 font-semibold">
                            {rep.clickThroughRate.toFixed(2)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-emerald-600 font-semibold">
                            {rep.conversionRate.toFixed(2)}%
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-bold">
                          ${rep.estimatedRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge className={
                            index === 0 ? 'bg-yellow-500' :
                            index === 1 ? 'bg-gray-400' :
                            index === 2 ? 'bg-orange-600' :
                            'bg-slate-400'
                          }>
                            #{index + 1}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-500">No analytics data available for this period</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {analytics && analytics.length > 0 ? (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <p className="font-semibold">Top Performer</p>
                    <p className="text-slate-600 text-sm">
                      {analytics[0].repName} has the highest conversion rate at {analytics[0].conversionRate.toFixed(2)}%
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2" />
                  <div>
                    <p className="font-semibold">Most Clicks</p>
                    <p className="text-slate-600 text-sm">
                      {analytics.reduce((max, rep) => rep.totalClicks > max.totalClicks ? rep : max).repName} generated {Math.max(...analytics.map(r => r.totalClicks)).toLocaleString()} clicks
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <p className="font-semibold">Revenue Leader</p>
                    <p className="text-slate-600 text-sm">
                      {analytics.reduce((max, rep) => rep.estimatedRevenue > max.estimatedRevenue ? rep : max).repName} generated ${Math.max(...analytics.map(r => r.estimatedRevenue)).toLocaleString('en-US', { maximumFractionDigits: 0 })} in estimated revenue
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-slate-500">No data to analyze yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
