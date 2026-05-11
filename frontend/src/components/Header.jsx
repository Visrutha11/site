import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiMenu, FiX, FiSearch, FiUser } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (query) {
      navigate(`/products?search=${query}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="header">
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <p>Free shipping on orders over $100 • Luxury fashion starts here</p>
      </div>

      {/* Main Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            {/* Logo */}
            <Link to="/" className="logo">
              <span className="logo-text">RAYAARI</span>
              <span className="logo-subtitle">COLLECTIONS</span>
            </Link>

            {/* Desktop Menu */}
            <ul className="nav-menu desktop-only">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Shop</Link></li>
              <li className="dropdown">
                <span>Collections</span>
                <ul className="dropdown-menu">
                  <li><Link to="/products?collection=new">New Arrivals</Link></li>
                  <li><Link to="/products?collection=seasonal">Seasonal</Link></li>
                  <li><Link to="/products?collection=bestsellers">Best Sellers</Link></li>
                  <li><Link to="/products?collection=sale">Sale</Link></li>
                </ul>
              </li>
              <li><Link to="/products">All Products</Link></li>
              <li><a href="#contact">Contact</a></li>
            </ul>

            {/* Icons */}
            <div className="navbar-icons">
              {/* Search */}
              <div className="search-container">
                <button 
                  className="icon-btn"
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  aria-label="Search"
                >
                  <FiSearch size={20} />
                </button>
                {isSearchOpen && (
                  <form className="search-form" onSubmit={handleSearchSubmit}>
                    <input 
                      type="text" 
                      name="search" 
                      placeholder="Search products..." 
                      autoFocus
                    />
                    <button type="submit" className="search-btn">Search</button>
                  </form>
                )}
              </div>

              {/* Account */}
              <Link to="/login" className="icon-btn" aria-label="Account">
                <FiUser size={20} />
              </Link>

              {/* Wishlist */}
              <Link to="/wishlist" className="icon-btn wishlist-btn" aria-label="Wishlist">
                <FiHeart size={20} />
                <span className="badge">0</span>
              </Link>

              {/* Cart */}
              <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart">
                <FiShoppingCart size={20} />
                <span className="badge">0</span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button 
                className="mobile-menu-toggle mobile-only"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="mobile-menu">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/products" onClick={() => setIsMenuOpen(false)}>Shop</Link>
              <Link to="/products?collection=new" onClick={() => setIsMenuOpen(false)}>New Arrivals</Link>
              <Link to="/products?collection=seasonal" onClick={() => setIsMenuOpen(false)}>Seasonal</Link>
              <Link to="/products?collection=bestsellers" onClick={() => setIsMenuOpen(false)}>Best Sellers</Link>
              <Link to="/products?collection=sale" onClick={() => setIsMenuOpen(false)}>Sale</Link>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
