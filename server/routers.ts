import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createReservation, createAnalysisRequest, getAllReservations, getAllAnalysisRequests } from "./db";
import { sendReservationNotification, sendReservationConfirmation, sendAnalysisConfirmation } from "./_core/sendgrid";
import { adminProcedure } from "./_core/adminProcedure";
import { eq } from "drizzle-orm";
import { reservations, analysisRequests } from "../drizzle/schema";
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

  // Admin procedures
  admin: router({
    getStats: adminProcedure.query(async () => {
      const allReservations = await getAllReservations();
      const allAnalysisRequests = await getAllAnalysisRequests();
      
      return {
        totalReservations: allReservations.length,
        pendingReservations: allReservations.filter(r => r.status === 'pending').length,
        totalAnalysisRequests: allAnalysisRequests.length,
        availableInventory: 20, // Static for now
        recentReservations: allReservations.slice(0, 5),
        recentAnalysisRequests: allAnalysisRequests.slice(0, 5),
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
  }),
});

export type AppRouter = typeof appRouter;
