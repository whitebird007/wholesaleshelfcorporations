import cron from 'node-cron';
import { processPendingSmsCampaigns } from './smsCampaignScheduler';
import { processAppointmentReminders } from './appointmentReminders';
import { processPendingFollowUpWorkflows } from './followUpWorkflows';
import { processPendingSurveys } from './satisfactionSurveys';
import { processAnniversaryEmails } from './loyaltyService';
import { processRetentionCampaigns } from './retentionCampaigns';

/**
 * Initialize all cron jobs for the application
 */
export function initializeCronJobs() {
  console.log('[Cron] Initializing scheduled jobs...');

  // Process pending SMS campaigns every hour
  // Runs at the top of every hour (0 minutes)
  cron.schedule('0 * * * *', async () => {
    console.log('[Cron] Running hourly SMS campaign processor...');
    try {
      await processPendingSmsCampaigns();
      console.log('[Cron] SMS campaign processing completed successfully');
    } catch (error) {
      console.error('[Cron] Failed to process SMS campaigns:', error);
    }
  });

  // Process pending appointment reminders every 5 minutes
  cron.schedule('*/5 * * * *', async () => {
    console.log('[Cron] Running appointment reminder processor...');
    try {
      await processPendingReminders();
      console.log('[Cron] Appointment reminder processing completed successfully');
    } catch (error) {
      console.error('[Cron] Failed to process appointment reminders:', error);
    }
  });

  // Process pending follow-up workflows every 10 minutes
  cron.schedule('*/10 * * * *', async () => {
    console.log('[Cron] Running follow-up workflow processor...');
    try {
      await processPendingFollowUpWorkflows();
      console.log('[Cron] Follow-up workflow processing completed successfully');
    } catch (error) {
      console.error('[Cron] Failed to process follow-up workflows:', error);
    }
  });

  // Satisfaction Survey Processor - every 30 minutes
  cron.schedule('*/30 * * * *', async () => {
    console.log('[Cron] Running satisfaction survey processor...');
    try {
      await processPendingSurveys();
      console.log('[Cron] Satisfaction survey processing completed successfully');
    } catch (error) {
      console.error('[Cron] Failed to process satisfaction surveys:', error);
    }
  });

  // Process anniversary emails daily at 9 AM
  cron.schedule('0 9 * * *', async () => {
    console.log('[Cron] Running anniversary email processor...');
    try {
      await processAnniversaryEmails();
      console.log('[Cron] Anniversary email processing completed successfully');
    } catch (error) {
      console.error('[Cron] Failed to process anniversary emails:', error);
    }
  });

  // Retention Campaign Processor - daily at 10:00 AM
  cron.schedule('0 10 * * *', async () => {
    console.log('[Cron] Running retention campaign processor...');
    try {
      await processRetentionCampaigns();
      console.log('[Cron] Retention campaign processing completed successfully');
    } catch (error) {
      console.error('[Cron] Failed to process retention campaigns:', error);
    }
  });

  console.log('[Cron] Scheduled jobs initialized:');
  console.log('[Cron] - SMS Campaign Processor: Every hour at :00');
  console.log('[Cron] - Appointment Reminder Processor: Every 5 minutes');
  console.log('[Cron] - Follow-up Workflow Processor: Every 10 minutes');
  console.log('[Cron] - Satisfaction Survey Processor: Every 30 minutes');
  console.log('[Cron] - Anniversary Email Processor: Daily at 9:00 AM');
  console.log('[Cron] - Retention Campaign Processor: Daily at 10:00 AM');
}

/**
 * Manually trigger campaign processing (for testing or admin use)
 */
export async function triggerCampaignProcessing() {
  console.log('[Cron] Manual trigger: Processing pending SMS campaigns...');
  try {
    await processPendingSmsCampaigns();
    console.log('[Cron] Manual processing completed successfully');
    return { success: true };
  } catch (error: any) {
    console.error('[Cron] Manual processing failed:', error);
    return { success: false, error: error.message };
  }
}
