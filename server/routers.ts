import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createReservation, createAnalysisRequest, getAllReservations, getAllAnalysisRequests } from "./db";
import { sendReservationNotification, sendReservationConfirmation, sendAnalysisConfirmation } from "./_core/sendgrid";
import { scheduleFollowUpEmails, cancelFollowUpsByEmail } from "./_core/followUpScheduler";
import { notificationService } from "./_core/notifications";
import { adminProcedure } from "./_core/adminProcedure";
import { storagePut, storageDelete } from "./_core/storage";
import { sendEmail } from "./_core/sendgrid";
import { sendReservationConfirmationSMS, sendReservationStatusSMS, sendDocumentUploadSMS } from "./_core/twilio";
import { scheduleSmsCampaigns, getCampaignStats, processPendingSmsCampaigns } from "./_core/smsCampaignScheduler";
import { scheduleAppointmentReminders } from './_core/appointmentReminders';
import { scheduleFollowUpWorkflows } from './_core/followUpWorkflows';
import { createGoogleCalendarEvent, generateGoogleMeetLink, getGoogleAuthUrl, exchangeGoogleAuthCode } from "./_core/googleIntegration";
import { eq, and, gte, lt } from "drizzle-orm";
import { reservations, analysisRequests, messages, documents, emailTemplateSettings, smsFollowUpCampaigns, smsCampaignFeedback, campaignMessageVariants, strategyCallAppointments, googleIntegrationSettings, salesReps } from "../drizzle/schema";
import { getDb } from "./db";

