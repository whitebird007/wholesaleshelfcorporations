import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DollarSign, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function Commissions() {
  const [selectedCommission, setSelectedCommission] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [notes, setNotes] = useState("");

  const { data: stats } = trpc.admin.getCommissionStats.useQuery({});
  const { data: records, refetch } = trpc.admin.getCommissionRecords.useQuery({});
  const markPaid = trpc.admin.markCommissionPaid.useMutation({
    onSuccess: () => {
      toast.success("Commission marked as paid");
      refetch();
      setSelectedCommission(null);
      setPaymentMethod("");
      setPaymentReference("");
      setNotes("");
    },
  });

  const handleMarkPaid = () => {
    if (!selectedCommission || !paymentMethod || !paymentReference) {
      toast.error("Please fill in all required fields");
      return;
    }
    markPaid.mutate({
      commissionId: selectedCommission.id,
      paymentMethod,
      paymentReference,
      notes,
    });
  };

  return (
    <AdminLayout>
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Commission Tracking</h1>
        <p className="text-muted-foreground">
          Manage sales rep commissions and payments
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Earned</p>
              <p className="text-2xl font-bold">
                ${((stats?.totalEarned || 0) / 100).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold">
                ${((stats?.pendingAmount || 0) / 100).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Average</p>
              <p className="text-2xl font-bold">
                ${((stats?.averageCommission || 0) / 100).toFixed(2)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Paid Records</p>
              <p className="text-2xl font-bold">{stats?.paidRecords || 0}</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Commission Records</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Date</th>
                <th className="text-left p-2">Sales Rep</th>
                <th className="text-left p-2">Customer</th>
                <th className="text-right p-2">Base Amount</th>
                <th className="text-right p-2">Rate</th>
                <th className="text-right p-2">Commission</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records?.map((record: any) => (
                <tr key={record.id} className="border-b">
                  <td className="p-2">
                    {new Date(record.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-2">{record.repName}</td>
                  <td className="p-2">{record.customerName}</td>
                  <td className="text-right p-2">
                    ${(record.baseAmount / 100).toFixed(2)}
                  </td>
                  <td className="text-right p-2">{record.commissionRate}%</td>
                  <td className="text-right p-2 font-semibold">
                    ${(record.commissionAmount / 100).toFixed(2)}
                  </td>
                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        record.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : record.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="p-2">
                    {record.status !== "paid" && (
                      <Button
                        size="sm"
                        onClick={() => setSelectedCommission(record)}
                      >
                        Mark Paid
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!records || records.length === 0 && (
            <p className="text-center text-muted-foreground py-8">
              No commission records yet
            </p>
          )}
        </div>
      </Card>

      <Dialog
        open={!!selectedCommission}
        onOpenChange={() => setSelectedCommission(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark Commission as Paid</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Payment Method *</Label>
              <Input
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                placeholder="e.g., Bank Transfer, Check, PayPal"
              />
            </div>
            <div>
              <Label>Payment Reference *</Label>
              <Input
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
                placeholder="Transaction ID or Check Number"
              />
            </div>
            <div>
              <Label>Notes (Optional)</Label>
              <Input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional notes"
              />
            </div>
            <Button
              onClick={handleMarkPaid}
              disabled={markPaid.isPending}
              className="w-full"
            >
              {markPaid.isPending ? "Processing..." : "Confirm Payment"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
    </AdminLayout>
  );
}
