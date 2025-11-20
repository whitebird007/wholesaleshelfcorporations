import { getDb } from '../db';
import { eq, and, isNull } from 'drizzle-orm';
import crypto from 'crypto';
import { sendEmail } from './sendgrid';
import { sendSMS } from './twilio';

export async function createSatisfactionSurvey(params: {
  appointmentId: number;
  salesRepId: number;
  customerEmail: string;
  customerName: string;
  customerPhone?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const { satisfactionSurveys } = await import('../../drizzle/schema');
  
  const surveyToken = crypto.randomBytes(32).toString('hex');
  const sentVia = params.customerPhone ? 'both' : 'email';
  
  await db.insert(satisfactionSurveys).values({
    appointmentId: params.appointmentId,
    salesRepId: params.salesRepId,
    customerEmail: params.customerEmail,
    customerName: params.customerName,
    customerPhone: params.customerPhone,
    sentVia,
    surveyToken,
    sentAt: new Date(),
    isCompleted: 0,
  });
  
  const surveyUrl = `${process.env.VITE_APP_URL || 'http://localhost:3000'}/survey/${surveyToken}`;
  
  await sendEmail({
    to: params.customerEmail,
    subject: 'How was your experience with us?',
    html: `<h2>We'd Love Your Feedback!</h2><p>Hi ${params.customerName},</p><p>Thank you for your recent strategy call. Please take 2 minutes to share your experience.</p><p style="text-align: center;"><a href="${surveyUrl}" style="background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Complete Survey</a></p>`,
  });
  
  if (params.customerPhone) {
    await sendSMS(
      params.customerPhone,
      `Hi ${params.customerName}! We'd love your feedback: ${surveyUrl}`
    );
  }
}

export async function processPendingSurveys() {
  const db = await getDb();
  if (!db) return;
  
  const { strategyCallAppointments, satisfactionSurveys } = await import('../../drizzle/schema');
  
  const appointments = await db
    .select({
      id: strategyCallAppointments.id,
      salesRepId: strategyCallAppointments.salesRepId,
      customerEmail: strategyCallAppointments.customerEmail,
      customerName: strategyCallAppointments.customerName,
      customerPhone: strategyCallAppointments.customerPhone,
    })
    .from(strategyCallAppointments)
    .leftJoin(satisfactionSurveys, eq(strategyCallAppointments.id, satisfactionSurveys.appointmentId))
    .where(and(eq(strategyCallAppointments.status, 'completed'), isNull(satisfactionSurveys.id)));
  
  for (const apt of appointments) {
    try {
      await createSatisfactionSurvey({
        appointmentId: apt.id,
        salesRepId: apt.salesRepId!,
        customerEmail: apt.customerEmail,
        customerName: apt.customerName,
        customerPhone: apt.customerPhone || undefined,
      });
    } catch (error) {
      console.error(`[Survey] Failed for appointment ${apt.id}:`, error);
    }
  }
  
  console.log(`[Survey] Processed ${appointments.length} surveys`);
}
