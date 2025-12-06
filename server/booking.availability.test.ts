import { describe, expect, it } from "vitest";

describe("Double-Booking Prevention - Availability Filtering", () => {
  it("should correctly identify booked time slots from appointments", () => {
    // Mock appointments on a specific date
    const mockAppointments = [
      {
        appointmentDate: new Date("2025-11-25T09:00:00"),
        status: "scheduled",
      },
      {
        appointmentDate: new Date("2025-11-25T10:30:00"),
        status: "scheduled",
      },
      {
        appointmentDate: new Date("2025-11-25T14:00:00"),
        status: "scheduled",
      },
      {
        appointmentDate: new Date("2025-11-25T16:30:00"),
        status: "cancelled", // Should not be included
      },
    ];

    // Extract booked time slots (HH:MM format)
    const bookedSlots = mockAppointments
      .filter(apt => apt.status === "scheduled")
      .map(apt => {
        const date = new Date(apt.appointmentDate);
        const hours = date.getHours().toString().padStart(2, "0");
        const minutes = date.getMinutes().toString().padStart(2, "0");
        return `${hours}:${minutes}`;
      });

    expect(bookedSlots).toEqual(["09:00", "10:30", "14:00"]);
    expect(bookedSlots).not.toContain("16:30"); // Cancelled appointment should not be included
  });

  it("should filter available time slots correctly", () => {
    const allTimeSlots = [
      { value: "09:00", label: "9:00 AM" },
      { value: "09:30", label: "9:30 AM" },
      { value: "10:00", label: "10:00 AM" },
      { value: "10:30", label: "10:30 AM" },
      { value: "11:00", label: "11:00 AM" },
      { value: "14:00", label: "2:00 PM" },
      { value: "14:30", label: "2:30 PM" },
      { value: "15:00", label: "3:00 PM" },
      { value: "16:00", label: "4:00 PM" },
      { value: "16:30", label: "4:30 PM" },
    ];

    const bookedSlots = ["09:00", "10:30", "14:00"];

    // Filter available slots
    const availableSlots = allTimeSlots.map(slot => ({
      ...slot,
      available: !bookedSlots.includes(slot.value),
    }));

    // Check that booked slots are marked as unavailable
    expect(availableSlots.find(s => s.value === "09:00")?.available).toBe(false);
    expect(availableSlots.find(s => s.value === "10:30")?.available).toBe(false);
    expect(availableSlots.find(s => s.value === "14:00")?.available).toBe(false);

    // Check that available slots are marked as available
    expect(availableSlots.find(s => s.value === "09:30")?.available).toBe(true);
    expect(availableSlots.find(s => s.value === "11:00")?.available).toBe(true);
    expect(availableSlots.find(s => s.value === "15:00")?.available).toBe(true);
    expect(availableSlots.find(s => s.value === "16:30")?.available).toBe(true);
  });

  it("should handle date parsing correctly for appointment filtering", () => {
    const selectedDate = "2025-11-25";
    const parsedDate = new Date(selectedDate);
    
    const startOfDay = new Date(parsedDate);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(parsedDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Test appointments
    const appointmentSameDay = new Date("2025-11-25T14:00:00");
    const appointmentNextDay = new Date("2025-11-26T09:00:00");
    const appointmentPreviousDay = new Date("2025-11-24T15:00:00");

    expect(appointmentSameDay >= startOfDay && appointmentSameDay < endOfDay).toBe(true);
    expect(appointmentNextDay >= startOfDay && appointmentNextDay < endOfDay).toBe(false);
    expect(appointmentPreviousDay >= startOfDay && appointmentPreviousDay < endOfDay).toBe(false);
  });

  it("should prevent booking on fully booked dates", () => {
    // Simulate a fully booked day (all 9 AM - 5 PM slots taken)
    const fullyBookedSlots = [
      "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
      "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
      "15:00", "15:30", "16:00", "16:30", "17:00"
    ];

    const allSlots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute of [0, 30]) {
        if (hour === 17 && minute === 30) break;
        const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
        allSlots.push(time);
      }
    }

    const availableSlots = allSlots.filter(slot => !fullyBookedSlots.includes(slot));
    
    expect(availableSlots.length).toBe(0);
  });

  it("should handle empty booked slots list", () => {
    const bookedSlots: string[] = [];
    const allSlots = ["09:00", "09:30", "10:00", "10:30"];

    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

    expect(availableSlots.length).toBe(allSlots.length);
    expect(availableSlots).toEqual(allSlots);
  });

  it("should validate time slot format (HH:MM)", () => {
    const validSlots = ["09:00", "10:30", "14:00", "16:45"];
    const timeSlotRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;

    validSlots.forEach(slot => {
      expect(timeSlotRegex.test(slot)).toBe(true);
    });

    const invalidSlots = ["9:00", "25:00", "10:60", "10-30"];
    invalidSlots.forEach(slot => {
      expect(timeSlotRegex.test(slot)).toBe(false);
    });
  });
});
