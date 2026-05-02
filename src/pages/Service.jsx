import React from 'react';
import { motion } from 'framer-motion';
import './Service.css';
import sound_box_rental from "../assets/service/sound_box_rental.png"
import household_repairing from "../assets/service/household_repairing.png"
import { Link } from 'react-router-dom';

const Service = () => {
  const detailedServices = [
    {
      title: "CCTV Installation",
      desc: "Advanced surveillance solutions for residential, commercial, and industrial properties. We provide HD cameras, remote monitoring, and professional wiring.",
      icon: "🎥",
      features: ["HD Quality", "Remote Access", "24/7 Support"],
      img: "/service1.png"
    },
    {
      title: "Laptop-Desktop Repairing",
      desc: "Expert repairing services for all brands of laptops and desktops. From chip-level motherboard repairs to software troubleshooting and upgrades.",
      icon: "💻",
      features: ["Quick Turnaround", "Genuine Parts", "Data Recovery"],
      img: "/service2.png"
    },
    {
      title: "Custom Sound & Home Theater",
      desc: "Bespoke sound box manufacturing and high-end home theater setups. We build custom enclosures tailored to your space and acoustic needs.",
      icon: "🔊",
      features: ["Custom Design", "Premium Drivers", "Acoustic Tuning"],
      img: sound_box_rental
    },
    {
      title: "Event Audio Rentals",
      desc: "Professional sound systems available on a rental basis for weddings, parties, and corporate events. High-quality output for any occasion.",
      icon: "🎤",
      features: ["High Output", "Event Setup", "Affordable Rates"],
      img: sound_box_rental
    },
    {
      title: "House Electronic Gadgets Repairing",
      desc: "Repairing and replacing components in household electronic gadgets.",
      icon: "🛠️",
      features: ["Original Spare Parts", "Quick Turnaround", "Affordable Rates"],
      img: household_repairing
    }
  ];

  return (
    <div className="service-page">
      <div className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Professional Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            We offer specialized tech solutions to keep you secure, connected, and entertained.
          </motion.p>
        </div>
      </div>

      <section className="detailed-services">
        <div className="container">
          <div className="services-grid">
            {detailedServices.map((service, index) => (
              <motion.div 
                key={index}
                className="detailed-service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="service-image">
                  <img src={service.img} alt={service.title} />
                  <div className="service-icon-float">{service.icon}</div>
                </div>
                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ul className="service-features">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex}>✓ {feature}</li>
                    ))}
                  </ul>
                  <Link to='/plans'><button className="btn-primary">Enquire Now</button></Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Need a custom solution?</h2>
            <p>Our experts are ready to help you with your specific requirements.</p>
            <Link to='/contact'><button className="btn-primary">Contact Us Now</button></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Service;
