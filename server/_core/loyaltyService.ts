import { getDb } from '../db';
import { eq, and, desc, sql } from 'drizzle-orm';
import crypto from 'crypto';
import { sendEmail } from './sendgrid';

export async function createLoyaltyCustomer(customerEmail: string, customerName: string, customerPhone?: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { loyaltyCustomers } = await import('../../drizzle/schema');
  
  // Check if customer already exists
  const existing = await db
    .select()
    .from(loyaltyCustomers)
    .where(eq(loyaltyCustomers.customerEmail, customerEmail))
    .limit(1);
  
  if (existing.length > 0) {
    return existing[0];
  }
  
  // Generate unique referral code
  const referralCode = crypto.randomBytes(4).toString('hex').toUpperCase();
  
  const [customer] = await db.insert(loyaltyCustomers).values({
    customerEmail,
    customerName,
    customerPhone: customerPhone || null,
    referralCode,
    points: 0,
    tier: 'bronze',
    totalPurchases: 0,
    totalSpent: 0,
    isActive: 1,
  });
  
  return customer;
}

export async function addLoyaltyPoints(customerEmail: string, points: number, purchaseAmount: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { loyaltyCustomers } = await import('../../drizzle/schema');
  
  const [customer] = await db
    .select()
    .from(loyaltyCustomers)
    .where(eq(loyaltyCustomers.customerEmail, customerEmail))
    .limit(1);
  
  if (!customer) {
    throw new Error('Customer not found');
  }
  
  const newPoints = customer.points + points;
  const newTotalSpent = customer.totalSpent + purchaseAmount;
  const newTotalPurchases = customer.totalPurchases + 1;
  
  // Determine tier based on total spent
  let tier: 'bronze' | 'silver' | 'gold' | 'platinum' = 'bronze';
  if (newTotalSpent >= 50000) tier = 'platinum'; // $500+
  else if (newTotalSpent >= 20000) tier = 'gold'; // $200+
  else if (newTotalSpent >= 10000) tier = 'silver'; // $100+
  
  await db
    .update(loyaltyCustomers)
    .set({
      points: newPoints,
      tier,
      totalSpent: newTotalSpent,
      totalPurchases: newTotalPurchases,
      lastPurchaseDate: new Date().toISOString().split('T')[0],
    })
    .where(eq(loyaltyCustomers.id, customer.id));
  
  return { newPoints, tier };
}

export async function createReferral(referrerEmail: string, referredCustomerEmail: string, referredCustomerName: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { loyaltyCustomers, referrals } = await import('../../drizzle/schema');
  
  // Get referrer
  const [referrer] = await db
    .select()
    .from(loyaltyCustomers)
    .where(eq(loyaltyCustomers.customerEmail, referrerEmail))
    .limit(1);
  
  if (!referrer) {
    throw new Error('Referrer not found');
  }
  
  // Create referral record
  await db.insert(referrals).values({
    referrerId: referrer.id,
    referrerEmail: referrer.customerEmail,
    referrerName: referrer.customerName,
    referredCustomerEmail,
    referredCustomerName,
    referralCode: referrer.referralCode,
    status: 'pending',
    bonusPoints: 100,
    bonusAmount: 0,
  });
  
  return { success: true };
}

export async function completeReferral(referredCustomerEmail: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { referrals, loyaltyCustomers } = await import('../../drizzle/schema');
  
  // Find pending referral
  const [referral] = await db
    .select()
    .from(referrals)
    .where(and(
      eq(referrals.referredCustomerEmail, referredCustomerEmail),
      eq(referrals.status, 'pending')
    ))
    .limit(1);
  
  if (!referral) {
    return { success: false, message: 'No pending referral found' };
  }
  
  // Update referral status
  await db
    .update(referrals)
    .set({
      status: 'completed',
      completedAt: new Date(),
    })
    .where(eq(referrals.id, referral.id));
  
  // Award bonus points to referrer
  const [referrer] = await db
    .select()
    .from(loyaltyCustomers)
    .where(eq(loyaltyCustomers.id, referral.referrerId))
    .limit(1);
  
  if (referrer) {
    await db
      .update(loyaltyCustomers)
      .set({
        points: referrer.points + referral.bonusPoints,
      })
      .where(eq(loyaltyCustomers.id, referrer.id));
    
    // Mark referral as rewarded
    await db
      .update(referrals)
      .set({
        status: 'rewarded',
        rewardedAt: new Date(),
      })
      .where(eq(referrals.id, referral.id));
  }
  
  return { success: true, bonusPoints: referral.bonusPoints };
}

export async function processAnniversaryEmails() {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { loyaltyCustomers, loyaltyRewards } = await import('../../drizzle/schema');
  
  const today = new Date().toISOString().split('T')[0];
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  const oneYearAgoStr = oneYearAgo.toISOString().split('T')[0];
  
  // Find customers with anniversaries today
  const customers = await db
    .select()
    .from(loyaltyCustomers)
    .where(and(
      eq(loyaltyCustomers.isActive, 1),
      sql`DATE_FORMAT(${loyaltyCustomers.firstPurchaseDate}, '%m-%d') = DATE_FORMAT(${today}, '%m-%d')`,
      sql`${loyaltyCustomers.firstPurchaseDate} <= ${oneYearAgoStr}`
    ));
  
  for (const customer of customers) {
    // Check if anniversary email was already sent this year
    if (customer.lastAnniversaryEmailSent) {
      const lastSent = new Date(customer.lastAnniversaryEmailSent);
      const thisYear = new Date().getFullYear();
      if (lastSent.getFullYear() === thisYear) {
        continue;
      }
    }
    
    // Create anniversary reward
    const discountCode = `ANNIVERSARY${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const validFrom = today;
    const validUntil = new Date();
    validUntil.setDate(validUntil.getDate() + 30);
    const validUntilStr = validUntil.toISOString().split('T')[0];
    
    await db.insert(loyaltyRewards).values({
      customerId: customer.id,
      customerEmail: customer.customerEmail,
      rewardType: 'anniversary_special',
      discountCode,
      discountPercentage: 20,
      discountAmount: 0,
      pointsAwarded: 0,
      validFrom,
      validUntil: validUntilStr,
      isUsed: 0,
      description: 'Anniversary Special - 20% off your next purchase!',
    });
    
    // Send anniversary email
    await sendEmail({
      to: customer.customerEmail,
      subject: `Happy Anniversary ${customer.customerName}! 🎉`,
      html: `
        <h2>Happy Anniversary!</h2>
        <p>Dear ${customer.customerName},</p>
        <p>It's been a wonderful year having you as our valued customer! To celebrate, we're giving you an exclusive 20% discount on your next purchase.</p>
        <p><strong>Your Discount Code: ${discountCode}</strong></p>
        <p>Valid until ${validUntilStr}</p>
        <p>Thank you for your continued loyalty!</p>
      `,
    });
    
    // Update last anniversary email sent date
    await db
      .update(loyaltyCustomers)
      .set({
        lastAnniversaryEmailSent: today,
      })
      .where(eq(loyaltyCustomers.id, customer.id));
  }
  
  console.log(`[Loyalty] Processed ${customers.length} anniversary emails`);
  return { success: true, emailsSent: customers.length };
}