import { loyaltyRouter } from './_core/loyaltyRoutes';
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

        // Cancel any pending follow-up emails for this customer
        await cancelFollowUpsByEmail(input.customerEmail);

        // Send real-time notification to admin
        notificationService.notifyNewReservation({
          customerName: input.customerName,
          corporationName: input.corporationName,
          price: input.price,
        });

        // Get the created reservation ID
        const db = await getDb();
        let reservationId: number | undefined;
        
        if (db) {
          const createdReservations = await db.select()
            .from(reservations)
            .where(eq(reservations.customerEmail, input.customerEmail))
            .orderBy(reservations.createdAt)
            .limit(1);
          
          reservationId = createdReservations[0]?.id;
        }

        // Send emails and SMS (non-blocking, don't fail if email/SMS fails)
        Promise.all([
          sendReservationNotification(input),
          sendReservationConfirmation(input),
          sendReservationConfirmationSMS({
            customerPhone: input.customerPhone,
            customerName: input.customerName,
            corporationName: input.corporationName,
            price: input.price,
          }),
        ]).catch(error => {
          console.error('[Reservation] Failed to send notifications:', error);
        });

        // Schedule automated SMS follow-up campaigns
        if (reservationId) {
          scheduleSmsCampaigns(reservationId, {
            phone: input.customerPhone,
            name: input.customerName,
            email: input.customerEmail,
            corporationName: input.corporationName,
          }).catch(error => {
            console.error('[Reservation] Failed to schedule SMS campaigns:', error);
          });
        }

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
        const analysisRequestId = await createAnalysisRequest(input);
        
        // Send confirmation email to customer
        await sendAnalysisConfirmation({
          name: input.name,
          email: input.email,
          businessType: input.businessType,
        });
        
        // Schedule follow-up emails (24h and 48h)
        await scheduleFollowUpEmails(analysisRequestId, input.email, input.name);
        
        // Send real-time notification to admin
        notificationService.notifyNewAnalysisRequest({
          name: input.name,
          email: input.email,
        });
        
        return { success: true };
      }),
  }),

  // Customer procedures
  loyalty: loyaltyRouter,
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
      const db = await getDb();
      if (!db) {
        return [];
      }
      
      // Get user's reservations
      const allReservations = await getAllReservations();
      const userReservations = allReservations.filter((r: any) => r.email === userEmail);
      
      if (userReservations.length === 0) {
        return [];
      }
      
      // Get documents for user's reservations
      const reservationIds = userReservations.map((r: any) => r.id);
      const userDocuments = await db.select().from(documents);
      
      // Filter documents that belong to user's reservations
      return userDocuments.filter((doc: any) => reservationIds.includes(doc.reservationId));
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

    getReservationByEmail: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const reservation = await db.select()
          .from(reservations)
          .where(eq(reservations.customerEmail, input.email))
          .limit(1);
        
        return reservation[0] || null;
      }),

    updateSMSPreferences: publicProcedure
      .input(z.object({
        reservationId: z.number(),
        smsNotificationsEnabled: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(reservations)
          .set({ smsNotificationsEnabled: input.smsNotificationsEnabled })
          .where(eq(reservations.id, input.reservationId));
        
      return { success: true };
    }),

    // Get all active sales reps for booking page
    getActiveSalesReps: publicProcedure
      .query(async () => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const activeReps = await db
          .select()
          .from(salesReps)
          .where(eq(salesReps.status, 'active'));
        
        return activeReps;
      }),

    // Get available time slots for a given date (excluding booked appointments)
    getAvailableTimeSlots: publicProcedure
      .input(z.object({ date: z.string() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Parse the date
        const selectedDate = new Date(input.date);
        const startOfDay = new Date(selectedDate);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(selectedDate);
        endOfDay.setHours(23, 59, 59, 999);
        
        // Fetch all appointments for this date
        const appointmentsOnDate = await db
          .select()
          .from(strategyCallAppointments)
          .where(
            and(
              gte(strategyCallAppointments.appointmentDate, startOfDay),
              lt(strategyCallAppointments.appointmentDate, endOfDay),
              eq(strategyCallAppointments.status, 'scheduled')
            )
          );
        
        // Extract booked time slots (HH:MM format)
        const bookedSlots = appointmentsOnDate.map(apt => {
          const date = new Date(apt.appointmentDate);
          const hours = date.getHours().toString().padStart(2, '0');
          const minutes = date.getMinutes().toString().padStart(2, '0');
          return `${hours}:${minutes}`;
        });
        
        return bookedSlots;
      }),

    // Strategy Call Booking
    bookStrategyCall: publicProcedure
      .input(z.object({
        customerName: z.string(),
        customerEmail: z.string().email(),
        customerPhone: z.string(),
        companyName: z.string().nullable(),
        appointmentDate: z.string(),
        customerNotes: z.string().nullable(),
        preferredSalesRepId: z.number().nullable(),
        bookingSource: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Determine sales rep assignment
        let assignedSalesRepId = input.preferredSalesRepId;
        
        // If no preferred rep, use weighted round-robin assignment
        if (!assignedSalesRepId) {
          const activeReps = await db
            .select()
            .from(salesReps)
            .where(eq(salesReps.status, 'active'));
          
          if (activeReps.length > 0) {
            // Calculate weighted distribution based on leadAllocationPercentage
            const repsWithWeights = activeReps.map(rep => ({
              ...rep,
              weight: rep.leadAllocationPercentage > 0 ? rep.leadAllocationPercentage : (100 / activeReps.length)
            }));
            
            // Calculate total weight
            const totalWeight = repsWithWeights.reduce((sum, rep) => sum + rep.weight, 0);
            
            // Generate random number and select rep based on weighted distribution
            let random = Math.random() * totalWeight;
            let selectedRep = repsWithWeights[0];
            
            for (const rep of repsWithWeights) {
              random -= rep.weight;
              if (random <= 0) {
                selectedRep = rep;
                break;
              }
            }
            
            assignedSalesRepId = selectedRep.id;
            
            // Update rep's appointment count
            await db
              .update(salesReps)
              .set({ appointmentsHandled: selectedRep.appointmentsHandled + 1 })
              .where(eq(salesReps.id, assignedSalesRepId));
          }
        }
        
        // Generate tokens for reschedule/cancel links
        const { generateAppointmentTokens } = await import('./_core/tokenUtils');
        const tokens = generateAppointmentTokens();
        
        // Insert appointment
        const [appointment] = await db.insert(strategyCallAppointments).values({
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          customerPhone: input.customerPhone,
          companyName: input.companyName,
          appointmentDate: new Date(input.appointmentDate),
          customerNotes: input.customerNotes,
          assignedSalesRepId: assignedSalesRepId,
          status: 'scheduled',
          duration: 30,
          timezone: 'America/New_York',
          reminderSent: 0,
          bookingSource: input.bookingSource || null,
          rescheduleToken: tokens.rescheduleToken,
          cancelToken: tokens.cancelToken,
          tokenExpiresAt: tokens.tokenExpiresAt,
        });
        
        // Send confirmation email
        const emailSettings = await db.select().from(emailTemplateSettings).limit(1);
        const settings = emailSettings[0] || {};
        
        await sendEmail({
          to: input.customerEmail,
          subject: `Strategy Call Scheduled - ${new Date(input.appointmentDate).toLocaleDateString()}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: linear-gradient(135deg, ${settings.primaryColor || '#5B5FFF'} 0%, ${settings.secondaryColor || '#00FF87'} 100%); padding: 40px 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">Strategy Call Confirmed!</h1>
              </div>
              <div style="padding: 40px 20px; background-color: #f9fafb;">
                <h2 style="color: #1f2937;">Hi ${input.customerName},</h2>
                <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                  Your strategy call has been successfully scheduled for:
                </p>
                <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid ${settings.primaryColor || '#5B5FFF'};">
                  <p style="margin: 0; color: #1f2937; font-size: 18px; font-weight: bold;">
                    📅 ${new Date(input.appointmentDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <p style="margin: 10px 0 0 0; color: #1f2937; font-size: 18px; font-weight: bold;">
                    🕐 ${new Date(input.appointmentDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} EST
                  </p>
                </div>
                <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                  We'll send you a reminder 24 hours before your appointment. During our call, we'll discuss:
                </p>
                <ul style="color: #4b5563; font-size: 16px; line-height: 1.8;">
                  <li>Your business goals and funding needs</li>
                  <li>How aged shelf corporations can accelerate your growth</li>
                  <li>Customized strategies to access up to $750K in funding</li>
                  <li>Next steps to get started</li>
                </ul>
                <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                  If you need to reschedule, please reply to this email or call us at ${settings.supportPhone || '(555) 123-4567'}.
                </p>
                <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                  We look forward to speaking with you!
                </p>
                <p style="color: #1f2937; font-size: 16px; margin-top: 30px;">
                  Best regards,<br>
                  <strong>${settings.companyName || 'Wholesale Shelf Corporations'}</strong>
                </p>
              </div>
            </div>
          `,
        });
        
        // Send SMS confirmation if Twilio is configured
        try {
          const accountSid = process.env.TWILIO_ACCOUNT_SID;
          const authToken = process.env.TWILIO_AUTH_TOKEN;
          const fromNumber = process.env.TWILIO_PHONE_NUMBER;
          
          if (accountSid && authToken && fromNumber) {
            const twilio = (await import('twilio')).default;
            const client = twilio(accountSid, authToken);
            
            await client.messages.create({
              body: `Strategy call confirmed for ${new Date(input.appointmentDate).toLocaleDateString()} at ${new Date(input.appointmentDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} EST. We'll send a reminder 24hrs before. See you then!`,
              from: fromNumber,
              to: input.customerPhone,
            });
          }
        } catch (error) {
          console.error('Failed to send SMS confirmation:', error);
          // Don't fail the whole operation if SMS fails
        }
        
        // Generate Google Meet link if enabled
        let meetingLink = null;
        try {
          meetingLink = await generateGoogleMeetLink(
            appointment.insertId,
            input.customerName,
            input.customerEmail,
            new Date(input.appointmentDate),
            30
          );
          
          // Update appointment with meeting link
          if (meetingLink) {
            await db.update(strategyCallAppointments)
              .set({ meetingLink })
              .where(eq(strategyCallAppointments.id, appointment.insertId));
            console.log(`Generated Google Meet link for appointment ${appointment.insertId}`);
          }
        } catch (error) {
          console.error('Failed to generate Google Meet link:', error);
        }
        
        // Create Google Calendar event if enabled (and Meet wasn't already created)
        if (!meetingLink) {
          try {
            await createGoogleCalendarEvent(
              appointment.insertId,
              input.customerName,
              input.customerEmail,
              new Date(input.appointmentDate),
              30,
              input.customerNotes
            );
          } catch (error) {
            console.error('Failed to create Google Calendar event:', error);
          }
        }
        
        // Schedule automated reminders (24h, 1h, instant notifications)
        try {
          await scheduleAppointmentReminders(
            appointment.insertId,
            new Date(input.appointmentDate),
            input.customerEmail,
            input.customerPhone,
            input.customerName
          );
          console.log(`Scheduled reminders for appointment ${appointment.insertId}`);
        } catch (error) {
          console.error('Failed to schedule reminders:', error);
          // Don't fail the whole operation if reminder scheduling fails
        }
        
        // Get sales rep name and email if assigned
        let salesRepName = null;
        let salesRepEmail = null;
        if (assignedSalesRepId) {
          const [assignedRep] = await db
            .select()
            .from(salesReps)
            .where(eq(salesReps.id, assignedSalesRepId));
          salesRepName = assignedRep?.name || null;
          salesRepEmail = assignedRep?.email || null;
        }
        
        // Send confirmation email to assigned sales rep
        if (salesRepEmail) {
          const { sendAppointmentConfirmationToRep } = await import('./_core/sendgrid');
          try {
            await sendAppointmentConfirmationToRep({
              repEmail: salesRepEmail,
              repName: salesRepName || 'Sales Rep',
              customerName: input.customerName,
              customerEmail: input.customerEmail,
              customerPhone: input.customerPhone,
              appointmentDate: new Date(input.appointmentDate),
              appointmentId: appointment.insertId,
            });
          } catch (error) {
            console.error('Failed to send confirmation to sales rep:', error);
            // Don't fail the whole operation if rep email fails
          }
        }
        
        return { 
          success: true, 
          appointmentId: appointment.insertId,
          salesRepName,
          googleMeetLink: meetingLink,
        };
      }),

    rescheduleAppointment: publicProcedure
      .input(z.object({
        appointmentId: z.number(),
        newDate: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Update appointment date
        await db.update(strategyCallAppointments)
          .set({ 
            appointmentDate: input.newDate,
            updatedAt: new Date(),
          })
          .where(eq(strategyCallAppointments.id, input.appointmentId));
        
        // Get appointment details for notifications
        const [appointment] = await db.select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.id, input.appointmentId));
        
        if (!appointment) {
          throw new Error('Appointment not found');
        }
        
        // Cancel old reminders
        await db.update(appointmentReminders)
          .set({ status: 'failed' })
          .where(eq(appointmentReminders.appointmentId, input.appointmentId));
        
        // Schedule new reminders
        try {
          await scheduleAppointmentReminders(
            input.appointmentId,
            new Date(input.newDate),
            appointment.customerEmail,
            appointment.customerPhone,
            appointment.customerName
          );
        } catch (error) {
          console.error('Failed to reschedule reminders:', error);
        }
        
        // Send confirmation email
        const settings = await db.select().from(emailTemplateSettings).limit(1);
        const emailSettings = settings[0] || {};
        
        try {
          await sendEmail({
            to: appointment.customerEmail,
            subject: 'Appointment Rescheduled - Wholesale Shelf Corporations',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="padding: 20px;">
                  <h1 style="color: #1f2937;">Appointment Rescheduled</h1>
                  <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                    Your strategy call has been rescheduled to:
                  </p>
                  <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p style="margin: 0; color: #1f2937; font-size: 18px;"><strong>New Date & Time:</strong></p>
                    <p style="margin: 10px 0; color: #1f2937; font-size: 20px; font-weight: bold;">
                      ${new Date(input.newDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <p style="margin: 0; color: #1f2937; font-size: 20px; font-weight: bold;">
                      ${new Date(input.newDate).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} EST
                    </p>
                  </div>
                  <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                    We'll send you reminder notifications 24 hours and 1 hour before your call.
                  </p>
                  <p style="color: #1f2937; font-size: 16px; margin-top: 30px;">
                    Best regards,<br>
                    <strong>${emailSettings.companyName || 'Wholesale Shelf Corporations'}</strong>
                  </p>
                </div>
              </div>
            `,
          });
        } catch (error) {
          console.error('Failed to send reschedule confirmation email:', error);
        }
        
        return { success: true };
      }),

    // Reschedule appointment using token (no auth required)
    rescheduleAppointmentByToken: publicProcedure
      .input(z.object({
        token: z.string(),
        newDate: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Find appointment by reschedule token
        const [appointment] = await db
          .select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.rescheduleToken, input.token));
        
        if (!appointment) {
          throw new Error('Invalid or expired reschedule link');
        }
        
        // Check if token has expired
        const { isTokenExpired } = await import('./_core/tokenUtils');
        if (isTokenExpired(appointment.tokenExpiresAt)) {
          throw new Error('Reschedule link has expired');
        }
        
        // Update appointment
        await db.update(strategyCallAppointments)
          .set({
            appointmentDate: input.newDate,
            updatedAt: new Date(),
          })
          .where(eq(strategyCallAppointments.id, appointment.id));
        
        // Send confirmation email
        try {
          await sendEmail({
            to: appointment.customerEmail,
            subject: 'Appointment Rescheduled - Wholesale Shelf Corporations',
            html: `Your appointment has been rescheduled to ${new Date(input.newDate).toLocaleDateString()}.`,
          });
        } catch (error) {
          console.error('Failed to send reschedule confirmation:', error);
        }
        
        return { success: true };
      }),

    // Cancel appointment using token (no auth required)
    cancelAppointmentByToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Find appointment by cancel token
        const [appointment] = await db
          .select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.cancelToken, input.token));
        
        if (!appointment) {
          throw new Error('Invalid or expired cancel link');
        }
        
        // Check if token has expired
        const { isTokenExpired } = await import('./_core/tokenUtils');
        if (isTokenExpired(appointment.tokenExpiresAt)) {
          throw new Error('Cancel link has expired');
        }
        
        // Cancel appointment
        await db.update(strategyCallAppointments)
          .set({
            status: 'cancelled',
            updatedAt: new Date(),
          })
          .where(eq(strategyCallAppointments.id, appointment.id));
        
        // Send cancellation confirmation
        try {
          await sendEmail({
            to: appointment.customerEmail,
            subject: 'Appointment Cancelled - Wholesale Shelf Corporations',
            html: `Your appointment scheduled for ${new Date(appointment.appointmentDate).toLocaleDateString()} has been cancelled.`,
          });
        } catch (error) {
          console.error('Failed to send cancellation confirmation:', error);
        }
        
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
        completedReservations,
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
      const allReservations = await getAllReservations();
      const db = await getDb();
      if (!db) return allReservations;
      
      // Get document counts for each reservation
      const reservationsWithCounts = await Promise.all(
        allReservations.map(async (reservation: any) => {
          const docs = await db.select().from(documents).where(eq(documents.reservationId, reservation.id));
          return {
            ...reservation,
            documentCount: docs.length,
          };
        })
      );
      
      return reservationsWithCounts;
    }),

    updateReservationStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['pending', 'contacted', 'completed', 'cancelled']),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Get reservation details before updating
        const reservation = await db.select()
          .from(reservations)
          .where(eq(reservations.id, input.id))
          .limit(1);
        
        if (reservation.length === 0) {
          throw new Error('Reservation not found');
        }
        
        const reservationData = reservation[0];
        
        // Update status
        await db.update(reservations)
          .set({ status: input.status })
          .where(eq(reservations.id, input.id));
        
        // Send SMS notification if enabled
        if (reservationData.smsNotificationsEnabled) {
          sendReservationStatusSMS({
            customerPhone: reservationData.customerPhone,
            customerName: reservationData.customerName,
            corporationName: reservationData.corporationName,
            status: input.status,
          }).catch(error => {
            console.error('[SMS] Failed to send status update SMS:', error);
          });
        }
        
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
    
    // Document management
    uploadDocument: adminProcedure
      .input(z.object({
        reservationId: z.number(),
        fileName: z.string(),
        fileData: z.string(), // Base64 encoded file data
        fileType: z.string(),
        fileSize: z.number().optional(),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Convert base64 to buffer
        const fileBuffer = Buffer.from(input.fileData, 'base64');
        
        // Upload to S3
        const storageResult = await storagePut(
          `documents/reservation-${input.reservationId}/${input.fileName}`,
          fileBuffer,
          input.fileType
        );
        
        // Save to database
        await db.insert(documents).values({
          reservationId: input.reservationId,
          fileName: input.fileName,
          fileUrl: storageResult.url,
          fileSize: input.fileSize || fileBuffer.length,
          fileType: input.fileType,
          uploadedBy: ctx.user!.email!,
          description: input.description,
        });
        
        // Get reservation details for SMS notification
        const reservation = await db.select()
          .from(reservations)
          .where(eq(reservations.id, input.reservationId))
          .limit(1);
        
        if (reservation.length > 0 && reservation[0].smsNotificationsEnabled) {
          sendDocumentUploadSMS({
            customerPhone: reservation[0].customerPhone,
            customerName: reservation[0].customerName,
            documentName: input.fileName,
          }).catch(error => {
            console.error('[SMS] Failed to send document upload SMS:', error);
          });
        }
        
        return { success: true, url: storageResult.url };
      }),
    
    getDocumentsByReservation: adminProcedure
      .input(z.object({ reservationId: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        return await db.select().from(documents)
          .where(eq(documents.reservationId, input.reservationId));
      }),
    
    deleteDocument: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Get document info before deleting (for S3 cleanup)
        const [doc] = await db.select().from(documents)
          .where(eq(documents.id, input.id));
        
        if (!doc) {
          throw new Error('Document not found');
        }
        
        // Delete from database
        await db.delete(documents).where(eq(documents.id, input.id));
        
        // Delete from S3 storage
        try {
          await storageDelete(doc.fileUrl);
          console.log(`[Documents] Deleted S3 file: ${doc.fileUrl}`);
        } catch (error) {
          console.error(`[Documents] Failed to delete S3 file: ${error}`);
          // Continue even if S3 deletion fails - database record is already deleted
        }
        
        return { success: true };
      }),
    
    // Email template settings procedures
    getEmailSettings: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const [settings] = await db.select().from(emailTemplateSettings).limit(1);
      
      // Return default settings if none exist
      if (!settings) {
        return {
          primaryColor: '#5B5FFF',
          secondaryColor: '#00FF87',
          accentColor: '#FF6B9D',
          logoUrl: '',
          companyName: 'Wholesale Shelf Corporations',
          supportEmail: 'support@wholesaleshelfcorporations.com',
          supportPhone: '(555) 123-4567',
          reservationSubject: 'Your Corporation Reservation Confirmation',
          reservationGreeting: 'Thank you for reserving a corporation with us!',
          analysisSubject: 'Free Analysis Request Received',
          analysisGreeting: 'Thank you for your interest in our services!',
          followUp24hSubject: 'Following Up on Your Analysis Request',
          followUp48hSubject: 'Final Reminder: Your Free Analysis Awaits',
        };
      }
      
      return settings;
    }),
    
    updateEmailSettings: adminProcedure
      .input(z.object({
        primaryColor: z.string(),
        secondaryColor: z.string(),
        accentColor: z.string(),
        logoUrl: z.string().optional(),
        companyName: z.string(),
        supportEmail: z.string().email(),
        supportPhone: z.string(),
        reservationSubject: z.string(),
        reservationGreeting: z.string(),
        analysisSubject: z.string(),
        analysisGreeting: z.string(),
        followUp24hSubject: z.string(),
        followUp48hSubject: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Check if settings exist
        const [existing] = await db.select().from(emailTemplateSettings).limit(1);
        
        if (existing) {
          // Update existing settings
          await db.update(emailTemplateSettings)
            .set({
              ...input,
              logoUrl: input.logoUrl || null,
              updatedAt: new Date(),
            })
            .where(eq(emailTemplateSettings.id, existing.id));
        } else {
          // Insert new settings
          await db.insert(emailTemplateSettings).values({
            ...input,
            logoUrl: input.logoUrl || null,
          });
        }
        
        return { success: true };
      }),

    // SMS Campaign Management
    getSmsCampaigns: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const campaigns = await db.select()
        .from(smsFollowUpCampaigns)
        .orderBy(smsFollowUpCampaigns.createdAt);
      
      return campaigns;
    }),

    getSmsCampaignStats: adminProcedure.query(async () => {
      return await getCampaignStats();
    }),

    processPendingSmsCampaigns: adminProcedure.mutation(async () => {
      await processPendingSmsCampaigns();
      return { success: true };
    }),

    // SMS Feedback Management
    getSmsFeedback: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const feedback = await db.select()
        .from(smsCampaignFeedback)
        .orderBy(smsCampaignFeedback.receivedAt);
      
      return feedback;
    }),

    updateSmsFeedback: adminProcedure
      .input(z.object({
        feedbackId: z.number(),
        adminNotes: z.string(),
        followedUpAt: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(smsCampaignFeedback)
          .set({
            adminNotes: input.adminNotes,
            followedUpAt: new Date(input.followedUpAt),
          })
          .where(eq(smsCampaignFeedback.id, input.feedbackId));
        
        return { success: true };
      }),

    // A/B Testing Management
    getCampaignVariants: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const variants = await db.select()
        .from(campaignMessageVariants)
        .orderBy(campaignMessageVariants.createdAt);
      
      return variants;
    }),

    createCampaignVariant: adminProcedure
      .input(z.object({
        campaignType: z.enum(['7day_followup', '30day_engagement', 'custom']),
        variantName: z.string(),
        messageTemplate: z.string(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.insert(campaignMessageVariants).values({
          campaignType: input.campaignType,
          variantName: input.variantName,
          messageTemplate: input.messageTemplate,
          notes: input.notes || null,
          createdBy: ctx.user?.email || null,
          isActive: 1,
          timesSent: 0,
          responsesReceived: 0,
          positiveResponses: 0,
          responseRate: 0,
          conversionRate: 0,
        });
        
        return { success: true };
      }),

    toggleCampaignVariant: adminProcedure
      .input(z.object({
        variantId: z.number(),
        isActive: z.number(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(campaignMessageVariants)
          .set({ isActive: input.isActive })
          .where(eq(campaignMessageVariants.id, input.variantId));
        
      return { success: true };
    }),

    // Appointment Management
    getAppointments: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const appointments = await db.select()
        .from(strategyCallAppointments)
        .orderBy(strategyCallAppointments.appointmentDate);
      
      return appointments;
    }),

    updateAppointmentStatus: adminProcedure
      .input(z.object({
        appointmentId: z.number(),
        status: z.enum(['scheduled', 'confirmed', 'completed', 'cancelled', 'no_show']),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(strategyCallAppointments)
          .set({ status: input.status })
          .where(eq(strategyCallAppointments.id, input.appointmentId));
        
        // Trigger follow-up workflows when appointment is marked as completed
        if (input.status === 'completed') {
          await scheduleFollowUpWorkflows(input.appointmentId);
        }
        
        return { success: true };
      }),

    updateAppointmentNotes: adminProcedure
      .input(z.object({
        appointmentId: z.number(),
        adminNotes: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        await db.update(strategyCallAppointments)
          .set({ adminNotes: input.adminNotes })
          .where(eq(strategyCallAppointments.id, input.appointmentId));
        
        return { success: true };
      }),

    // Google Integration Settings
    getGoogleSettings: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const [settings] = await db.select().from(googleIntegrationSettings).limit(1);
      return settings || {
        googleCalendarEnabled: 0,
        googleMeetEnabled: 0,
        googleClientId: null,
        googleClientSecret: null,
        googleRefreshToken: null,
      };
    }),

    updateGoogleSettings: adminProcedure
      .input(z.object({
        googleClientId: z.string().optional(),
        googleClientSecret: z.string().optional(),
        googleCalendarEnabled: z.number().optional(),
        googleMeetEnabled: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const [existing] = await db.select().from(googleIntegrationSettings).limit(1);
        
        if (existing) {
          await db.update(googleIntegrationSettings)
            .set(input)
            .where(eq(googleIntegrationSettings.id, existing.id));
        } else {
          await db.insert(googleIntegrationSettings).values(input);
        }
        
        return { success: true };
      }),

    getGoogleAuthUrl: adminProcedure.mutation(async () => {
      try {
        const authUrl = await getGoogleAuthUrl();
        return { authUrl };
      } catch (error: any) {
        throw new Error(error.message || 'Failed to generate auth URL');
      }
    }),

    // Sales Rep Management
    getSalesReps: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const { salesReps } = await import('../drizzle/schema');
      const reps = await db.select().from(salesReps);
      return reps;
    }),

    addSalesRep: adminProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { salesReps } = await import('../drizzle/schema');
        
        // Check if email already exists
        const existing = await db.select().from(salesReps).where(eq(salesReps.email, input.email));
        if (existing.length > 0) {
          throw new Error('A sales rep with this email already exists');
        }
        
        await db.insert(salesReps).values(input);
        return { success: true };
      }),

    updateSalesRep: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { salesReps } = await import('../drizzle/schema');
        const { id, ...updateData } = input;
        
        await db.update(salesReps)
          .set(updateData)
          .where(eq(salesReps.id, id));
        
        return { success: true };
      }),

    deleteSalesRep: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { salesReps } = await import('../drizzle/schema');
        
        await db.delete(salesReps).where(eq(salesReps.id, input.id));
        return { success: true };
      }),

    toggleSalesRepStatus: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { salesReps } = await import('../drizzle/schema');
        
        const [rep] = await db.select().from(salesReps).where(eq(salesReps.id, input.id));
        if (!rep) throw new Error('Sales rep not found');
        
        const newStatus = rep.status === 'active' ? 'inactive' : 'active';
        await db.update(salesReps)
          .set({ status: newStatus })
          .where(eq(salesReps.id, input.id));
        
        return { success: true };
      }),

    updateLeadAllocation: adminProcedure
      .input(z.object({ 
        id: z.number(),
        percentage: z.number().min(0).max(100)
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { salesReps } = await import('../drizzle/schema');
        
        await db.update(salesReps)
          .set({ leadAllocationPercentage: input.percentage })
          .where(eq(salesReps.id, input.id));
        
        return { success: true };
      }),

    // Availability Calendar Management
    getAvailabilitySlots: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const { availabilitySlots } = await import('../drizzle/schema');
      const slots = await db.select().from(availabilitySlots);
      return slots;
    }),

    updateAvailabilitySlot: adminProcedure
      .input(z.object({
        id: z.number(),
        startTime: z.string().optional(),
        endTime: z.string().optional(),
        isAvailable: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { availabilitySlots } = await import('../drizzle/schema');
        const { id, ...updateData } = input;
        
        await db.update(availabilitySlots)
          .set(updateData)
          .where(eq(availabilitySlots.id, id));
        
        return { success: true };
      }),

    getBlockedTimeSlots: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const { blockedTimeSlots } = await import('../drizzle/schema');
      const slots = await db.select().from(blockedTimeSlots);
      return slots;
    }),

    addBlockedTimeSlot: adminProcedure
      .input(z.object({
        blockedDate: z.string(),
        startTime: z.string(),
        endTime: z.string(),
        reason: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { blockedTimeSlots } = await import('../drizzle/schema');
        
        await db.insert(blockedTimeSlots).values({
          ...input,
          createdBy: ctx.user?.email || 'admin',
        });
        
        return { success: true };
      }),

    deleteBlockedTimeSlot: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { blockedTimeSlots } = await import('../drizzle/schema');
        
        await db.delete(blockedTimeSlots).where(eq(blockedTimeSlots.id, input.id));
        return { success: true };
      }),
      
      // Follow-up Workflow Management
      getFollowUpWorkflows: adminProcedure.query(async () => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { followUpWorkflows, strategyCallAppointments } = await import('../drizzle/schema');
        
        const workflows = await db
          .select({
            id: followUpWorkflows.id,
            appointmentId: followUpWorkflows.appointmentId,
            workflowType: followUpWorkflows.workflowType,
            scheduledFor: followUpWorkflows.scheduledFor,
            sentAt: followUpWorkflows.sentAt,
            status: followUpWorkflows.status,
            emailOpened: followUpWorkflows.emailOpened,
            emailOpenedAt: followUpWorkflows.emailOpenedAt,
            responseReceived: followUpWorkflows.responseReceived,
            responseReceivedAt: followUpWorkflows.responseReceivedAt,
            errorMessage: followUpWorkflows.errorMessage,
            customerName: strategyCallAppointments.customerName,
            customerEmail: strategyCallAppointments.customerEmail,
          })
          .from(followUpWorkflows)
          .leftJoin(
            strategyCallAppointments,
            eq(followUpWorkflows.appointmentId, strategyCallAppointments.id)
          )
          .orderBy(desc(followUpWorkflows.scheduledFor));
        
        return workflows;
      }),
      
      getFollowUpStats: adminProcedure.query(async () => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { followUpWorkflows } = await import('../drizzle/schema');
        
        const allWorkflows = await db.select().from(followUpWorkflows);
        
        const totalSent = allWorkflows.filter(w => w.status === 'sent').length;
        const totalOpened = allWorkflows.filter(w => w.emailOpened === 1).length;
        const totalResponses = allWorkflows.filter(w => w.responseReceived === 1).length;
        const pending = allWorkflows.filter(w => w.status === 'pending').length;
        
        return {
          totalSent,
          totalOpened,
          totalResponses,
          pending,
          openRate: totalSent > 0 ? (totalOpened / totalSent) * 100 : 0,
          responseRate: totalSent > 0 ? (totalResponses / totalSent) * 100 : 0,
        };
      }),

    // Commission Tracking
    getCommissionSettings: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const { commissionSettings, salesReps } = await import('../drizzle/schema');
      
      const settings = await db
        .select({
          id: commissionSettings.id,
          salesRepId: commissionSettings.salesRepId,
          commissionRate: commissionSettings.commissionRate,
          commissionType: commissionSettings.commissionType,
          flatRateAmount: commissionSettings.flatRateAmount,
          paymentFrequency: commissionSettings.paymentFrequency,
          minimumPayout: commissionSettings.minimumPayout,
          isActive: commissionSettings.isActive,
          repName: salesReps.name,
          repEmail: salesReps.email,
        })
        .from(commissionSettings)
        .leftJoin(salesReps, eq(commissionSettings.salesRepId, salesReps.id));
      
      return settings;
    }),

    updateCommissionSettings: adminProcedure
      .input(z.object({
        salesRepId: z.number(),
        commissionRate: z.number(),
        commissionType: z.enum(['percentage', 'flat_rate']),
        flatRateAmount: z.number().optional(),
        paymentFrequency: z.enum(['per_appointment', 'weekly', 'monthly']),
        minimumPayout: z.number(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { commissionSettings } = await import('../drizzle/schema');
        
        const existing = await db
          .select()
          .from(commissionSettings)
          .where(eq(commissionSettings.salesRepId, input.salesRepId))
          .limit(1);
        
        if (existing.length > 0) {
          await db
            .update(commissionSettings)
            .set({
              commissionRate: input.commissionRate,
              commissionType: input.commissionType,
              flatRateAmount: input.flatRateAmount,
              paymentFrequency: input.paymentFrequency,
              minimumPayout: input.minimumPayout,
            })
            .where(eq(commissionSettings.salesRepId, input.salesRepId));
        } else {
          await db.insert(commissionSettings).values({
            salesRepId: input.salesRepId,
            commissionRate: input.commissionRate,
            commissionType: input.commissionType,
            flatRateAmount: input.flatRateAmount,
            paymentFrequency: input.paymentFrequency,
            minimumPayout: input.minimumPayout,
            isActive: 1,
          });
        }
        
        return { success: true };
      }),

    getCommissionRecords: adminProcedure
      .input(z.object({
        salesRepId: z.number().optional(),
        status: z.enum(['pending', 'approved', 'paid', 'cancelled']).optional(),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { commissionRecords, salesReps, strategyCallAppointments } = 
          await import('../drizzle/schema');
        
        let conditions = [];
        if (input.salesRepId) {
          conditions.push(eq(commissionRecords.salesRepId, input.salesRepId));
        }
        if (input.status) {
          conditions.push(eq(commissionRecords.status, input.status));
        }
        
        const records = await db
          .select({
            id: commissionRecords.id,
            appointmentId: commissionRecords.appointmentId,
            salesRepId: commissionRecords.salesRepId,
            repName: salesReps.name,
            baseAmount: commissionRecords.baseAmount,
            commissionRate: commissionRecords.commissionRate,
            commissionAmount: commissionRecords.commissionAmount,
            status: commissionRecords.status,
            paidDate: commissionRecords.paidDate,
            paymentMethod: commissionRecords.paymentMethod,
            paymentReference: commissionRecords.paymentReference,
            createdAt: commissionRecords.createdAt,
            customerName: strategyCallAppointments.customerName,
            appointmentDate: strategyCallAppointments.appointmentDate,
          })
          .from(commissionRecords)
          .leftJoin(salesReps, eq(commissionRecords.salesRepId, salesReps.id))
          .leftJoin(strategyCallAppointments, 
            eq(commissionRecords.appointmentId, strategyCallAppointments.id))
          .where(conditions.length > 0 ? and(...conditions) : undefined)
          .orderBy(desc(commissionRecords.createdAt));
        
        return records;
      }),

    markCommissionPaid: adminProcedure
      .input(z.object({
        commissionId: z.number(),
        paymentMethod: z.string(),
        paymentReference: z.string(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { commissionRecords } = await import('../drizzle/schema');
        
        await db
          .update(commissionRecords)
          .set({
            status: 'paid',
            paidDate: new Date(),
            paymentMethod: input.paymentMethod,
            paymentReference: input.paymentReference,
            notes: input.notes,
          })
          .where(eq(commissionRecords.id, input.commissionId));
        
        return { success: true };
      }),

    getCommissionStats: adminProcedure
      .input(z.object({
        salesRepId: z.number().optional(),
      }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { commissionRecords } = await import('../drizzle/schema');
        
        const conditions = input.salesRepId 
          ? [eq(commissionRecords.salesRepId, input.salesRepId)]
          : [];
        
        const records = await db
          .select()
          .from(commissionRecords)
          .where(conditions.length > 0 ? and(...conditions) : undefined);
        
        const totalEarned = records
          .filter(r => r.status === 'paid')
          .reduce((sum, r) => sum + r.commissionAmount, 0);
        
        const pendingAmount = records
          .filter(r => r.status === 'pending' || r.status === 'approved')
          .reduce((sum, r) => sum + r.commissionAmount, 0);
        
        const totalRecords = records.length;
        const paidRecords = records.filter(r => r.status === 'paid').length;
        
        return {
          totalEarned,
          pendingAmount,
          totalRecords,
          paidRecords,
          averageCommission: totalRecords > 0 
            ? Math.round(records.reduce((sum, r) => sum + r.commissionAmount, 0) / totalRecords)
            : 0,
        };
      }),

    // Satisfaction Surveys
    getSurveyStats: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const { satisfactionSurveys, surveyResponses } = await import('../drizzle/schema');
      
      const surveys = await db.select().from(satisfactionSurveys);
      const responses = await db.select().from(surveyResponses);
      
      const totalSent = surveys.length;
      const totalCompleted = surveys.filter(s => s.isCompleted === 1).length;
      const completionRate = totalSent > 0 ? (totalCompleted / totalSent) * 100 : 0;
      
      const avgOverallRating = responses.length > 0
        ? responses.reduce((sum, r) => sum + r.overallRating, 0) / responses.length
        : 0;
      
      const recommendCount = responses.filter(r => r.wouldRecommend === 1).length;
      const recommendRate = responses.length > 0 
        ? (recommendCount / responses.length) * 100 
        : 0;
      
      return {
        totalSent,
        totalCompleted,
        completionRate,
        avgOverallRating,
        recommendRate,
      };
    }),

    getSurveyResponses: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const { surveyResponses, satisfactionSurveys, salesReps } = 
        await import('../drizzle/schema');
      
      const responses = await db
        .select({
          id: surveyResponses.id,
          customerName: satisfactionSurveys.customerName,
          customerEmail: satisfactionSurveys.customerEmail,
          repName: salesReps.name,
          overallRating: surveyResponses.overallRating,
          repRating: surveyResponses.repRating,
          repFeedback: surveyResponses.repFeedback,
          communicationRating: surveyResponses.communicationRating,
          professionalismRating: surveyResponses.professionalismRating,
          knowledgeRating: surveyResponses.knowledgeRating,
          generalFeedback: surveyResponses.generalFeedback,
          suggestions: surveyResponses.suggestions,
          wouldRecommend: surveyResponses.wouldRecommend,
          createdAt: surveyResponses.createdAt,
        })
        .from(surveyResponses)
        .leftJoin(satisfactionSurveys, eq(surveyResponses.surveyId, satisfactionSurveys.id))
        .leftJoin(salesReps, eq(satisfactionSurveys.salesRepId, salesReps.id))
        .orderBy(desc(surveyResponses.createdAt));
      
      return responses;
    }),

    // Leaderboard
    calculateLeaderboard: adminProcedure
      .input(z.object({
        period: z.enum(['monthly', 'quarterly', 'yearly', 'all_time']),
        periodStart: z.string(),
        periodEnd: z.string(),
      }))
      .mutation(async ({ input }) => {
        const { calculateLeaderboardStats } = await import('./_core/leaderboardService');
        return await calculateLeaderboardStats(input.period, input.periodStart, input.periodEnd);
      }),

    getLeaderboard: adminProcedure
      .input(z.object({
        period: z.enum(['monthly', 'quarterly', 'yearly', 'all_time']),
      }))
      .query(async ({ input }) => {
        const { getLeaderboardStats } = await import('./_core/leaderboardService');
        return await getLeaderboardStats(input.period);
      }),

    // Loyalty Program
    getLoyaltyCustomers: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      const { loyaltyCustomers } = await import('../drizzle/schema');
      return await db.select().from(loyaltyCustomers).orderBy(desc(loyaltyCustomers.points));
    }),

    getReferrals: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      const { referrals } = await import('../drizzle/schema');
      return await db.select().from(referrals).orderBy(desc(referrals.createdAt));
    }),

    processAnniversaryEmails: adminProcedure.mutation(async () => {
      const { processAnniversaryEmails } = await import('./_core/loyaltyService');
      return await processAnniversaryEmails();
    }),

    // Retention Campaigns
    getRetentionCampaigns: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      const [campaigns] = await db.execute(
        'SELECT * FROM retention_campaigns ORDER BY created_at DESC'
      ) as any;
      return campaigns;
    }),

    getInactiveCustomers: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      const [customers] = await db.execute(`
        SELECT 
          customerEmail as email,
          customerName as name,
          MAX(appointmentDate) as last_booking_date,
          DATEDIFF(CURDATE(), MAX(appointmentDate)) as days_inactive
        FROM strategyCallAppointments
        WHERE status = 'completed'
        GROUP BY customerEmail, customerName
        HAVING days_inactive >= 90
        ORDER BY days_inactive DESC
      `) as any;
      return customers;
    }),

    getCampaignAnalytics: adminProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      
      const [stats] = await db.execute(`
        SELECT 
          COUNT(*) as total_campaigns,
          SUM(CASE WHEN reactivated = TRUE THEN 1 ELSE 0 END) as reactivations,
          COUNT(DISTINCT customer_email) as unique_customers
        FROM retention_campaigns
      `) as any;
      
      const [discountStats] = await db.execute(`
        SELECT 
          COUNT(*) as total_codes,
          SUM(CASE WHEN used = TRUE THEN 1 ELSE 0 END) as codes_used,
          AVG(discount_percent) as avg_discount
        FROM discount_codes
      `) as any;
      
      return {
        ...stats[0],
        ...discountStats[0]
      };
    }),

    processRetentionCampaigns: adminProcedure.mutation(async () => {
      const { processRetentionCampaigns } = await import('./_core/retentionCampaigns');
      return await processRetentionCampaigns();
    }),

    validateDiscountCode: adminProcedure
      .input(z.object({ code: z.string(), email: z.string() }))
      .mutation(async ({ input }) => {
        const { validateDiscountCode } = await import('./_core/retentionCampaigns');
        return await validateDiscountCode(input.code, input.email);
      }),

    getRepAppointments: adminProcedure
      .input(z.object({ repId: z.number() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const results = await db
          .select()
          .from(strategyCallAppointments)
          .leftJoin(salesReps, eq(strategyCallAppointments.assignedSalesRepId, salesReps.id))
          .where(eq(strategyCallAppointments.assignedSalesRepId, input.repId))
          .orderBy(strategyCallAppointments.appointmentDate);
        
        const appointments = results.map(r => ({
          ...r.strategyCallAppointments,
          salesRepName: r.salesReps?.name || 'Unknown',
        }));
        
        return appointments;
      }),

    // Get booking analytics for all sales reps
    getBookingAnalytics: adminProcedure
      .input(z.object({ dateRange: z.number().default(30) }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        // Get all active sales reps
        const reps = await db
          .select()
          .from(salesReps)
          .where(eq(salesReps.status, 'active'));
        
        // Calculate date range
        const now = new Date();
        const startDate = new Date(now.getTime() - input.dateRange * 24 * 60 * 60 * 1000);
        
        // Get analytics for each rep
        const analytics = await Promise.all(
          reps.map(async (rep) => {
            // Count clicks on booking link
            const clicks = await db
              .select({ count: sql`COUNT(*)` })
              .from(bookingLinkClicks)
              .where(
                and(
                  eq(bookingLinkClicks.salesRepId, rep.id),
                  gte(bookingLinkClicks.clickedAt, startDate)
                )
              );
            
            const totalClicks = (clicks[0]?.count as number) || 0;
            
            // Count conversions (appointments booked)
            const conversions = await db
              .select({ count: sql`COUNT(*)` })
              .from(strategyCallAppointments)
              .where(
                and(
                  eq(strategyCallAppointments.assignedSalesRepId, rep.id),
                  gte(strategyCallAppointments.createdAt, startDate)
                )
              );
            
            const totalConversions = (conversions[0]?.count as number) || 0;
            
            // Calculate rates
            const clickThroughRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;
            const conversionRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;
            
            // Estimate revenue (assuming $500 per appointment)
            const estimatedRevenue = totalConversions * 500;
            
            return {
              repId: rep.id,
              repName: rep.name,
              repSlug: rep.slug || rep.name.toLowerCase().replace(/\s+/g, '-'),
              totalClicks,
              conversions: totalConversions,
              clickThroughRate,
              conversionRate,
              estimatedRevenue,
            };
          })
        );
        
        // Sort by conversion rate descending
        return analytics.sort((a, b) => b.conversionRate - a.conversionRate);
      }),

    // Get advanced booking funnel analytics
    getBookingFunnel: adminProcedure
      .input(z.object({ dateRange: z.number().default(30) }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const now = new Date();
        const startDate = new Date(now.getTime() - input.dateRange * 24 * 60 * 60 * 1000);
        
        // Total clicks
        const clicks = await db
          .select({ count: sql`COUNT(*)` })
          .from(bookingLinkClicks)
          .where(gte(bookingLinkClicks.clickedAt, startDate));
        
        const totalClicks = (clicks[0]?.count as number) || 0;
        
        // Total bookings
        const bookings = await db
          .select({ count: sql`COUNT(*)` })
          .from(strategyCallAppointments)
          .where(gte(strategyCallAppointments.createdAt, startDate));
        
        const totalBookings = (bookings[0]?.count as number) || 0;
        
        // Completed appointments
        const completed = await db
          .select({ count: sql`COUNT(*)` })
          .from(strategyCallAppointments)
          .where(
            and(
              eq(strategyCallAppointments.status, 'completed'),
              gte(strategyCallAppointments.createdAt, startDate)
            )
          );
        
        const totalCompleted = (completed[0]?.count as number) || 0;
        
        return {
          funnel: [
            { stage: 'Clicks', count: totalClicks, percentage: 100 },
            { stage: 'Bookings', count: totalBookings, percentage: totalClicks > 0 ? (totalBookings / totalClicks) * 100 : 0 },
            { stage: 'Completed', count: totalCompleted, percentage: totalBookings > 0 ? (totalCompleted / totalBookings) * 100 : 0 },
          ],
          summary: {
            totalClicks,
            totalBookings,
            totalCompleted,
            conversionRate: totalClicks > 0 ? (totalBookings / totalClicks) * 100 : 0,
            completionRate: totalBookings > 0 ? (totalCompleted / totalBookings) * 100 : 0,
          },
        };
      }),

    // Get revenue by rep
    getRevenueByRep: adminProcedure
      .input(z.object({ dateRange: z.number().default(30) }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const now = new Date();
        const startDate = new Date(now.getTime() - input.dateRange * 24 * 60 * 60 * 1000);
        
        const reps = await db
          .select()
          .from(salesReps)
          .where(eq(salesReps.status, 'active'));
        
        const revenueData = await Promise.all(
          reps.map(async (rep) => {
            const completed = await db
              .select({ count: sql`COUNT(*)` })
              .from(strategyCallAppointments)
              .where(
                and(
                  eq(strategyCallAppointments.assignedSalesRepId, rep.id),
                  eq(strategyCallAppointments.status, 'completed'),
                  gte(strategyCallAppointments.createdAt, startDate)
                )
              );
            
            const completedCount = (completed[0]?.count as number) || 0;
            const revenue = completedCount * 500;
            
            return {
              repId: rep.id,
              repName: rep.name,
              completedAppointments: completedCount,
              revenue,
            };
          })
        );
        
        return revenueData.sort((a, b) => b.revenue - a.revenue);
      }),

    // Get campaign performance metrics
    getCampaignMetrics: adminProcedure
      .input(z.object({ dateRange: z.number().default(30) }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const now = new Date();
        const startDate = new Date(now.getTime() - input.dateRange * 24 * 60 * 60 * 1000);
        
        const reps = await db
          .select()
          .from(salesReps)
          .where(eq(salesReps.status, 'active'));
        
        const metrics = await Promise.all(
          reps.map(async (rep) => {
            const clicks = await db
              .select({ count: sql`COUNT(*)` })
              .from(bookingLinkClicks)
              .where(
                and(
                  eq(bookingLinkClicks.salesRepId, rep.id),
                  gte(bookingLinkClicks.clickedAt, startDate)
                )
              );
            
            const totalClicks = (clicks[0]?.count as number) || 0;
            
            const bookings = await db
              .select({ count: sql`COUNT(*)` })
              .from(strategyCallAppointments)
              .where(
                and(
                  eq(strategyCallAppointments.assignedSalesRepId, rep.id),
                  gte(strategyCallAppointments.createdAt, startDate)
                )
              );
            
            const totalBookings = (bookings[0]?.count as number) || 0;
            
            const completed = await db
              .select({ count: sql`COUNT(*)` })
              .from(strategyCallAppointments)
              .where(
                and(
                  eq(strategyCallAppointments.assignedSalesRepId, rep.id),
                  eq(strategyCallAppointments.status, 'completed'),
                  gte(strategyCallAppointments.createdAt, startDate)
                )
              );
            
            const totalCompleted = (completed[0]?.count as number) || 0;
            
            const ctr = totalClicks > 0 ? (totalBookings / totalClicks) * 100 : 0;
            const conversionRate = totalClicks > 0 ? (totalBookings / totalClicks) * 100 : 0;
            const roi = totalClicks > 0 ? ((totalCompleted * 500) / (totalClicks * 10)) * 100 : 0;
            
            return {
              repId: rep.id,
              repName: rep.name,
              clicks: totalClicks,
              bookings: totalBookings,
              completed: totalCompleted,
              ctr: ctr.toFixed(2),
              conversionRate: conversionRate.toFixed(2),
              roi: roi.toFixed(2),
            };
          })
        );
        
        return metrics.sort((a, b) => parseFloat(b.roi) - parseFloat(a.roi));
      }),
  }),

  // Public Survey Routes
  surveys: router({
    getSurveyByToken: publicProcedure
      .input(z.object({ token: z.string() }))
      .query(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { satisfactionSurveys, salesReps } = await import('../drizzle/schema');
        
        const [survey] = await db
          .select({
            id: satisfactionSurveys.id,
            customerName: satisfactionSurveys.customerName,
            repName: salesReps.name,
            isCompleted: satisfactionSurveys.isCompleted,
          })
          .from(satisfactionSurveys)
          .leftJoin(salesReps, eq(satisfactionSurveys.salesRepId, salesReps.id))
          .where(eq(satisfactionSurveys.surveyToken, input.token))
          .limit(1);
        
        return survey || null;
      }),
    
    submitSurveyResponse: publicProcedure
      .input(z.object({
        token: z.string(),
        overallRating: z.number().min(1).max(5),
        repRating: z.number().min(1).max(5),
        repFeedback: z.string(),
        communicationRating: z.number().min(1).max(5).optional(),
        professionalismRating: z.number().min(1).max(5).optional(),
        knowledgeRating: z.number().min(1).max(5).optional(),
        generalFeedback: z.string(),
        suggestions: z.string(),
        wouldRecommend: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const { satisfactionSurveys, surveyResponses } = await import('../drizzle/schema');
        
        const [survey] = await db
          .select()
          .from(satisfactionSurveys)
          .where(eq(satisfactionSurveys.surveyToken, input.token))
          .limit(1);
        
        if (!survey) throw new Error('Survey not found');
        if (survey.isCompleted) throw new Error('Survey already completed');
        
        await db.insert(surveyResponses).values({
          surveyId: survey.id,
          overallRating: input.overallRating,
          repRating: input.repRating,
          repFeedback: input.repFeedback,
          communicationRating: input.communicationRating,
          professionalismRating: input.professionalismRating,
          knowledgeRating: input.knowledgeRating,
          generalFeedback: input.generalFeedback,
          suggestions: input.suggestions,
          wouldRecommend: input.wouldRecommend ? 1 : 0,
        });
        
        await db
          .update(satisfactionSurveys)
          .set({
            isCompleted: 1,
            completedAt: new Date(),
          })
          .where(eq(satisfactionSurveys.id, survey.id));
        
        return { success: true };
      }),

    updateAppointmentStatus: adminProcedure
      .input(z.object({
        appointmentId: z.number(),
        status: z.enum(['scheduled', 'completed', 'no-show', 'rescheduled', 'cancelled']),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        
        const [appointment] = await db
          .select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.id, input.appointmentId));
        
        if (!appointment) {
          throw new Error('Appointment not found');
        }
        
        await db
          .update(strategyCallAppointments)
          .set({
            status: input.status,
            notes: input.notes,
            updatedAt: new Date(),
          })
          .where(eq(strategyCallAppointments.id, input.appointmentId));
        
        const statusMessages: Record<string, string> = {
          'completed': 'Your strategy call has been completed. Thank you for meeting with us!',
          'no-show': 'We noticed you missed your scheduled strategy call. Please contact us to reschedule.',
          'rescheduled': 'Your appointment has been rescheduled. Check your email for the new date and time.',
          'cancelled': 'Your strategy call has been cancelled. Please contact us if you would like to reschedule.',
        };
        
        const statusMessage = statusMessages[input.status] || 'Your appointment status has been updated.';
        
        sendEmail({
          to: appointment.customerEmail,
          subject: `Appointment Status Update`,
          html: `Status updated to ${input.status}`,
        }).catch(error => {
          console.error('[Appointment] Failed to send status update email:', error);
        });
        
        return {
          success: true,
          message: `Appointment status updated to ${input.status}`,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
