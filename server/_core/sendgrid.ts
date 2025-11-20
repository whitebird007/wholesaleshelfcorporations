import sgMail from '@sendgrid/mail';
import { getReservationConfirmationEmail, getReservationNotificationEmail, getAnalysisConfirmationEmail, getFollowUp24hEmail, getFollowUp48hEmail, getReservationConfirmationSubject, getAnalysisConfirmationSubject, getFollowUp24hSubject, getFollowUp48hSubject } from './emailTemplates';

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
