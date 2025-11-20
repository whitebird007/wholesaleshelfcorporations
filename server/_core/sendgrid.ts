import sgMail from '@sendgrid/mail';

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

  const html = `
    <h2>New Corporation Reservation Request</h2>
    <p>A customer has requested to reserve a shelf corporation.</p>
    
    <h3>Corporation Details:</h3>
    <ul>
      <li><strong>Name:</strong> ${data.corporationName}</li>
      <li><strong>State:</strong> ${data.state}</li>
      <li><strong>Age:</strong> ${data.age} years</li>
      <li><strong>Funding Capacity:</strong> $${data.fundingCapacity.toLocaleString()}</li>
      <li><strong>Price:</strong> $${data.price.toLocaleString()}</li>
    </ul>
    
    <h3>Customer Information:</h3>
    <ul>
      <li><strong>Name:</strong> ${data.customerName}</li>
      <li><strong>Email:</strong> ${data.customerEmail}</li>
      <li><strong>Phone:</strong> ${data.customerPhone}</li>
    </ul>
    
    <p>Please follow up with this customer as soon as possible.</p>
  `;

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
}): Promise<boolean> {
  const html = `
    <h2>Thank You for Your Reservation Request!</h2>
    <p>Dear ${data.customerName},</p>
    
    <p>We have received your request to reserve the following aged shelf corporation:</p>
    
    <h3>Corporation Details:</h3>
    <ul>
      <li><strong>Name:</strong> ${data.corporationName}</li>
      <li><strong>State:</strong> ${data.state}</li>
      <li><strong>Age:</strong> ${data.age} years</li>
      <li><strong>Price:</strong> $${data.price.toLocaleString()}</li>
    </ul>
    
    <p>Our team will review your request and contact you within 24 hours to complete the reservation process.</p>
    
    <p>If you have any questions, please don't hesitate to reach out to us at <a href="tel:+17205342065">+1 (720) 534-2065</a>.</p>
    
    <p>Best regards,<br>
    Wholesale Shelf Corporations Team</p>
  `;

  return sendEmail({
    to: data.customerEmail,
    subject: `Reservation Confirmed: ${data.corporationName}`,
    html,
  });
}
