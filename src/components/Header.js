
import React from "react";

function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo" aria-label="Little Lemon home">
        🍋 Little Lemon
      </a>

      <nav aria-label="Main navigation">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#booking">Reservations</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
