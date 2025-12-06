import { useAuth } from "@/hooks/useAuth";
import CustomerPortalLayout from "@/components/customer/CustomerPortalLayout";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function CustomerReservations() {
  const { isLoading, isAuthenticated } = useAuth();
  const { data: reservations } = trpc.customer.getMyReservations.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      window.location.href = "/api/oauth/login?redirect=/portal/reservations";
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
    return null;
  }

  return (
    <CustomerPortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            My Reservations
          </h1>
          <p className="text-gray-600 text-lg">
            View and manage all your corporation reservations
          </p>
        </div>

        {reservations && reservations.length > 0 ? (
          <div className="space-y-4">
            {reservations.map((reservation: any) => (
              <Card key={reservation.id} className="p-6 border-2 border-gray-200 shadow-lg bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold">{reservation.corporationName}</h2>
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
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                      <div>
                        <p className="text-sm text-gray-600">Corporation ID</p>
                        <p className="font-bold">{reservation.corporationId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">State</p>
                        <p className="font-bold">{reservation.state}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Date Filed</p>
                        <p className="font-bold">{new Date(reservation.dateFiled).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Age</p>
                        <p className="font-bold">{reservation.age}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Funding Capacity</p>
                        <p className="font-bold">${reservation.fundingCapacity.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Price</p>
                        <p className="font-bold text-primary text-lg">${reservation.price.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Reserved On</p>
                        <p className="font-bold">{new Date(reservation.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Last Updated</p>
                        <p className="font-bold">{new Date(reservation.updatedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {reservation.status === 'completed' && (
                  <div className="mt-4 pt-4 border-t-2 border-gray-200">
                    <Button className="gap-2" variant="outline">
                      <Download className="w-4 h-4" />
                      Download Documents
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 border-2 border-gray-200 shadow-lg bg-white">
            <div className="text-center">
              <FileText className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">No Reservations Yet</h3>
              <p className="text-gray-500 mb-6">
                You haven't made any reservations. Browse our inventory to get started.
              </p>
              <Button
                onClick={() => (window.location.href = '/inventory')}
                className="bg-gradient-to-r from-primary to-purple-600"
              >
                Browse Inventory
              </Button>
            </div>
          </Card>
        )}
      </div>
    </CustomerPortalLayout>
  );
}
