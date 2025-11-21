import { useState } from 'react';
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';
import { Loader2, Clock, Ban, Calendar, Plus } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sunday' },
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
];

export default function Availability() {
  useAdminGuard();

  const [isBlockDialogOpen, setIsBlockDialogOpen] = useState(false);
  const [blockFormData, setBlockFormData] = useState({
    blockedDate: '',
    startTime: '',
    endTime: '',
    reason: '',
  });

  const { data: availabilitySlots, isLoading: slotsLoading, refetch: refetchSlots } = trpc.admin.getAvailabilitySlots.useQuery();
  const { data: blockedSlots, isLoading: blockedLoading, refetch: refetchBlocked } = trpc.admin.getBlockedTimeSlots.useQuery();
  
  const updateAvailabilitySlot = trpc.admin.updateAvailabilitySlot.useMutation();
  const addBlockedTimeSlot = trpc.admin.addBlockedTimeSlot.useMutation();
  const deleteBlockedTimeSlot = trpc.admin.deleteBlockedTimeSlot.useMutation();

  const handleToggleAvailability = async (id: number, currentStatus: number) => {
    try {
      await updateAvailabilitySlot.mutateAsync({
        id,
        isAvailable: currentStatus === 1 ? 0 : 1,
      });
      toast.success('Availability updated');
      refetchSlots();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update availability');
    }
  };

  const handleUpdateTimes = async (id: number, startTime: string, endTime: string) => {
    if (!startTime || !endTime) {
      toast.error('Please provide both start and end times');
      return;
    }

    try {
      await updateAvailabilitySlot.mutateAsync({
        id,
        startTime,
        endTime,
      });
      toast.success('Time slot updated');
      refetchSlots();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update time slot');
    }
  };

  const handleAddBlockedSlot = async () => {
    if (!blockFormData.blockedDate || !blockFormData.startTime || !blockFormData.endTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await addBlockedTimeSlot.mutateAsync(blockFormData);
      toast.success('Time slot blocked successfully');
      setIsBlockDialogOpen(false);
      setBlockFormData({ blockedDate: '', startTime: '', endTime: '', reason: '' });
      refetchBlocked();
    } catch (error: any) {
      toast.error(error.message || 'Failed to block time slot');
    }
  };

  const handleDeleteBlocked = async (id: number) => {
    if (!confirm('Are you sure you want to unblock this time slot?')) return;

    try {
      await deleteBlockedTimeSlot.mutateAsync({ id });
      toast.success('Time slot unblocked');
      refetchBlocked();
    } catch (error: any) {
      toast.error(error.message || 'Failed to unblock time slot');
    }
  };

  if (slotsLoading || blockedLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <AdminLayout>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Availability Calendar</h1>
            <p className="text-slate-600 mt-2">
              Manage your working hours and block specific time slots
            </p>
          </div>
          <Button
            onClick={() => setIsBlockDialogOpen(true)}
            className="gap-2"
          >
            <Ban className="w-4 h-4" />
            Block Time Slot
          </Button>
        </div>

        {/* Weekly Schedule */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Working Hours</CardTitle>
            <CardDescription>Set your available hours for each day of the week</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Day</TableHead>
                  <TableHead>Start Time</TableHead>
                  <TableHead>End Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DAYS_OF_WEEK.map((day) => {
                  const slot = availabilitySlots?.find((s: any) => s.dayOfWeek === day.value);
                  
                  return (
                    <TableRow key={day.value}>
                      <TableCell className="font-medium">{day.label}</TableCell>
                      <TableCell>
                        {slot ? (
                          <Input
                            type="time"
                            defaultValue={slot.startTime}
                            onBlur={(e) => handleUpdateTimes(slot.id, e.target.value, slot.endTime)}
                            className="w-32"
                          />
                        ) : (
                          <span className="text-slate-400">Not set</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {slot ? (
                          <Input
                            type="time"
                            defaultValue={slot.endTime}
                            onBlur={(e) => handleUpdateTimes(slot.id, slot.startTime, e.target.value)}
                            className="w-32"
                          />
                        ) : (
                          <span className="text-slate-400">Not set</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {slot ? (
                          <Badge variant={slot.isAvailable === 1 ? 'default' : 'secondary'}>
                            {slot.isAvailable === 1 ? 'Available' : 'Unavailable'}
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Not configured</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {slot && (
                          <div className="flex items-center justify-end gap-2">
                            <Label htmlFor={`toggle-${day.value}`} className="text-sm">
                              {slot.isAvailable === 1 ? 'Enabled' : 'Disabled'}
                            </Label>
                            <Switch
                              id={`toggle-${day.value}`}
                              checked={slot.isAvailable === 1}
                              onCheckedChange={() => handleToggleAvailability(slot.id, slot.isAvailable)}
                            />
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Blocked Time Slots */}
        <Card>
          <CardHeader>
            <CardTitle>Blocked Time Slots</CardTitle>
            <CardDescription>Specific dates and times that are blocked for appointments</CardDescription>
          </CardHeader>
          <CardContent>
            {!blockedSlots || blockedSlots.length === 0 ? (
              <div className="text-center py-12">
                <Ban className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-600 mb-4">No blocked time slots</p>
                <Button onClick={() => setIsBlockDialogOpen(true)}>
                  Block Your First Time Slot
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Start Time</TableHead>
                    <TableHead>End Time</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blockedSlots.map((slot: any) => (
                    <TableRow key={slot.id}>
                      <TableCell className="font-medium">
                        {new Date(slot.blockedDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{slot.startTime}</TableCell>
                      <TableCell>{slot.endTime}</TableCell>
                      <TableCell>{slot.reason || '-'}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBlocked(slot.id)}
                        >
                          Unblock
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Block Time Slot Dialog */}
      <Dialog open={isBlockDialogOpen} onOpenChange={setIsBlockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Block Time Slot</DialogTitle>
            <DialogDescription>
              Block a specific date and time range for appointments
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="blockedDate">Date *</Label>
              <Input
                id="blockedDate"
                type="date"
                value={blockFormData.blockedDate}
                onChange={(e) => setBlockFormData({ ...blockFormData, blockedDate: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time *</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={blockFormData.startTime}
                  onChange={(e) => setBlockFormData({ ...blockFormData, startTime: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">End Time *</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={blockFormData.endTime}
                  onChange={(e) => setBlockFormData({ ...blockFormData, endTime: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Reason (Optional)</Label>
              <Textarea
                id="reason"
                value={blockFormData.reason}
                onChange={(e) => setBlockFormData({ ...blockFormData, reason: e.target.value })}
                placeholder="e.g., Company meeting, Out of office"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsBlockDialogOpen(false);
                setBlockFormData({ blockedDate: '', startTime: '', endTime: '', reason: '' });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAddBlockedSlot} disabled={addBlockedTimeSlot.isPending}>
              {addBlockedTimeSlot.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Block Time Slot
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </AdminLayout>
  );
}
