import React, { useState } from 'react';
import '../styles/Menu.css';

const Menu = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const coffees = [
    {
      id: 1,
      name: "Espresso",
      description: "Rich and bold single shot of coffee",
      price: 180,
      image: "☕",
      category: "Hot"
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso with steamed milk and foam",
      price: 220,
      image: "🥛",
      category: "Hot"
    },
    {
      id: 3,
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
      id: 5,
      name: "Iced Coffee",
      description: "Cold brew coffee served over ice",
      price: 230,
      image: "🧊",
      category: "Cold"
    },
    {
      id: 6,
      name: "Mango Lassi",
      description: "Sweet yogurt drink with mango pulp",
      price: 180,
      image: "🥭",
      category: "Cold"
    },
    {
      id: 7,
      name: "Chocolate Mocha",
      description: "Espresso with chocolate and steamed milk",
      price: 280,
      image: "🍫",
      category: "Hot"
    },
    {
      id: 8,
      name: "Cardamom Tea",
      description: "Aromatic tea infused with cardamom",
      price: 160,
      image: "🌱",
      category: "Hot"
    },
    {
      id: 9,
      name: "Rose Milk",
      description: "Chilled milk flavored with rose syrup",
      price: 190,
      image: "🌹",
      category: "Cold"
    },
    {
      id: 10,
      name: "Kulfi Coffee",
      description: "Coffee with Indian ice cream",
      price: 300,
      image: "🍨",
      category: "Dessert"
    },
    {
      id: 11,
      name: "Ginger Tea",
      description: "Spicy tea with fresh ginger",
      price: 140,
      image: "🌶️",
      category: "Hot"
    },
    {
      id: 12,
      name: "Coconut Coffee",
      description: "Coffee with coconut milk",
      price: 250,
      image: "🥥",
      category: "Hot"
    }
  ];

  const categories = ['All', 'Hot', 'Cold', 'Dessert'];
  
  const filteredCoffees = activeCategory === 'All' 
    ? coffees 
    : coffees.filter(coffee => coffee.category === activeCategory);

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>Our Menu</h1>
        <p>Discover our selection of premium beverages</p>
      </div>
      
      <div className="category-filter">
        {categories.map(category => (
          <button 
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="menu-grid">
        {filteredCoffees.map(coffee => (
          <div key={coffee.id} className="menu-card">
            <div className="menu-image">
              <span className="emoji">{coffee.image}</span>
              <div className="category-tag">{coffee.category}</div>
            </div>
            <div className="menu-info">
              <h3>{coffee.name}</h3>
              <p className="description">{coffee.description}</p>
              <div className="menu-meta">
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
    </div>
  );
};

export default Menu;