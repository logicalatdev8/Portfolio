import React from 'react';

function About() {
  return (
    <div className="page-container">
      <div className="container">
        <div className="card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>About <span className="text-gradient">Me</span></h2>
          <p className="card-description" style={{ fontSize: '1.15rem', lineHeight: '1.8' }}>
            I am a software engineer with a deep passion for building scalable, elegant, and user-centric applications. With a strong foundation in modern web technologies, I bridge the gap between design and engineering to create products that not only look beautiful but perform flawlessly.
            <br /><br />
            My toolkit currently includes React, Node.js, TypeScript, and a variety of modern styling frameworks. I strongly believe that great design is just as important as clean code when it comes to shipping successful products.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
