import React from 'react';
import './Policy-Terms.css';

const TermsConditions = () => {
  return (
    <div className="policy-page">
      <div className="container">
        <h1>Terms & Conditions</h1>
        <p className="effective-date">Last Updated: May 3, 2026</p>
        
        <section className="content-section">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing or using our services, you agree to be bound by these Terms and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
          
          <h2>2. Services</h2>
          <p>DSL Technology provides professional security installation, electronics repair, and IT solutions. All services are subject to availability and technical feasibility.</p>

          <h2>3. Service Warranty</h2>
          <p>We provide a standard warranty on our installations and repairs as specified at the time of service. This warranty does not cover damage caused by misuse, accidents, or unauthorized alterations.</p>

          <h2>4. Limitation of Liability</h2>
          <p>In no event shall DSL Technology be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use our services.</p>

          <h2>5. Revisions</h2>
          <p>DSL Technology may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.</p>
        </section>
      </div>
    </div>
  );
};

export default TermsConditions;
