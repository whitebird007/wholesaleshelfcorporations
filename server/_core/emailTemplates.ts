/**
 * Base email template with branded styling
 */
function getEmailTemplate(content: string): string {
  const APP_TITLE = "Wholesale Shelf Corporations";
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${APP_TITLE}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 50%, #FCE7F3 100%); padding: 40px 20px;">
  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, #00FF87 0%, #9333EA 50%, #EC4899 100%); padding: 40px 30px; text-align: center;">
        <h1 style="margin: 0; color: white; font-size: 32px; font-weight: 900; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">
          ${APP_TITLE}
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
          <strong style="color: #111827;">${APP_TITLE}</strong><br>
          Phone: <a href="tel:+17205342065" style="color: #00FF87; text-decoration: none;">+1 (720) 534-2065</a><br>
          Email: <a href="mailto:support@wholesaleshelfcorporations.com" style="color: #00FF87; text-decoration: none;">support@wholesaleshelfcorporations.com</a>
        </p>
        <div style="margin: 20px 0; padding: 20px; background: white; border-radius: 12px; border: 2px solid #E5E7EB;">
          <p style="margin: 0 0 10px; color: #111827; font-weight: 600; font-size: 15px;">Need Help?</p>
          <p style="margin: 0; color: #6B7280; font-size: 13px; line-height: 1.6;">
            Our team is here to assist you with any questions about shelf corporations, credit building, or our services.
          </p>
        </div>
        <p style="margin: 15px 0 0; color: #9CA3AF; font-size: 12px;">
          © ${new Date().getFullYear()} ${APP_TITLE}. All rights reserved.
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
export function getReservationConfirmationEmail(data: {
  customerName: string;
  corporationName: string;
  state: string;
  age: number;
  fundingCapacity: number;
  price: number;
}): string {
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      Reservation Confirmed! 🎉
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Dear <strong>${data.customerName}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      Thank you for reserving a shelf corporation with us! We're excited to help you take your business to the next level.
    </p>
    
    <div style="background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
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
          <td style="padding: 10px 0; color: #00FF87; font-size: 14px; font-weight: 700; text-align: right;">$${data.fundingCapacity.toLocaleString()}</td>
        </tr>
        <tr style="border-top: 2px solid #E5E7EB;">
          <td style="padding: 15px 0 0; color: #6B7280; font-size: 16px; font-weight: 700;">Total Price:</td>
          <td style="padding: 15px 0 0; color: #111827; font-size: 20px; font-weight: 900; text-align: right;">$${data.price.toLocaleString()}</td>
        </tr>
      </table>
    </div>
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; border-left: 4px solid #00FF87;">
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
      <a href="tel:+17205342065" style="display: inline-block; background: linear-gradient(135deg, #00FF87 0%, #9333EA 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(0,255,135,0.3);">
        Call Us Now
      </a>
    </div>
  `;
  
  return getEmailTemplate(content);
}

/**
 * Reservation notification email for admin
 */
export function getReservationNotificationEmail(data: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  corporationName: string;
  state: string;
  age: number;
  fundingCapacity: number;
  price: number;
}): string {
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
            <a href="mailto:${data.customerEmail}" style="color: #00FF87; text-decoration: none;">${data.customerEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #78350F; font-size: 14px; font-weight: 600;">Phone:</td>
          <td style="padding: 10px 0; color: #111827; font-size: 14px; font-weight: 700; text-align: right;">
            <a href="tel:${data.customerPhone}" style="color: #00FF87; text-decoration: none;">${data.customerPhone}</a>
          </td>
        </tr>
      </table>
    </div>
    
    <div style="background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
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
          <td style="padding: 10px 0; color: #00FF87; font-size: 14px; font-weight: 700; text-align: right;">$${data.fundingCapacity.toLocaleString()}</td>
        </tr>
        <tr style="border-top: 2px solid #E5E7EB;">
          <td style="padding: 15px 0 0; color: #6B7280; font-size: 16px; font-weight: 700;">Price:</td>
          <td style="padding: 15px 0 0; color: #111827; font-size: 20px; font-weight: 900; text-align: right;">$${data.price.toLocaleString()}</td>
        </tr>
      </table>
    </div>
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; border-left: 4px solid #00FF87;">
      <h4 style="margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700;">
        Action Required
      </h4>
      <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6;">
        Please contact the customer within 24 hours to confirm the reservation and begin the transfer process.
      </p>
    </div>
  `;
  
  return getEmailTemplate(content);
}

/**
 * Analysis request confirmation email for customer
 */
export function getAnalysisConfirmationEmail(data: {
  name: string;
  businessType?: string;
}): string {
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      Free Analysis Request Received! ✅
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Dear <strong>${data.name}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      Thank you for requesting a free corporate credit analysis! We've received your information and our expert team is ready to help you.
    </p>
    
    <div style="background: linear-gradient(135deg, #D1FAE5 0%, #BFDBFE 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #10B981;">
      <h3 style="margin: 0 0 15px; color: #111827; font-size: 20px; font-weight: 700;">
        What You'll Receive:
      </h3>
      
      <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 15px; line-height: 1.8;">
        <li><strong>Expert Analysis</strong> - Comprehensive review of your corporate credit needs</li>
        <li><strong>Personalized Recommendations</strong> - Tailored solutions for your business</li>
        <li><strong>No Obligation</strong> - Free consultation with no strings attached</li>
        <li><strong>Fast Response</strong> - Our team will contact you within 24 hours</li>
      </ul>
    </div>
    
    ${data.businessType ? `
    <div style="background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
      <p style="margin: 0; color: #374151; font-size: 14px;">
        <strong style="color: #111827;">Business Type:</strong> ${data.businessType}
      </p>
    </div>
    ` : ''}
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; border-left: 4px solid #00FF87;">
      <h4 style="margin: 0 0 10px; color: #111827; font-size: 16px; font-weight: 700;">
        Why Choose Shelf Corporations?
      </h4>
      <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6;">
        Aged corporations can help you access business credit faster, qualify for better terms, and establish credibility with vendors and lenders immediately.
      </p>
    </div>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Our team is reviewing your request and will reach out shortly with personalized insights and recommendations.
    </p>
    
    <div style="text-align: center; margin: 30px 0 0;">
      <a href="tel:+17205342065" style="display: inline-block; background: linear-gradient(135deg, #00FF87 0%, #9333EA 100%); color: white; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(0,255,135,0.3);">
        Questions? Call Us
      </a>
    </div>
  `;
  
  return getEmailTemplate(content);
}

/**
 * 24-hour follow-up email for analysis requests
 */
export function getFollowUpEmail24h(data: { name: string }): string {
  const content = `
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      Still Interested in Your Shelf Corporation? 🏢
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Hi <strong>${data.name}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      We noticed you requested a free corporate credit analysis yesterday. Have you had a chance to review our available shelf corporations?
    </p>
    
    <div style="background: linear-gradient(135deg, #D1FAE5 0%, #BFDBFE 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #10B981;">
      <h3 style="margin: 0 0 15px; color: #111827; font-size: 20px; font-weight: 700;">
        Our Aged Corporations Can Help You:
      </h3>
      
      <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 15px; line-height: 1.8;">
        <li><strong>Establish Instant Credibility</strong> - Start with years of corporate history</li>
        <li><strong>Access Up to $750K</strong> - Unlock significant funding capacity</li>
        <li><strong>Qualify for Government Contracts</strong> - Meet age requirements immediately</li>
        <li><strong>Build Corporate Credit Faster</strong> - Leverage existing corporate age</li>
      </ul>
    </div>
    
    <div style="text-align: center; margin: 30px 0;">
      <a href="https://wholesaleshelfcorporations.com/inventory" style="display: inline-block; background: linear-gradient(135deg, #00FF87 0%, #9333EA 100%); color: white; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-weight: 700; font-size: 16px; box-shadow: 0 4px 12px rgba(0,255,135,0.3);">
        View Available Corporations →
      </a>
    </div>
    
    <p style="margin: 30px 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Have questions? Our team is here to help! Call us at <strong style="color: #00FF87;">+1 (720) 534-2065</strong> or reply to this email.
    </p>
  `;
  
  return getEmailTemplate(content);
}

/**
 * 48-hour follow-up email with special offer
 */
export function getFollowUpEmail48h(data: { name: string }): string {
  const content = `
    <div style="background: linear-gradient(135deg, #FEF3C7 0%, #FED7AA 100%); border-radius: 12px; padding: 20px; margin: 0 0 30px; text-align: center; border: 2px solid #F59E0B;">
      <p style="margin: 0; color: #78350F; font-size: 18px; font-weight: 700;">
        ⏰ Limited Time Offer - Don't Miss Out!
      </p>
    </div>
    
    <h2 style="margin: 0 0 20px; color: #111827; font-size: 28px; font-weight: 800;">
      Last Chance - Special Offer Inside! 🎁
    </h2>
    
    <p style="margin: 0 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Hi <strong>${data.name}</strong>,
    </p>
    
    <p style="margin: 0 0 30px; color: #374151; font-size: 16px; line-height: 1.6;">
      This is your last reminder about our available aged shelf corporations. We don't want you to miss this opportunity!
    </p>
    
    <div style="background: linear-gradient(135deg, #D1FAE5 0%, #FEF3C7 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border-left: 4px solid #00FF87;">
      <h3 style="margin: 0 0 15px; color: #111827; font-size: 22px; font-weight: 800;">
        🎁 Special Offer for You:
      </h3>
      <p style="margin: 0; color: #374151; font-size: 16px; line-height: 1.6;">
        Reserve a corporation today and get a <strong style="color: #00FF87; font-size: 18px;">FREE consultation</strong> on building your corporate credit profile (valued at $500).
      </p>
    </div>
    
    <div style="background: linear-gradient(135deg, #EFF6FF 0%, #F3E8FF 100%); border-radius: 12px; padding: 25px; margin: 0 0 30px; border: 2px solid #E5E7EB;">
      <h4 style="margin: 0 0 15px; color: #111827; font-size: 18px; font-weight: 700;">
        What You Get:
      </h4>
      
      <ul style="margin: 0; padding-left: 20px; color: #374151; font-size: 15px; line-height: 1.8;">
        <li>✓ Corporations aged 3-8+ years</li>
        <li>✓ Clean credit history</li>
        <li>✓ Up to $750K funding capacity</li>
        <li>✓ Complete transfer support</li>
        <li>✓ All documents included</li>
        <li>✓ <strong style="color: #00FF87;">FREE credit building consultation ($500 value)</strong></li>
      </ul>
    </div>
    
    <div style="text-align: center; margin: 30px 0;">
      <a href="https://wholesaleshelfcorporations.com/inventory" style="display: inline-block; background: linear-gradient(135deg, #00FF87 0%, #9333EA 100%); color: white; text-decoration: none; padding: 18px 45px; border-radius: 8px; font-weight: 700; font-size: 18px; box-shadow: 0 4px 12px rgba(0,255,135,0.3);">
        Reserve Your Corporation Now →
      </a>
    </div>
    
    <p style="margin: 30px 0 20px; color: #374151; font-size: 16px; line-height: 1.6;">
      Questions? Call us at <strong style="color: #00FF87;">+1 (720) 534-2065</strong> or reply to this email. Our team is standing by to help you get started!
    </p>
    
    <div style="background: linear-gradient(135deg, #DBEAFE 0%, #E9D5FF 100%); border-radius: 12px; padding: 20px; margin: 30px 0 0; border-left: 4px solid #9333EA;">
      <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.6; text-align: center;">
        <strong>Our clients are securing corporations fast.</strong> Don't let this opportunity pass you by!
      </p>
    </div>
  `;
  
  return getEmailTemplate(content);
}
