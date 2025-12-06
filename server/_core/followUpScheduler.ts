import { getDb } from "../db";
import { followUpEmails, analysisRequests, reservations } from "../../drizzle/schema";
import { eq, and, lte } from "drizzle-orm";
import { sendFollowUpEmail24h, sendFollowUpEmail48h } from "./sendgrid";

/**
 * Schedule follow-up emails for a new analysis request
 * Creates two scheduled emails: 24h and 48h after submission
 */
export async function scheduleFollowUpEmails(analysisRequestId: number, customerEmail: string, customerName: string) {
  const db = await getDb();
  if (!db) {
    console.error('[FollowUpScheduler] Database not available');
    return;
  }

  const now = new Date();
  const twentyFourHours = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const fortyEightHours = new Date(now.getTime() + 48 * 60 * 60 * 1000);

  try {
    // Schedule 24-hour follow-up
    await db.insert(followUpEmails).values({
      analysisRequestId,
      customerEmail,
      customerName,
      followUpType: "24h",
      scheduledFor: twentyFourHours,
      status: "pending",
    });

    // Schedule 48-hour follow-up
    await db.insert(followUpEmails).values({
      analysisRequestId,
      customerEmail,
      customerName,
      followUpType: "48h",
      scheduledFor: fortyEightHours,
      status: "pending",
    });

    console.log(`[FollowUpScheduler] Scheduled follow-ups for analysis request #${analysisRequestId}`);
  } catch (error) {
    console.error('[FollowUpScheduler] Failed to schedule follow-ups:', error);
  }
}

/**
 * Cancel all pending follow-ups for a customer when they make a reservation
 */
export async function cancelFollowUpsByEmail(customerEmail: string) {
  const db = await getDb();
  if (!db) {
    console.error('[FollowUpScheduler] Database not available');
    return;
  }

  try {
    await db
      .update(followUpEmails)
      .set({ status: "cancelled" })
      .where(
        and(
          eq(followUpEmails.customerEmail, customerEmail),
          eq(followUpEmails.status, "pending")
        )
      );

    console.log(`[FollowUpScheduler] Cancelled pending follow-ups for ${customerEmail}`);
  } catch (error) {
    console.error('[FollowUpScheduler] Failed to cancel follow-ups:', error);
  }
}

/**
 * Process pending follow-up emails that are due to be sent
 * This function should be called periodically (e.g., every 5 minutes via cron)
 */
export async function processPendingFollowUps() {
  const db = await getDb();
  if (!db) {
    console.error('[FollowUpScheduler] Database not available');
    return;
  }

  const now = new Date();

  try {
    // Get all pending follow-ups that are due
    const dueFollowUps = await db
      .select()
      .from(followUpEmails)
      .where(
        and(
          eq(followUpEmails.status, "pending"),
          lte(followUpEmails.scheduledFor, now)
        )
      );

    console.log(`[FollowUpScheduler] Found ${dueFollowUps.length} due follow-ups to process`);

    for (const followUp of dueFollowUps) {
      try {
        // Check if customer has made a reservation since the follow-up was scheduled
        const customerReservations = await db
          .select()
          .from(reservations)
          .where(eq(reservations.customerEmail, followUp.customerEmail));

        if (customerReservations.length > 0) {
          // Customer has made a reservation, cancel this follow-up
          await db
            .update(followUpEmails)
            .set({ status: "cancelled" })
            .where(eq(followUpEmails.id, followUp.id));

          console.log(`[FollowUpScheduler] Cancelled follow-up #${followUp.id} - customer made a reservation`);
          continue;
        }

        // Send the appropriate follow-up email
        let emailSent = false;
        if (followUp.followUpType === "24h") {
          emailSent = await sendFollowUpEmail24h({
            name: followUp.customerName,
            email: followUp.customerEmail,
          });
        } else if (followUp.followUpType === "48h") {
          emailSent = await sendFollowUpEmail48h({
            name: followUp.customerName,
            email: followUp.customerEmail,
          });
        }

        if (emailSent) {
          // Mark as sent
          await db
            .update(followUpEmails)
            .set({ 
              status: "sent",
              sentAt: now,
            })
            .where(eq(followUpEmails.id, followUp.id));

          console.log(`[FollowUpScheduler] Sent ${followUp.followUpType} follow-up to ${followUp.customerEmail}`);
        } else {
          console.error(`[FollowUpScheduler] Failed to send follow-up #${followUp.id}`);
        }
      } catch (error) {
        console.error(`[FollowUpScheduler] Error processing follow-up #${followUp.id}:`, error);
      }
    }
  } catch (error) {
    console.error('[FollowUpScheduler] Failed to process pending follow-ups:', error);
  }
}

/**
 * Start the follow-up scheduler
 * Runs every 5 minutes to check for due follow-ups
 */
export function startFollowUpScheduler() {
  // Process immediately on startup
  processPendingFollowUps();

  // Then process every 5 minutes
  setInterval(() => {
    processPendingFollowUps();
  }, 5 * 60 * 1000); // 5 minutes

  console.log('[FollowUpScheduler] Started - checking every 5 minutes');
}
