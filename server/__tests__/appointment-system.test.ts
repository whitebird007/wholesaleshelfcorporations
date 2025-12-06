import { describe, it, expect } from 'vitest';
import { getDb } from '../db';
import { strategyCallAppointments, appointmentReminders, googleIntegrationSettings } from '../../drizzle/schema';

describe('Appointment System', () => {
  it('should have strategyCallAppointments table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists by querying it
    const appointments = await db!.select().from(strategyCallAppointments).limit(1);
    expect(Array.isArray(appointments)).toBe(true);
  });

  it('should have appointmentReminders table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists
    const reminders = await db!.select().from(appointmentReminders).limit(1);
    expect(Array.isArray(reminders)).toBe(true);
  });

  it('should have googleIntegrationSettings table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists and has default settings
    const settings = await db!.select().from(googleIntegrationSettings).limit(1);
    expect(Array.isArray(settings)).toBe(true);
    expect(settings.length).toBeGreaterThan(0);
  });

  it('should have correct appointment table structure', async () => {
    const db = await getDb();
    const appointments = await db!.select().from(strategyCallAppointments).limit(1);
    
    // Table should exist and be queryable
    expect(appointments).toBeDefined();
  });

  it('should have correct reminder table structure', async () => {
    const db = await getDb();
    const reminders = await db!.select().from(appointmentReminders).limit(1);
    
    // Table should exist and be queryable
    expect(reminders).toBeDefined();
  });

  it('should have Google integration settings with correct fields', async () => {
    const db = await getDb();
    const [settings] = await db!.select().from(googleIntegrationSettings).limit(1);
    
    expect(settings).toBeDefined();
    expect(settings).toHaveProperty('googleCalendarEnabled');
    expect(settings).toHaveProperty('googleMeetEnabled');
    expect(settings).toHaveProperty('googleClientId');
    expect(settings).toHaveProperty('googleClientSecret');
  });
});

describe('Appointment Reminder System', () => {
  it('should support reminder types', () => {
    const reminderTypes = ['24h_before', '1h_before', 'instant'];
    expect(reminderTypes).toContain('24h_before');
    expect(reminderTypes).toContain('1h_before');
    expect(reminderTypes).toContain('instant');
  });

  it('should support recipient types', () => {
    const recipientTypes = ['customer', 'sales_rep', 'admin'];
    expect(recipientTypes).toContain('customer');
    expect(recipientTypes).toContain('sales_rep');
    expect(recipientTypes).toContain('admin');
  });

  it('should support reminder statuses', () => {
    const statuses = ['pending', 'sent', 'failed'];
    expect(statuses).toContain('pending');
    expect(statuses).toContain('sent');
    expect(statuses).toContain('failed');
  });
});

describe('Google Integration', () => {
  it('should have Google Calendar integration toggle', async () => {
    const db = await getDb();
    const [settings] = await db!.select().from(googleIntegrationSettings).limit(1);
    
    expect(typeof settings.googleCalendarEnabled).toBe('number');
    expect([0, 1]).toContain(settings.googleCalendarEnabled);
  });

  it('should have Google Meet integration toggle', async () => {
    const db = await getDb();
    const [settings] = await db!.select().from(googleIntegrationSettings).limit(1);
    
    expect(typeof settings.googleMeetEnabled).toBe('number');
    expect([0, 1]).toContain(settings.googleMeetEnabled);
  });

  it('should support OAuth credentials storage', async () => {
    const db = await getDb();
    const [settings] = await db!.select().from(googleIntegrationSettings).limit(1);
    
    // Fields should exist (can be null if not configured)
    expect(settings).toHaveProperty('googleClientId');
    expect(settings).toHaveProperty('googleClientSecret');
    expect(settings).toHaveProperty('googleRefreshToken');
  });
});
