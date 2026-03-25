import React from 'react';

function Contact() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '4rem 3rem' }}>
          <h2 className="section-title" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Let's <span className="text-gradient">Connect</span></h2>
          <p className="card-description" style={{ marginBottom: '2.5rem', fontSize: '1.1rem' }}>
            I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a href="mailto:hello@example.com" className="cta-button" style={{ padding: '0.8rem 2rem' }}>Email Me</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="cta-button" style={{ background: '#fff', color: 'var(--accent-1)', border: '1px solid var(--accent-1)' }}>GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="cta-button" style={{ background: '#fff', color: 'var(--accent-1)', border: '1px solid var(--accent-1)' }}>LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
