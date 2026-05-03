import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Contact.css';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically handle the form data (e.g., send it to an API)
    // For now, we'll just redirect to the thank you page as requested.
    navigate('/thank-you');
  };


  // if screen width is less than 768px then val:y else x (for animation)
  const val = window.innerWidth < 768 ? 'y' : 'x';

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          {/* Left Side: Text & Info */}
          <motion.div 
            className="contact-info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.h2 className="contact-title" variants={fadeIn}>
              READY TO <br />
              <span className="text-sky">SECURE YOUR</span> <br />
              PREMISES?
            </motion.h2>
            <motion.p className="contact-subtitle" variants={fadeIn}>
              WE WOULD LOVE TO COLLABORATE. <br />
              DROP US A LINE!
            </motion.p>

            <motion.div className="info-items" variants={staggerContainer}>
              <motion.a href={`mailto:${import.meta.env.VITE_EMAIL_ID}`} className="info-item" variants={fadeIn}>
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="info-text">
                  <h4>Email</h4>
                  <p>{import.meta.env.VITE_EMAIL_ID}</p>
                </div>
              </motion.a>

              <motion.a href='https://dsl-tech.netlify.app' className="info-item" variants={fadeIn}>
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                </div>
                <div className="info-text">
                  <h4>Website</h4>
                  <p>dsl-tech.netlify.app</p>
                </div>
              </motion.a>

              <motion.a href={`tel:+91${import.meta.env.VITE_PHONE_NO}`} className="info-item" variants={fadeIn}>
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 18.92z"></path>
                  </svg>
                </div>
                <div className="info-text">
                  <h4>Phone</h4>
                  <p>+91 {import.meta.env.VITE_PHONE_NO}</p>
                </div>
              </motion.a>

              <motion.a href='https://maps.app.goo.gl/vnMp8YAo3LYznGmQ7' target='_blank' rel='noopener noreferrer' className="info-item" variants={fadeIn}>
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="info-text">
                  <h4>Location</h4>
                  <p>PhoolBagan, Kolkata - 700057</p>
                </div>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side: Form Card */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, val: 30 }}
            whileInView={{ opacity: 1, val: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3>Get in touch.</h3>
            <form className="enquiry-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor='name'>Your Name</label>
                <input id='name' type="text" placeholder="Enter Your Name" autoComplete="name" required />
              </div>

              <div className="form-group">
                <label htmlFor='email'>Email Address</label>
                <input id='email' type="email" placeholder="Enter Your Email" autoComplete="email" required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor='phone'>Phone Number</label>
                  <input id='phone' maxLength="10" type="tel" placeholder="00000 00000" autoComplete="tel" required />
                </div>
                <div className="form-group">
                  <label htmlFor='location'>Location</label>
                  <input id='location' type="text" placeholder="Your Location" autoComplete="address-line1" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor='message'>Message</label>
                <textarea id='message' rows="4" placeholder="Enter Your Message" autoComplete="off" required></textarea>
              </div>

              <button type="submit" className="btn-submit">Submit</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
