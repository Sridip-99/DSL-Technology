import React from 'react';
import { motion } from 'framer-motion';
import About from '../components/About';
import './AboutUs.css';


// if screen width is less than 768px then val:y else x (for animation)
const val = window.innerWidth < 768 ? 'y' : 'x';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About DSL Technology
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Providing cutting-edge security solutions since 2016.
          </motion.p>
        </div>
      </div>
      
      <About />
      
      <section className="about-details">
        <div className="container">
          <div className="details-grid">
            <motion.div 
              className="details-content"
              initial={{ opacity: 0, val: -30 }}
              whileInView={{ opacity: 1, val: 0 }}
              viewport={{ once: true }}
            >
              <h2>Our Mission</h2>
              <p>To provide reliable and affordable security solutions to every household and business in Kolkata and beyond. We believe in the power of technology to create a safer environment for everyone.</p>
              
              <h2>Our Vision</h2>
              <p>To become the leading provider of integrated security and electronics repair services, known for our technical excellence and customer-centric approach.</p>
            </motion.div>
            
            <motion.div 
              className="details-stats"
              initial={{ opacity: 0, val: 30 }}
              whileInView={{ opacity: 1, val: 0 }}
              viewport={{ once: true }}
            >
              <div className="stat-card">
                <h3>8+ Years</h3>
                <p>Experience</p>
              </div>
              <div className="stat-card">
                <h3>1500+</h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat-card">
                <h3>5000+</h3>
                <p>Installations</p>
              </div>
              <div className="stat-card">
                <h3>24/7</h3>
                <p>Support</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
