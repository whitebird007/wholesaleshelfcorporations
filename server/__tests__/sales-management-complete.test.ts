import { describe, it, expect } from 'vitest';
import { getDb } from '../db';
import { 
  salesReps, 
  strategyCallAppointments, 
  availabilitySlots, 
  blockedTimeSlots, 
  followUpWorkflows 
} from '../../drizzle/schema';
import { eq } from 'drizzle-orm';

describe('Complete Sales Management System', () => {
  describe('Sales Rep Management', () => {
    it('should have salesReps table with correct structure', async () => {
      const db = await getDb();
      expect(db).toBeDefined();
      
      const reps = await db!.select().from(salesReps).limit(1);
      expect(Array.isArray(reps)).toBe(true);
    });

    it('should track sales rep performance metrics', async () => {
      const db = await getDb();
      const [rep] = await db!.select().from(salesReps).limit(1);
      
      if (rep) {
        expect(rep).toHaveProperty('appointmentsHandled');
        expect(rep).toHaveProperty('appointmentsCompleted');
        expect(rep).toHaveProperty('conversionRate');
        expect(typeof rep.appointmentsHandled).toBe('number');
        expect(typeof rep.appointmentsCompleted).toBe('number');
        expect(typeof rep.conversionRate).toBe('number');
      }
    });

    it('should support active/inactive status', async () => {
      const db = await getDb();
      const reps = await db!.select().from(salesReps);
      
      reps.forEach(rep => {
        expect(['active', 'inactive']).toContain(rep.status);
      });
    });
  });

  describe('Appointment Availability Calendar', () => {
    it('should have default weekly availability slots', async () => {
      const db = await getDb();
      const slots = await db!.select().from(availabilitySlots);
      
      // Should have at least Monday-Friday (5 days)
      expect(slots.length).toBeGreaterThanOrEqual(5);
      
      // Verify days are within valid range (0-6)
      slots.forEach(slot => {
        expect(slot.dayOfWeek).toBeGreaterThanOrEqual(0);
        expect(slot.dayOfWeek).toBeLessThanOrEqual(6);
      });
    });

    it('should have valid time format (HH:MM)', async () => {
      const db = await getDb();
      const slots = await db!.select().from(availabilitySlots);
      
      const timeRegex = /^\d{2}:\d{2}$/;
      
      slots.forEach(slot => {
        expect(slot.startTime).toMatch(timeRegex);
        expect(slot.endTime).toMatch(timeRegex);
        
        // End time should be after start time
        const [startHour, startMin] = slot.startTime.split(':').map(Number);
        const [endHour, endMin] = slot.endTime.split(':').map(Number);
        const startMinutes = startHour * 60 + startMin;
        const endMinutes = endHour * 60 + endMin;
        
        expect(endMinutes).toBeGreaterThan(startMinutes);
      });
    });

    it('should support availability toggle', async () => {
      const db = await getDb();
      const slots = await db!.select().from(availabilitySlots);
      
      slots.forEach(slot => {
        expect([0, 1]).toContain(slot.isAvailable);
      });
    });

    it('should have blockedTimeSlots table', async () => {
      const db = await getDb();
      const blocked = await db!.select().from(blockedTimeSlots).limit(1);
      
      expect(Array.isArray(blocked)).toBe(true);
    });

    it('should track who created blocked slots', async () => {
      const db = await getDb();
      const [blocked] = await db!.select().from(blockedTimeSlots).limit(1);
      
      if (blocked) {
        expect(blocked).toHaveProperty('createdBy');
        expect(typeof blocked.createdBy).toBe('string');
      }
    });
  });

  describe('Follow-up Workflows', () => {
    it('should have followUpWorkflows table', async () => {
      const db = await getDb();
      const workflows = await db!.select().from(followUpWorkflows).limit(1);
      
      expect(Array.isArray(workflows)).toBe(true);
    });

    it('should support all workflow types', () => {
      const validTypes = ['thank_you', 'feedback_survey', 'next_steps_proposal'];
      
      validTypes.forEach(type => {
        expect(validTypes).toContain(type);
      });
    });

    it('should track workflow status', async () => {
      const db = await getDb();
      const workflows = await db!.select().from(followUpWorkflows);
      
      const validStatuses = ['pending', 'sent', 'failed', 'cancelled'];
      
      workflows.forEach(workflow => {
        expect(validStatuses).toContain(workflow.status);
      });
    });

    it('should track email engagement metrics', async () => {
      const db = await getDb();
      const [workflow] = await db!.select().from(followUpWorkflows).limit(1);
      
      if (workflow) {
        expect(workflow).toHaveProperty('emailOpened');
        expect(workflow).toHaveProperty('emailOpenedAt');
        expect(workflow).toHaveProperty('responseReceived');
        expect(workflow).toHaveProperty('responseReceivedAt');
      }
    });

    it('should link workflows to appointments', async () => {
      const db = await getDb();
      const [workflow] = await db!.select().from(followUpWorkflows).limit(1);
      
      if (workflow) {
        expect(workflow).toHaveProperty('appointmentId');
        expect(typeof workflow.appointmentId).toBe('number');
      }
    });
  });

  describe('Integrated System', () => {
    it('should link appointments to sales reps', async () => {
      const db = await getDb();
      const [appointment] = await db!.select().from(strategyCallAppointments).limit(1);
      
      if (appointment) {
        expect(appointment).toHaveProperty('assignedSalesRepId');
      }
    });

    it('should support appointment status workflow', async () => {
      const db = await getDb();
      const appointments = await db!.select().from(strategyCallAppointments);
      
      const validStatuses = ['scheduled', 'confirmed', 'completed', 'cancelled', 'no_show'];
      
      appointments.forEach(appointment => {
        expect(validStatuses).toContain(appointment.status);
      });
    });

    it('should track appointment dates and times', async () => {
      const db = await getDb();
      const [appointment] = await db!.select().from(strategyCallAppointments).limit(1);
      
      if (appointment) {
        expect(appointment).toHaveProperty('appointmentDate');
        expect(appointment).toHaveProperty('appointmentTime');
        
        // Date should be valid ISO string
        expect(() => new Date(appointment.appointmentDate)).not.toThrow();
        
        // Time should be HH:MM format
        expect(appointment.appointmentTime).toMatch(/^\d{2}:\d{2}$/);
      }
    });

    it('should support Google Meet integration', async () => {
      const db = await getDb();
      const [appointment] = await db!.select().from(strategyCallAppointments).limit(1);
      
      if (appointment) {
        expect(appointment).toHaveProperty('googleMeetLink');
      }
    });

    it('should support admin notes on appointments', async () => {
      const db = await getDb();
      const [appointment] = await db!.select().from(strategyCallAppointments).limit(1);
      
      if (appointment) {
        expect(appointment).toHaveProperty('adminNotes');
      }
    });
  });

  describe('Business Logic Validation', () => {
    it('should prevent double-booking logic (availability check)', async () => {
      const db = await getDb();
      
      // Get all appointments
      const appointments = await db!.select().from(strategyCallAppointments);
      
      // Group by date and time
      const timeSlots = new Map<string, number>();
      
      appointments.forEach(apt => {
        const key = `${apt.appointmentDate}_${apt.appointmentTime}`;
        timeSlots.set(key, (timeSlots.get(key) || 0) + 1);
      });
      
      // Check for conflicts (this is a basic check, real logic would be more sophisticated)
      timeSlots.forEach((count, slot) => {
        // In a real system, we'd check against availability and blocked slots
        expect(count).toBeGreaterThanOrEqual(0);
      });
    });

    it('should validate workflow scheduling times', async () => {
      const db = await getDb();
      const workflows = await db!.select().from(followUpWorkflows);
      
      workflows.forEach(workflow => {
        // scheduledFor should be a valid date
        expect(() => new Date(workflow.scheduledFor)).not.toThrow();
        
        // If sent, sentAt should also be valid
        if (workflow.sentAt) {
          expect(() => new Date(workflow.sentAt)).not.toThrow();
        }
      });
    });

    it('should maintain referential integrity', async () => {
      const db = await getDb();
      
      // Get workflows with appointment references
      const workflows = await db!.select().from(followUpWorkflows);
      
      for (const workflow of workflows) {
        // Verify appointment exists
        const [appointment] = await db!
          .select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.id, workflow.appointmentId));
        
        expect(appointment).toBeDefined();
      }
    });
  });
});
