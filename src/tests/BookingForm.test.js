
import React from "react";
import {
  render,
  screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import BookingForm from "../components/BookingForm";

describe("BookingForm component", () => {
  test("Displays all important form fields", () => {
    render(<BookingForm onSubmitBooking={jest.fn()} />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
  });

  test("Displays validation errors for empty fields", async () => {
    const user = userEvent.setup();

    render(<BookingForm onSubmitBooking={jest.fn()} />);

    await user.click(
      screen.getByRole("button", {
        name: /confirm reservation/i
      })
    );

    expect(
      screen.getByText("Please enter your full name.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Please enter your email address.")
    ).toBeInTheDocument();
  });

  test("Submits valid booking information", async () => {
    const user = userEvent.setup();
    const mockSubmit = jest.fn();

    render(<BookingForm onSubmitBooking={mockSubmit} />);

    await user.type(
      screen.getByLabelText(/full name/i),
      "Alex Smith"
    );

    await user.type(
      screen.getByLabelText(/email address/i),
      "alex@example.com"
    );

    await user.type(
      screen.getByLabelText(/choose date/i),
      "2099-05-20"
    );

    await user.click(
      screen.getByRole("button", {
        name: /confirm reservation/i
      })
    );

    expect(mockSubmit).toHaveBeenCalledTimes(1);

    expect(mockSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Alex Smith",
        email: "alex@example.com",
        date: "2099-05-20",
        guests: "2"
      })
    );
  });
});
