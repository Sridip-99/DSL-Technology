import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { q: "What's the lead time for CCTV installation?", a: "Typically, we complete installations within 2-3 business days after the initial site survey and equipment procurement." },
    { q: "Do you offer warranty on gadget repairs?", a: "Yes, all repairs come with a standard 90-day warranty on parts and labor. We only use high-quality, genuine replacement components." },
    { q: "Is home security assessment free?", a: "We provide a complimentary initial consultation for all residential projects. Our experts will identify vulnerabilities and suggest the best solutions." },
    { q: "What brands of cameras do you support?", a: "We work with all major industrial brands including Hikvision, Dahua, Bosch, and Honeywell to ensure maximum reliability and integration." }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="faq-image">
            <img src="/service1.png" alt="FAQ" />
          </div>
          
          <div className="faq-content">
            <span className="badge">FAQ</span>
            <h2>We've gathered the most frequently asked questions in one place.</h2>
            
            <div className="accordion">
              {faqs.map((faq, i) => (
                <div key={i} className={`accordion-item ${activeIndex === i ? 'active' : ''}`}>
                  <div className="accordion-header" onClick={() => toggleFAQ(i)}>
                    <h4>{faq.q}</h4>
                    <span className="icon">
                      {activeIndex === i ? '−' : '+'}
                    </span>
                  </div>
                  <div className="accordion-content">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="faq-footer">
              <p>Still have questions?</p>
              <button className="btn-primary" onClick={() => window.location.href = `https://wa.me/+91${import.meta.env.VITE_WHATSAPP_NO}`}>Contact Support</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
