import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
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
      staggerChildren: 0.1
    }
  }
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <motion.div 
          className="footer-banner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src="/hero-bg.png" alt="Banner" className="banner-bg" />
          <div className="banner-content">
            <span className="badge-light">Join Now</span>
            <h2>Get the Latest Updates and occationaly Special Offers</h2>
            <div className="banner-cta">
              <button className="btn-secondary" onClick={() => window.open('https://www.facebook.com/DSltech001', '_blank')}>Join our Facebook Page</button>
            </div>
          </div>
        </motion.div>
        
        <div className="footer-main">
          <motion.div 
            className="footer-brand"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="logo">DSL<span>Technology</span></div>
            <p>Your journey toward better security and tech starts here. Join our community of 1500+ satisfied clients.</p>
            <button className="btn-primary footer-btn">Our Community</button>
          </motion.div>
          
          <motion.div 
            className="footer-links-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div className="links-column" variants={fadeIn}>
              <h4>Follow Us</h4>
              <ul>
                <li><a href="https://www.instagram.com/DSlTechnology/" target='_blank'>Instagram</a></li>
                <li><a href="https://www.facebook.com/DSlTechnology/" target='_blank'>Facebook</a></li>
                <li><a href="https://www.linkedin.com/in/laltu-roy-37550a121/" target='_blank'>LinkedIn</a></li>
              </ul>
            </motion.div>
            <motion.div className="links-column" variants={fadeIn}>
              <h4>About</h4>
              <ul>
                <li><Link to="/about">Our Story</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/plans">Plans</Link></li>
              </ul>
            </motion.div>
            <motion.div className="links-column" variants={fadeIn}>
              <h4>Contact</h4>
              <ul>
                <li><a href={`mailto:${import.meta.env.VITE_EMAIL_ID}`}>{import.meta.env.VITE_EMAIL_ID}</a></li>
                <li>PhoolBagan, Kolkata - 700057</li>
                <li><a href={`tel:+91${import.meta.env.VITE_PHONE_NO}`}>+91 {import.meta.env.VITE_PHONE_NO}</a></li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
        
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p>© 2016-{new Date().getFullYear()} DSL Technology. All Rights Reserved.</p>
          <p>Made with &hearts; by <a href="http://sridiptah99.netlify.app" target="_blank" rel="noopener noreferrer">Sridip Tah</a></p>
          <div className="bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span style={{ padding: '0 8px' }}>&middot;</span>
            <Link to="/terms-conditions">Terms & Conditions</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
