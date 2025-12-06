import { describe, it, expect } from 'vitest';
import twilio from 'twilio';

describe('Twilio Credentials Validation', () => {
  it('should have valid Twilio credentials configured', async () => {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const phoneNumber = process.env.TWILIO_PHONE_NUMBER;

    // Verify credentials are set
    expect(accountSid).toBeDefined();
    expect(authToken).toBeDefined();
    expect(phoneNumber).toBeDefined();

    // Verify format
    expect(accountSid).toMatch(/^AC[a-f0-9]{32}$/);
    expect(phoneNumber).toMatch(/^\+\d{11,15}$/);
  });

  it('should send test SMS successfully', async () => {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_PHONE_NUMBER;
    const toNumber = '+17472095434';

    if (!accountSid || !authToken || !fromNumber) {
      throw new Error('Twilio credentials not configured');
    }

    try {
      const client = twilio(accountSid, authToken);
      
      const message = await client.messages.create({
        body: '🎉 Test SMS from WholesaleShelfCorporations.com! Your Twilio integration is working perfectly. SMS notifications, campaigns, and feedback collection are now active!',
        from: fromNumber,
        to: toNumber,
      });

      // Verify message was queued/sent
      expect(message.sid).toBeDefined();
      expect(message.status).toMatch(/queued|sent|delivered/);
      expect(message.to).toBe(toNumber);
      expect(message.from).toBe(fromNumber);

      console.log('✅ Test SMS sent successfully!');
      console.log('Message SID:', message.sid);
      console.log('Status:', message.status);
      console.log('To:', message.to);
      console.log('From:', message.from);
    } catch (error: any) {
      console.error('❌ Failed to send test SMS:', error.message);
      throw new Error(`Twilio API error: ${error.message}`);
    }
  }, 30000); // 30 second timeout for API call
});
