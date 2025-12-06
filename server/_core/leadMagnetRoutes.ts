import { Router } from "express";
import { z } from "zod";
import sgMail from "@sendgrid/mail";

const router = Router();

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

// Validation schema
const LeadMagnetSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
});

// POST /api/lead-magnet
router.post("/lead-magnet", async (req, res) => {
  try {
    // Validate input
    const validated = LeadMagnetSchema.parse(req.body);

    // Send email via SendGrid
    const emailContent = `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #091e36; color: white; padding: 40px; text-align: center;">
          <h1 style="margin: 0; font-family: Montserrat, sans-serif;">Thank You!</h1>
        </div>
        
        <div style="padding: 40px; background-color: #ffffff;">
          <h2 style="color: #091e36; font-family: Montserrat, sans-serif;">Your Free Guide is on Its Way</h2>
          <p style="color: #666; font-size: 16px; line-height: 1.6;">Hi ${validated.fullName},</p>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            Your Step-By-Step Guide on how to build Credit-Ready Shelf Corporations is on its way to your email.
          </p>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6; font-weight: bold;">In the guide, you'll discover:</p>
          
          <ul style="color: #666; font-size: 16px; line-height: 1.8;">
            <li>Required structure for lender-ready corporations</li>
            <li>Credibility features that matter</li>
            <li>Compliance sequence and setup mistakes to avoid</li>
            <li>What lenders look for and what causes instant denials</li>
            <li>Why sequencing and timing matter</li>
            <li>The exact infrastructure every corporation must have</li>
          </ul>
          
          <p style="color: #666; font-size: 16px; line-height: 1.6;">
            If you'd like clarity faster, you can also book a Strategy Call now to see 3 best-fit Credit-Ready Shelf Corporations matched to your goals.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://wholesaleshelfcorporations.com/book-call" style="background-color: #c7a86d; color: #091e36; padding: 14px 28px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: bold; font-family: Montserrat, sans-serif;">
              Book Your Strategy Call
            </a>
          </div>
          
          <p style="color: #999; font-size: 14px; line-height: 1.6; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px;">
            Best regards,<br/>
            <strong>The WholesaleShelfCorporations.com Team</strong><br/>
            <a href="https://wholesaleshelfcorporations.com" style="color: #c7a86d; text-decoration: none;">wholesaleshelfcorporations.com</a>
          </p>
        </div>
      </div>
    `;

    await sgMail.send({
      to: validated.email,
      from: process.env.SENDGRID_FROM_EMAIL || "support@wholesaleshelfcorporations.com",
      subject: "Your Free Step-By-Step Guide to Credit-Ready Shelf Corporations",
      html: emailContent,
    });

    // Optional: Send SMS via Twilio if phone is provided
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      try {
        const twilio = require("twilio");
        const client = twilio(
          process.env.TWILIO_ACCOUNT_SID,
          process.env.TWILIO_AUTH_TOKEN
        );

        await client.messages.create({
          body: `Hi ${validated.fullName}! Your free guide on Credit-Ready Shelf Corporations is on its way to your email. Book your Strategy Call: wholesaleshelfcorporations.com`,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: validated.phone,
        });
      } catch (smsError) {
        console.error("SMS sending failed:", smsError);
        // Don't fail the request if SMS fails
      }
    }

    res.json({
      success: true,
      message: "Form submitted successfully. Check your email for the guide.",
    });
  } catch (error) {
    console.error("Lead magnet submission error:", error);

    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to process form submission. Please try again.",
    });
  }
});

export default router;
