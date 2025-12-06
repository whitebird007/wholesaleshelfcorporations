import { useAuth } from "@/hooks/useAuth";
import CustomerPortalLayout from "@/components/customer/CustomerPortalLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Send, MessageSquare } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";

export default function CustomerMessages() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: messages, refetch } = trpc.customer.getMyMessages.useQuery(undefined, {
    enabled: isAuthenticated,
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });

  const sendMessageMutation = trpc.customer.sendMessage.useMutation({
    onSuccess: () => {
      setMessage("");
      refetch();
      toast.success("Message sent successfully!");
    },
    onError: (error) => {
      toast.error("Failed to send message: " + error.message);
    },
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      window.location.href = "/api/oauth/login?redirect=/portal/messages";
    }
  }, [isLoading, isAuthenticated]);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }

    sendMessageMutation.mutate({
      message: message.trim(),
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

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
            Messages
          </h1>
          <p className="text-gray-600 text-lg">
            Communicate with our team about your reservations
          </p>
        </div>

        <Card className="p-6 border-2 border-gray-200 shadow-lg bg-white">
          {/* Messages Area */}
          <div className="h-[500px] flex flex-col">
            <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
              {messages && messages.length > 0 ? (
                messages.map((msg: any) => {
                  const isCustomer = msg.senderRole === "customer";
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                          isCustomer
                            ? "bg-gradient-to-r from-primary to-purple-600 text-white"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-sm">
                            {isCustomer ? "You" : msg.senderName || "Support Team"}
                          </span>
                          <span className={`text-xs ${isCustomer ? "text-white/70" : "text-gray-500"}`}>
                            {new Date(msg.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="whitespace-pre-wrap break-words">{msg.message}</p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <MessageSquare className="w-16 h-16 text-gray-300 mb-4" />
                  <h3 className="text-xl font-bold text-gray-700 mb-2">No Messages Yet</h3>
                  <p className="text-gray-500">
                    Start a conversation with our team by sending a message below
                  </p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="border-t-2 border-gray-200 pt-4">
              <div className="flex gap-3">
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
                  className="flex-1 min-h-[80px] resize-none border-2 border-gray-300 focus:border-primary"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!message.trim() || sendMessageMutation.isPending}
                  className="bg-gradient-to-r from-primary to-purple-600 h-[80px] px-6"
                >
                  {sendMessageMutation.isPending ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send
                    </>
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Our team typically responds within 24 hours during business days
              </p>
            </div>
          </div>
        </Card>
      </div>
    </CustomerPortalLayout>
  );
}
