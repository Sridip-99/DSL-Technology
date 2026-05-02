import React from 'react';
import './Plans.css';

const Plans = () => {
  return (
    <section className="plans" id="plans">
      <div className="container">
        <div className="plans-grid">
          <div className="main-plan-card">
            <div className="plan-header">
              <span className="badge-light">Maintenance</span>
              <div className="price">
                <h3>Industrial Pro</h3>
                <span>$249<span>/mo</span></span>
              </div>
            </div>
            <ul className="plan-features">
              <li>24/7 Monitoring Support</li>
              <li>Monthly System Health Check</li>
              <li>Priority On-site Repair</li>
              <li>Free Spare Parts (Basic)</li>
            </ul>
            <button className="btn-white">Choose Plan</button>
          </div>
          
          <div className="side-plans">
            <div className="plan-info">
              <span className="badge">Partnerships</span>
              <h2>Flexible service plans — elevate your business security.</h2>
              <p>Personalized benefits, from residential to large-scale industrial projects. One for every need.</p>
            </div>
            
            <div className="mini-plans">
              <div className="mini-plan">
                <span>Basic Home Plan</span>
                <button className="btn-outline">From $49</button>
              </div>
              <div className="mini-plan">
                <span>Business Lite</span>
                <button className="btn-outline">From $99</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
