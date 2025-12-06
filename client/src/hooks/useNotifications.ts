import { useEffect, useState, useRef } from 'react';
import { toast } from 'sonner';

export interface Notification {
  type: 'reservation' | 'analysis_request' | 'message';
  title: string;
  message: string;
  data?: any;
  timestamp: number;
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    // Connect to SSE endpoint
    const eventSource = new EventSource('/api/notifications/stream');
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => {
      console.log('[Notifications] Connected to notification stream');
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        // Skip connection message
        if (data.type === 'connected') {
          return;
        }

        const notification: Notification = {
          ...data,
          timestamp: Date.now(),
        };

        // Add to notifications list
        setNotifications(prev => [notification, ...prev].slice(0, 50)); // Keep last 50
        setUnreadCount(prev => prev + 1);

        // Show toast notification
        toast.success(notification.title, {
          description: notification.message,
          duration: 5000,
        });

        // Play notification sound (optional)
        try {
          const audio = new Audio('data:audio/wav;base64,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');
          audio.volume = 0.3;
          audio.play().catch(() => {
            // Ignore audio play errors
          });
        } catch (error) {
          // Ignore audio errors
        }
      } catch (error) {
        console.error('[Notifications] Failed to parse notification:', error);
      }
    };

    eventSource.onerror = (error) => {
      console.error('[Notifications] Connection error:', error);
      // Will automatically reconnect
    };

    // Cleanup on unmount
    return () => {
      eventSource.close();
    };
  }, []);

  const markAllAsRead = () => {
    setUnreadCount(0);
  };

  const clearNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  return {
    notifications,
    unreadCount,
    markAllAsRead,
    clearNotifications,
  };
}
