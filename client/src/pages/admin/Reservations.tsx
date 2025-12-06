import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";
import { FileText, Search, Download, FileSpreadsheet, Trash2, CheckCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { exportToCSV, exportToExcel } from "@/lib/export";
import ReservationDocuments from "@/components/admin/ReservationDocuments";

export default function AdminReservations() {
  const { isLoading } = useAdminGuard();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [documentsModal, setDocumentsModal] = useState<{ open: boolean; reservationId: number; corporationName: string }>({ open: false, reservationId: 0, corporationName: "" });
  const { data: reservations, refetch } = trpc.admin.getAllReservations.useQuery();
  const updateStatus = trpc.admin.updateReservationStatus.useMutation({
    onSuccess: () => {
      toast.success("Reservation status updated successfully");
      refetch();
    },
    onError: (error) => {
      toast.error(`Failed to update status: ${error.message}`);
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const filteredReservations = reservations?.filter((reservation) =>
    reservation.corporationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reservation.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'contacted':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked && filteredReservations) {
      setSelectedIds(filteredReservations.map(r => r.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    }
  };

  const handleBulkStatusUpdate = async (status: string) => {
    if (selectedIds.length === 0) {
      toast.error('Please select at least one reservation');
      return;
    }

    try {
      await Promise.all(
        selectedIds.map(id =>
          updateStatus.mutateAsync({ id, status: status as any })
        )
      );
      toast.success(`${selectedIds.length} reservation(s) updated to ${status}`);
      setSelectedIds([]);
    } catch (error) {
      toast.error('Failed to update reservations');
    }
  };

  const handleBulkExport = () => {
    if (selectedIds.length === 0) {
      toast.error('Please select at least one reservation');
      return;
    }

    const selectedReservations = filteredReservations?.filter(r => selectedIds.includes(r.id));
    if (!selectedReservations) return;

    exportToCSV(
      selectedReservations,
      `selected_reservations_${new Date().toISOString().split('T')[0]}`,
      [
        { key: 'corporationName', label: 'Corporation' },
        { key: 'state', label: 'State' },
        { key: 'customerName', label: 'Customer Name' },
        { key: 'customerEmail', label: 'Email' },
        { key: 'customerPhone', label: 'Phone' },
        { key: 'age', label: 'Age (years)' },
        { key: 'fundingCapacity', label: 'Funding Capacity' },
        { key: 'price', label: 'Price' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Date' },
      ]
    );
    toast.success(`${selectedIds.length} reservation(s) exported`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Reservations Management
            </h1>
            <p className="text-gray-600 text-lg">
              View and manage all corporation reservation requests
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search reservations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 border-2"
              />
            </div>
            <Button
              onClick={() => {
                if (!filteredReservations || filteredReservations.length === 0) {
                  toast.error('No data to export');
                  return;
                }
                exportToCSV(
                  filteredReservations,
                  `reservations_${new Date().toISOString().split('T')[0]}`,
                  [
                    { key: 'corporationName', label: 'Corporation' },
                    { key: 'state', label: 'State' },
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'customerEmail', label: 'Email' },
                    { key: 'customerPhone', label: 'Phone' },
                    { key: 'age', label: 'Age (years)' },
                    { key: 'fundingCapacity', label: 'Funding Capacity' },
                    { key: 'price', label: 'Price' },
                    { key: 'status', label: 'Status' },
                    { key: 'createdAt', label: 'Date' },
                  ]
                );
                toast.success('CSV exported successfully');
              }}
              variant="outline"
              className="border-2 gap-2"
            >
              <Download className="w-4 h-4" />
              CSV
            </Button>
            <Button
              onClick={() => {
                if (!filteredReservations || filteredReservations.length === 0) {
                  toast.error('No data to export');
                  return;
                }
                exportToExcel(
                  filteredReservations,
                  `reservations_${new Date().toISOString().split('T')[0]}`,
                  [
                    { key: 'corporationName', label: 'Corporation' },
                    { key: 'state', label: 'State' },
                    { key: 'customerName', label: 'Customer Name' },
                    { key: 'customerEmail', label: 'Email' },
                    { key: 'customerPhone', label: 'Phone' },
                    { key: 'age', label: 'Age (years)' },
                    { key: 'fundingCapacity', label: 'Funding Capacity' },
                    { key: 'price', label: 'Price' },
                    { key: 'status', label: 'Status' },
                    { key: 'createdAt', label: 'Date' },
                  ]
                );
                toast.success('Excel exported successfully');
              }}
              variant="outline"
              className="border-2 gap-2"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Excel
            </Button>
          </div>
        </div>

        {/* Bulk Actions Toolbar */}
        {selectedIds.length > 0 && (
          <Card className="p-4 border-2 border-primary bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-bold text-gray-900">
                {selectedIds.length} item{selectedIds.length > 1 ? 's' : ''} selected
              </p>
              <div className="flex gap-2 ml-auto">
                <Button
                  onClick={() => handleBulkStatusUpdate('completed')}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  Mark Completed
                </Button>
                <Button
                  onClick={handleBulkExport}
                  size="sm"
                  variant="outline"
                  className="border-2 gap-2"
                >
                  <Download className="w-4 h-4" />
                  Export Selected
                </Button>
                <Button
                  onClick={() => setSelectedIds([])}
                  size="sm"
                  variant="outline"
                  className="border-2"
                >
                  Clear Selection
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total', count: reservations?.length || 0, color: 'from-blue-500 to-blue-600' },
            { label: 'Pending', count: reservations?.filter(r => r.status === 'pending').length || 0, color: 'from-yellow-500 to-yellow-600' },
            { label: 'Contacted', count: reservations?.filter(r => r.status === 'contacted').length || 0, color: 'from-purple-500 to-purple-600' },
            { label: 'Completed', count: reservations?.filter(r => r.status === 'completed').length || 0, color: 'from-green-500 to-green-600' },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 border-2 border-gray-200 shadow-md">
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.count}
              </p>
            </Card>
          ))}
        </div>

        {/* Reservations Table */}
        <Card className="border-2 border-gray-200 shadow-lg bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-purple-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-4 py-4 text-left">
                    <Checkbox
                      checked={selectedIds.length === filteredReservations?.length && filteredReservations.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Corporation</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Details</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredReservations && filteredReservations.length > 0 ? (
                  filteredReservations.map((reservation) => (
                    <tr key={reservation.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <Checkbox
                          checked={selectedIds.includes(reservation.id)}
                          onCheckedChange={(checked) => handleSelectOne(reservation.id, checked as boolean)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                            <FileText className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{reservation.corporationName}</p>
                            <p className="text-xs text-gray-500">{reservation.state}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{reservation.customerName}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{reservation.customerEmail}</p>
                        <p className="text-xs text-gray-500">{reservation.customerPhone}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">Age: {reservation.age} years</p>
                        <p className="text-xs text-gray-500">Funding: {formatCurrency(reservation.fundingCapacity)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{formatCurrency(reservation.price)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">
                          {new Date(reservation.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(reservation.createdAt).toLocaleTimeString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <Select
                          value={reservation.status}
                          onValueChange={(value) => {
                            updateStatus.mutate({
                              id: reservation.id,
                              status: value as any,
                            });
                          }}
                        >
                          <SelectTrigger className={`w-36 border-2 ${getStatusColor(reservation.status)}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="contacted">Contacted</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-6 py-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2 border-2 relative"
                          onClick={() => setDocumentsModal({ open: true, reservationId: reservation.id, corporationName: reservation.corporationName })}
                        >
                          <FileText className="w-4 h-4" />
                          Documents
                          {reservation.documentCount > 0 && (
                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-[#00FF87] to-[#60EFFF] text-xs font-bold text-gray-900">
                              {reservation.documentCount}
                            </span>
                          )}
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center text-gray-500">
                      {searchTerm ? 'No reservations found matching your search' : 'No reservations yet'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Documents Modal */}
      <ReservationDocuments
        reservationId={documentsModal.reservationId}
        corporationName={documentsModal.corporationName}
        open={documentsModal.open}
        onOpenChange={(open) => setDocumentsModal({ ...documentsModal, open })}
      />
    </AdminLayout>
  );
}
