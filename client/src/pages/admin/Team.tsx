import { useState } from 'react';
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
import { Loader2, UserPlus, Edit, Trash2, TrendingUp, CheckCircle2, Trophy, Medal, Award } from 'lucide-react';
import { useAdminGuard } from '@/hooks/useAdminGuard';

export default function Team() {
  useAdminGuard();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingRep, setEditingRep] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const { data: salesReps, isLoading, refetch } = trpc.admin.getSalesReps.useQuery();
  const addSalesRep = trpc.admin.addSalesRep.useMutation();
  const updateSalesRep = trpc.admin.updateSalesRep.useMutation();
  const deleteSalesRep = trpc.admin.deleteSalesRep.useMutation();
  const toggleSalesRepStatus = trpc.admin.toggleSalesRepStatus.useMutation();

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
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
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
                  ? Math.round(
                      salesReps.reduce((sum: number, r: any) => sum + (r.conversionRate || 0), 0) /
                        salesReps.length /
                        100
                    )
                  : 0}
                %
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Performance Leaderboard
            </CardTitle>
            <CardDescription>Top performing sales representatives</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {salesReps && salesReps.length > 0 ? (
                [...salesReps]
                  .sort((a: any, b: any) => (b.conversionRate || 0) - (a.conversionRate || 0))
                  .slice(0, 5)
                  .map((rep: any, index: number) => {
                    const rank = index + 1;
                    const icon = rank === 1 ? <Trophy className="w-6 h-6 text-yellow-500" /> :
                                 rank === 2 ? <Medal className="w-6 h-6 text-gray-400" /> :
                                 rank === 3 ? <Medal className="w-6 h-6 text-amber-600" /> :
                                 <Award className="w-6 h-6 text-blue-500" />;
                    
                    return (
                      <div
                        key={rep.id}
                        className="flex items-center justify-between p-4 rounded-lg border bg-white hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 font-bold text-lg">
                            {rank}
                          </div>
                          {icon}
                          <div>
                            <p className="font-semibold text-lg">{rep.name}</p>
                            <p className="text-sm text-slate-600">{rep.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">
                              {Math.round((rep.conversionRate || 0) / 100)}%
                            </p>
                            <p className="text-xs text-slate-600">Conversion</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">
                              {rep.appointmentsCompleted || 0}
                            </p>
                            <p className="text-xs text-slate-600">Completed</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-purple-600">
                              {rep.appointmentsHandled || 0}
                            </p>
                            <p className="text-xs text-slate-600">Total</p>
                          </div>
                        </div>
                      </div>
                    );
                  })
              ) : (
                <p className="text-center text-slate-600 py-8">No sales reps yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Sales Reps Table */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Representatives</CardTitle>
            <CardDescription>View and manage your sales team members</CardDescription>
          </CardHeader>
          <CardContent>
            {!salesReps || salesReps.length === 0 ? (
              <div className="text-center py-12">
                <UserPlus className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-600 mb-4">No sales reps yet</p>
                <Button onClick={() => setIsAddDialogOpen(true)}>
                  Add Your First Sales Rep
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Appointments</TableHead>
                    <TableHead className="text-right">Completed</TableHead>
                    <TableHead className="text-right">Conversion</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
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
                          {rep.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">{rep.appointmentsHandled || 0}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          {rep.appointmentsCompleted || 0}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                          {((rep.conversionRate || 0) / 100).toFixed(0)}%
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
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
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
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
    </div>
  );
}
