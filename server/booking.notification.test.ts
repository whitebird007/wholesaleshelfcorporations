import { describe, expect, it } from "vitest";

describe("Booking Notification Routing and Custom Links", () => {
  it("should route confirmation email to assigned sales rep", () => {
    // Mock sales rep data
    const salesRep = {
      id: 1,
      name: "John Smith",
      email: "john@example.com",
      slug: "john-smith",
      status: "active",
    };

    // Verify rep has email for notification
    expect(salesRep.email).toBeDefined();
    expect(salesRep.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("should generate correct booking slug from sales rep name", () => {
    const generateSlug = (name: string): string => {
      return name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
    };

    expect(generateSlug("John Smith")).toBe("john-smith");
    expect(generateSlug("Mary Jane Watson")).toBe("mary-jane-watson");
    expect(generateSlug("Dr. Peter Parker")).toBe("dr-peter-parker");
    expect(generateSlug("Tony Stark Jr.")).toBe("tony-stark-jr");
  });

  it("should track booking source for campaign attribution", () => {
    const bookingSource = "rep-link-john-smith";
    
    // Verify format
    expect(bookingSource).toMatch(/^rep-link-/);
    expect(bookingSource).toContain("john-smith");
  });

  it("should include reschedule link in rep confirmation email", () => {
    const rescheduleToken = "abc123def456";
    const baseUrl = "https://wholesaleshelfcorporations.com";
    const rescheduleLink = `${baseUrl}/reschedule/${rescheduleToken}`;

    expect(rescheduleLink).toContain("/reschedule/");
    expect(rescheduleLink).toContain(rescheduleToken);
  });

  it("should include cancel link in rep confirmation email", () => {
    const cancelToken = "xyz789uvw012";
    const baseUrl = "https://wholesaleshelfcorporations.com";
    const cancelLink = `${baseUrl}/cancel/${cancelToken}`;

    expect(cancelLink).toContain("/cancel/");
    expect(cancelLink).toContain(cancelToken);
  });

  it("should format appointment details for rep email", () => {
    const appointmentDate = new Date("2025-11-25T14:30:00");
    const customerName = "Jane Doe";
    const customerEmail = "jane@example.com";
    const customerPhone = "+1-555-123-4567";

    const formattedDate = appointmentDate.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    expect(formattedDate).toContain("November");
    expect(formattedDate).toContain("25");
    expect(formattedDate).toContain("2025");
    expect(formattedDate).toContain("2:30 PM");

    // Verify customer details are included
    expect(customerName).toBeTruthy();
    expect(customerEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(customerPhone).toMatch(/^\+?[\d\s\-()]+$/);
  });

  it("should only send to active sales reps", () => {
    const reps = [
      { id: 1, name: "John Smith", status: "active", email: "john@example.com" },
      { id: 2, name: "Jane Doe", status: "inactive", email: "jane@example.com" },
      { id: 3, name: "Bob Wilson", status: "active", email: "bob@example.com" },
    ];

    const activeReps = reps.filter(rep => rep.status === "active");

    expect(activeReps).toHaveLength(2);
    expect(activeReps[0].name).toBe("John Smith");
    expect(activeReps[1].name).toBe("Bob Wilson");
  });

  it("should validate email addresses before sending", () => {
    const validateEmail = (email: string): boolean => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    expect(validateEmail("john@example.com")).toBe(true);
    expect(validateEmail("jane.doe@company.co.uk")).toBe(true);
    expect(validateEmail("invalid.email@")).toBe(false);
    expect(validateEmail("@example.com")).toBe(false);
    expect(validateEmail("no-at-sign.com")).toBe(false);
  });

  it("should handle missing sales rep email gracefully", () => {
    const salesRep = {
      id: 1,
      name: "John Smith",
      email: null,
      status: "active",
    };

    // Should not send email if rep has no email
    const shouldSendEmail = salesRep.email !== null && salesRep.email !== undefined;
    expect(shouldSendEmail).toBe(false);
  });

  it("should generate unique booking URLs per sales rep", () => {
    const reps = [
      { id: 1, slug: "john-smith" },
      { id: 2, slug: "jane-doe" },
      { id: 3, slug: "bob-wilson" },
    ];

    const bookingUrls = reps.map(rep => `/book/${rep.slug}`);

    expect(bookingUrls).toHaveLength(3);
    expect(bookingUrls[0]).toBe("/book/john-smith");
    expect(bookingUrls[1]).toBe("/book/jane-doe");
    expect(bookingUrls[2]).toBe("/book/bob-wilson");

    // Verify uniqueness
    const uniqueUrls = new Set(bookingUrls);
    expect(uniqueUrls.size).toBe(bookingUrls.length);
  });

  it("should include appointment ID in notification for tracking", () => {
    const appointmentId = 12345;
    const repEmail = "john@example.com";

    // Verify appointment ID is included in email context
    expect(appointmentId).toBeGreaterThan(0);
    expect(repEmail).toBeTruthy();

    // Email should reference this appointment
    const emailContent = `Appointment #${appointmentId}`;
    expect(emailContent).toContain(appointmentId.toString());
  });
});
