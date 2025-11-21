import { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';
import { Loader2, UserPlus, Edit, Trash2, TrendingUp, CheckCircle2, Trophy, Medal, Award, Copy, Link2, Check } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';

export default function Team() {
  useAdminGuard();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isLeadAllocationDialogOpen, setIsLeadAllocationDialogOpen] = useState(false);
  const [editingRep, setEditingRep] = useState<any>(null);
  const [leadAllocationRep, setLeadAllocationRep] = useState<any>(null);
  const [leadAllocationPercentage, setLeadAllocationPercentage] = useState(0);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  // Calculate total lead allocation percentage across all reps
  const calculateTotalLeadAllocation = () => {
    if (!salesReps) return 0;
    return salesReps.reduce((total, rep) => total + (rep.leadAllocationPercentage || 0), 0);
  };
  
  // Calculate remaining percentage available for current rep
  const calculateRemainingPercentage = () => {
    if (!leadAllocationRep) return 100;
    const totalWithoutCurrent = (salesReps || []).reduce((total, rep) => {
      if (rep.id === leadAllocationRep.id) return total;
      return total + (rep.leadAllocationPercentage || 0);
    }, 0);
    return 100 - totalWithoutCurrent;
  };
  
  // Calculate new total if this rep's percentage is updated
  const calculateNewTotal = () => {
    const totalWithoutCurrent = (salesReps || []).reduce((total, rep) => {
      if (rep.id === leadAllocationRep?.id) return total;
      return total + (rep.leadAllocationPercentage || 0);
    }, 0);
    return totalWithoutCurrent + leadAllocationPercentage;
  };

  const copyBookingLink = (repId: number, repName: string) => {
    const bookingLink = `${window.location.origin}/book?rep=${repId}`;
    navigator.clipboard.writeText(bookingLink);
    setCopiedId(repId);
    toast.success(`Booking link for ${repName} copied!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const { data: salesReps, isLoading, refetch } = trpc.admin.getSalesReps.useQuery();
  const addSalesRep = trpc.admin.addSalesRep.useMutation();
  const updateSalesRep = trpc.admin.updateSalesRep.useMutation();
  const deleteSalesRep = trpc.admin.deleteSalesRep.useMutation();
  const toggleSalesRepStatus = trpc.admin.toggleSalesRepStatus.useMutation();
  const updateLeadAllocation = trpc.admin.updateLeadAllocation.useMutation();

  const handleAdd = async () => {
    if (!formData.name || !formData.email) {
      toast.error('Name and email are required');
      return;
    }

    try {
      await addSalesRep.mutateAsync(formData);
      toast.success('Sales rep added successfully');
      setIsAddDialogOpen(false);
      setFormData({ name: '', email: '', phone: '' });
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to add sales rep');
    }
  };

  const handleEdit = async () => {
    if (!editingRep || !formData.name || !formData.email) {
      toast.error('Name and email are required');
      return;
    }

    try {
      await updateSalesRep.mutateAsync({
        id: editingRep.id,
        ...formData,
      });
      toast.success('Sales rep updated successfully');
      setIsEditDialogOpen(false);
      setEditingRep(null);
      setFormData({ name: '', email: '', phone: '' });
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update sales rep');
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      await deleteSalesRep.mutateAsync({ id });
      toast.success('Sales rep deleted successfully');
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete sales rep');
    }
  };

  const handleToggleStatus = async (id: number, currentStatus: string) => {
    try {
      await toggleSalesRepStatus.mutateAsync({ id });
      toast.success(`Sales rep ${currentStatus === 'active' ? 'deactivated' : 'activated'}`);
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update status');
    }
  };

  const openLeadAllocationDialog = (rep: any) => {
    setLeadAllocationRep(rep);
    setLeadAllocationPercentage(rep.leadAllocationPercentage || 0);
    setIsLeadAllocationDialogOpen(true);
  };

  const handleLeadAllocationSave = async () => {
    if (!leadAllocationRep) return;
    try {
      await updateLeadAllocation.mutateAsync({
        id: leadAllocationRep.id,
        percentage: leadAllocationPercentage,
      });
      toast.success(`Lead allocation updated to ${leadAllocationPercentage}%`);
      setIsLeadAllocationDialogOpen(false);
      refetch();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update lead allocation');
    }
  };

  const openEditDialog = (rep: any) => {
    setEditingRep(rep);
    setFormData({
      name: rep.name,
      email: rep.email,
      phone: rep.phone || '',
    });
    setIsEditDialogOpen(true);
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Sales Team</h1>
            <p className="text-slate-600 mt-2">
              Manage your sales representatives and track their performance
            </p>
          </div>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Add Sales Rep
          </Button>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Reps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{salesReps?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Active Reps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {salesReps?.filter((r: any) => r.status === 'active').length || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {salesReps?.reduce((sum: number, r: any) => sum + (r.appointmentsHandled || 0), 0) || 0}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Avg Conversion</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {salesReps && salesReps.length > 0
                  ? `${Math.round(
                      salesReps.reduce((sum: number, r: any) => sum + (r.conversionRate || 0), 0) /
                        salesReps.length
                    )}%`
                  : '0%'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Leaderboard */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <CardTitle>Performance Leaderboard</CardTitle>
            </div>
            <CardDescription>Top performing sales representatives</CardDescription>
          </CardHeader>
          <CardContent>
            {salesReps && salesReps.length > 0 ? (
              <div className="space-y-4">
                {[...salesReps]
                  .sort((a: any, b: any) => (b.completedAppointments || 0) - (a.completedAppointments || 0))
                  .slice(0, 5)
                  .map((rep: any, index: number) => {
                    const icon =
                      index === 0 ? (
                        <Trophy className="w-6 h-6 text-yellow-500" />
                      ) : index === 1 ? (
                        <Medal className="w-6 h-6 text-gray-400" />
                      ) : index === 2 ? (
                        <Award className="w-6 h-6 text-orange-600" />
                      ) : (
                        <Award className="w-6 h-6 text-blue-500" />
                      );
                    
                    return (
                      <div
                        key={rep.id}
                        className="flex items-center justify-between p-4 rounded-lg border bg-white hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-10 h-10">
                            {icon}
                          </div>
                          <div>
                            <div className="font-semibold">{index + 1}. {rep.name}</div>
                            <div className="text-sm text-slate-600">{rep.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                          <div className="text-center">
                            <div className="text-blue-600 font-bold">{rep.conversionRate || 0}%</div>
                            <div className="text-slate-500">Conversion</div>
                          </div>
                          <div className="text-center">
                            <div className="text-green-600 font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              {rep.completedAppointments || 0}
                            </div>
                            <div className="text-slate-500">Completed</div>
                          </div>
                          <div className="text-center">
                            <div className="text-purple-600 font-bold">{rep.appointmentsHandled || 0}</div>
                            <div className="text-slate-500">Total</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <Trophy className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                <p>No sales representatives yet</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setIsAddDialogOpen(true)}
                >
                  Add Your First Rep
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sales Representatives Table */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Representatives</CardTitle>
            <CardDescription>View and manage your sales team members</CardDescription>
          </CardHeader>
          <CardContent>
            {salesReps && salesReps.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Appointments</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Conversion</TableHead>
                    <TableHead>Lead %</TableHead>
                    <TableHead>Booking Link</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesReps.map((rep: any) => (
                    <TableRow key={rep.id}>
                      <TableCell className="font-medium">{rep.name}</TableCell>
                      <TableCell>{rep.email}</TableCell>
                      <TableCell>{rep.phone || '-'}</TableCell>
                      <TableCell>
                        <Badge
                          variant={rep.status === 'active' ? 'default' : 'secondary'}
                          className="cursor-pointer"
                          onClick={() => handleToggleStatus(rep.id, rep.status)}
                        >
                          {rep.status === 'active' ? (
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                          ) : null}
                          {rep.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{rep.appointmentsHandled || 0}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-green-600">
                          <CheckCircle2 className="w-4 h-4" />
                          {rep.completedAppointments || 0}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-blue-600">
                          <TrendingUp className="w-4 h-4" />
                          {rep.conversionRate || 0}%
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openLeadAllocationDialog(rep)}
                          className="gap-2"
                        >
                          {rep.leadAllocationPercentage || 0}%
                        </Button>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyBookingLink(rep.id, rep.name)}
                          className="gap-2"
                        >
                          {copiedId === rep.id ? (
                            <>
                              <Check className="w-4 h-4 text-green-600" />
                              <span className="text-green-600">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Link2 className="w-4 h-4" />
                              <span className="hidden lg:inline">Copy Link</span>
                            </>
                          )}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(rep)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(rep.id, rep.name)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <p>No sales representatives found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Sales Representative</DialogTitle>
            <DialogDescription>
              Add a new member to your sales team
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsAddDialogOpen(false);
                setFormData({ name: '', email: '', phone: '' });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleAdd} disabled={addSalesRep.isPending}>
              {addSalesRep.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Add Sales Rep
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Sales Representative</DialogTitle>
            <DialogDescription>
              Update sales rep information
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Name *</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email *</Label>
              <Input
                id="edit-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">Phone</Label>
              <Input
                id="edit-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditDialogOpen(false);
                setEditingRep(null);
                setFormData({ name: '', email: '', phone: '' });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleEdit} disabled={updateSalesRep.isPending}>
              {updateSalesRep.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Lead Allocation Dialog */}
      <Dialog open={isLeadAllocationDialogOpen} onOpenChange={setIsLeadAllocationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Set Lead Allocation Percentage</DialogTitle>
            <DialogDescription>
              Adjust the percentage of leads assigned to {leadAllocationRep?.name} during round-robin distribution
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lead-percentage">Lead Allocation Percentage</Label>
              <div className="flex gap-2">
                <Input
                  id="lead-percentage"
                  type="number"
                  min="0"
                  max={calculateRemainingPercentage()}
                  value={leadAllocationPercentage}
                  onChange={(e) => setLeadAllocationPercentage(Math.max(0, Math.min(calculateRemainingPercentage(), parseInt(e.target.value) || 0)))}
                />
                <span className="flex items-center text-slate-600">%</span>
              </div>
              <div className="mt-3 p-3 bg-slate-50 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Total Allocated:</span>
                  <span className="font-semibold">{calculateNewTotal()}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Remaining Available:</span>
                  <span className="font-semibold text-blue-600">{calculateRemainingPercentage() - leadAllocationPercentage}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{
                      width: `${(calculateNewTotal() / 100) * 100}%`
                    }}
                  />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Percentages across all reps must total 100%. Set to 0 for equal distribution among remaining reps.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsLeadAllocationDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleLeadAllocationSave} disabled={updateLeadAllocation.isPending}>
              {updateLeadAllocation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Allocation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
