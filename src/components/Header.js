import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">
            <h1>☕ Chai Brew</h1>
            <p>Authentic Indian Coffee & Chai Experience</p>
          </Link>
        </div>
        <nav className="nav">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <button className="cart-button" onClick={onCartClick}>
          🛒 Cart ({cartItemCount})
        </button>
      </div>
    </header>
  );
};

export default Header;