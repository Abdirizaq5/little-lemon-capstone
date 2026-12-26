
export function initializeTimes() {
  return [
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00"
  ];
}

export function updateTimes(date) {
  // A real reservation backend should provide
  // date-specific availability.
  if (!date) {
    return initializeTimes();
  }

  return initializeTimes();
}

export function validateBooking(data) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = "Please enter your full name.";
  }

  if (!data.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.date) {
    errors.date = "Please select a reservation date.";
  } else {
    const selectedDate = new Date(
      `${data.date}T00:00:00`
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      errors.date = "Please select today or a future date.";
    }
  }

  if (!data.time) {
    errors.time = "Please select a reservation time.";
  }

  if (!data.guests || Number(data.guests) < 1 ||
      Number(data.guests) > 10) {
    errors.guests = "Choose between 1 and 10 guests.";
  }

  return errors;
}
