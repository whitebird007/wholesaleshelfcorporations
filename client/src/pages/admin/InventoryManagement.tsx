import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Plus, Search, Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { corporationInventory, type Corporation } from "@/data/inventory";
import { toast } from "sonner";

export default function AdminInventoryManagement() {
  const { isLoading } = useAdminGuard();
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const filteredCorporations = corporationInventory.filter((corp: Corporation) =>
    corp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    corp.state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleAddCorporation = () => {
    toast.info("Add corporation feature coming soon - will integrate with database");
  };

  const handleEdit = (id: string) => {
    toast.info(`Edit corporation ${id} - feature coming soon`);
  };

  const handleDelete = (id: string) => {
    toast.info(`Delete corporation ${id} - feature coming soon`);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Inventory Management
            </h1>
            <p className="text-gray-600 text-lg">
              Manage your shelf corporation inventory
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search inventory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 border-2"
              />
            </div>
            <Button
              onClick={handleAddCorporation}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Corporation
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Inventory', count: corporationInventory.length, color: 'from-blue-500 to-blue-600' },
            { label: 'Available', count: corporationInventory.filter((c: Corporation) => c.status === 'Available').length, color: 'from-green-500 to-green-600' },
            { label: 'Reserved', count: corporationInventory.filter((c: Corporation) => c.status === 'Reserved').length, color: 'from-yellow-500 to-yellow-600' },
            { label: 'Sold', count: corporationInventory.filter((c: Corporation) => c.status === 'Sold').length, color: 'from-red-500 to-red-600' },
          ].map((stat) => (
            <Card key={stat.label} className="p-4 border-2 border-gray-200 shadow-md">
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.count}
              </p>
            </Card>
          ))}
        </div>

        {/* Inventory Table */}
        <Card className="border-2 border-gray-200 shadow-lg bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-green-50 to-blue-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Corporation</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">State</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Date Filed</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Age</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Funding Capacity</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCorporations.length > 0 ? (
                  filteredCorporations.map((corp: Corporation) => (
                    <tr key={corp.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-blue-600">
                            <Package className="w-4 h-4 text-white" />
                          </div>
                          <p className="font-bold text-gray-900">{corp.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{corp.state}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{corp.dateFiled}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-600">{corp.age} years</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-[oklch(0.75_0.20_160)]">
                          {formatCurrency(corp.fundingCapacity)}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{formatCurrency(corp.price)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border-2 ${
                          corp.status === 'Available'
                            ? 'bg-green-100 text-green-700 border-green-200'
                            : corp.status === 'Reserved'
                            ? 'bg-yellow-100 text-yellow-700 border-yellow-200'
                            : 'bg-red-100 text-red-700 border-red-200'
                        }`}>
                          {corp.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(corp.id)}
                            className="border-2 hover:bg-blue-50 hover:border-blue-200"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(corp.id)}
                            className="border-2 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                      {searchTerm ? 'No corporations found matching your search' : 'No inventory yet'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="p-6 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-blue-500">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">Inventory Management Note</h3>
              <p className="text-gray-700 leading-relaxed">
                Currently displaying static inventory data from the frontend. Full CRUD operations (Create, Update, Delete) 
                will be integrated with the database in the next phase to enable real-time inventory management.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
