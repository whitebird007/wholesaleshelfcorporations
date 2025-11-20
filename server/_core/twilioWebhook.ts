import { Request, Response } from 'express';
import { getDb } from '../db';
import { smsCampaignFeedback, smsFollowUpCampaigns } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';

/**
 * Analyze sentiment of SMS response text
 * Simple keyword-based sentiment analysis
 */
function analyzeSentiment(text: string): 'positive' | 'neutral' | 'negative' | 'unknown' {
  const lowerText = text.toLowerCase();
  
  // Positive keywords
  const positiveKeywords = [
    'thanks', 'thank you', 'great', 'good', 'excellent', 'awesome', 'perfect',
    'yes', 'interested', 'love', 'appreciate', 'helpful', 'satisfied', 'happy',
    'wonderful', 'amazing', 'fantastic', 'pleased'
  ];
  
  // Negative keywords
  const negativeKeywords = [
    'no', 'not interested', 'stop', 'unsubscribe', 'bad', 'poor', 'terrible',
    'awful', 'disappointed', 'unhappy', 'frustrated', 'angry', 'complaint',
    'problem', 'issue', 'cancel', 'refund'
  ];
  
  const hasPositive = positiveKeywords.some(keyword => lowerText.includes(keyword));
  const hasNegative = negativeKeywords.some(keyword => lowerText.includes(keyword));
  
  if (hasPositive && !hasNegative) return 'positive';
  if (hasNegative && !hasPositive) return 'negative';
  if (hasPositive && hasNegative) return 'neutral';
  
  return 'unknown';
}

/**
 * Check if response requires follow-up
 */
function requiresFollowUp(text: string, sentiment: string): boolean {
  const lowerText = text.toLowerCase();
  
  // Keywords that indicate need for follow-up
  const followUpKeywords = [
    'question', 'help', 'call', 'speak', 'talk', 'contact', 'issue',
    'problem', 'confused', 'unclear', 'more info', 'details', 'explain'
  ];
  
  // Negative sentiment usually requires follow-up
  if (sentiment === 'negative') return true;
  
  // Check for follow-up keywords
  return followUpKeywords.some(keyword => lowerText.includes(keyword));
}

/**
 * Handle incoming SMS from Twilio webhook
 * Twilio sends POST requests with form data
 */
export async function handleTwilioSmsWebhook(req: Request, res: Response) {
  try {
    const {
      From: customerPhone,
      Body: responseText,
      MessageSid: twilioMessageSid,
    } = req.body;

    console.log('[Twilio Webhook] Received SMS:', { customerPhone, responseText });

    if (!customerPhone || !responseText) {
      return res.status(400).send('Missing required fields');
    }

    const db = await getDb();
    if (!db) {
      console.error('[Twilio Webhook] Database not available');
      return res.status(500).send('Database error');
    }

    // Try to find the related campaign
    const campaigns = await db.select()
      .from(smsFollowUpCampaigns)
      .where(eq(smsFollowUpCampaigns.customerPhone, customerPhone))
      .orderBy(smsFollowUpCampaigns.sentAt)
      .limit(1);

    const campaign = campaigns[0];
    const campaignId = campaign?.id || null;
    const customerName = campaign?.customerName || null;

    // Analyze sentiment
    const sentiment = analyzeSentiment(responseText);
    const needsFollowUp = requiresFollowUp(responseText, sentiment);

    // Store feedback
    await db.insert(smsCampaignFeedback).values({
      campaignId,
      customerPhone,
      customerName,
      responseText,
      sentiment,
      requiresFollowUp: needsFollowUp ? 1 : 0,
      twilioMessageSid,
      receivedAt: new Date(),
    });

    console.log('[Twilio Webhook] Feedback stored:', {
      campaignId,
      customerPhone,
      sentiment,
      requiresFollowUp: needsFollowUp,
    });

    // Update campaign response count if found
    if (campaign) {
      await db.update(smsFollowUpCampaigns)
        .set({
          // We could add a responsesReceived field to track this
        })
        .where(eq(smsFollowUpCampaigns.id, campaign.id));
    }

    // Respond to Twilio with 200 OK
    res.status(200).send('OK');
  } catch (error) {
    console.error('[Twilio Webhook] Error processing SMS:', error);
    res.status(500).send('Internal server error');
  }
}

/**
 * Register Twilio webhook routes
 */
export function registerTwilioWebhookRoutes(app: any) {
  // Twilio webhook endpoint for incoming SMS
  app.post('/api/twilio/sms', handleTwilioSmsWebhook);
  
  console.log('[Twilio Webhook] Routes registered at /api/twilio/sms');
}
