import { describe, it, expect } from 'vitest';
import { getDb } from '../db';
import { strategyCallAppointments } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';

describe('Strategy Call Booking System', () => {
  it('should have strategyCallAppointments table in database', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Try to query the table - if it exists, this won't throw
    const appointments = await db!.select().from(strategyCallAppointments).limit(1);
    expect(Array.isArray(appointments)).toBe(true);
  });

  it('should insert a test appointment successfully', async () => {
    const db = await getDb();
    
    const testAppointment = {
      customerName: 'Test Customer',
      customerEmail: 'test@example.com',
      customerPhone: '+1234567890',
      companyName: 'Test Company LLC',
      appointmentDate: new Date('2025-12-01T14:00:00'),
      duration: 30,
      timezone: 'America/New_York',
      status: 'scheduled' as const,
      customerNotes: 'Looking forward to discussing funding options',
      reminderSent: 0,
    };
    
    await db!.insert(strategyCallAppointments).values(testAppointment);
    
    // Verify insertion
    const inserted = await db!.select().from(strategyCallAppointments)
      .where(eq(strategyCallAppointments.customerEmail, 'test@example.com'));
    
    expect(inserted.length).toBe(1);
    expect(inserted[0].customerName).toBe('Test Customer');
    
    // Clean up
    await db!.delete(strategyCallAppointments).where(eq(strategyCallAppointments.customerEmail, 'test@example.com'));
  });

  it('should query appointments successfully', async () => {
    const db = await getDb();
    
    // Insert test appointment
    await db!.insert(strategyCallAppointments).values({
      customerName: 'Query Test',
      customerEmail: 'query@test.com',
      customerPhone: '+1111111111',
      appointmentDate: new Date('2025-12-15T10:00:00'),
      status: 'scheduled',
      duration: 30,
      timezone: 'America/New_York',
      reminderSent: 0,
    });
    
    // Query appointments
    const appointments = await db!.select().from(strategyCallAppointments)
      .where(eq(strategyCallAppointments.customerEmail, 'query@test.com'));
    
    expect(appointments.length).toBeGreaterThan(0);
    expect(appointments[0].customerName).toBe('Query Test');
    expect(appointments[0].status).toBe('scheduled');
    
    // Clean up
    await db!.delete(strategyCallAppointments).where(eq(strategyCallAppointments.customerEmail, 'query@test.com'));
  });

  it('should update appointment status successfully', async () => {
    const db = await getDb();
    
    // Insert test appointment
    await db!.insert(strategyCallAppointments).values({
      customerName: 'Status Test',
      customerEmail: 'status@test.com',
      customerPhone: '+2222222222',
      appointmentDate: new Date('2025-12-20T15:00:00'),
      status: 'scheduled',
      duration: 30,
      timezone: 'America/New_York',
      reminderSent: 0,
    });
    
    // Update status
    await db!.update(strategyCallAppointments)
      .set({ status: 'confirmed' })
      .where(eq(strategyCallAppointments.customerEmail, 'status@test.com'));
    
    // Verify update
    const updated = await db!.select().from(strategyCallAppointments)
      .where(eq(strategyCallAppointments.customerEmail, 'status@test.com'));
    expect(updated.length).toBe(1);
    expect(updated[0].status).toBe('confirmed');
    
    // Clean up
    await db!.delete(strategyCallAppointments).where(eq(strategyCallAppointments.customerEmail, 'status@test.com'));
  });

  it('should handle appointment notes correctly', async () => {
    const db = await getDb();
    
    // Insert appointment with notes
    await db!.insert(strategyCallAppointments).values({
      customerName: 'Notes Test',
      customerEmail: 'notes@test.com',
      customerPhone: '+3333333333',
      appointmentDate: new Date('2025-12-25T11:00:00'),
      status: 'scheduled',
      duration: 30,
      timezone: 'America/New_York',
      customerNotes: 'Customer wants to discuss LLC formation',
      adminNotes: 'High-value prospect, prioritize',
      reminderSent: 0,
    });
    
    // Query and verify notes
    const result = await db!.select().from(strategyCallAppointments)
      .where(eq(strategyCallAppointments.customerEmail, 'notes@test.com'));
    expect(result.length).toBe(1);
    expect(result[0].customerNotes).toBe('Customer wants to discuss LLC formation');
    expect(result[0].adminNotes).toBe('High-value prospect, prioritize');
    
    // Clean up
    await db!.delete(strategyCallAppointments).where(eq(strategyCallAppointments.customerEmail, 'notes@test.com'));
  });
});
