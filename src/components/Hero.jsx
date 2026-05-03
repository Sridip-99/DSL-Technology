import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/hero-bg.png',
      title: 'Secure Your Future.',
      subtitle: 'Smart Solutions, Today.',
      desc: 'Leading CCTV installation and electronics gadget repair services for industrial and residential needs.'
    },
    {
      image: '/service1.png',
      title: 'Precision Tech Support.',
      subtitle: 'Reliable Repair Services.',
      desc: 'Expert care for your essential gadgets and specialized industrial electronics.'
    },
    {
      image: '/hero3.png',
      title: 'Advanced Surveillance.',
      subtitle: 'Protect What Matters.',
      desc: 'High-definition monitoring solutions designed for 24/7 industrial and home security.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-wrapper">
          {/* Top Left Badge */}
          <a href='#services' className="services-badge">
            <div className="badge-content">
              <span>Our<br />Services</span>
              <div className="arrow-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </div>
            </div>
          </a>

          <div className="hero-slider">
            {slides.map((slide, index) => (
              <div 
                key={index} 
                className={`slide ${index === currentSlide ? 'active' : ''}`}
              >
                <div 
                  className="slide-bg"
                  style={{ backgroundImage: `url(${slide.image})` }}
                ></div>
                <div className="slide-overlay">
                  <div className="slide-content">
                    <h1 className="animate-text">
                      {slide.title} <br />
                      <span>{slide.subtitle}</span>
                    </h1>
                    <p className="animate-text delay-1">{slide.desc}</p>
                    <a className="btn-contact animate-text delay-2" href="#contact">
                      Contact Us
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Right Switch Controller */}
          <div className="slider-controls">
            <div className="slider-indicators">
              {slides.map((_, i) => (
                <div 
                  key={i} 
                  className={`indicator ${i === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(i)}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SVG Clip Path Definitions for Multiple Screen Sizes */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {/* Desktop Clip Path (1440px+) */}
          <clipPath id="heroClipDesktop" clipPathUnits="objectBoundingBox">
            <path d="
              M 0.012,0.185 L 0.17,0.185 Q 0.2,0.185 0.2,0.14 L 0.2,0.03 Q 0.2,0.01 0.212,0
              L 0.94,0 Q 0.988,0 1,0.094 L 1,0.84 Q 1,0.88 0.98,0.88 L 0.92,0.88
              Q 0.9,0.88 0.9,0.92 L 0.9,0.96 Q 0.9,0.99 0.885,1 L 0.06,1
              Q 0.005,1 0,0.9 L 0,0.22 Q 0,0.185 0.012,0.185 Z" />
          </clipPath>

          {/* Tablet Clip Path (around 768px) */}
          <clipPath id="heroClipTablet" clipPathUnits="objectBoundingBox">
            <path d="
              M 0.015,0.15 L 0.16,0.15 Q 0.197,0.15 0.197,0.1 L 0.197,0.032 Q 0.201,0 0.23,0
              L 0.94,0 Q 0.998,0 1,0.08 L 1,0.85 Q 1,0.88 0.97,0.88 L 0.88,0.88
              Q 0.86,0.88 0.86,0.92 L 0.86,0.97 Q 0.86,1 0.84,1 L 0.05,1
              Q 0.0088,1 0,0.93 L 0,0.18 Q 0,0.15 0.015,0.15 Z" />
          </clipPath>

          {/* Mobile Clip Path (around 480px) */}
          <clipPath id="heroClipMobile" clipPathUnits="objectBoundingBox">
            <path d="
              M 0.06,0.18 L 0.32,0.18 Q 0.39,0.18 0.39,0.1 L 0.39,0.05 Q 0.39,0 0.46,0
              L 0.9,0 Q 0.995,0 1,0.1 L 1,0.85 Q 1,0.9 0.95,0.9 L 0.82,0.9
              Q 0.78,0.9 0.78,0.94 L 0.78,0.98 Q 0.78,1 0.76,1 L 0.06,1
              Q 0.01,1 0,0.95 L 0,0.25 Q 0,0.18 0.06,0.18 Z" />
          </clipPath>
        </defs>
      </svg>
    </section>
  );
};

export default Hero;
