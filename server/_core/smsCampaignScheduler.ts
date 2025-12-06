import { getDb } from '../db';
import { smsFollowUpCampaigns, reservations, campaignMessageVariants } from '../../drizzle/schema';
import { sendFollowUpSMS } from './twilio';
import { eq, and, lte } from 'drizzle-orm';

/**
 * Get a random active variant for a campaign type, or use default message
 */
async function getMessageVariant(db: any, campaignType: string, customerData: any): Promise<{ message: string; variantId: number | null }> {
  try {
    // Get all active variants for this campaign type
    const allVariants = await db.select()
      .from(campaignMessageVariants);
    
    // Filter for matching campaign type and active status
    const variants = allVariants.filter(
      (v: any) => v.campaignType === campaignType && v.isActive === 1
    );

    if (variants.length > 0) {
      // Randomly select a variant (A/B testing)
      const randomVariant = variants[Math.floor(Math.random() * variants.length)];
      
      // Replace placeholders in template
      let message = randomVariant.messageTemplate;
      message = message.replace(/\{\{name\}\}/g, customerData.name);
      message = message.replace(/\{\{corporationName\}\}/g, customerData.corporationName || 'your corporation');
      
      return { message, variantId: randomVariant.id };
    }
  } catch (error) {
    console.error('[SMS Campaigns] Failed to get variant:', error);
  }
  
  // Return default message if no variants found
  return { message: '', variantId: null };
}

/**
 * Schedule automated SMS follow-up campaigns for a reservation
 */
export async function scheduleSmsCampaigns(reservationId: number, customerData: {
  phone: string;
  name: string;
  email: string;
  corporationName: string;
}) {
  const db = await getDb();
  if (!db) {
    console.error('[SMS Campaigns] Database not available');
    return;
  }

  try {
    const now = new Date();
    
    // Schedule 7-day follow-up
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const sevenDayVariant = await getMessageVariant(db, '7day_followup', customerData);
    const sevenDayMessage = sevenDayVariant.message || `Hi ${customerData.name}! It's been a week since your ${customerData.corporationName} reservation. How is everything going? Reply if you need any assistance or have questions about your corporation setup.`;
    
    await db.insert(smsFollowUpCampaigns).values({
      reservationId,
      customerPhone: customerData.phone,
      customerName: customerData.name,
      customerEmail: customerData.email,
      campaignType: '7day_followup',
      messageTemplate: sevenDayMessage,
      scheduledFor: sevenDaysLater,
      status: 'pending',
    });

    // Schedule 30-day engagement follow-up
    const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const thirtyDayVariant = await getMessageVariant(db, '30day_engagement', customerData);
    const thirtyDayMessage = thirtyDayVariant.message || `Hi ${customerData.name}! Your ${customerData.corporationName} has been active for a month. We'd love to hear about your experience! Need additional services or have another business venture? Let us know!`;
    
    await db.insert(smsFollowUpCampaigns).values({
      reservationId,
      customerPhone: customerData.phone,
      customerName: customerData.name,
      customerEmail: customerData.email,
      campaignType: '30day_engagement',
      messageTemplate: thirtyDayMessage,
      scheduledFor: thirtyDaysLater,
      status: 'pending',
    });

    console.log(`[SMS Campaigns] Scheduled 2 campaigns for reservation ${reservationId}`);
  } catch (error) {
    console.error('[SMS Campaigns] Failed to schedule campaigns:', error);
  }
}

/**
 * Cancel all pending SMS campaigns for a reservation
 */
export async function cancelSmsCampaigns(reservationId: number) {
  const db = await getDb();
  if (!db) return;

  try {
    await db.update(smsFollowUpCampaigns)
      .set({ status: 'cancelled' })
      .where(
        and(
          eq(smsFollowUpCampaigns.reservationId, reservationId),
          eq(smsFollowUpCampaigns.status, 'pending')
        )
      );
    
    console.log(`[SMS Campaigns] Cancelled campaigns for reservation ${reservationId}`);
  } catch (error) {
    console.error('[SMS Campaigns] Failed to cancel campaigns:', error);
  }
}

/**
 * Process pending SMS campaigns that are due to be sent
 * This should be called by a scheduled job (e.g., every hour)
 */
export async function processPendingSmsCampaigns() {
  const db = await getDb();
  if (!db) {
    console.error('[SMS Campaigns] Database not available');
    return;
  }

  try {
    const now = new Date();
    
    // Get all pending campaigns that are due
    const dueCampaigns = await db.select()
      .from(smsFollowUpCampaigns)
      .where(
        and(
          eq(smsFollowUpCampaigns.status, 'pending'),
          lte(smsFollowUpCampaigns.scheduledFor, now)
        )
      );

    console.log(`[SMS Campaigns] Found ${dueCampaigns.length} campaigns to process`);

    for (const campaign of dueCampaigns) {
      try {
        // Check if customer still has SMS enabled
        const reservation = await db.select()
          .from(reservations)
          .where(eq(reservations.id, campaign.reservationId))
          .limit(1);

        if (reservation.length === 0 || !reservation[0].smsNotificationsEnabled) {
          // Cancel if reservation not found or SMS disabled
          await db.update(smsFollowUpCampaigns)
            .set({ status: 'cancelled' })
            .where(eq(smsFollowUpCampaigns.id, campaign.id));
          console.log(`[SMS Campaigns] Cancelled campaign ${campaign.id} - SMS disabled`);
          continue;
        }

        // Send the SMS
        await sendFollowUpSMS({
          customerPhone: campaign.customerPhone,
          customerName: campaign.customerName,
          message: campaign.messageTemplate,
        });

        // Mark as sent
        await db.update(smsFollowUpCampaigns)
          .set({ 
            status: 'sent',
            sentAt: new Date(),
          })
          .where(eq(smsFollowUpCampaigns.id, campaign.id));

        console.log(`[SMS Campaigns] Sent campaign ${campaign.id} (${campaign.campaignType})`);
      } catch (error: any) {
        // Mark as failed
        await db.update(smsFollowUpCampaigns)
          .set({ 
            status: 'failed',
            errorMessage: error.message || 'Unknown error',
          })
          .where(eq(smsFollowUpCampaigns.id, campaign.id));

        console.error(`[SMS Campaigns] Failed to send campaign ${campaign.id}:`, error);
      }
    }
  } catch (error) {
    console.error('[SMS Campaigns] Error processing campaigns:', error);
  }
}

/**
 * Get campaign statistics
 */
export async function getCampaignStats() {
  const db = await getDb();
  if (!db) return null;

  try {
    const allCampaigns = await db.select().from(smsFollowUpCampaigns);
    
    const stats = {
      total: allCampaigns.length,
      pending: allCampaigns.filter(c => c.status === 'pending').length,
      sent: allCampaigns.filter(c => c.status === 'sent').length,
      failed: allCampaigns.filter(c => c.status === 'failed').length,
      cancelled: allCampaigns.filter(c => c.status === 'cancelled').length,
      byType: {
        '7day_followup': allCampaigns.filter(c => c.campaignType === '7day_followup').length,
        '30day_engagement': allCampaigns.filter(c => c.campaignType === '30day_engagement').length,
        'custom': allCampaigns.filter(c => c.campaignType === 'custom').length,
      },
    };

    return stats;
  } catch (error) {
    console.error('[SMS Campaigns] Failed to get stats:', error);
    return null;
  }
}
