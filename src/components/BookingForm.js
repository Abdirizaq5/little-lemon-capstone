
import React, { useReducer, useState } from "react";
import {
  initializeTimes,
  updateTimes,
  validateBooking
} from "../utils/bookingUtils";

function BookingForm({ onSubmitBooking }) {
  const [availableTimes, dispatch] = useReducer(
    (_, date) => updateTimes(date),
    undefined,
    initializeTimes
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "17:00",
    guests: "2",
    occasion: "Birthday"
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const today = new Date();
  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setTouched((previous) => ({
      ...previous,
      [name]: true
    }));

    if (name === "date") {
      dispatch(value);
    }

    const nextData = {
      ...formData,
      [name]: value
    };

    setErrors(validateBooking(nextData));
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateBooking(formData);

    setErrors(validationErrors);

    setTouched({
      name: true,
      email: true,
      date: true,
      time: true,
      guests: true
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmitBooking(formData);
  }

  function showError(field) {
    return touched[field] && errors[field]
      ? errors[field]
      : "";
  }

  return (
    <div className="booking-container">
      <h2 id="booking-heading">Reserve Your Table</h2>

      <p className="booking-intro">
        Book your table and enjoy a wonderful
        Mediterranean dining experience.
      </p>

      <form onSubmit={handleSubmit} noValidate>

        <div className="form-group">
          <label htmlFor="name">Full Name *</label>

          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            autoComplete="name"
            aria-invalid={Boolean(showError("name"))}
            aria-describedby="name-error"
          />

          <span id="name-error" className="error-message">
            {showError("name")}
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>

          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            autoComplete="email"
            aria-invalid={Boolean(showError("email"))}
            aria-describedby="email-error"
          />

          <span id="email-error" className="error-message">
            {showError("email")}
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="date">Choose Date *</label>

          <input
            id="date"
            name="date"
            type="date"
            min={minimumDate}
            value={formData.date}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={Boolean(showError("date"))}
            aria-describedby="date-error"
          />

          <span id="date-error" className="error-message">
            {showError("date")}
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="time">Choose Time *</label>

          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          >
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="guests">Number of Guests *</label>

          <input
            id="guests"
            name="guests"
            type="number"
            min="1"
            max="10"
            value={formData.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={Boolean(showError("guests"))}
            aria-describedby="guests-error"
          />

          <span id="guests-error" className="error-message">
            {showError("guests")}
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion</label>

          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Engagement">Engagement</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit" className="submit-button">
          Confirm Reservation
        </button>

      </form>
    </div>
  );
}

export default BookingForm;
