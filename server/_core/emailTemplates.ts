import { getDb } from "../db";
import { emailTemplateSettings } from "../../drizzle/schema";

/**
 * Email template settings type
 */
interface EmailSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl: string | null;
  companyName: string;
  supportEmail: string;
  supportPhone: string;
  reservationSubject: string;
  reservationGreeting: string;
  analysisSubject: string;
  analysisGreeting: string;
  followUp24hSubject: string;
  followUp48hSubject: string;
}

/**
 * Get email template settings from database or return defaults
 */
async function getEmailSettings(): Promise<EmailSettings> {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');
    
    const [settings] = await db.select().from(emailTemplateSettings).limit(1);
    
    if (settings) {
      return settings;
    }
  } catch (error) {
    console.error('[Email Templates] Failed to load settings:', error);
  }
  
  // Return default settings if database fetch fails
  return {
    primaryColor: '#5B5FFF',
    secondaryColor: '#00FF87',
    accentColor: '#FF6B9D',
    logoUrl: null,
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

/**
 * Base email template with branded styling
 */
async function getEmailTemplate(content: string, settings: EmailSettings): Promise<string> {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${settings.companyName}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 50%, #FCE7F3 100%); padding: 40px 20px;">
  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${settings.primaryColor} 0%, ${settings.accentColor} 100%); padding: 40px 30px; text-align: center;">
        ${settings.logoUrl ? `<img src="${settings.logoUrl}" alt="${settings.companyName}" style="max-width: 200px; height: auto; margin-bottom: 20px;">` : ''}
        <h1 style="margin: 0; color: white; font-size: 32px; font-weight: 900; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">
          ${settings.companyName}
        </h1>
        <p style="margin: 10px 0 0; color: rgba(255,255,255,0.95); font-size: 14px; font-weight: 500;">
          Your Trusted Partner in Corporate Solutions
        </p>
      </td>
    </tr>
    
    <!-- Content -->
    <tr>
      <td style="padding: 40px 30px;">
        ${content}
      </td>
    </tr>
    
    <!-- Footer -->
    <tr>
      <td style="background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 100%); padding: 30px; text-align: center; border-top: 2px solid #E5E7EB;">
        <p style="margin: 0 0 15px; color: #6B7280; font-size: 14px;">
          <strong style="color: #111827;">${settings.companyName}</strong><br>
          Phone: <a href="tel:${settings.supportPhone}" style="color: ${settings.secondaryColor}; text-decoration: none;">${settings.supportPhone}</a><br>
          Email: <a href="mailto:${settings.supportEmail}" style="color: ${settings.secondaryColor}; text-decoration: none;">${settings.supportEmail}</a>
        </p>
        <div style="margin: 20px 0; padding: 20px; background: white; border-radius: 12px; border: 2px solid #E5E7EB;">
          <p style="margin: 0 0 10px; color: #111827; font-weight: 600; font-size: 15px;">Need Help?</p>
          <p style="margin: 0; color: #6B7280; font-size: 13px; line-height: 1.6;">
            Our team is here to assist you with any questions about shelf corporations, credit building, or our services.
          </p>
        </div>
        <p style="margin: 15px 0 0; color: #9CA3AF; font-size: 12px;">
          © ${new Date().getFullYear()} ${settings.companyName}. All rights reserved.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

/**
 * Reservation confirmation email for customer
 */
export async function getReservationConfirmationEmail(data: {
  customerName: string;
  corporationName: string;
  state: string;
  age: number;
  fundingCapacity: number;
  price: number;
}): Promise<string> {
  const settings = await getEmailSettings();
  
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      ${settings.reservationSubject}
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      ${settings.reservationGreeting}
    </p>
    
    <div style="background: linear-gradient(135deg, ${settings.primaryColor}15 0%, ${settings.secondaryColor}15 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
      <h3 style="margin: 0 0 20px; color: #111827; font-size: 20px; font-weight: 700;">
        Corporation Details
      </h3>
      
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">Corporation Name:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.corporationName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">State:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.state}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">Age:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.age} years</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">Funding Capacity:</td>
          <td style="padding: 10px 0; color: ${settings.secondaryColor}; font-size: 14px; font-weight: 700; text-align: right;">$${data.fundingCapacity.toLocaleString()}</td>
        </tr>
        <tr style="border-top: 2px solid #E5E7EB;">
          <td style="padding: 15px 0 0; color: #6B7280; font-size: 16px; font-weight: 700;">Total Price:</td>
          <td style="padding: 15px 0 0; color: #111827; font-size: 20px; font-weight: 900; text-align: right;">$${data.price.toLocaleString()}</td>
        </tr>
      </table>
    </div>
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; border-left: 4px solid ${settings.secondaryColor};">
      <h4 style="margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700;">
        What Happens Next?
      </h4>
      <ol style="margin: 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 1.8;">
        <li>Our team will contact you within 24 hours to confirm details</li>
        <li>We'll guide you through the transfer process</li>
        <li>You'll receive all necessary documentation</li>
        <li>Your corporation will be ready to use for credit building</li>
      </ol>
    </div>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      If you have any questions or need immediate assistance, please don't hesitate to reach out to our team.
    </p>
    
    <div style="text-align: center; margin: 30px 0 0;">
      <a href="tel:${settings.supportPhone}" style="display: inline-block; background: linear-gradient(135deg, ${settings.primaryColor} 0%, ${settings.accentColor} 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(91,95,255,0.3);">
        Call Us Now
      </a>
    </div>
  `;
  
  return await getEmailTemplate(content, settings);
}

/**
 * Reservation notification email for admin
 */
export async function getReservationNotificationEmail(data: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  corporationName: string;
  state: string;
  age: number;
  fundingCapacity: number;
  price: number;
}): Promise<string> {
  const settings = await getEmailSettings();
  
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      New Reservation Alert 🔔
    </h2>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      A new corporation reservation has been submitted and requires your attention.
    </p>
    
    <div style="background: linear-gradient(135deg, #FEF3C7 0%, #FED7AA 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #F59E0B;">
      <h3 style="margin: 0 0 20px; color: #111827; font-size: 20px; font-weight: 700;">
        Customer Information
      </h3>
      
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="padding: 10px 0; color: #78350F; font-size: 14px; font-weight: 600;">Name:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.customerName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #78350F; font-size: 14px; font-weight: 600;">Email:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">
            <a href="mailto:${data.customerEmail}" style="color: ${settings.secondaryColor}; text-decoration: none;">${data.customerEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #78350F; font-size: 14px; font-weight: 600;">Phone:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">
            <a href="tel:${data.customerPhone}" style="color: ${settings.secondaryColor}; text-decoration: none;">${data.customerPhone}</a>
          </td>
        </tr>
      </table>
    </div>
    
    <div style="background: linear-gradient(135deg, ${settings.primaryColor}15 0%, ${settings.secondaryColor}15 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
      <h3 style="margin: 0 0 20px; color: #111827; font-size: 20px; font-weight: 700;">
        Corporation Details
      </h3>
      
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">Corporation:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.corporationName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">State:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.state}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">Age:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">${data.age} years</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-size: 14px; font-weight: 600;">Funding Capacity:</td>
          <td style="padding: 10px 0; color: ${settings.secondaryColor}; font-size: 14px; font-weight: 700; text-align: right;">$${data.fundingCapacity.toLocaleString()}</td>
        </tr>
        <tr style="border-top: 2px solid #E5E7EB;">
          <td style="padding: 15px 0 0; color: #6B7280; font-size: 16px; font-weight: 700;">Price:</td>
          <td style="padding: 15px 0 0; color: #111827; font-size: 20px; font-weight: 900; text-align: right;">$${data.price.toLocaleString()}</td>
        </tr>
      </table>
    </div>
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; border-left: 4px solid ${settings.secondaryColor};">
      <h4 style="margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700;">
        Action Required
      </h4>
      <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6;">
        Please contact the customer within 24 hours to confirm the reservation and begin the transfer process.
      </p>
    </div>
  `;
  
  return await getEmailTemplate(content, settings);
}

