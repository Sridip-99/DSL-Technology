import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <FAQ />
      <Contact />
    </div>
  );
}

export default Home;
