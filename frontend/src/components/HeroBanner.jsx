import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './HeroBanner.css';

const HeroBanner = ({ slides = [], autoPlay = true }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const defaultSlides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1495553900890-0d5baa4f3376?w=1200&h=600&fit=crop',
      title: 'Summer Collection 2024',
      subtitle: 'Discover the latest fashion trends',
      cta: 'Shop Now',
      link: '/products?collection=seasonal'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&h=600&fit=crop',
      title: 'Premium Luxury',
      subtitle: 'Elevate your style',
      cta: 'Explore',
      link: '/products?collection=premium'
    }
  ];

  const displaySlides = slides.length > 0 ? slides : defaultSlides;

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % displaySlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [displaySlides.length, autoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % displaySlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + displaySlides.length) % displaySlides.length);
  };

  if (displaySlides.length === 0) return null;

  return (
    <div className="hero-banner">
      <div className="slides-container">
        {displaySlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {/* Overlay */}
            <div className="slide-overlay"></div>

            {/* Content */}
            <div className="slide-content">
              <div className="content-wrapper">
                {slide.subtitle && (
                  <p className="slide-subtitle animate-slideInUp">{slide.subtitle}</p>
                )}
                <h1 className="slide-title animate-slideInUp">{slide.title}</h1>
                {slide.description && (
                  <p className="slide-description animate-slideInUp">
                    {slide.description}
                  </p>
                )}
                {slide.cta && slide.link && (
                  <Link to={slide.link} className="slide-cta btn btn-primary animate-slideInUp">
                    {slide.cta}
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <button
        className="slide-control prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <FiChevronLeft size={24} />
      </button>
      <button
        className="slide-control next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <FiChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="slide-indicators">
        {displaySlides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
