import React from 'react';
import './CoffeeCard.css';

const CoffeeCard = ({ coffee, onAddToCart }) => {
  return (
    <div className="coffee-card">
      <div className="coffee-image">
        <span className="emoji">{coffee.image}</span>
      </div>
      <div className="coffee-info">
        <h3>{coffee.name}</h3>
        <p className="description">{coffee.description}</p>
        <div className="coffee-meta">
          <span className="category">{coffee.category}</span>
          <span className="price">₹{coffee.price}</span>
        </div>
        <button 
          className="add-to-cart-btn"
          onClick={() => onAddToCart(coffee)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CoffeeCard;