import { getDb } from '../db';
import { sendEmail } from './sendgrid';

/**
 * Generate unique discount code for customer
 */
function generateDiscountCode(customerEmail: string, stage: string): string {
  const prefix = stage === 'stage_1' ? 'WELCOME10' : stage === 'stage_2' ? 'COMEBACK15' : 'LASTCHANCE20';
  const hash = customerEmail.split('@')[0].substring(0, 4).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${hash}${random}`;
}

/**
 * Get discount percentage based on campaign stage
 */
function getDiscountPercent(stage: string): number {
  switch (stage) {
    case 'stage_1': return 10; // 90 days - 10% off
    case 'stage_2': return 15; // 120 days - 15% off
    case 'stage_3': return 20; // 180 days - 20% off
    default: return 10;
  }
}

/**
 * Get email subject and content based on campaign stage
 */
function getEmailContent(stage: string, customerName: string, discountCode: string, discountPercent: number) {
  const subjects = {
    stage_1: `${customerName}, We Miss You! Here's 10% Off Your Next Corporation`,
    stage_2: `${customerName}, Come Back and Save 15% on Premium Shelf Corporations`,
    stage_3: `LAST CHANCE: ${customerName}, Get 20% Off Before This Offer Expires!`
  };

  const bodies = {
    stage_1: `
      <h2>We Miss You, ${customerName}!</h2>
      <p>It's been a while since your last visit, and we wanted to reach out with a special offer just for you.</p>
      <p><strong>Get ${discountPercent}% OFF</strong> your next shelf corporation purchase with code:</p>
      <div style="background: #f0f0f0; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0;">
        ${discountCode}
      </div>
      <p>We've added new premium corporations to our inventory with excellent credit profiles and funding potential.</p>
      <p><a href="https://wholesaleshelfcorporations.com/inventory?discount=${discountCode}" style="background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">Browse New Inventory</a></p>
      <p>This exclusive offer expires in 30 days.</p>
    `,
    stage_2: `
      <h2>We Really Want You Back, ${customerName}!</h2>
      <p>We noticed you haven't been back in a while, so we're increasing your discount!</p>
      <p><strong>Get ${discountPercent}% OFF</strong> any shelf corporation with code:</p>
      <div style="background: #f0f0f0; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0;">
        ${discountCode}
      </div>
      <p><strong>New This Month:</strong></p>
      <ul>
        <li>5+ year aged corporations with clean credit history</li>
        <li>Corporations with existing business credit lines</li>
        <li>Premium state formations (Delaware, Nevada, Wyoming)</li>
      </ul>
      <p><a href="https://wholesaleshelfcorporations.com/inventory?discount=${discountCode}" style="background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">View Premium Inventory</a></p>
      <p>Don't miss out - this ${discountPercent}% discount expires in 30 days!</p>
    `,
    stage_3: `
      <h2>FINAL OFFER: ${discountPercent}% Off, ${customerName}!</h2>
      <p>This is our last attempt to win you back, and we're pulling out all the stops.</p>
      <p><strong>Get ${discountPercent}% OFF</strong> - our biggest discount ever - with code:</p>
      <div style="background: #EF4444; color: white; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; margin: 20px 0;">
        ${discountCode}
      </div>
      <p><strong>Why come back now?</strong></p>
      <ul>
        <li>Largest inventory selection we've ever had</li>
        <li>New corporations added weekly</li>
        <li>Fast 48-hour delivery on all orders</li>
        <li>Free business credit consultation ($500 value)</li>
      </ul>
      <p><a href="https://wholesaleshelfcorporations.com/inventory?discount=${discountCode}" style="background: #EF4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">Claim Your ${discountPercent}% Discount Now</a></p>
      <p style="color: #EF4444; font-weight: bold;">⚠️ This offer expires in 14 days and won't be repeated.</p>
    `
  };

  return {
    subject: subjects[stage as keyof typeof subjects] || subjects.stage_1,
    body: bodies[stage as keyof typeof bodies] || bodies.stage_1
  };
}

/**
 * Process retention campaigns - identify inactive customers and send win-back emails
 */
