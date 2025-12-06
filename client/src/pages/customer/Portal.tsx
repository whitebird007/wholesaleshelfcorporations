import { useAuth } from "@/hooks/useAuth";
import CustomerPortalLayout from "@/components/customer/CustomerPortalLayout";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { FileText, Clock, CheckCircle, XCircle } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function CustomerPortal() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const { data: reservations } = trpc.customer.getMyReservations.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Redirect to OAuth login
      window.location.href = "/api/oauth/login?redirect=/portal";
    }
  }, [isLoading, isAuthenticated]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  const stats = {
    total: reservations?.length || 0,
    pending: reservations?.filter((r: any) => r.status === 'pending').length || 0,
    completed: reservations?.filter((r: any) => r.status === 'completed').length || 0,
    cancelled: reservations?.filter((r: any) => r.status === 'cancelled').length || 0,
  };

  return (
    <CustomerPortalLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome Back, {user?.name || 'Valued Customer'}!
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your reservations and track your corporation purchases.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-md">
                <FileText className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Total Reservations</p>
              <p className="text-4xl font-black text-gray-900">{stats.total}</p>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-600 shadow-md">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Pending</p>
              <p className="text-4xl font-black text-gray-900">{stats.pending}</p>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-md">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Completed</p>
              <p className="text-4xl font-black text-gray-900">{stats.completed}</p>
            </div>
          </Card>

          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-gradient-to-br from-red-50 to-red-100">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-md">
                <XCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">Cancelled</p>
              <p className="text-4xl font-black text-gray-900">{stats.cancelled}</p>
            </div>
          </Card>
        </div>

        {/* Recent Reservations */}
        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          <h2 className="text-2xl font-bold mb-6">Recent Reservations</h2>
          {reservations && reservations.length > 0 ? (
            <div className="space-y-4">
              {reservations.slice(0, 5).map((reservation: any) => (
                <div
                  key={reservation.id}
                  className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-primary transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{reservation.corporationName}</h3>
                    <p className="text-sm text-gray-600">
                      {reservation.state} • Filed: {new Date(reservation.dateFiled).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">${reservation.price.toLocaleString()}</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                        reservation.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : reservation.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {reservation.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No reservations yet</p>
              <p className="text-gray-400 text-sm mt-2">
                Browse our inventory to reserve your first corporation
              </p>
            </div>
          )}
        </Card>
      </div>
    </CustomerPortalLayout>
  );
}
