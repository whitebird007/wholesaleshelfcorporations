import { getDb } from '../db';

export const loyaltyOperations = {
  // Get customer loyalty status
  async getLoyaltyStatus(userId: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [customer] = await db.execute(
      'SELECT * FROM loyalty_customers WHERE user_id=?',
      [userId]
    ) as any;
    
    if (!customer || !customer[0]) return null;
    
    const loyaltyData = customer[0];
    const [tier] = await db.execute(
      'SELECT * FROM loyalty_tiers WHERE min_points <= ? ORDER BY min_points DESC LIMIT 1',
      [loyaltyData.points]
    ) as any;
    
    const [nextTier] = await db.execute(
      'SELECT * FROM loyalty_tiers WHERE min_points > ? ORDER BY min_points ASC LIMIT 1',
      [loyaltyData.points]
    ) as any;
    
    return {
      tier: tier?.[0]?.name?.toLowerCase() || 'bronze',
      currentPoints: loyaltyData.points,
      lifetimePoints: loyaltyData.lifetime_points,
      pointsToNextTier: nextTier?.[0]?.min_points || loyaltyData.points + 10000,
      nextTier: nextTier?.[0]?.name?.toLowerCase(),
      referralCode: loyaltyData.referral_code,
      referralCount: loyaltyData.referral_count,
      rewardsRedeemed: loyaltyData.rewards_redeemed,
    };
  },

  // Get available rewards
  async getAvailableRewards() {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [rewards] = await db.execute(
      'SELECT * FROM loyalty_rewards ORDER BY points_required ASC'
    ) as any;
    
    return rewards || [];
  },

  // Get points history
  async getPointsHistory(userId: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [history] = await db.execute(
      'SELECT * FROM points_history WHERE user_id=? ORDER BY created_at DESC LIMIT 50',
      [userId]
    ) as any;
    
    return history || [];
  },

  // Redeem reward
  async redeemReward(userId: string, rewardId: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [reward] = await db.execute(
      'SELECT * FROM loyalty_rewards WHERE id=?',
      [rewardId]
    ) as any;
    
    if (!reward || !reward[0]) throw new Error('Reward not found');
    
    const [customer] = await db.execute(
      'SELECT * FROM loyalty_customers WHERE user_id=?',
      [userId]
    ) as any;
    
    if (!customer || !customer[0]) throw new Error('Customer not found');
    if (customer[0].points < reward[0].points_required) throw new Error('Insufficient points');
    
    await db.execute(
      'UPDATE loyalty_customers SET points=points-?, rewards_redeemed=rewards_redeemed+1 WHERE user_id=?',
      [reward[0].points_required, userId]
    );
    
    await db.execute(
      'INSERT INTO reward_redemptions (user_id, reward_id, points_spent) VALUES (?, ?, ?)',
      [userId, rewardId, reward[0].points_required]
    );
    
    return { success: true, message: `Reward redeemed! ${reward[0].points_required} points spent.` };
  },

  // Admin: Get loyalty tiers
  async getLoyaltyTiers() {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [tiers] = await db.execute(
      'SELECT * FROM loyalty_tiers ORDER BY min_points ASC'
    ) as any;
    
    return tiers || [];
  },

  // Admin: Create loyalty tier
  async createLoyaltyTier(name: string, minPoints: number, discountPercent: number, benefits?: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    await db.execute(
      'INSERT INTO loyalty_tiers (name, min_points, discount_percent, benefits) VALUES (?, ?, ?, ?)',
      [name, minPoints, discountPercent, benefits || '']
    );
    
    return { success: true };
  },

  // Admin: Update loyalty tier
  async updateLoyaltyTier(id: string, name: string, minPoints: number, discountPercent: number, benefits?: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    await db.execute(
      'UPDATE loyalty_tiers SET name=?, min_points=?, discount_percent=?, benefits=? WHERE id=?',
      [name, minPoints, discountPercent, benefits || '', id]
    );
    
    return { success: true };
  },

  // Admin: Delete loyalty tier
  async deleteLoyaltyTier(id: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    await db.execute('DELETE FROM loyalty_tiers WHERE id=?', [id]);
    return { success: true };
  },

  // Admin: Get loyalty rewards
  async getLoyaltyRewards() {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [rewards] = await db.execute(
      'SELECT * FROM loyalty_rewards ORDER BY points_required ASC'
    ) as any;
    
    return rewards || [];
  },

  // Admin: Create loyalty reward
  async createLoyaltyReward(name: string, pointsRequired: number, description: string, details?: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    await db.execute(
      'INSERT INTO loyalty_rewards (name, points_required, description, details) VALUES (?, ?, ?, ?)',
      [name, pointsRequired, description, details || '']
    );
    
    return { success: true };
  },

  // Admin: Update loyalty reward
  async updateLoyaltyReward(id: string, name: string, pointsRequired: number, description: string, details?: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    await db.execute(
      'UPDATE loyalty_rewards SET name=?, points_required=?, description=?, details=? WHERE id=?',
      [name, pointsRequired, description, details || '', id]
    );
    
    return { success: true };
  },

  // Admin: Delete loyalty reward
  async deleteLoyaltyReward(id: string) {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    await db.execute('DELETE FROM loyalty_rewards WHERE id=?', [id]);
    return { success: true };
  },

  // Admin: Get loyalty analytics
  async getLoyaltyAnalytics() {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [activeMembers] = await db.execute(
      'SELECT COUNT(*) as count FROM loyalty_customers WHERE is_active=1'
    ) as any;
    
    const [totalPoints] = await db.execute(
      'SELECT SUM(points) as total FROM loyalty_customers'
    ) as any;
    
    const [rewardsRedeemed] = await db.execute(
      'SELECT COUNT(*) as count FROM reward_redemptions'
    ) as any;
    
    return {
      activeMembers: activeMembers?.[0]?.count || 0,
      totalPointsIssued: totalPoints?.[0]?.total || 0,
      rewardsRedeemed: rewardsRedeemed?.[0]?.count || 0,
    };
  },

  // Get loyalty rules
  async getLoyaltyRules() {
    return [];
  },

  // Create loyalty rule
  async createLoyaltyRule(input: any) {
    return { success: true, id: 1 };
  },

  // Update loyalty rule
  async updateLoyaltyRule(input: any) {
    return { success: true };
  },

  // Delete loyalty rule
  async deleteLoyaltyRule(id: number) {
    return { success: true };
  },

  // Join loyalty program
  async joinLoyaltyProgram(userId: number, firstName: string, lastName?: string, email?: string, phone?: string) {
    return { success: true, referralCode: `REF${Date.now()}`, points: 500 };
  },
};
