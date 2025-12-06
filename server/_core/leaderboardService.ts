import { getDb } from '../db';
import { eq, and, gte, lte, desc, sql } from 'drizzle-orm';

export async function calculateLeaderboardStats(period: 'monthly' | 'quarterly' | 'yearly' | 'all_time', periodStart: string, periodEnd: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { salesReps, strategyCallAppointments, commissionRecords, surveyResponses, satisfactionSurveys, leaderboardStats } = await import('../../drizzle/schema');
  
  // Get all sales reps
  const reps = await db.select().from(salesReps);
  
  const stats = [];
  for (const rep of reps) {
    // Count bookings
    const bookings = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(strategyCallAppointments)
      .where(and(
        eq(strategyCallAppointments.salesRepId, rep.id),
        gte(strategyCallAppointments.appointmentDate, periodStart),
        lte(strategyCallAppointments.appointmentDate, periodEnd)
      ));
    
    const completed = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(strategyCallAppointments)
      .where(and(
        eq(strategyCallAppointments.salesRepId, rep.id),
        eq(strategyCallAppointments.status, 'completed'),
        gte(strategyCallAppointments.appointmentDate, periodStart),
        lte(strategyCallAppointments.appointmentDate, periodEnd)
      ));
    
    // Calculate total revenue
    const revenue = await db
      .select({ total: sql<number>`COALESCE(SUM(baseAmount), 0)` })
      .from(commissionRecords)
      .where(and(
        eq(commissionRecords.salesRepId, rep.id),
        gte(commissionRecords.createdAt, periodStart),
        lte(commissionRecords.createdAt, periodEnd)
      ));
    
    // Calculate average satisfaction score
    const satisfaction = await db
      .select({ avg: sql<number>`COALESCE(AVG(overallRating), 0)` })
      .from(surveyResponses)
      .leftJoin(satisfactionSurveys, eq(surveyResponses.surveyId, satisfactionSurveys.id))
      .where(and(
        eq(satisfactionSurveys.salesRepId, rep.id),
        gte(surveyResponses.createdAt, periodStart),
        lte(surveyResponses.createdAt, periodEnd)
      ));
    
    // Calculate total commission earned
    const commissions = await db
      .select({ total: sql<number>`COALESCE(SUM(commissionAmount), 0)` })
      .from(commissionRecords)
      .where(and(
        eq(commissionRecords.salesRepId, rep.id),
        gte(commissionRecords.createdAt, periodStart),
        lte(commissionRecords.createdAt, periodEnd)
      ));
    
    stats.push({
      salesRepId: rep.id,
      salesRepName: rep.name,
      period,
      periodStart,
      periodEnd,
      bookingsCount: Number(bookings[0]?.count || 0),
      completedBookings: Number(completed[0]?.count || 0),
      totalRevenue: Math.round(Number(revenue[0]?.total || 0)),
      avgSatisfactionScore: Math.round(Number(satisfaction[0]?.avg || 0) * 100),
      totalCommissionEarned: Math.round(Number(commissions[0]?.total || 0)),
    });
  }
  
  // Calculate rankings
  stats.sort((a, b) => {
    const scoreA = a.completedBookings * 10 + a.totalRevenue / 1000 + a.avgSatisfactionScore;
    const scoreB = b.completedBookings * 10 + b.totalRevenue / 1000 + b.avgSatisfactionScore;
    return scoreB - scoreA;
  });
  
  // Assign ranks
  stats.forEach((stat, index) => {
    (stat as any).overallRank = index + 1;
  });
  
  // Save to database
  for (const stat of stats) {
    await db.insert(leaderboardStats).values(stat as any);
  }
  
  return { success: true, statsCalculated: stats.length };
}

export async function getLeaderboardStats(period: 'monthly' | 'quarterly' | 'yearly' | 'all_time') {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { leaderboardStats } = await import('../../drizzle/schema');
  
  const stats = await db
    .select()
    .from(leaderboardStats)
    .where(eq(leaderboardStats.period, period))
    .orderBy(leaderboardStats.overallRank);
  
  return stats;
}
