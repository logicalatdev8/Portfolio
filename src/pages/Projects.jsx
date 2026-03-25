import React from 'react';

function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with modern architecture, real-time inventory, payment gateway integration, and a seamless checkout experience.",
      icon: "🛍️"
    },
    {
      title: "Developer Tools",
      description: "A suite of CLI tools built to enhance developer productivity, featuring automated workflow setups, testing scaffolding, and CI/CD pipelines.",
      icon: "⚙️"
    },
    {
      title: "API Gateway",
      description: "High-performance API gateway handling thousands of requests per second with built-in rate limiting, analytics, and authentication layers.",
      icon: "⚡"
    },
    {
      title: "Finance Dashboard",
      description: "Real-time interactive dashboard visualizing trading data using web sockets, D3.js charts, and responsive grid layouts.",
      icon: "📊"
    }
  ];

  return (
    <div className="page-container">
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
      </div>
    </div>
  );
}

export default Projects;
