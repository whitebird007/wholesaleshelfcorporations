import sgMail from '@sendgrid/mail';
import { getReservationConfirmationEmail, getReservationNotificationEmail, getAnalysisConfirmationEmail, getFollowUp24hEmail, getFollowUp48hEmail, getReservationConfirmationSubject, getAnalysisConfirmationSubject, getFollowUp24hSubject, getFollowUp48hSubject, getAppointmentConfirmationEmail, getAppointmentReminder24hEmail, getAppointmentReminder1hEmail, getAppointmentConfirmationSubject, getAppointmentReminder24hSubject, getAppointmentReminder1hSubject } from './emailTemplates';

// Initialize SendGrid with API key from environment
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL || 'noreply@wholesaleshelfcorporations.com';

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
  console.log('[SendGrid] Initialized successfully');
} else {
  console.warn('[SendGrid] API key not configured. Email sending will be disabled.');
}

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Send an email using SendGrid
 * @param params Email parameters
 * @returns Promise<boolean> - true if sent successfully, false otherwise
 */
export async function sendEmail(params: SendEmailParams): Promise<boolean> {
  if (!SENDGRID_API_KEY) {
    console.error('[SendGrid] Cannot send email: API key not configured');
    return false;
  }

  try {
    await sgMail.send({
      to: params.to,
      from: FROM_EMAIL,
      subject: params.subject,
      html: params.html,
      text: params.text || params.html.replace(/<[^>]*>/g, ''), // Strip HTML tags for text version
    });

    console.log(`[SendGrid] Email sent successfully to ${params.to}`);
    return true;
  } catch (error) {
    console.error('[SendGrid] Failed to send email:', error);
    return false;
  }
}

/**
 * Send reservation notification email to admin
 */
export async function sendReservationNotification(data: {
  corporationName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  state: string;
  age: number;
  fundingCapacity: number;
  price: number;
}): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.OWNER_EMAIL || 'admin@wholesaleshelfcorporations.com';
  const html = await getReservationNotificationEmail(data);

  return sendEmail({
    to: adminEmail,
    subject: `New Reservation: ${data.corporationName}`,
    html,
  });
}

/**
 * Send confirmation email to customer
 */
export async function sendReservationConfirmation(data: {
  corporationName: string;
  customerName: string;
  customerEmail: string;
  state: string;
  age: number;
  price: number;
  fundingCapacity: number;
}): Promise<boolean> {
  const html = await getReservationConfirmationEmail(data);
  const subject = await getReservationConfirmationSubject();

  return sendEmail({
    to: data.customerEmail,
    subject,
    html,
  });
}

/**
 * Send analysis request confirmation to customer
 */
export async function sendAnalysisConfirmation(data: {
  name: string;
  email: string;
  businessType?: string;
}): Promise<boolean> {
  const html = await getAnalysisConfirmationEmail(data);
  const subject = await getAnalysisConfirmationSubject();

  return sendEmail({
    to: data.email,
    subject,
    html,
  });
}

/**
 * Send 24-hour follow-up email to customer
 */
export async function sendFollowUpEmail24h(data: {
  name: string;
  email: string;
}): Promise<boolean> {
  const html = await getFollowUp24hEmail(data);
  const subject = await getFollowUp24hSubject();

  return sendEmail({
    to: data.email,
    subject,
    html,
  });
}

/**
 * Send 48-hour follow-up email to customer
 */
export async function sendFollowUpEmail48h(data: {
  name: string;
  email: string;
}): Promise<boolean> {
  const html = await getFollowUp48hEmail(data);
  const subject = await getFollowUp48hSubject();

  return sendEmail({
    to: data.email,
    subject,
    html,
  });
}


/**
 * Send appointment confirmation to customer with token links for reschedule/cancel
 */
export async function sendAppointmentConfirmationToCustomer(data: {
  customerEmail: string;
  customerName: string;
  appointmentDate: Date;
  appointmentTime: string;
  repName: string;
  repEmail: string;
  repPhone: string;
  rescheduleToken?: string;
  cancelToken?: string;
  meetingLink?: string;
}): Promise<boolean> {
  const html = await getAppointmentConfirmationEmail(data);
  const subject = await getAppointmentConfirmationSubject();

  return sendEmail({
    to: data.customerEmail,
    subject,
    html,
  });
}

