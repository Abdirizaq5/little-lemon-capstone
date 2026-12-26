
import React from "react";

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div>
          <h2>🍋 Little Lemon</h2>
          <p>Mediterranean food made with love.</p>
        </div>

        <div>
          <h3>Contact Us</h3>
          <p>Chicago, Illinois</p>
          <p>Email: hello@littlelemon.example</p>
          <p>Phone: +1 312 555 0100</p>
        </div>

        <div>
          <h3>Opening Hours</h3>
          <p>Monday – Friday: 5 PM – 10 PM</p>
          <p>Saturday – Sunday: 12 PM – 11 PM</p>
        </div>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Little Lemon Restaurant.
        All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
