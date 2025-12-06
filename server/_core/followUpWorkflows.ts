import { getDb } from '../db';
import { followUpWorkflows, strategyCallAppointments, emailTemplateSettings } from '../../drizzle/schema';
import { eq, and, lte } from 'drizzle-orm';
import { sendEmail } from './sendgrid';

/**
 * Schedule follow-up workflows when appointment is completed
 */
export async function scheduleFollowUpWorkflows(appointmentId: number) {
  const db = await getDb();
  if (!db) {
    console.error('[Follow-up] Database not available');
    return;
  }

  try {
    const [appointment] = await db
      .select()
      .from(strategyCallAppointments)
      .where(eq(strategyCallAppointments.id, appointmentId));

    if (!appointment) {
      console.error(`[Follow-up] Appointment ${appointmentId} not found`);
      return;
    }

    const now = new Date();
    
    // Schedule thank-you email (immediate)
    await db.insert(followUpWorkflows).values({
      appointmentId,
      customerEmail: appointment.email,
      customerName: appointment.name,
      workflowType: 'thank_you',
      scheduledFor: now,
      status: 'pending',
      emailSubject: 'Thank You for Your Strategy Call',
      emailBody: 'Thank you email content',
    });

    // Schedule feedback survey (24 hours later)
    const feedbackTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    await db.insert(followUpWorkflows).values({
      appointmentId,
      customerEmail: appointment.email,
      customerName: appointment.name,
      workflowType: 'feedback_survey',
      scheduledFor: feedbackTime,
      status: 'pending',
      emailSubject: 'We\'d Love Your Feedback',
      emailBody: 'Feedback survey content',
    });

    // Schedule next steps proposal (48 hours later)
    const nextStepsTime = new Date(now.getTime() + 48 * 60 * 60 * 1000);
    await db.insert(followUpWorkflows).values({
      appointmentId,
      customerEmail: appointment.email,
      customerName: appointment.name,
      workflowType: 'next_steps_proposal',
      scheduledFor: nextStepsTime,
      status: 'pending',
      emailSubject: 'Next Steps for Your Business',
      emailBody: 'Next steps proposal content',
    });

    console.log(`[Follow-up] Scheduled 3 follow-up workflows for appointment ${appointmentId}`);
  } catch (error) {
    console.error('[Follow-up] Error scheduling workflows:', error);
  }
}

/**
 * Process pending follow-up workflows
 */
export async function processPendingFollowUpWorkflows() {
  const db = await getDb();
  if (!db) {
    console.error('[Follow-up] Database not available');
    return;
  }

  try {
    const now = new Date();
    
    // Get pending workflows that are due
    const pendingWorkflows = await db
      .select()
      .from(followUpWorkflows)
      .where(
        and(
          eq(followUpWorkflows.status, 'pending'),
          lte(followUpWorkflows.scheduledFor, now)
        )
      );

    console.log(`[Follow-up] Found ${pendingWorkflows.length} pending follow-up workflows to process`);

    for (const workflow of pendingWorkflows) {
      try {
        // Get appointment details
        const [appointment] = await db
          .select()
          .from(strategyCallAppointments)
          .where(eq(strategyCallAppointments.id, workflow.appointmentId));

        if (!appointment) {
          console.error(`[Follow-up] Appointment ${workflow.appointmentId} not found for workflow ${workflow.id}`);
          continue;
        }

        // Get email template settings
        const [settings] = await db.select().from(emailTemplateSettings).limit(1);

        // Generate email content based on workflow type
        const emailContent = generateFollowUpEmail(workflow.workflowType, appointment, settings);

        // Send email
        await sendEmail(
          appointment.email,
          emailContent.subject,
          emailContent.html
        );

        // Update workflow status
        const sentTime = new Date();
        await db
          .update(followUpWorkflows)
          .set({
            status: 'sent',
            sentAt: sentTime,
          })
          .where(eq(followUpWorkflows.id, workflow.id));

        console.log(`[Follow-up] Sent ${workflow.workflowType} email for appointment ${appointment.id}`);
      } catch (error) {
        console.error(`[Follow-up] Error processing workflow ${workflow.id}:`, error);
        
        // Mark as failed
        await db
          .update(followUpWorkflows)
          .set({ status: 'failed' })
          .where(eq(followUpWorkflows.id, workflow.id));
      }
    }
  } catch (error) {
    console.error('[Follow-up] Error processing workflows:', error);
  }
}

