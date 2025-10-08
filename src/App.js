import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import CoffeeMenu from './components/CoffeeMenu';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (coffee) => {
    const existingItem = cartItems.find(item => item.id === coffee.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === coffee.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...coffee, quantity: 1 }]);
    }
  };

  const removeFromCart = (coffeeId) => {
    setCartItems(cartItems.filter(item => item.id !== coffeeId));
  };

  const updateQuantity = (coffeeId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(coffeeId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === coffeeId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <Router>
      <div className="App">
        <Header 
          cartItemCount={getTotalItems()}
          onCartClick={() => setShowCart(!showCart)}
        />
        <main className="main-content">
          {showCart && (
            <Cart
              items={cartItems}
              onRemoveItem={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onClose={() => setShowCart(false)}
            />
          )}
          <Routes>
            <Route path="/" element={<Home onAddToCart={addToCart} />} />
            <Route path="/menu" element={<Menu onAddToCart={addToCart} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;