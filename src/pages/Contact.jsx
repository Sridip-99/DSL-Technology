import React from 'react';
import { motion } from 'framer-motion';
import ContactComponent from '../components/Contact'; // Import the component section
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <ContactComponent />
    </div>
  );
};

export default Contact;
