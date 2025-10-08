import React from 'react';
import CoffeeCard from './CoffeeCard';
import './CoffeeMenu.css';

const CoffeeMenu = ({ onAddToCart }) => {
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
    }
  ];

  return (
    <section id="menu" className="coffee-menu">
      <div className="container">
        <h2>Our Menu</h2>
        <div className="coffee-grid">
          {coffees.map(coffee => (
            <CoffeeCard
              key={coffee.id}
              coffee={coffee}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoffeeMenu;