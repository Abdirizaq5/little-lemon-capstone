
import {
  initializeTimes,
  updateTimes,
  validateBooking
} from "../utils/bookingUtils";

describe("Booking utility tests", () => {
  test("Returns available booking times", () => {
    const times = initializeTimes();

    expect(times).toContain("17:00");
    expect(times).toContain("19:00");
    expect(times.length).toBeGreaterThan(0);
  });

  test("Returns available times for a selected date", () => {
    const times = updateTimes("2099-05-20");

    expect(times).toContain("18:00");
  });

  test("Rejects empty booking information", () => {
    const errors = validateBooking({
      name: "",
      email: "",
      date: "",
      time: "",
      guests: ""
    });

    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.date).toBeTruthy();
    expect(errors.time).toBeTruthy();
    expect(errors.guests).toBeTruthy();
  });

  test("Accepts valid booking information", () => {
    const errors = validateBooking({
      name: "Alex Smith",
      email: "alex@example.com",
      date: "2099-05-20",
      time: "18:00",
      guests: "2"
    });

    expect(Object.keys(errors)).toHaveLength(0);
  });

  test("Rejects an invalid email address", () => {
    const errors = validateBooking({
      name: "Alex Smith",
      email: "invalid-email",
      date: "2099-05-20",
      time: "18:00",
      guests: "2"
    });

    expect(errors.email).toBeTruthy();
  });

  test("Rejects more than ten guests", () => {
    const errors = validateBooking({
      name: "Alex Smith",
      email: "alex@example.com",
      date: "2099-05-20",
      time: "18:00",
      guests: "11"
    });

    expect(errors.guests).toBeTruthy();
  });
});