/**
 * Send appointment reminder email to customer (24h before)
 */
export async function sendAppointmentReminder24h(data: {
  customerEmail: string;
  customerName: string;
  appointmentDate: Date;
  appointmentTime: string;
  repName: string;
  repPhone: string;
  rescheduleToken?: string;
  cancelToken?: string;
  meetingLink?: string;
}): Promise<boolean> {
  const html = await getAppointmentReminder24hEmail(data);
  const subject = await getAppointmentReminder24hSubject();

  return sendEmail({
    to: data.customerEmail,
    subject,
    html,
  });
}

/**
 * Send appointment reminder email to customer (1h before)
 */
export async function sendAppointmentReminder1h(data: {
  customerEmail: string;
  customerName: string;
  appointmentTime: string;
  repName: string;
  repPhone: string;
  meetingLink?: string;
}): Promise<boolean> {
  const html = await getAppointmentReminder1hEmail(data);
  const subject = await getAppointmentReminder1hSubject();

  return sendEmail({
    to: data.customerEmail,
    subject,
    html,
  });
}

/**
 * Send appointment confirmation to assigned sales rep with reschedule/cancel links
 */
export async function sendAppointmentConfirmationToRep(data: {
  repEmail: string;
  repName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  appointmentDate: Date;
  appointmentId: number;
  rescheduleToken?: string;
  cancelToken?: string;
}): Promise<boolean> {
  const appointmentDateTime = new Date(data.appointmentDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const rescheduleLink = data.rescheduleToken
    ? `${process.env.VITE_FRONTEND_URL || 'https://wholesaleshelfcorporations.com'}/reschedule/${data.rescheduleToken}`
    : '';
  
  const cancelLink = data.cancelToken
    ? `${process.env.VITE_FRONTEND_URL || 'https://wholesaleshelfcorporations.com'}/cancel/${data.cancelToken}`
    : '';

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px 20px; text-align: center; color: white;">
        <h1 style="margin: 0; font-size: 24px;">New Strategy Call Scheduled</h1>
      </div>
      <div style="padding: 40px 20px; background-color: #f9fafb;">
        <p style="color: #1f2937; font-size: 16px;">Hi ${data.repName},</p>
        <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
          A new strategy call has been scheduled. Here are the details:
        </p>
        
        <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea;">
          <p style="margin: 0 0 10px 0; color: #1f2937;"><strong>Customer:</strong> ${data.customerName}</p>
          <p style="margin: 0 0 10px 0; color: #1f2937;"><strong>Email:</strong> ${data.customerEmail}</p>
          <p style="margin: 0 0 10px 0; color: #1f2937;"><strong>Phone:</strong> ${data.customerPhone}</p>
          <p style="margin: 0 0 10px 0; color: #1f2937;"><strong>Date & Time:</strong> ${appointmentDateTime} EST</p>
        </div>

        <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
          Please prepare for the call and review the customer's information above.
        </p>

        <div style="margin: 30px 0; text-align: center;">
          ${rescheduleLink ? `
            <a href="${rescheduleLink}" style="display: inline-block; padding: 12px 24px; background-color: #667eea; color: white; text-decoration: none; border-radius: 6px; margin-right: 10px; font-weight: bold;">
              Reschedule Call
            </a>
          ` : ''}
          ${cancelLink ? `
            <a href="${cancelLink}" style="display: inline-block; padding: 12px 24px; background-color: #ef4444; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
              Cancel Call
            </a>
          ` : ''}
        </div>

        <p style="color: #4b5563; font-size: 14px; line-height: 1.6; margin-top: 30px; border-top: 1px solid #e5e7eb; padding-top: 20px;">
          This is an automated notification. Please do not reply to this email.
        </p>
      </div>
    </div>
  `;

  return sendEmail({
    to: data.repEmail,
    subject: `New Strategy Call: ${data.customerName} - ${appointmentDateTime}`,
    html,
  });
}
