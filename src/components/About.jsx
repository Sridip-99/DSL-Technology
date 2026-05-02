import React, { useState, useEffect, useRef } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { Link,useLocation } from 'react-router-dom';
import './About.css';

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
      staggerChildren: 0.2
    }
  }
};

const Counter = ({ value, suffix = "", duration = 2 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue.toLocaleString()}{suffix}</span>;
};

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div 
          className="about-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
        >
          <span className="badge">About DSL</span>
          <h2>At DSL, we don't just repair gadgets — we bring them back to life. Since 2016, we've been the trusted partner for tech.</h2>
        </motion.div>
        
        <motion.div 
          className="about-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div className="about-card dark" variants={fadeIn}>
            <div className="icon">
              <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 50.599 50.599" xmlSpace="preserve" fill="#0D1A2D" stroke="#ffffff"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M38.529,26.286c3.226,0,6.259-1.259,8.542-3.542c3.551-3.55,4.531-9.013,2.437-13.596c-0.3-0.648-0.898-1.112-1.615-1.243 c-0.125-0.021-0.25-0.031-0.375-0.031c-0.584,0-1.134,0.227-1.55,0.641l-3.553,3.556l-1.658-0.128l-0.128-1.658l3.551-3.554 c0.509-0.503,0.736-1.229,0.609-1.941c-0.128-0.706-0.594-1.305-1.245-1.602c-1.572-0.719-3.316-1.098-5.047-1.098 c-3.226,0-6.26,1.256-8.544,3.537c-3.181,3.183-4.322,7.743-3.038,12.008l-1.594,1.594L8.815,2.725 c-0.706-0.706-1.955-0.706-2.661,0L0.551,8.329c-0.734,0.735-0.734,1.926,0,2.661l16.504,16.505L5.7,38.848 c-1.944,1.946-1.959,5.093-0.036,7.021l1.165,1.166c0.926,0.926,2.162,1.436,3.478,1.436c1.335,0,2.593-0.521,3.542-1.469 l14.591-14.592l16.803,15.547c0.368,0.367,0.849,0.552,1.331,0.552c0.481,0,0.963-0.185,1.331-0.552 c0.734-0.734,0.734-1.926,0-2.66L31.101,29.747l3.965-3.965C36.187,26.116,37.348,26.286,38.529,26.286z M4.543,9.659l2.942-2.942 l15.174,15.175l-2.942,2.942L4.543,9.659z M32.957,21.697L21.106,33.548h-0.01L10.745,43.898 c-0.123,0.121-0.276,0.187-0.444,0.187c-0.146,0-0.275-0.053-0.373-0.148l-1.165-1.165c-0.215-0.216-0.195-0.582,0.04-0.819 l10.118-10.117l0.231-0.237L31.008,19.74c0.64-0.647,0.816-1.601,0.449-2.429c-1.301-2.946-0.675-6.316,1.595-8.584 c1.394-1.395,3.229-2.188,5.191-2.251l-1.421,1.421c-0.456,0.454-0.688,1.08-0.64,1.722l0.35,4.533 c0.084,1.081,0.93,1.93,2.017,2.017l4.515,0.347c0.062,0.006,0.124,0.009,0.187,0.009c0.575,0,1.14-0.234,1.551-0.644l1.418-1.419 c-0.065,1.938-0.855,3.798-2.244,5.186c-1.454,1.456-3.39,2.257-5.446,2.257c-1.091-0.001-2.146-0.224-3.133-0.66 c-0.282-0.124-0.581-0.188-0.89-0.188C33.92,21.055,33.369,21.284,32.957,21.697z"></path> </g> </g> </g></svg>
            </div>
            <h3>Premium toolsets for precision repairs and installations.</h3>
             {/* only visible if the path = '/' */}
            <div className="card-footer" style={useLocation().pathname === '/about' ? {display: 'none'} : {display: 'block'}}>
              <Link to= '/about'><button className="btn-small">Learn More 
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow-icon">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button></Link>
            </div>
          </motion.div>
          
          <motion.div className="about-card blue" variants={fadeIn}>
            <img src="/hero-bg.png" alt="Process" />
            <div className="card-overlay">
              <span>Smart Installation Process</span>
            </div>
          </motion.div>
          
          <motion.div className="about-card white stats" variants={fadeIn}>
            <h3><Counter value={500} suffix="+" /></h3>
            <p>Projects Finished</p>
            <p className="small">We've helped hundreds of businesses secure their premises and fix their essential gear.</p>
            <div className="progress-bars">
              <div className="progress-item">
                <span>CCTV Installation</span>
                <div className="progress-bar">
                  <motion.div 
                    className="fill" 
                    initial={{ width: 0 }}
                    whileInView={{ width: '95%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                  ></motion.div>
                </div>
              </div>
              <div className="progress-item">
                <span>Gadget Repair</span>
                <div className="progress-bar">
                  <motion.div 
                    className="fill" 
                    initial={{ width: 0 }}
                    whileInView={{ width: '88%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                  ></motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="numbers-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div className="number-item" variants={fadeIn}>
            <h3><Counter value={12000} suffix="+" /></h3>
            <p>Hours of Expertise</p>
          </motion.div>
          <motion.div className="number-item" variants={fadeIn}>
            <h3><Counter value={98} suffix="%" /></h3>
            <p>Customer Satisfaction</p>
          </motion.div>
          <motion.div className="number-item" variants={fadeIn}>
            <h3><Counter value={1500} suffix="+" /></h3>
            <p>Gadgets Repaired</p>
          </motion.div>
          <motion.div className="number-item" variants={fadeIn}>
            <h3><Counter value={150} suffix="+" /></h3>
            <p>Industrial Clients</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
