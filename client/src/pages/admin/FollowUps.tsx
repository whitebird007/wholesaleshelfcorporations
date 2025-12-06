import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Calendar, User, TrendingUp, Eye, MessageSquare, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAdminGuard } from "@/hooks/useAdminGuard";

export default function FollowUps() {
  useAdminGuard();
  
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const { data: workflows, isLoading, refetch } = trpc.admin.getFollowUpWorkflows.useQuery();
  const { data: stats } = trpc.admin.getFollowUpStats.useQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="container max-w-7xl">
          <p className="text-muted-foreground">Loading follow-up workflows...</p>
        </div>
      </div>
    );
  }

  // Filter workflows
  const filteredWorkflows = workflows?.filter((workflow: any) => {
    if (statusFilter !== "all" && workflow.status !== statusFilter) return false;
    if (typeFilter !== "all" && workflow.workflowType !== typeFilter) return false;
    return true;
  }) || [];

  // Calculate engagement metrics
  const totalSent = workflows?.filter((w: any) => w.status === 'sent').length || 0;
  const totalOpened = workflows?.filter((w: any) => w.emailOpened === 1).length || 0;
  const totalResponses = workflows?.filter((w: any) => w.responseReceived === 1).length || 0;
  const openRate = totalSent > 0 ? ((totalOpened / totalSent) * 100).toFixed(1) : '0.0';
  const responseRate = totalSent > 0 ? ((totalResponses / totalSent) * 100).toFixed(1) : '0.0';

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'cancelled':
        return <AlertCircle className="w-4 h-4 text-gray-600" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      sent: "default",
      pending: "secondary",
      failed: "destructive",
      cancelled: "outline",
    };
    return <Badge variant={variants[status] || "outline"}>{status}</Badge>;
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'thank_you':
        return 'Thank You';
      case 'feedback_survey':
        return 'Feedback Survey';
      case 'next_steps_proposal':
        return 'Next Steps Proposal';
      default:
        return type;
    }
  };

  return (
    <AdminLayout>
    <div className="min-h-screen bg-background p-6">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Follow-up Workflows</h1>
          <p className="text-muted-foreground">
            Track automated follow-up emails and engagement metrics
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Sent</p>
                <p className="text-2xl font-bold">{totalSent}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Open Rate</p>
                <p className="text-2xl font-bold">{openRate}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Response Rate</p>
                <p className="text-2xl font-bold">{responseRate}%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">
                  {workflows?.filter((w: any) => w.status === 'pending').length || 0}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Workflow Type</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="thank_you">Thank You</SelectItem>
                  <SelectItem value="feedback_survey">Feedback Survey</SelectItem>
                  <SelectItem value="next_steps_proposal">Next Steps Proposal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setStatusFilter("all");
                  setTypeFilter("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </Card>

        {/* Workflows List */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Follow-up Workflows ({filteredWorkflows.length})</h2>
          
          {filteredWorkflows.length === 0 ? (
            <div className="text-center py-12">
              <Mail className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg text-muted-foreground mb-2">No workflows found</p>
              <p className="text-sm text-muted-foreground">
                Follow-up workflows will appear here after appointments are completed
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredWorkflows.map((workflow: any) => (
                <Card key={workflow.id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(workflow.status)}
                        <h3 className="font-semibold text-lg">{getTypeLabel(workflow.workflowType)}</h3>
                        {getStatusBadge(workflow.status)}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{workflow.customerName} ({workflow.customerEmail})</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {workflow.status === 'sent' && workflow.sentAt
                              ? `Sent: ${new Date(workflow.sentAt).toLocaleDateString()}`
                              : `Scheduled: ${new Date(workflow.scheduledFor).toLocaleDateString()}`}
                          </span>
                        </div>

                        {workflow.status === 'sent' && (
                          <>
                            <div className="flex items-center gap-2">
                              <Eye className="w-4 h-4" />
                              <span>
                                {workflow.emailOpened === 1 ? (
                                  <span className="text-green-600 font-medium">
                                    Opened {workflow.emailOpenedAt && `on ${new Date(workflow.emailOpenedAt).toLocaleDateString()}`}
                                  </span>
                                ) : (
                                  <span>Not opened yet</span>
                                )}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <MessageSquare className="w-4 h-4" />
                              <span>
                                {workflow.responseReceived === 1 ? (
                                  <span className="text-green-600 font-medium">
                                    Responded {workflow.responseReceivedAt && `on ${new Date(workflow.responseReceivedAt).toLocaleDateString()}`}
                                  </span>
                                ) : (
                                  <span>No response</span>
                                )}
                              </span>
                            </div>
                          </>
                        )}

                        {workflow.status === 'failed' && workflow.errorMessage && (
                          <div className="col-span-2 text-red-600">
                            <span className="font-medium">Error:</span> {workflow.errorMessage}
                          </div>
                        )}
                      </div>
                    </div>

                    {workflow.status === 'sent' && workflow.responseReceived === 0 && (
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-300 dark:border-yellow-700">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Needs Follow-up
                        </Badge>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
    </AdminLayout>
  );
}
