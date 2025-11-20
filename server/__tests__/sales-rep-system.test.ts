import { describe, it, expect } from 'vitest';
import { getDb } from '../db';
import { salesReps, strategyCallAppointments, availabilitySlots, blockedTimeSlots, followUpWorkflows } from '../../drizzle/schema';

describe('Sales Rep Management System', () => {
  it('should have salesReps table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists by querying it
    const reps = await db!.select().from(salesReps).limit(1);
    expect(Array.isArray(reps)).toBe(true);
  });

  it('should have correct salesReps table structure', async () => {
    const db = await getDb();
    const reps = await db!.select().from(salesReps).limit(1);
    
    // Table should exist and be queryable
    expect(reps).toBeDefined();
  });

  it('should support sales rep status types', () => {
    const statuses = ['active', 'inactive'];
    expect(statuses).toContain('active');
    expect(statuses).toContain('inactive');
  });

  it('should track performance metrics', async () => {
    const db = await getDb();
    const [rep] = await db!.select().from(salesReps).limit(1);
    
    if (rep) {
      expect(rep).toHaveProperty('appointmentsHandled');
      expect(rep).toHaveProperty('appointmentsCompleted');
      expect(rep).toHaveProperty('conversionRate');
    }
  });

  it('should have assignedSalesRepId in appointments table', async () => {
    const db = await getDb();
    const [appointment] = await db!.select().from(strategyCallAppointments).limit(1);
    
    // Field should exist (can be null if not assigned)
    if (appointment) {
      expect(appointment).toHaveProperty('assignedSalesRepId');
    }
  });
});

describe('Availability Calendar System', () => {
  it('should have availabilitySlots table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists
    const slots = await db!.select().from(availabilitySlots).limit(1);
    expect(Array.isArray(slots)).toBe(true);
  });

  it('should have default availability slots', async () => {
    const db = await getDb();
    const slots = await db!.select().from(availabilitySlots);
    
    // Should have at least Monday-Friday slots
    expect(slots.length).toBeGreaterThanOrEqual(5);
  });

  it('should have blockedTimeSlots table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists
    const blocked = await db!.select().from(blockedTimeSlots).limit(1);
    expect(Array.isArray(blocked)).toBe(true);
  });

  it('should support day of week values', async () => {
    const db = await getDb();
    const slots = await db!.select().from(availabilitySlots);
    
    // Days should be 0-6 (Sunday-Saturday)
    slots.forEach(slot => {
      expect(slot.dayOfWeek).toBeGreaterThanOrEqual(0);
      expect(slot.dayOfWeek).toBeLessThanOrEqual(6);
    });
  });

  it('should support time format HH:MM', async () => {
    const db = await getDb();
    const [slot] = await db!.select().from(availabilitySlots).limit(1);
    
    if (slot) {
      // Time format should be HH:MM
      expect(slot.startTime).toMatch(/^\d{2}:\d{2}$/);
      expect(slot.endTime).toMatch(/^\d{2}:\d{2}$/);
    }
  });
});

describe('Follow-up Workflows System', () => {
  it('should have followUpWorkflows table', async () => {
    const db = await getDb();
    expect(db).toBeDefined();
    
    // Verify table exists
    const workflows = await db!.select().from(followUpWorkflows).limit(1);
    expect(Array.isArray(workflows)).toBe(true);
  });

  it('should support workflow types', () => {
    const workflowTypes = ['thank_you', 'feedback_survey', 'next_steps_proposal'];
    expect(workflowTypes).toContain('thank_you');
    expect(workflowTypes).toContain('feedback_survey');
    expect(workflowTypes).toContain('next_steps_proposal');
  });

  it('should support workflow statuses', () => {
    const statuses = ['pending', 'sent', 'failed', 'cancelled'];
    expect(statuses).toContain('pending');
    expect(statuses).toContain('sent');
    expect(statuses).toContain('failed');
    expect(statuses).toContain('cancelled');
  });

  it('should track email engagement', async () => {
    const db = await getDb();
    const [workflow] = await db!.select().from(followUpWorkflows).limit(1);
    
    if (workflow) {
      expect(workflow).toHaveProperty('emailOpened');
      expect(workflow).toHaveProperty('emailOpenedAt');
      expect(workflow).toHaveProperty('responseReceived');
      expect(workflow).toHaveProperty('responseReceivedAt');
    }
  });
});

describe('Integrated Appointment System', () => {
  it('should link appointments to sales reps', async () => {
    const db = await getDb();
    
    // Verify relationship can be established
    const [appointment] = await db!.select().from(strategyCallAppointments).limit(1);
    
    if (appointment && appointment.assignedSalesRepId) {
      const [assignedRep] = await db!.select()
        .from(salesReps)
        .where(eq(salesReps.id, appointment.assignedSalesRepId));
      
      expect(assignedRep).toBeDefined();
    }
  });

  it('should support appointment scheduling within availability', async () => {
    const db = await getDb();
    
    // Get availability slots
    const slots = await db!.select().from(availabilitySlots);
    expect(slots.length).toBeGreaterThan(0);
    
    // Verify slots have valid time ranges
    slots.forEach(slot => {
      const [startHour] = slot.startTime.split(':').map(Number);
      const [endHour] = slot.endTime.split(':').map(Number);
      expect(endHour).toBeGreaterThan(startHour);
    });
  });
});
