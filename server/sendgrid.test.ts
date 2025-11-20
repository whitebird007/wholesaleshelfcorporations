import { describe, expect, it } from "vitest";
import { sendEmail } from "./_core/sendgrid";

describe("SendGrid Configuration", () => {
  it("should have SendGrid API key configured", async () => {
    expect(process.env.SENDGRID_API_KEY).toBeDefined();
    expect(process.env.SENDGRID_API_KEY).not.toBe("");
  });

  it("should have SendGrid from email configured", async () => {
    expect(process.env.SENDGRID_FROM_EMAIL).toBeDefined();
    expect(process.env.SENDGRID_FROM_EMAIL).not.toBe("");
  });

  it("should send a test email successfully", async () => {
    const testEmail = process.env.ADMIN_EMAIL || process.env.OWNER_EMAIL || "test@example.com";
    
    const result = await sendEmail({
      to: testEmail,
      subject: "Test Email from Wholesale Shelf Corporations",
      html: "<p>This is a test email to verify SendGrid integration is working correctly.</p>",
    });

    expect(result).toBe(true);
  }, 30000); // 30 second timeout for email API call
});
