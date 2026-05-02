import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ThankYou = () => {
  return (
    <div className="thank-you-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div className="container">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ fontSize: '5rem', color: 'var(--color-sky)', marginBottom: '20px' }}>✓</div>
          <h1>Thank You!</h1>
          <p style={{ margin: '20px 0 40px', fontSize: '1.2rem' }}>Your message has been received. Our team will get back to you shortly.</p>
          <Link to="/" className="btn-primary">Back to Home</Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ThankYou;
