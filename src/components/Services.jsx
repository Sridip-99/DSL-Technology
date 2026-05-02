import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Services.css';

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

const Services = () => {
  const services = [
    {
      title: "CCTV Installation",
      desc: "High-definition surveillance systems for homes and industrial sites.",
      img: "/service1.png",
      tag: "Security"
    },
    {
      title: "Gadget Repair",
      desc: "Expert repair for all kind of smart devices, laptops, and household electronics.",
      img: "/service2.png",
      tag: "Electronics"
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-layout">
          <motion.div 
            className="services-info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
          >
            <span className="badge">Services</span>
            <h2>Explore our full range of tech solutions. From security to repair — we've got you covered.</h2>
            <Link to='/services'><button className="btn-primary">View All Services</button></Link>
          </motion.div>
          
          <motion.div 
            className="services-cards"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {services.map((s, i) => (
              <motion.div key={i} className="service-card" variants={fadeIn}>
                <img src={s.img} alt={s.title} />
                <div className="service-content">
                  <span className="service-tag">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
