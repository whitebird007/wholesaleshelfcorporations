import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Phone,
  Mail,
  Building,
  StickyNote,
  RefreshCw,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function AdminAppointments() {
  const { isLoading: authLoading } = useAdminGuard();
  const { data: appointments, isLoading, refetch } = trpc.admin.getAppointments.useQuery();
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [adminNotes, setAdminNotes] = useState("");

  const updateStatusMutation = trpc.admin.updateAppointmentStatus.useMutation({
    onSuccess: () => {
      toast.success("Appointment status updated");
      refetch();
      setSelectedAppointment(null);
    },
    onError: () => {
      toast.error("Failed to update appointment");
    },
  });

  const updateNotesMutation = trpc.admin.updateAppointmentNotes.useMutation({
    onSuccess: () => {
      toast.success("Notes saved");
      refetch();
    },
    onError: () => {
      toast.error("Failed to save notes");
    },
  });

  if (authLoading || isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-muted-foreground">Loading appointments...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "confirmed":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "completed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      case "no_show":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const upcomingAppointments = appointments?.filter((apt: any) => {
    const aptDate = new Date(apt.appointmentDate);
    return aptDate >= new Date() && apt.status !== "cancelled" && apt.status !== "completed";
  }) || [];

  const pastAppointments = appointments?.filter((apt: any) => {
    const aptDate = new Date(apt.appointmentDate);
    return aptDate < new Date() || apt.status === "completed" || apt.status === "cancelled";
  }) || [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Calendar className="w-8 h-8 text-primary" />
              Strategy Call Appointments
            </h1>
            <p className="text-gray-600 mt-1">Manage and track all scheduled strategy calls</p>
          </div>
          <Button onClick={() => refetch()} variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Appointments</p>
                <p className="text-3xl font-bold text-foreground mt-1">{appointments?.length || 0}</p>
              </div>
              <Calendar className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">{upcomingAppointments.length}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-600 opacity-50" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Confirmed</p>
                <p className="text-3xl font-bold text-green-600 mt-1">
                  {appointments?.filter((a: any) => a.status === "confirmed").length || 0}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600 opacity-50" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-3xl font-bold text-gray-600 mt-1">
                  {appointments?.filter((a: any) => a.status === "completed").length || 0}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-gray-600 opacity-50" />
            </div>
          </Card>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Upcoming Appointments</h2>
          {upcomingAppointments.length === 0 ? (
            <Card className="p-12 text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-lg text-muted-foreground">No upcoming appointments</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {upcomingAppointments.map((appointment: any) => (
                <Card key={appointment.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold text-foreground">{appointment.customerName}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(appointment.status)}`}>
                          {appointment.status.replace("_", " ").toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {new Date(appointment.appointmentDate).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {new Date(appointment.appointmentDate).toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true,
                          })} {appointment.timezone}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="w-4 h-4" />
                          {appointment.customerEmail}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="w-4 h-4" />
                          {appointment.customerPhone}
                        </div>
                        {appointment.companyName && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Building className="w-4 h-4" />
                            {appointment.companyName}
                          </div>
                        )}
                      </div>

                      {appointment.customerNotes && (
                        <div className="bg-muted/50 p-3 rounded-lg">
                          <div className="flex items-start gap-2">
                            <StickyNote className="w-4 h-4 mt-0.5 text-muted-foreground" />
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1">Customer Notes:</p>
                              <p className="text-sm text-foreground">{appointment.customerNotes}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 ml-4">
                      {appointment.status === "scheduled" && (
                        <Button
                          size="sm"
                          onClick={() => {
                            updateStatusMutation.mutate({
                              appointmentId: appointment.id,
                              status: "confirmed",
                            });
                          }}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Confirm
                        </Button>
                      )}
                      {(appointment.status === "scheduled" || appointment.status === "confirmed") && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedAppointment(appointment);
                              setAdminNotes(appointment.adminNotes || "");
                            }}
                          >
                            <StickyNote className="w-4 h-4 mr-1" />
                            Notes
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => {
                              updateStatusMutation.mutate({
                                appointmentId: appointment.id,
                                status: "completed",
                              });
                            }}
                            variant="outline"
                          >
                            Complete
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              updateStatusMutation.mutate({
                                appointmentId: appointment.id,
                                status: "cancelled",
                              });
                            }}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Past Appointments */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Past Appointments</h2>
          {pastAppointments.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No past appointments</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {pastAppointments.slice(0, 10).map((appointment: any) => (
                <Card key={appointment.id} className="p-4 opacity-75">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold">{appointment.customerName}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(appointment.status)}`}>
                          {appointment.status.replace("_", " ").toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(appointment.appointmentDate).toLocaleDateString()} at{" "}
                        {new Date(appointment.appointmentDate).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true,
                        })}
                      </p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {appointment.customerEmail}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Notes Dialog */}
      <Dialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Admin Notes</DialogTitle>
            <DialogDescription>
              Add internal notes for {selectedAppointment?.customerName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Notes</Label>
              <Textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add notes about this appointment..."
                rows={6}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedAppointment(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  updateNotesMutation.mutate({
                    appointmentId: selectedAppointment.id,
                    adminNotes,
                  });
                  setSelectedAppointment(null);
                }}
              >
                Save Notes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
