import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Chai Brew</h3>
          <p>We serve the finest coffee and tea beverages with authentic Indian flavors, bringing the rich tradition of Indian chai culture to every cup.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><span>📱</span></a>
            <a href="#" aria-label="Instagram"><span>📷</span></a>
            <a href="#" aria-label="Twitter"><span>🐦</span></a>
          </div>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul>
            <li>📍 123 Coffee Lane, Bangalore</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@chaibrew.com</li>
            <li>🕒 Open daily: 8AM - 10PM</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Subscribe to get updates on new beverages and special offers.</p>
          <form>
            <input type="email" placeholder="Your email" style={{padding: '8px', width: '100%', marginBottom: '10px', borderRadius: '4px', border: '1px solid #a1887f'}} />
            <button type="submit" style={{backgroundColor: '#a1887f', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer'}}>Subscribe</button>
          </form>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; {new Date().getFullYear()} Chai Brew. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;