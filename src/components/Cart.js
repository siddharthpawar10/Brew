import React from 'react';
import './Cart.css';

const Cart = ({ items, onRemoveItem, onUpdateQuantity, onClose }) => {
  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="cart-overlay">
      <div className="cart">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="cart-content">
          {items.length === 0 ? (
            <p className="empty-cart">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {items.map(item => (
                  <div key={item.id} className="cart-item">
                    <span className="item-emoji">{item.image}</span>
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>₹{item.price} each</p>
                    </div>
                    <div className="quantity-controls">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className="item-total">
                      ₹{(item.price * item.quantity)}
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-footer">
                <div className="total">
                  <strong>Total: ₹{getTotalPrice()}</strong>
                </div>
                <button className="checkout-btn">Checkout</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;