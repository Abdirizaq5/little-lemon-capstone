
import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";

function App() {
  const [booking, setBooking] = useState(null);

  function submitBooking(formData) {
    setBooking(formData);
    window.scrollTo(0, 0);
  }

  function makeAnotherBooking() {
    setBooking(null);
  }

  return (
    <div className="App">
      <Header />

      <main>
        {booking ? (
          <ConfirmedBooking
            booking={booking}
            onNewBooking={makeAnotherBooking}
          />
        ) : (
          <>
            <HomePage />

            <section
              id="booking"
              className="booking-section"
              aria-labelledby="booking-heading"
            >
              <BookingForm
                onSubmitBooking={submitBooking}
              />
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;

