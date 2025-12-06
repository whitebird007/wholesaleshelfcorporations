import { Request, Response } from 'express';

interface NotificationClient {
  id: string;
  res: Response;
}

class NotificationService {
  private clients: NotificationClient[] = [];

  /**
   * Add a new SSE client
   */
  addClient(req: Request, res: Response) {
    const clientId = Date.now().toString();
    
    // Set headers for SSE
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no', // Disable nginx buffering
    });

    // Send initial connection message
    res.write(`data: ${JSON.stringify({ type: 'connected', message: 'Connected to notification stream' })}\n\n`);

    // Add client to the list
    this.clients.push({ id: clientId, res });

    console.log(`[Notifications] Client ${clientId} connected. Total clients: ${this.clients.length}`);

    // Remove client on disconnect
    req.on('close', () => {
      this.clients = this.clients.filter(client => client.id !== clientId);
      console.log(`[Notifications] Client ${clientId} disconnected. Total clients: ${this.clients.length}`);
    });

    // Send periodic heartbeat to keep connection alive
    const heartbeat = setInterval(() => {
      res.write(`: heartbeat\n\n`);
    }, 30000); // Every 30 seconds

    req.on('close', () => {
      clearInterval(heartbeat);
    });
  }

  /**
   * Send notification to all connected clients
   */
  sendNotification(notification: {
    type: 'reservation' | 'analysis_request' | 'message';
    title: string;
    message: string;
    data?: any;
  }) {
    const payload = JSON.stringify(notification);
    
    this.clients.forEach(client => {
      try {
        client.res.write(`data: ${payload}\n\n`);
      } catch (error) {
        console.error(`[Notifications] Failed to send to client ${client.id}:`, error);
      }
    });

    console.log(`[Notifications] Sent notification to ${this.clients.length} clients:`, notification.type);
  }

  /**
   * Send new reservation notification
   */
  notifyNewReservation(data: { customerName: string; corporationName: string; price: number }) {
    this.sendNotification({
      type: 'reservation',
      title: 'New Reservation',
      message: `${data.customerName} reserved ${data.corporationName} for $${data.price.toLocaleString()}`,
      data,
    });
  }

  /**
   * Send new analysis request notification
   */
  notifyNewAnalysisRequest(data: { name: string; email: string }) {
    this.sendNotification({
      type: 'analysis_request',
      title: 'New Analysis Request',
      message: `${data.name} submitted a free analysis request`,
      data,
    });
  }

  /**
   * Send new message notification
   */
  notifyNewMessage(data: { senderName: string; message: string }) {
    this.sendNotification({
      type: 'message',
      title: 'New Message',
      message: `${data.senderName} sent a message`,
      data,
    });
  }
}

// Export singleton instance
export const notificationService = new NotificationService();
