import { router, adminProcedure, protectedProcedure } from '../_core/trpc';
import { z } from 'zod';
import { loyaltyOperations } from './loyaltyOperations';

export const loyaltyRouter = router({
  // Customer Procedures
  getLoyaltyStatus: protectedProcedure.query(async ({ ctx }) => {
    return await loyaltyOperations.getLoyaltyStatus(ctx.user.id);
  }),

  getAvailableRewards: protectedProcedure.query(async () => {
    return await loyaltyOperations.getAvailableRewards();
  }),

  getPointsHistory: protectedProcedure.query(async ({ ctx }) => {
    return await loyaltyOperations.getPointsHistory(ctx.user.id);
  }),

  redeemReward: protectedProcedure
    .input(z.object({ rewardId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return await loyaltyOperations.redeemReward(ctx.user.id, input.rewardId);
    }),

  // Admin Procedures
  getLoyaltyTiers: adminProcedure.query(async () => {
    return await loyaltyOperations.getLoyaltyTiers();
  }),

  createLoyaltyTier: adminProcedure
    .input(z.object({
      name: z.string(),
      minPoints: z.number(),
      discountPercent: z.number(),
      benefits: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.createLoyaltyTier(
        input.name,
        input.minPoints,
        input.discountPercent,
        input.benefits
      );
    }),

  updateLoyaltyTier: adminProcedure
    .input(z.object({
      id: z.string(),
      name: z.string(),
      minPoints: z.number(),
      discountPercent: z.number(),
      benefits: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.updateLoyaltyTier(
        input.id,
        input.name,
        input.minPoints,
        input.discountPercent,
        input.benefits
      );
    }),

  deleteLoyaltyTier: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.deleteLoyaltyTier(input.id);
    }),

  getLoyaltyRewards: adminProcedure.query(async () => {
    return await loyaltyOperations.getLoyaltyRewards();
  }),

  createLoyaltyReward: adminProcedure
    .input(z.object({
      name: z.string(),
      pointsRequired: z.number(),
      description: z.string(),
      details: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.createLoyaltyReward(
        input.name,
        input.pointsRequired,
        input.description,
        input.details
      );
    }),

  updateLoyaltyReward: adminProcedure
    .input(z.object({
      id: z.string(),
      name: z.string(),
      pointsRequired: z.number(),
      description: z.string(),
      details: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.updateLoyaltyReward(
        input.id,
        input.name,
        input.pointsRequired,
        input.description,
        input.details
      );
    }),

  deleteLoyaltyReward: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.deleteLoyaltyReward(input.id);
    }),

  getLoyaltyAnalytics: adminProcedure.query(async () => {
    return await loyaltyOperations.getLoyaltyAnalytics();
  }),

  getLoyaltyRules: adminProcedure.query(async () => {
    return await loyaltyOperations.getLoyaltyRules();
  }),

  createLoyaltyRule: adminProcedure
    .input(z.object({
      ruleType: z.string(),
      pointsAwarded: z.number().min(0),
      description: z.string(),
      isActive: z.boolean(),
      multiplier: z.number().min(0.1),
    }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.createLoyaltyRule(input);
    }),

  updateLoyaltyRule: adminProcedure
    .input(z.object({
      id: z.number(),
      ruleType: z.string(),
      pointsAwarded: z.number().min(0),
      description: z.string(),
      isActive: z.boolean(),
      multiplier: z.number().min(0.1),
    }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.updateLoyaltyRule(input);
    }),

  deleteLoyaltyRule: adminProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      return await loyaltyOperations.deleteLoyaltyRule(input.id);
    }),

  joinLoyaltyProgram: protectedProcedure
    .input(z.object({
      firstName: z.string(),
      lastName: z.string().optional(),
      email: z.string().email(),
      phone: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return await loyaltyOperations.joinLoyaltyProgram(
        ctx.user.id,
        input.firstName,
        input.lastName,
        input.email,
        input.phone
      );
    }),
});
