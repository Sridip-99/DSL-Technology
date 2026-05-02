import React from 'react';
import './Policy-Terms.css';

const PrivacyPolicy = () => {
  return (
    <div className="policy-page">
      <div className="container">
        <h1>Privacy Policy</h1>
        <p className="effective-date">Effective Date: May 3, 2026</p>
        
        <section className="content-section">
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us when you request a service, sign up for our newsletter, or contact us. This may include your name, email address, phone number, and physical address.</p>
          
          <h2>2. How We Use Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, to develop new ones, and to protect DSL Technology and our users.</p>

          <h2>3. Information Sharing</h2>
          <p>We do not share your personal information with companies, organizations, or individuals outside of DSL Technology except in the following cases: with your consent, for external processing, or for legal reasons.</p>

          <h2>4. Security</h2>
          <p>We work hard to protect DSL Technology and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold.</p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