/**
 * Analysis request confirmation email for customer
 */
export async function getAnalysisConfirmationEmail(data: {
  name: string;
  businessType?: string;
}): Promise<string> {
  const settings = await getEmailSettings();
  
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      ${settings.analysisSubject}
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Dear <strong>${data.name}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      ${settings.analysisGreeting}
    </p>
    
    <div style="background: linear-gradient(135deg, ${settings.primaryColor}15 0%, ${settings.secondaryColor}15 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border-left: 4px solid ${settings.secondaryColor};">
      <h3 style="margin: 0 0 15px; color: #111827; font-size: 20px; font-weight: 700;">
        What's Next?
      </h3>
      <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.7;">
        Our expert team will review your information and prepare a comprehensive analysis tailored to your business needs. We'll contact you within 24 hours with personalized recommendations.
      </p>
    </div>
    
    ${data.businessType ? `
    <div style="background: #F9FAFB; border-radius: 12px; padding: 20px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
      <p style="margin: 0; color: #6B7280; font-size: 14px;">
        <strong style="color: #111827;">Business Type:</strong> ${data.businessType}
      </p>
    </div>
    ` : ''}
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px;">
      <h4 style="margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700;">
        Why Choose Aged Shelf Corporations?
      </h4>
      <ul style="margin: 10px 0 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 1.8;">
        <li>Instant business credibility and trust</li>
        <li>Access to higher credit limits faster</li>
        <li>Established corporate history</li>
        <li>Better vendor terms and financing options</li>
      </ul>
    </div>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      If you have any immediate questions, feel free to reach out to our team.
    </p>
    
    <div style="text-align: center; margin: 30px 0 0;">
      <a href="tel:${settings.supportPhone}" style="display: inline-block; background: linear-gradient(135deg, ${settings.primaryColor} 0%, ${settings.accentColor} 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(91,95,255,0.3);">
        Call Us Now
      </a>
    </div>
  `;
  
  return await getEmailTemplate(content, settings);
}

/**
 * 24-hour follow-up email
 */
export async function getFollowUp24hEmail(data: {
  name: string;
}): Promise<string> {
  const settings = await getEmailSettings();
  
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      ${settings.followUp24hSubject}
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Hi <strong>${data.name}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      We wanted to follow up on your free corporation analysis request. Our team has prepared insights that could help accelerate your business growth.
    </p>
    
    <div style="background: linear-gradient(135deg, ${settings.primaryColor}15 0%, ${settings.secondaryColor}15 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border-left: 4px solid ${settings.secondaryColor};">
      <h3 style="margin: 0 0 15px; color: #111827; font-size: 20px; font-weight: 700;">
        Ready to Get Started?
      </h3>
      <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.7;">
        Our aged shelf corporations can help you establish instant credibility and access better financing options. Let's discuss which corporation best fits your needs.
      </p>
    </div>
    
    <div style="text-align: center; margin: 30px 0;">
      <a href="tel:${settings.supportPhone}" style="display: inline-block; background: linear-gradient(135deg, ${settings.primaryColor} 0%, ${settings.accentColor} 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(91,95,255,0.3);">
        Schedule a Call
      </a>
    </div>
    
    <p style="margin: 30px 0 0; color: #6B7280; font-size: 14px; text-align: center; line-height: 1.6;">
      Questions? Reply to this email or call us at ${settings.supportPhone}
    </p>
  `;
  
  return await getEmailTemplate(content, settings);
}

