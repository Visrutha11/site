import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');

  const handleAddToCart = () => {
    if (product.hasSize && !selectedSize) {
      alert('Please select a size');
      return;
    }
    onAddToCart?.({
      ...product,
      selectedSize: selectedSize || null
    });
  };

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card animate-fadeIn">
      {/* Product Image */}
      <div 
        className="product-image-container"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="product-image"
          />
          {isHovering && product.hoverImage && (
            <img 
              src={product.hoverImage} 
              alt={product.name}
              className="product-image-hover"
            />
          )}
        </Link>

        {/* Sale Badge */}
        {discountPercentage > 0 && (
          <div className="sale-badge">
            -{discountPercentage}%
          </div>
        )}

        {/* Action Buttons */}
        {isHovering && (
          <div className="product-actions">
            <Link to={`/product/${product.id}`} className="action-btn view-btn" title="View">
              <FiEye size={18} />
            </Link>
            <button 
              className="action-btn wishlist-btn"
              onClick={() => onAddToWishlist?.(product)}
              title="Add to Wishlist"
            >
              <FiHeart size={18} />
            </button>
            <button 
              className="action-btn cart-btn"
              onClick={handleAddToCart}
              title="Add to Cart"
            >
              <FiShoppingCart size={18} />
            </button>
          </div>
        )}

        {/* Stock Status */}
        {product.stock === 0 && (
          <div className="out-of-stock-overlay">
            <span>Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        {/* Brand */}
        <p className="product-brand">{product.brand || 'RAYAARI'}</p>

        {/* Name */}
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        {/* Rating */}
        {product.rating && (
          <div className="product-rating">
            <span className="stars">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="review-count">({product.reviewCount || 0})</span>
          </div>
        )}

        {/* Description */}
        {product.description && (
          <p className="product-description">{product.description}</p>
        )}

        {/* Size Selection */}
        {product.hasSize && isHovering && (
          <div className="size-selection">
            <label>Size:</label>
            <div className="size-options">
              {product.sizes?.map((size) => (
                <button
                  key={size}
                  className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price */}
        <div className="product-price">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="product-colors">
            {product.colors.map((color) => (
              <div
                key={color}
                className="color-dot"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick Add Button (Mobile) */}
      {!isHovering && product.stock > 0 && (
        <button className="quick-add-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;
