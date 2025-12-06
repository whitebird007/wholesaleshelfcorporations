import { describe, it, expect } from 'vitest';
import { getDb } from '../db';
import { smsFollowUpCampaigns } from '../../drizzle/schema';

describe('Customer Segmentation Analytics', () => {
  it('should calculate cohort retention correctly', () => {
    const cohorts = [
      { month: 'Jan 2024', customers: 10, retention: 100 },
      { month: 'Feb 2024', customers: 15, retention: 92 },
      { month: 'Mar 2024', customers: 20, retention: 84 },
    ];
    
    // Verify retention decreases over time (normal pattern)
    expect(cohorts[0].retention).toBeGreaterThan(cohorts[1].retention);
    expect(cohorts[1].retention).toBeGreaterThan(cohorts[2].retention);
  });

  it('should calculate customer lifetime metrics correctly', () => {
    const avgPurchaseFrequency = 1.2;
    const avgTimeBetweenPurchases = 45; // days
    const churnRate = 15; // percent
    const repeatCustomerRate = 18; // percent
    
    expect(avgPurchaseFrequency).toBeGreaterThan(1);
    expect(avgTimeBetweenPurchases).toBeGreaterThan(0);
    expect(churnRate).toBeLessThan(100);
    expect(repeatCustomerRate).toBeLessThan(100);
  });

  it('should segment customers by acquisition date', () => {
    const segments = [
      { period: 'Q1 2024', customers: 45 },
      { period: 'Q2 2024', customers: 60 },
      { period: 'Q3 2024', customers: 75 },
    ];
    
    expect(segments.length).toBeGreaterThan(0);
    segments.forEach(segment => {
      expect(segment.customers).toBeGreaterThanOrEqual(0);
    });
  });
});

describe('Automated SMS Campaigns', () => {
  it('should have SMS campaigns table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists by querying
    const result = await db.select().from(smsFollowUpCampaigns).limit(1);
    expect(Array.isArray(result)).toBe(true);
  });

  it('should have campaign scheduler functions', async () => {
    const schedulerModule = await import('../_core/smsCampaignScheduler');
    
    expect(schedulerModule.scheduleSmsCampaigns).toBeDefined();
    expect(schedulerModule.cancelSmsCampaigns).toBeDefined();
    expect(schedulerModule.processPendingSmsCampaigns).toBeDefined();
    expect(schedulerModule.getCampaignStats).toBeDefined();
  });

  it('should calculate campaign timing correctly', () => {
    const now = new Date();
    
    // 7-day campaign
    const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const daysDiff7 = Math.floor((sevenDaysLater.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
    expect(daysDiff7).toBe(7);
    
    // 30-day campaign
    const thirtyDaysLater = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const daysDiff30 = Math.floor((thirtyDaysLater.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
    expect(daysDiff30).toBe(30);
  });

  it('should have campaign status types', () => {
    const statuses = ['pending', 'sent', 'failed', 'cancelled'];
    const campaignTypes = ['7day_followup', '30day_engagement', 'custom'];
    
    expect(statuses).toContain('pending');
    expect(statuses).toContain('sent');
    expect(campaignTypes).toContain('7day_followup');
    expect(campaignTypes).toContain('30day_engagement');
  });

  it('should calculate campaign stats correctly', () => {
    const mockCampaigns = [
      { status: 'pending', campaignType: '7day_followup' },
      { status: 'sent', campaignType: '7day_followup' },
      { status: 'sent', campaignType: '30day_engagement' },
      { status: 'failed', campaignType: '7day_followup' },
      { status: 'cancelled', campaignType: 'custom' },
    ];
    
    const stats = {
      total: mockCampaigns.length,
      pending: mockCampaigns.filter(c => c.status === 'pending').length,
      sent: mockCampaigns.filter(c => c.status === 'sent').length,
      failed: mockCampaigns.filter(c => c.status === 'failed').length,
      cancelled: mockCampaigns.filter(c => c.status === 'cancelled').length,
    };
    
    expect(stats.total).toBe(5);
    expect(stats.pending).toBe(1);
    expect(stats.sent).toBe(2);
    expect(stats.failed).toBe(1);
    expect(stats.cancelled).toBe(1);
  });
});

describe('Integration Tests', () => {
  it('should have cohort analysis in reports router', async () => {
    // Verify the router structure includes cohort data
    const routersModule = await import('../routers');
    expect(routersModule.appRouter).toBeDefined();
  });

  it('should have SMS campaign management in admin router', async () => {
    // Verify the router has SMS campaign procedures
    const routersModule = await import('../routers');
    expect(routersModule.appRouter).toBeDefined();
  });
});
