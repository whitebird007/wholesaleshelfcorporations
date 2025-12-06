import twilio from 'twilio';

// Initialize Twilio client
const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER;

let twilioClient: any = null;

if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN) {
  twilioClient = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
  console.log('[Twilio] Initialized successfully');
} else {
  console.warn('[Twilio] Credentials not configured. SMS sending will be disabled.');
}

/**
 * Send SMS message via Twilio
 */
export async function sendSMS(phoneNumber: string, message: string): Promise<boolean> {
  if (!twilioClient || !TWILIO_PHONE_NUMBER) {
    console.error('[Twilio] Cannot send SMS: Twilio not configured');
    return false;
  }

  try {
    // Format phone number (ensure it starts with +)
    const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+1${phoneNumber.replace(/\D/g, '')}`;

    await twilioClient.messages.create({
      body: message,
      from: TWILIO_PHONE_NUMBER,
      to: formattedPhone,
    });

    console.log(`[Twilio] SMS sent successfully to ${formattedPhone}`);
    return true;
  } catch (error) {
    console.error('[Twilio] Failed to send SMS:', error);
    return false;
  }
}

/**
 * Send reservation confirmation SMS to customer
 */
export async function sendReservationConfirmationSMS(data: {
  customerPhone: string;
  customerName: string;
  corporationName: string;
  price: number;
}): Promise<boolean> {
  const message = `Hi ${data.customerName}! Your reservation for ${data.corporationName} has been confirmed. Price: $${data.price.toLocaleString()}. Our team will contact you soon. - Wholesale Shelf Corporations`;
  
  return sendSMS(data.customerPhone, message);
}

/**
 * Send reservation status update SMS
 */
export async function sendReservationStatusSMS(data: {
  customerPhone: string;
  customerName: string;
  corporationName: string;
  status: string;
}): Promise<boolean> {
  let statusMessage = '';
  
  switch (data.status) {
    case 'pending':
      statusMessage = 'Your reservation is being processed. We will contact you within 24 hours.';
      break;
    case 'in_progress':
      statusMessage = 'Your reservation is in progress! Our team is preparing your documents.';
      break;
    case 'completed':
      statusMessage = 'Congratulations! Your reservation is complete. Check your email for details.';
      break;
    default:
      statusMessage = `Your reservation status has been updated to: ${data.status}`;
  }
  
  const message = `Hi ${data.customerName}! ${statusMessage} Corporation: ${data.corporationName}. - Wholesale Shelf Corporations`;
  
  return sendSMS(data.customerPhone, message);
}

/**
 * Send document upload notification SMS
 */
export async function sendDocumentUploadSMS(data: {
  customerPhone: string;
  customerName: string;
  documentName: string;
}): Promise<boolean> {
  const message = `Hi ${data.customerName}! A new document has been uploaded: ${data.documentName}. Log in to your portal to view it. - Wholesale Shelf Corporations`;
  
  return sendSMS(data.customerPhone, message);
}

/**
 * Send analysis request confirmation SMS
 */
export async function sendAnalysisRequestConfirmationSMS(data: {
  customerPhone: string;
  customerName: string;
}): Promise<boolean> {
  const message = `Hi ${data.customerName}! We received your free corporation analysis request. Our team will contact you within 24 hours with personalized recommendations. - Wholesale Shelf Corporations`;
  
  return sendSMS(data.customerPhone, message);
}

/**
 * Send follow-up SMS to customer
 */
export async function sendFollowUpSMS(data: {
  customerPhone: string;
  customerName: string;
  message?: string;
  followUpType?: 'first' | 'second';
}): Promise<boolean> {
  let message = data.message || '';
  
  // If no custom message provided, use template based on type
  if (!message && data.followUpType) {
    if (data.followUpType === 'first') {
      message = `Hi ${data.customerName}! Just checking in on your free corporation analysis. Our team is ready to help you get started. Reply CALL to schedule a consultation. - Wholesale Shelf Corporations`;
    } else {
      message = `Hi ${data.customerName}! This is your final reminder about your free analysis. Limited inventory available! Call us today to secure your aged corporation. - Wholesale Shelf Corporations`;
    }
  }
  
  return sendSMS(data.customerPhone, message);
}

/**
 * Check if Twilio is configured
 */
export function isTwilioConfigured(): boolean {
  return twilioClient !== null && !!TWILIO_PHONE_NUMBER;
}
