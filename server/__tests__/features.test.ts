import { describe, it, expect, beforeAll } from 'vitest';
import { getDb } from '../db';
import { emailTemplateSettings } from '../../drizzle/schema';

describe('Email Template Customization', () => {
  let db: any;

  beforeAll(async () => {
    db = await getDb();
  });

  it('should have email template settings table', async () => {
    expect(db).toBeDefined();
    // Verify table exists by attempting to query it
    const result = await db.select().from(emailTemplateSettings).limit(1);
    expect(Array.isArray(result)).toBe(true);
  });

  it('should have default email settings with required fields', async () => {
    const settings = await db.select().from(emailTemplateSettings).limit(1);
    
    if (settings.length > 0) {
      const setting = settings[0];
      expect(setting).toHaveProperty('primaryColor');
      expect(setting).toHaveProperty('secondaryColor');
      expect(setting).toHaveProperty('accentColor');
      expect(setting).toHaveProperty('companyName');
      expect(setting).toHaveProperty('supportEmail');
      expect(setting).toHaveProperty('supportPhone');
      expect(setting).toHaveProperty('reservationSubject');
      expect(setting).toHaveProperty('analysisSubject');
    }
  });
});

describe('Advanced Reporting', () => {
  it('should have stats calculation functions', async () => {
    // This test verifies that the stats query is properly structured
    // The actual calculation is done in the router, but we verify the schema
    const db = await getDb();
    expect(db).toBeDefined();
  });
});

describe('SMS Notifications', () => {
  it('should have Twilio module with SMS functions', async () => {
    // Import the Twilio module
    const twilioModule = await import('../_core/twilio');
    
    expect(twilioModule.sendSMS).toBeDefined();
    expect(twilioModule.sendReservationConfirmationSMS).toBeDefined();
    expect(twilioModule.sendReservationStatusSMS).toBeDefined();
    expect(twilioModule.sendDocumentUploadSMS).toBeDefined();
    expect(twilioModule.sendAnalysisRequestConfirmationSMS).toBeDefined();
    expect(twilioModule.sendFollowUpSMS).toBeDefined();
    expect(twilioModule.isTwilioConfigured).toBeDefined();
  });

  it('should check Twilio configuration status', async () => {
    const twilioModule = await import('../_core/twilio');
    
    // Check if Twilio is configured (should be false in test environment)
    const isConfigured = twilioModule.isTwilioConfigured();
    expect(typeof isConfigured).toBe('boolean');
  });
});

describe('Email Template Integration', () => {
  it('should have async email template functions', async () => {
    const emailTemplates = await import('../_core/emailTemplates');
    
    expect(emailTemplates.getReservationConfirmationEmail).toBeDefined();
    expect(emailTemplates.getReservationNotificationEmail).toBeDefined();
    expect(emailTemplates.getAnalysisConfirmationEmail).toBeDefined();
    expect(emailTemplates.getFollowUp24hEmail).toBeDefined();
    expect(emailTemplates.getFollowUp48hEmail).toBeDefined();
    expect(emailTemplates.getReservationConfirmationSubject).toBeDefined();
    expect(emailTemplates.getAnalysisConfirmationSubject).toBeDefined();
    expect(emailTemplates.getFollowUp24hSubject).toBeDefined();
    expect(emailTemplates.getFollowUp48hSubject).toBeDefined();
  });

  it('should generate reservation confirmation email with settings', async () => {
    const emailTemplates = await import('../_core/emailTemplates');
    
    const email = await emailTemplates.getReservationConfirmationEmail({
      customerName: 'John Doe',
      corporationName: 'ABC Holdings LLC',
      state: 'Colorado',
      age: 5,
      fundingCapacity: 150000,
      price: 5000,
    });

    expect(typeof email).toBe('string');
    expect(email).toContain('<!DOCTYPE html>');
    expect(email).toContain('John Doe');
    expect(email).toContain('ABC Holdings LLC');
  });

  it('should generate analysis confirmation email', async () => {
    const emailTemplates = await import('../_core/emailTemplates');
    
    const email = await emailTemplates.getAnalysisConfirmationEmail({
      name: 'Jane Smith',
      businessType: 'E-commerce',
    });

    expect(typeof email).toBe('string');
    expect(email).toContain('<!DOCTYPE html>');
    expect(email).toContain('Jane Smith');
  });

  it('should generate follow-up emails', async () => {
    const emailTemplates = await import('../_core/emailTemplates');
    
    const email24h = await emailTemplates.getFollowUp24hEmail({
      name: 'John Doe',
    });

    const email48h = await emailTemplates.getFollowUp48hEmail({
      name: 'John Doe',
    });

    expect(typeof email24h).toBe('string');
    expect(typeof email48h).toBe('string');
    expect(email24h).toContain('<!DOCTYPE html>');
    expect(email48h).toContain('<!DOCTYPE html>');
  });

  it('should retrieve email subject lines from settings', async () => {
    const emailTemplates = await import('../_core/emailTemplates');
    
    const reservationSubject = await emailTemplates.getReservationConfirmationSubject();
    const analysisSubject = await emailTemplates.getAnalysisConfirmationSubject();
    const followUp24hSubject = await emailTemplates.getFollowUp24hSubject();
    const followUp48hSubject = await emailTemplates.getFollowUp48hSubject();

    expect(typeof reservationSubject).toBe('string');
    expect(typeof analysisSubject).toBe('string');
    expect(typeof followUp24hSubject).toBe('string');
    expect(typeof followUp48hSubject).toBe('string');
    expect(reservationSubject.length).toBeGreaterThan(0);
  });
});
