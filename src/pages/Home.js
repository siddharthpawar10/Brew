import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = ({ onAddToCart }) => {
  const featuredCoffees = [
    {
      id: 1,
      name: "Masala Chai",
      description: "Traditional Indian spiced tea with milk",
      price: 150,
      image: "🍵",
      category: "Hot"
    },
    {
      id: 4,
      name: "Filter Coffee",
      description: "South Indian style strong coffee with milk",
      price: 200,
      image: "☕",
      category: "Hot"
    },
    {
      id: 10,
      name: "Kulfi Coffee",
      description: "Coffee with Indian ice cream",
      price: 300,
      image: "🍨",
      category: "Dessert"
    }
  ];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Experience Authentic Indian Coffee</h1>
          <p>Handcrafted beverages with premium ingredients</p>
          <Link to="/menu" className="cta-button">Explore Our Menu</Link>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2>Why Choose Chai Brew?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <span>🌿</span>
              </div>
              <h3>Premium Ingredients</h3>
              <p>We source the finest coffee beans and tea leaves from sustainable farms across India.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span>👨‍🍳</span>
              </div>
              <h3>Expert Baristas</h3>
              <p>Our skilled baristas craft each beverage with precision and care.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <span>🏆</span>
              </div>
              <h3>Award Winning</h3>
              <p>Recognized for our authentic flavors and exceptional service.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <h2>Featured Beverages</h2>
          <div className="featured-grid">
            {featuredCoffees.map(coffee => (
              <div key={coffee.id} className="featured-card">
                <div className="featured-image">
                  <span className="emoji">{coffee.image}</span>
                </div>
                <div className="featured-info">
                  <h3>{coffee.name}</h3>
                  <p>{coffee.description}</p>
                  <div className="featured-meta">
                    <span className="price">₹{coffee.price}</span>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => onAddToCart(coffee)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/menu" className="view-all-link">View All Beverages</Link>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The best masala chai I've ever had outside of my grandmother's kitchen. Authentic flavors that bring back memories."</p>
              </div>
              <div className="testimonial-author">
                <h4>Priya Sharma</h4>
                <p>Regular Customer</p>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Their filter coffee is exceptional. Perfect strength and aroma that keeps me coming back every morning."</p>
              </div>
              <div className="testimonial-author">
                <h4>Rahul Mehta</h4>
                <p>Coffee Enthusiast</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;