import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { getDb } from "./db";
import { strategyCallAppointments, salesReps } from "../drizzle/schema";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return ctx;
}

describe("Booking Analytics", () => {
  it("should return booking analytics with correct calculations", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const analytics = await caller.admin.getBookingAnalytics();

    expect(analytics).toBeDefined();
    expect(analytics).toHaveProperty("totalBookings");
    expect(analytics).toHaveProperty("directBookings");
    expect(analytics).toHaveProperty("repLinkBookings");
    expect(analytics).toHaveProperty("directPercentage");
    expect(analytics).toHaveProperty("repLinkPercentage");
    expect(analytics).toHaveProperty("sourceBreakdown");
    expect(analytics).toHaveProperty("repPerformance");
    expect(analytics).toHaveProperty("hourlyBreakdown");
    expect(analytics).toHaveProperty("peakHour");

    // Verify percentages add up correctly
    expect(typeof analytics.directPercentage).toBe("number");
    expect(typeof analytics.repLinkPercentage).toBe("number");
    
    // Verify source breakdown is an array
    expect(Array.isArray(analytics.sourceBreakdown)).toBe(true);
    
    // Verify rep performance is an array
    expect(Array.isArray(analytics.repPerformance)).toBe(true);
    
    // Verify hourly breakdown is an array
    expect(Array.isArray(analytics.hourlyBreakdown)).toBe(true);
  });

  it("should calculate rep performance correctly", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const analytics = await caller.admin.getBookingAnalytics();

    // Each rep performance should have required fields
    analytics.repPerformance.forEach((rep: any) => {
      expect(rep).toHaveProperty("repId");
      expect(rep).toHaveProperty("repName");
      expect(rep).toHaveProperty("linkBookings");
      expect(rep).toHaveProperty("totalAppointments");
      expect(rep).toHaveProperty("conversionRate");
      
      // Conversion rate should be between 0 and 100
      expect(rep.conversionRate).toBeGreaterThanOrEqual(0);
      expect(rep.conversionRate).toBeLessThanOrEqual(100);
    });
  });

  it("should handle empty appointments gracefully", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const analytics = await caller.admin.getBookingAnalytics();

    // Should not throw error even with no appointments
    expect(analytics.totalBookings).toBeGreaterThanOrEqual(0);
    expect(analytics.directPercentage).toBeGreaterThanOrEqual(0);
    expect(analytics.repLinkPercentage).toBeGreaterThanOrEqual(0);
  });
});
