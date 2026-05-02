import React, { useState, useEffect, useCallback } from 'react';
import './Testimonials.css';

const testimonialsData = [
  {
    quote: "As a warehouse manager, I was worried about security gaps. DSL Technology transformed our surveillance system into a state-of-the-art network. Now I can sleep soundly knowing our assets are safe.",
    author: "Marcus Chen",
    role: "Logistics Director, Global Freight",
    rating: "4.9",
    image: "/testimonial-user.png"
  },
  {
    quote: "I needed a security system that was easy to use but robust. DSL Technology exceeded my expectations with their clear communication and professional installation. Truly a top-tier service.",
    author: "Sarah Jenkins",
    role: "Property Owner",
    rating: "5.0",
    image: "/service1.png"
  },
  {
    quote: "Our server room needed specialized cooling and wiring. The team at DSL not only fixed our immediate issues but optimized our entire infrastructure for future growth. Highly recommended!",
    author: "David Rodriguez",
    role: "CEO, TechNode Systems",
    rating: "4.8",
    image: "/hero3.png"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  const { quote, author, role, rating, image } = testimonialsData[currentIndex];

  return (
    <section className="testimonials" id='testimonials'>
      <div className="container">
        <div className="testimonial-layout">
          <div className="testimonial-content-container">
            <div key={`content-${currentIndex}`} className="testimonial-content slide-up-fade">
              <span className="badge">Testimonials</span>
              <blockquote className="quote">
                "{quote}"
              </blockquote>
              <div className="rating">
                <div className="stars">
                  ⭐⭐⭐⭐⭐
                </div>
                <span>{rating}</span>
              </div>
              <div className="author">
                <h4>{author}</h4>
                <p>{role}</p>
              </div>
            </div>
            <div className="nav-buttons">
              <button className="nav-btn" onClick={prevTestimonial}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
              </button>
              <button className="nav-btn active" onClick={nextTestimonial}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
          
          <div className="testimonial-image-container">
            <div className="testimonial-image-wrapper">
              <div 
                key={`bg-${currentIndex}`}
                className="testimonial-bg"
                style={{ backgroundImage: `url(${image})` }}
              ></div>
            </div>
            <div className="float-icon">
              <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 50.599 50.599" xmlSpace="preserve" fill="#0D1A2D" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M38.529,26.286c3.226,0,6.259-1.259,8.542-3.542c3.551-3.55,4.531-9.013,2.437-13.596c-0.3-0.648-0.898-1.112-1.615-1.243 c-0.125-0.021-0.25-0.031-0.375-0.031c-0.584,0-1.134,0.227-1.55,0.641l-3.553,3.556l-1.658-0.128l-0.128-1.658l3.551-3.554 c0.509-0.503,0.736-1.229,0.609-1.941c-0.128-0.706-0.594-1.305-1.245-1.602c-1.572-0.719-3.316-1.098-5.047-1.098 c-3.226,0-6.26,1.256-8.544,3.537c-3.181,3.183-4.322,7.743-3.038,12.008l-1.594,1.594L8.815,2.725 c-0.706-0.706-1.955-0.706-2.661,0L0.551,8.329c-0.734,0.735-0.734,1.926,0,2.661l16.504,16.505L5.7,38.848 c-1.944,1.946-1.959,5.093-0.036,7.021l1.165,1.166c0.926,0.926,2.162,1.436,3.478,1.436c1.335,0,2.593-0.521,3.542-1.469 l14.591-14.592l16.803,15.547c0.368,0.367,0.849,0.552,1.331,0.552c0.481,0,0.963-0.185,1.331-0.552 c0.734-0.734,0.734-1.926,0-2.66L31.101,29.747l3.965-3.965C36.187,26.116,37.348,26.286,38.529,26.286z M4.543,9.659l2.942-2.942 l15.174,15.175l-2.942,2.942L4.543,9.659z M32.957,21.697L21.106,33.548h-0.01L10.745,43.898 c-0.123,0.121-0.276,0.187-0.444,0.187c-0.146,0-0.275-0.053-0.373-0.148l-1.165-1.165c-0.215-0.216-0.195-0.582,0.04-0.819 l10.118-10.117l0.231-0.237L31.008,19.74c0.64-0.647,0.816-1.601,0.449-2.429c-1.301-2.946-0.675-6.316,1.595-8.584 c1.394-1.395,3.229-2.188,5.191-2.251l-1.421,1.421c-0.456,0.454-0.688,1.08-0.64,1.722l0.35,4.533 c0.084,1.081,0.93,1.93,2.017,2.017l4.515,0.347c0.062,0.006,0.124,0.009,0.187,0.009c0.575,0,1.14-0.234,1.551-0.644l1.418-1.419 c-0.065,1.938-0.855,3.798-2.244,5.186c-1.454,1.456-3.39,2.257-5.446,2.257c-1.091-0.001-2.146-0.224-3.133-0.66 c-0.282-0.124-0.581-0.188-0.89-0.188C33.92,21.055,33.369,21.284,32.957,21.697z"></path> </g> </g> </g></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
