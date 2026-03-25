import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const technologies = [
    'React', 'Node.js', 'JavaScript', 'TypeScript', 
    'CSS3', 'HTML5', 'Tailwind', 'SQL', 
    'MongoDB', 'Git', 'Docker', 'AWS'
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with modern architecture, real-time inventory, payment gateway integration, and a seamless checkout experience.",
      icon: "🛍️"
    },
    {
      title: "Developer Tools",
      description: "A suite of CLI tools built to enhance developer productivity, featuring automated workflow setups and CI/CD pipelines.",
      icon: "⚙️"
    },
    {
      title: "Finance Dashboard",
      description: "Real-time interactive dashboard visualizing trading data using web sockets, charts, and responsive layouts.",
      icon: "📊"
    }
  ];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (This is a demo)");
  };

  return (
    <div className="home-container">
      
      {/* Hero Section */}
      <section id="hero" className="hero split-hero page-container">
        <div className="container hero-grid">
          <div className="hero-text-content">
            <h1 className="hero-title" style={{textAlign: 'left'}}>
              Crafting digital experiences with <span className="text-gradient">passion</span>
            </h1>
            <p className="hero-subtitle" style={{textAlign: 'left', marginLeft: 0}}>
              I'm a Full-Stack Developer specializing in building exceptional, human-centered web applications. 
              Let's turn your great ideas into reality.
            </p>
            <div style={{ marginTop: '2rem', textAlign: 'left' }}>
              <a href="#projects" className="cta-button">View My Work</a>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=802" 
              alt="Developer workspace" 
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="section-alt">
        <div className="container">
          <div className="card text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
            <p className="card-description" style={{ fontSize: '1.15rem' }}>
              I am a software engineer with a deep passion for building scalable, elegant, and user-centric applications. 
              With a strong foundation in modern web technologies, I bridge the gap between design and engineering to create 
              products that not only look beautiful but perform flawlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technologies">
        <div className="container text-center">
          <h2 className="section-title">My <span className="text-gradient">Technologies</span></h2>
          <p className="hero-subtitle" style={{marginBottom: '2rem'}}>
            The languages, frameworks, and tools I use to build scalable products.
          </p>
          <div className="tech-tags">
            {technologies.map((tech, i) => (
              <span key={i} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-alt">
        <div className="container">
          <h2 className="section-title">Selected <span className="text-gradient">Projects</span></h2>
          <div className="grid">
            {projects.map((project, index) => (
              <div className="card" key={index}>
                <div className="card-icon">{project.icon}</div>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/projects" className="cta-button" style={{ background: '#fff', color: 'var(--accent-1)', border: '1px solid var(--accent-1)', boxShadow: 'none' }}>
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact">
        <div className="container">
          <div className="contact-wrapper card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>Get in <span className="text-gradient">Touch</span></h2>
            <p className="card-description text-center" style={{ marginBottom: '2rem' }}>
              Have a question or want to work together? Leave your details and I'll get back to you as soon as possible.
            </p>
            
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="John Doe" required className="form-input" />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="john@example.com" required className="form-input" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Let me know how I can help..." required className="form-input"></textarea>
              </div>
              
              <button type="submit" className="cta-button" style={{ width: '100%', border: 'none' }}>Send Message</button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