/**
 * Generate follow-up email content
 */
function generateFollowUpEmail(
  workflowType: string,
  appointment: any,
  settings: any
): { subject: string; html: string } {
  const companyName = settings?.companyName || 'Wholesale Shelf Corporations';
  const primaryColor = settings?.primaryColorFrom || '#3b82f6';

  if (workflowType === 'thank_you') {
    return {
      subject: `Thank You for Your Strategy Call, ${appointment.name}!`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background: linear-gradient(135deg, ${primaryColor} 0%, #8b5cf6 100%); padding: 40px; text-align: center;">
                      <h1 style="color: white; margin: 0; font-size: 28px;">Thank You!</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 40px;">
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        Hi ${appointment.name},
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        Thank you for taking the time to speak with us today! We truly appreciate the opportunity to discuss your business needs and how we can help you achieve your goals.
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        Our team is excited to work with you and will be in touch shortly with the next steps.
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 30px;">
                        If you have any questions in the meantime, please don't hesitate to reach out.
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6;">
                        Best regards,<br>
                        <strong>${companyName} Team</strong>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };
  }

  if (workflowType === 'feedback_survey') {
    return {
      subject: `We'd Love Your Feedback, ${appointment.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background: linear-gradient(135deg, ${primaryColor} 0%, #8b5cf6 100%); padding: 40px; text-align: center;">
                      <h1 style="color: white; margin: 0; font-size: 28px;">Your Feedback Matters</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 40px;">
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        Hi ${appointment.name},
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        We hope you found our strategy call valuable! Your feedback helps us improve our services and better serve clients like you.
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 30px;">
                        Would you mind taking 2 minutes to share your thoughts about our call? Simply reply to this email with your feedback.
                      </p>
                      <p style="font-size: 14px; color: #666; line-height: 1.6; margin-bottom: 20px;">
                        <strong>Questions to consider:</strong><br>
                        • How would you rate your overall experience?<br>
                        • Did we address all your questions and concerns?<br>
                        • What could we improve for future calls?
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6;">
                        Thank you for your time!<br>
                        <strong>${companyName} Team</strong>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };
  }

  if (workflowType === 'next_steps_proposal') {
    return {
      subject: `Your Personalized Next Steps, ${appointment.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                  <tr>
                    <td style="background: linear-gradient(135deg, ${primaryColor} 0%, #8b5cf6 100%); padding: 40px; text-align: center;">
                      <h1 style="color: white; margin: 0; font-size: 28px;">Let's Move Forward</h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 40px;">
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        Hi ${appointment.name},
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        Based on our strategy call, we've prepared a personalized proposal outlining the next steps to help you achieve your business goals.
                      </p>
                      <div style="background-color: #f8f9fa; border-left: 4px solid ${primaryColor}; padding: 20px; margin: 30px 0;">
                        <h3 style="margin: 0 0 15px 0; color: #333; font-size: 18px;">Recommended Next Steps:</h3>
                        <ul style="margin: 0; padding-left: 20px; color: #555;">
                          <li style="margin-bottom: 10px;">Review your business structure requirements</li>
                          <li style="margin-bottom: 10px;">Select the right shelf corporation for your needs</li>
                          <li style="margin-bottom: 10px;">Complete the reservation process</li>
                          <li style="margin-bottom: 10px;">Finalize documentation and transfer</li>
                        </ul>
                      </div>
                      <p style="font-size: 16px; color: #333; line-height: 1.6; margin-bottom: 20px;">
                        We're ready to help you get started whenever you are. Simply reply to this email or schedule another call to discuss your options.
                      </p>
                      <p style="font-size: 16px; color: #333; line-height: 1.6;">
                        Looking forward to working with you!<br>
                        <strong>${companyName} Team</strong>
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };
  }

  // Default fallback
  return {
    subject: `Follow-up from ${companyName}`,
    html: `<p>Thank you for your time!</p>`,
  };
}
