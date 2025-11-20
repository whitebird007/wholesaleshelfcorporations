import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createReservation, createAnalysisRequest, getAllReservations, getAllAnalysisRequests } from "./db";
import { sendReservationNotification, sendReservationConfirmation, sendAnalysisConfirmation } from "./_core/sendgrid";
import { adminProcedure } from "./_core/adminProcedure";
import { eq } from "drizzle-orm";
import { reservations, analysisRequests, messages } from "../drizzle/schema";
import { getDb } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Reservation procedures
  reservations: router({
    create: publicProcedure
      .input(z.object({
        corporationId: z.string(),
        corporationName: z.string(),
        state: z.string(),
        age: z.number(),
        fundingCapacity: z.number(),
        price: z.number(),
        customerName: z.string(),
        customerEmail: z.string().email(),
        customerPhone: z.string(),
      }))
      .mutation(async ({ input }) => {
        // Save to database
        await createReservation(input);

        // Send emails (non-blocking, don't fail if email fails)
        Promise.all([
          sendReservationNotification(input),
          sendReservationConfirmation(input),
        ]).catch(error => {
          console.error('[Reservation] Failed to send emails:', error);
        });

        return { success: true };
      }),
  }),

  // Analysis request procedures
  analysis: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string(),
        businessType: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await createAnalysisRequest(input);
        
        // Send confirmation email to customer
        await sendAnalysisConfirmation({
          name: input.name,
          email: input.email,
          businessType: input.businessType,
        });
        
        return { success: true };
      }),
  }),

  // Customer procedures
  customer: router({  
    getMyReservations: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) {
        throw new Error('Not authenticated');
      }
      
      const userEmail = ctx.user.email;
      const allReservations = await getAllReservations();
      // Filter reservations by user email
      return allReservations.filter((r: any) => r.email === userEmail);
    }),
    
    getMyDocuments: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) {
        throw new Error('Not authenticated');
      }
      
      const userEmail = ctx.user.email;
      // Return documents for user's reservations
      const allReservations = await getAllReservations();
      const userReservations = allReservations.filter((r: any) => r.email === userEmail && r.status === 'completed');
      
      return userReservations.map((r: any) => ({
        id: r.id,
        corporationName: r.corporationName,
        documentType: 'Corporation Certificate',
        uploadedAt: r.createdAt,
        downloadUrl: `/api/documents/${r.id}/certificate.pdf`, // Placeholder
      }));
    }),

    getMyMessages: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) {
        throw new Error('Not authenticated');
      }
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const allMessages = await db.select().from(messages)
        .where(eq(messages.senderEmail, ctx.user.email!));
      return allMessages;
    }),

    sendMessage: publicProcedure
      .input(z.object({
        message: z.string().min(1),
        reservationId: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (!ctx.user) {
          throw new Error('Not authenticated');
        }
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.insert(messages).values({
          senderEmail: ctx.user.email!,
          senderName: ctx.user.name || "Customer",
          senderRole: "customer",
          message: input.message,
          reservationId: input.reservationId || null,
        });
        return { success: true };
      }),
  }),

  // Admin procedures
  admin: router({
    getStats: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const now = new Date();
      const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
      
      // Get all reservations for trend analysis
      const allReservations = await db.select().from(reservations);
      const allAnalysisRequests = await db.select().from(analysisRequests);
      
      // Generate reservation trends (last 6 months)
      const reservationTrends = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthName = date.toLocaleDateString('en-US', { month: 'short' });
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        const count = allReservations.filter((r: any) => {
          const createdAt = new Date(r.createdAt);
          return createdAt >= monthStart && createdAt <= monthEnd;
        }).length;
        
        reservationTrends.push({ month: monthName, reservations: count });
      }
      
      // Generate revenue data (last 6 months)
      const revenueData = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthName = date.toLocaleDateString('en-US', { month: 'short' });
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        const revenue = allReservations
          .filter((r: any) => {
            const createdAt = new Date(r.createdAt);
            return createdAt >= monthStart && createdAt <= monthEnd && r.status === 'completed';
          })
          .reduce((sum: number, r: any) => sum + r.price, 0);
        
        revenueData.push({ month: monthName, revenue });
      }
      
      // Calculate conversion data
      const totalAnalysisRequests = allAnalysisRequests.length;
      const totalReservations = allReservations.length;
      const completedReservations = allReservations.filter((r: any) => r.status === 'completed').length;
      
      const conversionData = [
        { stage: 'Analysis Requests', count: totalAnalysisRequests },
        { stage: 'Reservations Created', count: totalReservations },
        { stage: 'Completed Sales', count: completedReservations },
      ];
      
      const conversionRate = totalAnalysisRequests > 0
        ? Math.round((totalReservations / totalAnalysisRequests) * 100)
        : 0;
      
      return {
        totalReservations: allReservations.length,
        pendingReservations: allReservations.filter((r: any) => r.status === 'pending').length,
        totalAnalysisRequests: allAnalysisRequests.length,
        availableInventory: 20,
        recentReservations: allReservations.slice(0, 5),
        recentAnalysisRequests: allAnalysisRequests.slice(0, 5),
        reservationTrends,
        revenueData,
        conversionData,
        conversionRate,
      };
    }),

    getAllReservations: adminProcedure.query(async () => {
      return await getAllReservations();
    }),

    updateReservationStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'contacted', 'completed', 'cancelled']),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(reservations)
          .set({ status: input.status })
          .where(eq(reservations.id, input.id));
        
        return { success: true };
      }),

    getAllAnalysisRequests: adminProcedure.query(async () => {
      return await getAllAnalysisRequests();
    }),

    updateAnalysisRequestStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['new', 'in_progress', 'completed']),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(analysisRequests)
          .set({ status: input.status })
          .where(eq(analysisRequests.id, input.id));
        
        return { success: true };
      }),

    getAllMessages: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const allMessages = await db.select().from(messages);
      return allMessages;
    }),

    sendMessage: adminProcedure
      .input(z.object({
        customerEmail: z.string().email(),
        message: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.insert(messages).values({
          senderEmail: ctx.user!.email!,
          senderName: ctx.user!.name || "Admin",
          senderRole: "admin",
          message: input.message,
          reservationId: null,
        });
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
