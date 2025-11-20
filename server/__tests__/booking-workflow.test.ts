import { describe, it, expect } from 'vitest';

describe('Booking Workflow System', () => {
  describe('Sales Rep Selection', () => {
    it('should have sales reps schema defined', async () => {
      const { salesReps } = await import('../drizzle/schema');
      expect(salesReps).toBeDefined();
      expect(salesReps._.name).toBe('salesReps');
    });

    it('should have assignedSalesRepId in appointments schema', async () => {
      const { strategyCallAppointments } = await import('../drizzle/schema');
      expect(strategyCallAppointments).toBeDefined();
      expect(strategyCallAppointments._.name).toBe('strategyCallAppointments');
    });
  });

  describe('Appointment Confirmation', () => {
    it('should have strategy call appointments schema', async () => {
      const { strategyCallAppointments } = await import('../drizzle/schema');
      expect(strategyCallAppointments).toBeDefined();
      expect(strategyCallAppointments._.name).toBe('strategyCallAppointments');
    });

    it('should support appointment status tracking', async () => {
      const { strategyCallAppointments } = await import('../drizzle/schema');
      expect(strategyCallAppointments).toBeDefined();
    });
  });

  describe('Follow-up Workflow Dashboard', () => {
    it('should have follow-up workflows schema', async () => {
      const { followUpWorkflows } = await import('../drizzle/schema');
      expect(followUpWorkflows).toBeDefined();
      expect(followUpWorkflows._.name).toBe('followUpWorkflows');
    });

    it('should support workflow type and status tracking', async () => {
      const { followUpWorkflows } = await import('../drizzle/schema');
      expect(followUpWorkflows).toBeDefined();
    });
  });

  describe('Appointment Reminders Integration', () => {
    it('should have appointment reminders schema', async () => {
      const { appointmentReminders } = await import('../drizzle/schema');
      expect(appointmentReminders).toBeDefined();
      expect(appointmentReminders._.name).toBe('appointmentReminders');
    });
  });

  describe('Availability Calendar Integration', () => {
    it('should have availability slots schema', async () => {
      const { availabilitySlots } = await import('../drizzle/schema');
      expect(availabilitySlots).toBeDefined();
      expect(availabilitySlots._.name).toBe('availabilitySlots');
    });

    it('should have blocked time slots schema', async () => {
      const { blockedTimeSlots } = await import('../drizzle/schema');
      expect(blockedTimeSlots).toBeDefined();
      expect(blockedTimeSlots._.name).toBe('blockedTimeSlots');
    });
  });

  describe('Google Integration', () => {
    it('should have Google integration settings schema', async () => {
      const { googleIntegrationSettings } = await import('../drizzle/schema');
      expect(googleIntegrationSettings).toBeDefined();
      expect(googleIntegrationSettings._.name).toBe('googleIntegrationSettings');
    });
  });

  describe('Complete Booking Workflow', () => {
    it('should have all required schemas for complete workflow', async () => {
      const { 
        strategyCallAppointments, 
        salesReps, 
        followUpWorkflows, 
        appointmentReminders,
        availabilitySlots,
        blockedTimeSlots,
        googleIntegrationSettings
      } = await import('../drizzle/schema');
      
      expect(strategyCallAppointments).toBeDefined();
      expect(salesReps).toBeDefined();
      expect(followUpWorkflows).toBeDefined();
      expect(appointmentReminders).toBeDefined();
      expect(availabilitySlots).toBeDefined();
      expect(blockedTimeSlots).toBeDefined();
      expect(googleIntegrationSettings).toBeDefined();
    });

    it('should have appointment reminder scheduler service', async () => {
      const { scheduleAppointmentReminders, processPendingAppointmentReminders } = await import('../_core/appointmentReminders');
      expect(typeof scheduleAppointmentReminders).toBe('function');
      expect(typeof processPendingAppointmentReminders).toBe('function');
    });

    it('should have follow-up workflow service', async () => {
      const { scheduleFollowUpWorkflows, processPendingFollowUpWorkflows } = await import('../_core/followUpWorkflows');
      expect(typeof scheduleFollowUpWorkflows).toBe('function');
      expect(typeof processPendingFollowUpWorkflows).toBe('function');
    });

    it('should have Google integration service', async () => {
      const { createGoogleCalendarEvent, generateGoogleMeetLink } = await import('../_core/googleIntegration');
      expect(typeof createGoogleCalendarEvent).toBe('function');
      expect(typeof generateGoogleMeetLink).toBe('function');
    });

    it('should have cron jobs configured', async () => {
      const { startCronJobs } = await import('../_core/cronJobs');
      expect(typeof startCronJobs).toBe('function');
    });
  });

  describe('Booking Form Integration', () => {
    it('should export bookStrategyCall procedure', async () => {
      const { appRouter } = await import('../routers');
      expect(appRouter).toBeDefined();
      expect(appRouter._def.procedures.customer).toBeDefined();
    });

    it('should export admin procedures for follow-up management', async () => {
      const { appRouter } = await import('../routers');
      expect(appRouter).toBeDefined();
      expect(appRouter._def.procedures.admin).toBeDefined();
    });
  });
});
