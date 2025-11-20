import { getDb } from '../db';
import { appointmentReminders, strategyCallAppointments } from '../../drizzle/schema';
import { eq, and, lte } from 'drizzle-orm';
import { sendEmail } from './sendgrid';
import { sendSMS } from './twilio';

/**
 * Schedule all reminders for a new appointment
 * Creates reminder records for 24h, 1h, and instant notifications
 */
export async function scheduleAppointmentReminders(
  appointmentId: number,
  appointmentDate: Date,
  customerEmail: string,
  customerPhone: string,
  customerName: string
) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const reminders = [];

  // Calculate reminder times
  const appointmentTime = new Date(appointmentDate);
  const twentyFourHoursBefore = new Date(appointmentTime.getTime() - 24 * 60 * 60 * 1000);
  const oneHourBefore = new Date(appointmentTime.getTime() - 60 * 60 * 1000);
  const now = new Date();

  // 24-hour reminder for customer
  if (twentyFourHoursBefore > now) {
    reminders.push({
      appointmentId,
      reminderType: '24_hour' as const,
      recipientType: 'customer' as const,
      recipientEmail: customerEmail,
      recipientPhone: customerPhone,
      scheduledFor: twentyFourHoursBefore,
      status: 'pending' as const,
    });
  }

  // 1-hour reminder for customer
  if (oneHourBefore > now) {
    reminders.push({
      appointmentId,
      reminderType: '1_hour' as const,
      recipientType: 'customer' as const,
      recipientEmail: customerEmail,
      recipientPhone: customerPhone,
      scheduledFor: oneHourBefore,
      status: 'pending' as const,
    });
  }

  // Instant notification for sales rep
  reminders.push({
    appointmentId,
    reminderType: 'instant_notification' as const,
    recipientType: 'sales_rep' as const,
    recipientEmail: process.env.ADMIN_EMAIL || 'admin@wholesaleshelfcorporations.com',
    recipientPhone: process.env.TWILIO_PHONE_NUMBER,
    scheduledFor: now,
    status: 'pending' as const,
  });

  // Instant notification for admin
  reminders.push({
    appointmentId,
    reminderType: 'instant_notification' as const,
    recipientType: 'admin' as const,
    recipientEmail: process.env.ADMIN_EMAIL || 'admin@wholesaleshelfcorporations.com',
    scheduledFor: now,
    status: 'pending' as const,
  });

  // Insert all reminders
  if (reminders.length > 0) {
    await db.insert(appointmentReminders).values(reminders);
  }

  console.log(`[Reminders] Scheduled ${reminders.length} reminders for appointment ${appointmentId}`);
}

/**
 * Process pending reminders that are due
 * Called by cron job every 5 minutes
 */
export async function processPendingReminders() {
  const db = await getDb();
  if (!db) {
    console.error('[Reminders] Database not available');
    return;
  }

  const now = new Date();

  try {
    // Get all pending reminders that are due
    const pendingReminders = await db
      .select()
      .from(appointmentReminders)
      .where(
        and(
          eq(appointmentReminders.status, 'pending'),
          lte(appointmentReminders.scheduledFor, now)
        )
      );

    console.log(`[Reminders] Found ${pendingReminders.length} pending reminders to process`);

    for (const reminder of pendingReminders) {
      try {
        // Get appointment details
        const appointments = await db
          .select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.id, reminder.appointmentId));

        if (appointments.length === 0) {
          console.warn(`[Reminders] Appointment ${reminder.appointmentId} not found`);
          continue;
        }

        const appointment = appointments[0];

        // Send reminder based on type and recipient
        await sendReminder(reminder, appointment);

        // Mark as sent
        await db
          .update(appointmentReminders)
          .set({ status: 'sent', sentAt: now })
          .where(eq(appointmentReminders.id, reminder.id));

        console.log(`[Reminders] Sent ${reminder.reminderType} reminder to ${reminder.recipientType} for appointment ${appointment.id}`);
      } catch (error) {
        console.error(`[Reminders] Failed to send reminder ${reminder.id}:`, error);

        // Mark as failed
        await db
          .update(appointmentReminders)
          .set({
            status: 'failed',
            errorMessage: error instanceof Error ? error.message : 'Unknown error',
          })
          .where(eq(appointmentReminders.id, reminder.id));
      }
    }
  } catch (error) {
    console.error('[Reminders] Error processing reminders:', error);
  }
}

/**
 * Send a single reminder via email and/or SMS
 */
