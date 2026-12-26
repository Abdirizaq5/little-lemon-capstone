
import React from "react";

const dishes = [
  {
    name: "Greek Salad",
    price: "$12.99",
    description:
      "Fresh tomatoes, cucumber, olives and feta cheese.",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600"
  },
  {
    name: "Bruschetta",
    price: "$8.99",
    description:
      "Grilled bread topped with fresh tomatoes and basil.",
    image:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600"
  },
  {
    name: "Lemon Dessert",
    price: "$6.99",
    description:
      "A delicious homemade lemon dessert.",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600"
  }
];

function HomePage() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>

          <p>
            Experience delicious Mediterranean food,
            prepared with fresh ingredients and love.
          </p>

          <a href="#booking" className="primary-button">
            Reserve a Table
          </a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=700"
          alt="Mediterranean dishes served at a restaurant"
          className="hero-image"
        />
      </section>

      <section id="about" className="about-section">
        <h2>About Little Lemon</h2>

        <p>
          Little Lemon is a family-owned Mediterranean
          restaurant focused on traditional recipes,
          fresh ingredients and memorable dining
          experiences.
        </p>
      </section>

      <section id="menu" className="menu-section">
        <h2>Our Specials</h2>

        <div className="menu-grid">
          {dishes.map((dish) => (
            <article className="menu-card" key={dish.name}>
              <img src={dish.image} alt={dish.name} />

              <div className="menu-card-content">
                <h3>{dish.name}</h3>
                <span>{dish.price}</span>
                <p>{dish.description}</p>
                <a href="#booking">Order a Table</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
