import React, { useState } from 'react';
import { FiFacebook, FiInstagram, FiTwitter, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // TODO: Add newsletter subscription API call
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h3>Subscribe to Our Newsletter</h3>
            <p>Get exclusive offers, new collections, and fashion tips delivered to your inbox</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Subscribe
              </button>
            </form>
            {subscribed && <p className="success-message">Thank you for subscribing!</p>}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Info */}
            <div className="footer-column">
              <h4>RAYAARI COLLECTIONS</h4>
              <p>Premium fashion for the modern woman. Curated collections of luxury clothing and accessories.</p>
              <div className="social-links">
                <a href="#facebook" aria-label="Facebook">
                  <FiFacebook />
                </a>
                <a href="#instagram" aria-label="Instagram">
                  <FiInstagram />
                </a>
                <a href="#twitter" aria-label="Twitter">
                  <FiTwitter />
                </a>
                <a href="#email" aria-label="Email">
                  <FiMail />
                </a>
              </div>
            </div>

            {/* Shop */}
            <div className="footer-column">
              <h5>SHOP</h5>
              <ul>
                <li><a href="/products">All Products</a></li>
                <li><a href="/products?collection=new">New Arrivals</a></li>
                <li><a href="/products?collection=bestsellers">Best Sellers</a></li>
                <li><a href="/products?collection=sale">Sale</a></li>
                <li><a href="/products">Collections</a></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div className="footer-column">
              <h5>CUSTOMER SERVICE</h5>
              <ul>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#shipping">Shipping Info</a></li>
                <li><a href="#returns">Returns & Exchanges</a></li>
                <li><a href="#faq">FAQs</a></li>
                <li><a href="#track">Track Order</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="footer-column">
              <h5>COMPANY</h5>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#sustainability">Sustainability</a></li>
                <li><a href="#press">Press</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div className="footer-column">
              <h5>LEGAL</h5>
              <ul>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms & Conditions</a></li>
                <li><a href="#shipping-policy">Shipping Policy</a></li>
                <li><a href="#return-policy">Return Policy</a></li>
                <li><a href="#cookies">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; 2024 Rayaari Collections. All rights reserved.</p>
            <div className="payment-methods">
              <span>Secure Payments:</span>
              <img src="/images/payments/visa.png" alt="Visa" />
              <img src="/images/payments/mastercard.png" alt="Mastercard" />
              <img src="/images/payments/amex.png" alt="American Express" />
              <img src="/images/payments/razorpay.png" alt="Razorpay" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