async function sendReminder(
  reminder: any,
  appointment: any
) {

  // Format appointment date
  const appointmentDate = new Date(appointment.appointmentDate);
  const formattedDate = appointmentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = appointmentDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: appointment.timezone,
  });

  // Prepare message content based on reminder type and recipient
  let emailSubject = '';
  let emailBody = '';
  let smsMessage = '';

  if (reminder.recipientType === 'customer') {
    if (reminder.reminderType === '24_hour') {
      emailSubject = 'Reminder: Your Strategy Call is Tomorrow';
      emailBody = `
        <p>Hi ${appointment.customerName},</p>
        <p>This is a friendly reminder that your strategy call is scheduled for <strong>tomorrow</strong>:</p>
        <p><strong>Date:</strong> ${formattedDate}<br>
        <strong>Time:</strong> ${formattedTime} ${appointment.timezone}<br>
        <strong>Duration:</strong> ${appointment.duration} minutes</p>
        ${appointment.meetingLink ? `<p><strong>Meeting Link:</strong> <a href="${appointment.meetingLink}">${appointment.meetingLink}</a></p>` : ''}
        <p>We're looking forward to discussing your business needs!</p>
      `;
      smsMessage = `Hi ${appointment.customerName}, reminder: Your strategy call is tomorrow at ${formattedTime}. ${appointment.meetingLink || 'We will call you at this number.'}`;
    } else if (reminder.reminderType === '1_hour') {
      emailSubject = 'Reminder: Your Strategy Call Starts in 1 Hour';
      emailBody = `
        <p>Hi ${appointment.customerName},</p>
        <p>Your strategy call starts in <strong>1 hour</strong>:</p>
        <p><strong>Time:</strong> ${formattedTime} ${appointment.timezone}<br>
        <strong>Duration:</strong> ${appointment.duration} minutes</p>
        ${appointment.meetingLink ? `<p><strong>Join Meeting:</strong> <a href="${appointment.meetingLink}">${appointment.meetingLink}</a></p>` : ''}
        <p>Please be ready a few minutes early. See you soon!</p>
      `;
      smsMessage = `Hi ${appointment.customerName}, your strategy call starts in 1 hour! ${appointment.meetingLink || 'We will call you shortly.'}`;
    }
  } else if (reminder.recipientType === 'sales_rep' || reminder.recipientType === 'admin') {
    emailSubject = `New Strategy Call Booked: ${appointment.customerName}`;
    emailBody = `
      <p>A new strategy call has been scheduled:</p>
      <p><strong>Customer:</strong> ${appointment.customerName}<br>
      <strong>Email:</strong> ${appointment.customerEmail}<br>
      <strong>Phone:</strong> ${appointment.customerPhone}<br>
      ${appointment.companyName ? `<strong>Company:</strong> ${appointment.companyName}<br>` : ''}
      <strong>Date:</strong> ${formattedDate}<br>
      <strong>Time:</strong> ${formattedTime} ${appointment.timezone}<br>
      <strong>Duration:</strong> ${appointment.duration} minutes</p>
      ${appointment.customerNotes ? `<p><strong>Customer Notes:</strong> ${appointment.customerNotes}</p>` : ''}
      ${appointment.meetingLink ? `<p><strong>Meeting Link:</strong> <a href="${appointment.meetingLink}">${appointment.meetingLink}</a></p>` : ''}
      <p>View details in the admin dashboard: <a href="${process.env.VITE_FRONTEND_FORGE_API_URL || 'https://wholesaleshelfcorporations.com'}/admin/appointments">Manage Appointments</a></p>
    `;
    smsMessage = `New strategy call: ${appointment.customerName} on ${formattedDate} at ${formattedTime}. Check admin dashboard for details.`;
  }

  // Send email if recipient has email
  if (reminder.recipientEmail && emailSubject) {
    await sendEmail({
      to: reminder.recipientEmail,
      subject: emailSubject,
      html: emailBody,
    });
  }

  // Send SMS if recipient has phone and SMS is configured
  if (reminder.recipientPhone && smsMessage && process.env.TWILIO_ACCOUNT_SID) {
    try {
      await sendSMS(reminder.recipientPhone, smsMessage);
    } catch (error) {
      console.warn(`[Reminders] SMS failed for ${reminder.recipientPhone}:`, error);
      // Don't fail the whole reminder if SMS fails
    }
  }
}

/**
 * Cancel all pending reminders for an appointment
 * Used when appointment is cancelled or rescheduled
 */
export async function cancelAppointmentReminders(appointmentId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  await db
    .update(appointmentReminders)
    .set({ status: 'failed', errorMessage: 'Appointment cancelled' })
    .where(
      and(
        eq(appointmentReminders.appointmentId, appointmentId),
        eq(appointmentReminders.status, 'pending')
      )
    );

  console.log(`[Reminders] Cancelled pending reminders for appointment ${appointmentId}`);
}