/**
 * 48-hour follow-up email
 */
export async function getFollowUp48hEmail(data: {
  name: string;
}): Promise<string> {
  const settings = await getEmailSettings();
  
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      ${settings.followUp48hSubject}
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Hi <strong>${data.name}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      This is your final reminder about the free corporation analysis you requested. We don't want you to miss this opportunity to learn how an aged shelf corporation can benefit your business.
    </p>
    
    <div style="background: linear-gradient(135deg, #FEF3C7 0%, #FED7AA 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #F59E0B;">
      <h3 style="margin: 0 0 15px; color: #111827; font-size: 20px; font-weight: 700;">
        ⏰ Limited Time Offer
      </h3>
      <p style="margin: 0; color: #78350F; font-size: 15px; line-height: 1.7;">
        Our inventory of premium aged corporations is limited. Contact us today to secure the best options before they're reserved by other clients.
      </p>
    </div>
    
    <div style="background: linear-gradient(135deg, ${settings.primaryColor}15 0%, ${settings.secondaryColor}15 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px;">
      <h4 style="margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700;">
        Benefits You'll Get:
      </h4>
      <ul style="margin: 10px 0 0; padding-left: 20px; color: #374151; font-size: 14px; line-height: 1.8;">
        <li>Instant business credibility (3-8+ years of age)</li>
        <li>Higher credit limits and better terms</li>
        <li>Faster approval for business financing</li>
        <li>Complete transfer support and documentation</li>
      </ul>
    </div>
    
    <div style="text-align: center; margin: 30px 0;">
      <a href="tel:${settings.supportPhone}" style="display: inline-block; background: linear-gradient(135deg, ${settings.primaryColor} 0%, ${settings.accentColor} 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(91,95,255,0.3);">
        Call Now - Don't Miss Out
      </a>
    </div>
    
    <p style="margin: 30px 0 0; color: #6B7280; font-size: 14px; text-align: center; line-height: 1.6;">
      Last chance! Contact us at ${settings.supportPhone} or ${settings.supportEmail}
    </p>
  `;
  
  return await getEmailTemplate(content, settings);
}

/**
 * Get email subject line for reservation confirmation
 */
export async function getReservationConfirmationSubject(): Promise<string> {
  const settings = await getEmailSettings();
  return settings.reservationSubject;
}

/**
 * Get email subject line for analysis confirmation
 */
export async function getAnalysisConfirmationSubject(): Promise<string> {
  const settings = await getEmailSettings();
  return settings.analysisSubject;
}

/**
 * Get email subject line for 24h follow-up
 */
export async function getFollowUp24hSubject(): Promise<string> {
  const settings = await getEmailSettings();
  return settings.followUp24hSubject;
}

/**
 * Get email subject line for 48h follow-up
 */
export async function getFollowUp48hSubject(): Promise<string> {
  const settings = await getEmailSettings();
  return settings.followUp48hSubject;
}
