import { useAdminGuard } from "@/hooks/useAdminGuard";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Send, MessageSquare, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";

export default function AdminMessages() {
  useAdminGuard();
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: allMessages, refetch } = trpc.admin.getAllMessages.useQuery(undefined, {
    refetchInterval: 5000, // Poll every 5 seconds
  });

  const sendReplyMutation = trpc.admin.sendMessage.useMutation({
    onSuccess: () => {
      setReplyMessage("");
      refetch();
      toast.success("Reply sent successfully!");
    },
    onError: (error: any) => {
      toast.error("Failed to send reply: " + error.message);
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessages, selectedCustomer]);

  // Group messages by customer email
  const messagesByCustomer = allMessages?.reduce((acc: any, msg: any) => {
    if (!acc[msg.senderEmail]) {
      acc[msg.senderEmail] = [];
    }
    acc[msg.senderEmail].push(msg);
    return acc;
  }, {}) || {};

  const customers = Object.keys(messagesByCustomer).filter(email =>
    email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedMessages = selectedCustomer ? messagesByCustomer[selectedCustomer] || [] : [];

  const handleSendReply = () => {
    if (!replyMessage.trim() || !selectedCustomer) {
      toast.error("Please enter a message");
      return;
    }

    sendReplyMutation.mutate({
      customerEmail: selectedCustomer,
      message: replyMessage.trim(),
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Customer Messages
          </h1>
          <p className="text-gray-600 text-lg">
            View and respond to customer inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer List */}
          <Card className="p-4 border-2 border-gray-200 shadow-lg bg-white lg:col-span-1">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-2 border-gray-300"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {customers.length > 0 ? (
                customers.map((email) => {
                  const customerMessages = messagesByCustomer[email];
                  const lastMessage = customerMessages[customerMessages.length - 1];
                  const unreadCount = customerMessages.filter((m: any) => 
                    m.senderRole === "customer" && !m.readAt
                  ).length;

                  return (
                    <button
                      key={email}
                      onClick={() => setSelectedCustomer(email)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        selectedCustomer === email
                          ? "bg-gradient-to-r from-primary to-purple-600 text-white border-primary"
                          : "bg-gray-50 border-gray-200 hover:border-primary"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="font-bold text-sm truncate">
                          {lastMessage.senderName || email}
                        </span>
                        {unreadCount > 0 && (
                          <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {unreadCount}
                          </span>
                        )}
                      </div>
                      <p className={`text-xs truncate ${
                        selectedCustomer === email ? "text-white/80" : "text-gray-600"
                      }`}>
                        {lastMessage.message}
                      </p>
                      <p className={`text-xs mt-1 ${
                        selectedCustomer === email ? "text-white/60" : "text-gray-400"
                      }`}>
                        {new Date(lastMessage.createdAt).toLocaleDateString()}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>No messages yet</p>
                </div>
              )}
            </div>
          </Card>

          {/* Message Thread */}
          <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white lg:col-span-2">
            {selectedCustomer ? (
              <div className="h-[600px] flex flex-col">
                <div className="border-b-2 border-gray-200 pb-4 mb-4">
                  <h3 className="text-xl font-bold">
                    {selectedMessages[0]?.senderName || selectedCustomer}
                  </h3>
                  <p className="text-sm text-gray-600">{selectedCustomer}</p>
                </div>

                <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
                  {selectedMessages.map((msg: any) => {
                    const isAdmin = msg.senderRole === "admin";
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isAdmin ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                            isAdmin
                              ? "bg-gradient-to-r from-primary to-purple-600 text-white"
                              : "bg-gray-100 text-gray-900"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm">
                              {isAdmin ? "You (Admin)" : msg.senderName || "Customer"}
                            </span>
                            <span className={`text-xs ${isAdmin ? "text-white/70" : "text-gray-500"}`}>
                              {new Date(msg.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                <div className="border-t-2 border-gray-200 pt-4">
                  <div className="flex gap-3">
                    <Textarea
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendReply();
                        }
                      }}
                      placeholder="Type your reply... (Press Enter to send)"
                      className="flex-1 min-h-[80px] resize-none border-2 border-gray-300 focus:border-primary"
                    />
                    <Button
                      onClick={handleSendReply}
                      disabled={!replyMessage.trim() || sendReplyMutation.isPending}
                      className="bg-gradient-to-r from-primary to-purple-600 h-[80px] px-6"
                    >
                      {sendReplyMutation.isPending ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[600px] flex flex-col items-center justify-center text-center">
                <MessageSquare className="w-20 h-20 text-gray-300 mb-4" />
                <h3 className="text-2xl font-bold text-gray-700 mb-2">Select a Customer</h3>
                <p className="text-gray-500">
                  Choose a customer from the list to view and respond to their messages
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
