
import React from "react";

function ConfirmedBooking({ booking, onNewBooking }) {
  return (
    <section className="confirmation" aria-live="polite">
      <div className="confirmation-icon" aria-hidden="true">
        ✓
      </div>

      <h1>Booking Confirmed!</h1>

      <p>
        Thank you, {booking.name}! Your table at
        Little Lemon has been reserved.
      </p>

      <div className="confirmation-details">
        <h2>Reservation Details</h2>

        <p><strong>Name:</strong> {booking.name}</p>
        <p><strong>Email:</strong> {booking.email}</p>
        <p><strong>Date:</strong> {booking.date}</p>
        <p><strong>Time:</strong> {booking.time}</p>
        <p><strong>Guests:</strong> {booking.guests}</p>
        <p><strong>Occasion:</strong> {booking.occasion}</p>
      </div>

      <button
        type="button"
        onClick={onNewBooking}
        className="primary-button"
      >
        Make Another Reservation
      </button>
    </section>
  );
}

export default ConfirmedBooking;
