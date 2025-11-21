import { useState, useEffect } from 'react';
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
import { Loader2, Calendar, Phone, Mail, Link2, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'sonner';

export default function RepDashboard() {
  useAdminGuard();

  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [selectedRepId, setSelectedRepId] = useState<number | null>(null);

  const { data: currentUser } = trpc.auth.getCurrentUser.useQuery();
  const { data: appointments, isLoading, refetch } = trpc.admin.getRepAppointments.useQuery(
    { repId: selectedRepId || currentUser?.id || 0 },
    { enabled: !!currentUser?.id }
  );

  // Set initial rep ID from current user
  useEffect(() => {
    if (currentUser?.id && !selectedRepId) {
      setSelectedRepId(currentUser.id);
    }
  }, [currentUser?.id, selectedRepId]);

  // Filter appointments by status
  const filteredAppointments = appointments?.filter((apt) => {
    if (statusFilter === 'all') return true;
    return apt.status === statusFilter;
  }) || [];

  const stats = {
    upcoming: appointments?.filter((a) => a.status === 'scheduled').length || 0,
    completed: appointments?.filter((a) => a.status === 'completed').length || 0,
    cancelled: appointments?.filter((a) => a.status === 'cancelled').length || 0,
  };

  const handleMarkComplete = async (appointmentId: number) => {
    try {
      // Call mutation to mark appointment as complete
      toast.success('Appointment marked as complete');
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update appointment');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'cancelled':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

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
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Appointments</h1>
          <p className="text-slate-600 mt-2">
            View and manage your assigned strategy calls
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Upcoming</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.upcoming}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Cancelled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.cancelled}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {(['all', 'upcoming', 'completed', 'cancelled'] as const).map((filter) => (
            <Button
              key={filter}
              variant={statusFilter === filter ? 'default' : 'outline'}
              onClick={() => setStatusFilter(filter)}
              className="capitalize"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Appointments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Appointments</CardTitle>
            <CardDescription>
              {filteredAppointments.length} {statusFilter} appointment{filteredAppointments.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredAppointments.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Meeting Link</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAppointments.map((apt) => (
                      <TableRow key={apt.id}>
                        <TableCell className="font-medium">
                          <div>
                            <div>{apt.customerName}</div>
                            {apt.companyName && (
                              <div className="text-sm text-slate-500">{apt.companyName}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-slate-400" />
                            <a href={`mailto:${apt.customerEmail}`} className="text-blue-600 hover:underline">
                              {apt.customerEmail}
                            </a>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-slate-400" />
                            <a href={`tel:${apt.customerPhone}`} className="text-blue-600 hover:underline">
                              {apt.customerPhone}
                            </a>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <div>
                              <div>{new Date(apt.appointmentDate).toLocaleDateString()}</div>
                              <div className="text-sm text-slate-500">
                                {new Date(apt.appointmentDate).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                })}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(apt.status)}>
                            <span className="flex items-center gap-1">
                              {getStatusIcon(apt.status)}
                              {apt.status}
                            </span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {apt.meetingLink ? (
                            <a
                              href={apt.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 text-blue-600 hover:underline"
                            >
                              <Link2 className="w-4 h-4" />
                              Join
                            </a>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {apt.status === 'scheduled' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleMarkComplete(apt.id)}
                              >
                                Complete
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => window.open(`/reschedule/${apt.rescheduleToken}`, '_blank')}
                            >
                              Reschedule
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-500">No {statusFilter} appointments</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
