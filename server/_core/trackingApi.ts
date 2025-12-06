import { Router } from 'express';
import { getDb } from '../_db';
import { bookingLinkClicks } from '../../drizzle/schema';

export function createTrackingRouter() {
  const router = Router();

  // Track booking link clicks
  router.post('/api/track-booking-click', async (req, res) => {
    try {
      const { repId, repSlug, referrerUrl, userAgent } = req.body;

      if (!repId) {
        return res.status(400).json({ error: 'Missing repId' });
      }

      const db = await getDb();
      if (!db) {
        return res.status(500).json({ error: 'Database not available' });
      }

      // Get client IP address
      const ipAddress =
        (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
        req.socket.remoteAddress ||
        'unknown';

      // Generate session ID
      const sessionId = `${repId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // Insert click record
      await db.insert(bookingLinkClicks).values({
        salesRepId: repId,
        clickedAt: new Date(),
        referrerUrl: referrerUrl || null,
        userAgent: userAgent || null,
        ipAddress: ipAddress,
        sessionId: sessionId,
        createdAt: new Date(),
      });

      res.json({ success: true, sessionId });
    } catch (error: any) {
      console.error('Error tracking booking click:', error);
      res.status(500).json({ error: error.message || 'Failed to track click' });
    }
  });

  return router;
}
