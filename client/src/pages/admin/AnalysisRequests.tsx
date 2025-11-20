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
import { MessageSquare, Search, Download, FileSpreadsheet, CheckCircle } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { exportToCSV, exportToExcel } from "@/lib/export";

export default function AdminAnalysisRequests() {
  const { isLoading } = useAdminGuard();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const { data: requests, refetch } = trpc.admin.getAllAnalysisRequests.useQuery();
  const updateStatus = trpc.admin.updateAnalysisRequestStatus.useMutation({
    onSuccess: () => {
      toast.success("Analysis request status updated successfully");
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

  const filteredRequests = requests?.filter((request) =>
    request.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (request.phone && request.phone.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked && filteredRequests) {
      setSelectedIds(filteredRequests.map(r => r.id));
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
      toast.error('Please select at least one request');
      return;
    }

    try {
      await Promise.all(
        selectedIds.map(id =>
          updateStatus.mutateAsync({ id, status: status as any })
        )
      );
      toast.success(`${selectedIds.length} request(s) updated to ${status}`);
      setSelectedIds([]);
    } catch (error) {
      toast.error('Failed to update requests');
    }
  };

  const handleBulkExport = () => {
    if (selectedIds.length === 0) {
      toast.error('Please select at least one request');
      return;
    }

    const selectedRequests = filteredRequests?.filter(r => selectedIds.includes(r.id));
    if (!selectedRequests) return;

    exportToCSV(
      selectedRequests,
      `selected_analysis_requests_${new Date().toISOString().split('T')[0]}`,
      [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'businessType', label: 'Business Type' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Submitted Date' },
      ]
    );
    toast.success(`${selectedIds.length} request(s) exported`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Analysis Requests
            </h1>
            <p className="text-gray-600 text-lg">
              Manage free corporate credit analysis requests
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 border-2"
              />
            </div>
            <Button
              onClick={() => {
                if (!filteredRequests || filteredRequests.length === 0) {
                  toast.error('No data to export');
                  return;
                }
                exportToCSV(
                  filteredRequests,
                  `analysis_requests_${new Date().toISOString().split('T')[0]}`,
                  [
                    { key: 'name', label: 'Name' },
                    { key: 'email', label: 'Email' },
                    { key: 'phone', label: 'Phone' },
                    { key: 'businessType', label: 'Business Type' },
                    { key: 'status', label: 'Status' },
                    { key: 'createdAt', label: 'Submitted Date' },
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
                if (!filteredRequests || filteredRequests.length === 0) {
                  toast.error('No data to export');
                  return;
                }
                exportToExcel(
                  filteredRequests,
                  `analysis_requests_${new Date().toISOString().split('T')[0]}`,
                  [
                    { key: 'name', label: 'Name' },
                    { key: 'email', label: 'Email' },
                    { key: 'phone', label: 'Phone' },
                    { key: 'businessType', label: 'Business Type' },
                    { key: 'status', label: 'Status' },
                    { key: 'createdAt', label: 'Submitted Date' },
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
          <Card className="p-4 border-2 border-primary bg-gradient-to-r from-pink-50 to-purple-50 shadow-lg">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'New Requests', count: requests?.filter(r => r.status === 'new').length || 0, color: 'from-blue-500 to-blue-600' },
            { label: 'In Progress', count: requests?.filter(r => r.status === 'in_progress').length || 0, color: 'from-yellow-500 to-yellow-600' },
            { label: 'Completed', count: requests?.filter(r => r.status === 'completed').length || 0, color: 'from-green-500 to-green-600' },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 border-2 border-gray-200 shadow-md">
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.count}
              </p>
            </Card>
          ))}
        </div>

        {/* Requests Table */}
        <Card className="border-2 border-gray-200 shadow-lg bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-pink-50 to-purple-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-4 py-4 text-left">
                    <Checkbox
                      checked={selectedIds.length === filteredRequests?.length && filteredRequests.length > 0}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Phone</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Business Type</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Submitted</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredRequests && filteredRequests.length > 0 ? (
                  filteredRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4">
                        <Checkbox
                          checked={selectedIds.includes(request.id)}
                          onCheckedChange={(checked) => handleSelectOne(request.id, checked as boolean)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600">
                            <MessageSquare className="w-4 h-4 text-white" />
                          </div>
                          <p className="font-bold text-gray-900">{request.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{request.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{request.phone}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{request.businessType || 'Not specified'}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(request.createdAt).toLocaleTimeString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <Select
                          value={request.status}
                          onValueChange={(value) => {
                            updateStatus.mutate({
                              id: request.id,
                              status: value as any,
                            });
                          }}
                        >
                          <SelectTrigger className={`w-36 border-2 ${getStatusColor(request.status)}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="in_progress">In Progress</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      {searchTerm ? 'No requests found matching your search' : 'No analysis requests yet'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
