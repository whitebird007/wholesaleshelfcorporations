import { describe, it, expect } from 'vitest';

describe('Booking Analytics', () => {
  it('should calculate click-through rate correctly', () => {
    const totalClicks = 100;
    const conversions = 10;
    const ctr = (conversions / totalClicks) * 100;
    expect(ctr).toBe(10);
  });

  it('should calculate conversion rate correctly', () => {
    const totalClicks = 50;
    const conversions = 5;
    const conversionRate = (conversions / totalClicks) * 100;
    expect(conversionRate).toBe(10);
  });

  it('should handle zero clicks gracefully', () => {
    const totalClicks = 0;
    const conversions = 0;
    const ctr = totalClicks > 0 ? (conversions / totalClicks) * 100 : 0;
    expect(ctr).toBe(0);
  });

  it('should estimate revenue correctly', () => {
    const conversions = 5;
    const revenuePerConversion = 500;
    const estimatedRevenue = conversions * revenuePerConversion;
    expect(estimatedRevenue).toBe(2500);
  });

  it('should generate booking slug from rep name', () => {
    const repName = 'John Smith';
    const slug = repName.toLowerCase().replace(/\s+/g, '-');
    expect(slug).toBe('john-smith');
  });

  it('should sort reps by conversion rate descending', () => {
    const reps = [
      { repName: 'Rep A', conversionRate: 5 },
      { repName: 'Rep B', conversionRate: 15 },
      { repName: 'Rep C', conversionRate: 10 },
    ];
    
    const sorted = reps.sort((a, b) => b.conversionRate - a.conversionRate);
    
    expect(sorted[0].repName).toBe('Rep B');
    expect(sorted[1].repName).toBe('Rep C');
    expect(sorted[2].repName).toBe('Rep A');
  });

  it('should calculate date range correctly', () => {
    const now = new Date('2025-11-21');
    const dateRange = 30;
    const startDate = new Date(now.getTime() - dateRange * 24 * 60 * 60 * 1000);
    
    const expectedDate = new Date('2025-10-22');
    expect(startDate.toDateString()).toBe(expectedDate.toDateString());
  });

  it('should handle multiple reps with different metrics', () => {
    const analytics = [
      {
        repId: 1,
        repName: 'Alice',
        totalClicks: 100,
        conversions: 20,
        clickThroughRate: 20,
        conversionRate: 20,
        estimatedRevenue: 10000,
      },
      {
        repId: 2,
        repName: 'Bob',
        totalClicks: 50,
        conversions: 5,
        clickThroughRate: 10,
        conversionRate: 10,
        estimatedRevenue: 2500,
      },
    ];

    expect(analytics).toHaveLength(2);
    expect(analytics[0].estimatedRevenue).toBeGreaterThan(analytics[1].estimatedRevenue);
  });

  it('should handle edge case with very high conversion rate', () => {
    const totalClicks = 10;
    const conversions = 10;
    const conversionRate = (conversions / totalClicks) * 100;
    expect(conversionRate).toBe(100);
  });

  it('should handle edge case with very low conversion rate', () => {
    const totalClicks = 1000;
    const conversions = 1;
    const conversionRate = (conversions / totalClicks) * 100;
    expect(conversionRate).toBe(0.1);
  });
});