export async function processRetentionCampaigns() {
  const db = await getDb();
  if (!db) {
    console.error('[Retention] Database not available');
    return { processed: 0, emailsSent: 0 };
  }

  console.log('[Retention] Processing retention campaigns...');

  try {
    // Find customers who haven't booked in 90+ days
    const inactiveCustomersQuery = `
      SELECT 
        a.customerEmail as email,
        a.customerName as name,
        MAX(a.appointmentDate) as last_booking_date,
        DATEDIFF(CURDATE(), MAX(a.appointmentDate)) as days_inactive
      FROM strategyCallAppointments a
      WHERE a.status = 'completed'
      GROUP BY a.customerEmail, a.customerName
      HAVING days_inactive >= 90
    `;

    const [inactiveCustomers] = await db.execute(inactiveCustomersQuery) as any;

    console.log(`[Retention] Found ${inactiveCustomers.length} inactive customers`);

    let emailsSent = 0;

    for (const customer of inactiveCustomers) {
      // Check if customer already has an active campaign
      const [existingCampaigns] = await db.execute(
        'SELECT * FROM retention_campaigns WHERE customer_email = ? AND status = "active" ORDER BY created_at DESC LIMIT 1',
        [customer.email]
      ) as any;

      let campaign = existingCampaigns[0];
      let shouldSendEmail = false;
      let newStage = 'stage_1';

      if (!campaign) {
        // New campaign - send stage 1 email (90 days)
        if (customer.days_inactive >= 90) {
          shouldSendEmail = true;
          newStage = 'stage_1';
        }
      } else {
        // Existing campaign - check if we should progress to next stage
        const daysSinceLastEmail = campaign.last_email_sent 
          ? Math.floor((Date.now() - new Date(campaign.last_email_sent).getTime()) / (1000 * 60 * 60 * 24))
          : 999;

        if (campaign.campaign_stage === 'stage_1' && customer.days_inactive >= 120 && daysSinceLastEmail >= 30) {
          shouldSendEmail = true;
          newStage = 'stage_2';
        } else if (campaign.campaign_stage === 'stage_2' && customer.days_inactive >= 180 && daysSinceLastEmail >= 60) {
          shouldSendEmail = true;
          newStage = 'stage_3';
        }
      }

      if (shouldSendEmail) {
        // Generate discount code
        const discountCode = generateDiscountCode(customer.email, newStage);
        const discountPercent = getDiscountPercent(newStage);
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + (newStage === 'stage_3' ? 14 : 30));

        // Save discount code
        await db.execute(
          `INSERT INTO discount_codes (code, discount_percent, customer_email, campaign_id, expiry_date) 
           VALUES (?, ?, ?, ?, ?)`,
          [discountCode, discountPercent, customer.email, campaign?.id || null, expiryDate.toISOString().split('T')[0]]
        );

        // Send email
        const emailContent = getEmailContent(newStage, customer.name || 'Valued Customer', discountCode, discountPercent);
        
        try {
          await sendEmail({
            to: customer.email,
            subject: emailContent.subject,
            html: emailContent.body
          });

          emailsSent++;

          // Update or create campaign record
          if (campaign) {
            await db.execute(
              `UPDATE retention_campaigns 
               SET campaign_stage = ?, last_email_sent = NOW(), discount_code = ?, days_inactive = ?
               WHERE id = ?`,
              [newStage, discountCode, customer.days_inactive, campaign.id]
            );
          } else {
            await db.execute(
              `INSERT INTO retention_campaigns 
               (customer_email, customer_name, last_booking_date, days_inactive, campaign_stage, last_email_sent, discount_code, status)
               VALUES (?, ?, ?, ?, ?, NOW(), ?, 'active')`,
              [customer.email, customer.name, customer.last_booking_date, customer.days_inactive, newStage, discountCode]
            );
          }

          console.log(`[Retention] Sent ${newStage} email to ${customer.email}`);
        } catch (emailError) {
          console.error(`[Retention] Failed to send email to ${customer.email}:`, emailError);
        }
      }
    }

    console.log(`[Retention] Campaign processing completed. Sent ${emailsSent} emails.`);
    return { processed: inactiveCustomers.length, emailsSent };

  } catch (error) {
    console.error('[Retention] Error processing campaigns:', error);
    throw error;
  }
}

/**
 * Mark campaign as reactivated when customer makes a new booking
 */
export async function markCampaignReactivated(customerEmail: string) {
  const db = await getDb();
  if (!db) return;

  try {
    await db.execute(
      `UPDATE retention_campaigns 
       SET status = 'reactivated', reactivated = TRUE, reactivation_date = NOW()
       WHERE customer_email = ? AND status = 'active'`,
      [customerEmail]
    );
    console.log(`[Retention] Marked campaign as reactivated for ${customerEmail}`);
  } catch (error) {
    console.error('[Retention] Error marking reactivation:', error);
  }
}

/**
 * Validate and apply discount code
 */
export async function validateDiscountCode(code: string, customerEmail: string): Promise<{ valid: boolean; discount: number; message: string }> {
  const db = await getDb();
  if (!db) {
    return { valid: false, discount: 0, message: 'Database not available' };
  }

  try {
    const [codes] = await db.execute(
      `SELECT * FROM discount_codes 
       WHERE code = ? AND customer_email = ? AND used = FALSE AND expiry_date >= CURDATE()`,
      [code, customerEmail]
    ) as any;

    if (codes.length === 0) {
      return { valid: false, discount: 0, message: 'Invalid, expired, or already used discount code' };
    }

    const discountCode = codes[0];
    return { 
      valid: true, 
      discount: discountCode.discount_percent,
      message: `${discountCode.discount_percent}% discount applied!`
    };
  } catch (error) {
    console.error('[Retention] Error validating discount code:', error);
    return { valid: false, discount: 0, message: 'Error validating code' };
  }
}

/**
 * Mark discount code as used
 */
export async function markDiscountCodeUsed(code: string, reservationId: number) {
  const db = await getDb();
  if (!db) return;

  try {
    await db.execute(
      `UPDATE discount_codes 
       SET used = TRUE, used_date = NOW(), reservation_id = ?
       WHERE code = ?`,
      [reservationId, code]
    );
    console.log(`[Retention] Marked discount code ${code} as used`);
  } catch (error) {
    console.error('[Retention] Error marking discount code as used:', error);
  }
}
