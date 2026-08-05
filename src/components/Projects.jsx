import React from 'react'
import { ExternalLink, Github, Check } from 'lucide-react'
import './Projects.css'

const Projects = ({ isVisible }) => {
  const projects = [
    {
      title: 'ExpenseWise',
      subtitle: 'Expense Tracking Web Application',
      description: 'A full-featured expense tracking platform with intuitive dashboard, transaction management, and chart-based insights.',
      image: 'https://images.pexels.com/photos/4386461/pexels-photo-4386461.jpeg?auto=compress&cs=tinysrgb&w=600',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      features: ['Dashboard Analytics', 'Transaction Tracking', 'Budget Management', 'Chart Insights'],
      liveUrl: 'https://expense-wise-opal.vercel.app/',
      githubUrl: 'https://github.com/Tannistha-Pal/ExpenseWise',
    },
    {
      title: 'FlyEase',
      subtitle: 'Travel Booking Website',
      description: 'A responsive travel booking website with seamless user experience. Built with vanilla HTML/CSS/JS and later refactored with React.',
      image: 'https://images.pexels.com/photos/672358/pexels-photo-672358.jpeg?auto=compress&cs=tinysrgb&w=600',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      features: ['Responsive Design', 'Booking System', 'User Friendly', 'Multiple Pages'],
      liveUrl: 'https://tannistha-pal.github.io/flyease-vanilla-html-css-js-version/',
      githubUrl: 'https://github.com/Tannistha-Pal/flyease-vanilla-html-css-js-version',
    },
    {
      title: 'Smart Home Hazard Detection',
      subtitle: 'IoT Safety Solution',
      description: 'An intelligent IoT-based safety system using ESP32 and sensors for real-time hazard detection with instant alerts.',
      image: 'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=600',
      tech: ['ESP32', 'Sensors', 'Blynk', 'IoT', 'C++'],
      features: ['Gas Detection', 'Real-time Alerts', 'IoT Monitoring', 'Smart Notifications'],
      liveUrl: '',
      githubUrl: '',
    }
    ,
    {
      title: 'Iraaya',
      subtitle: 'Personal Portfolio',
      description: 'A modern, responsive portfolio showcasing projects and contact information.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=60',
      tech: ['React', 'Vite', 'CSS'],
      features: ['Responsive Layout', 'Interactive Sections', 'Performance Optimized'],
      liveUrl: 'https://iraaya.vercel.app/',
      githubUrl: '',
    },
    {
      title: 'Accurate Lab',
      subtitle: 'Lab Management Dashboard',
      description: 'A polished lab management dashboard for Accurate Lab with analytics, booking, and equipment tracking.',
      image: 'https://images.unsplash.com/photo-1581091870622-2f114455b4ad?auto=format&fit=crop&w=600&q=60',
      tech: ['React', 'Vite', 'CSS'],
      features: ['Analytics Dashboard', 'Booking Management', 'Equipment Tracking', 'Responsive UI'],
      liveUrl: 'https://accurate-lab.vercel.app/',
      githubUrl: '',
    },
    {
      title: 'Blue Wave Hotel & Resorts',
      subtitle: 'Hospitality Website',
      description: 'A hotel & resort website with galleries, amenities, and booking information.',
      image: 'https://images.unsplash.com/photo-1501117716987-c8e5b9f0a6a1?auto=format&fit=crop&w=600&q=60',
      tech: ['HTML', 'CSS', 'JavaScript'],
      features: ['Gallery', 'Booking Info', 'Responsive Design'],
      liveUrl: 'https://blue-wave-hotel-resorts.vercel.app/',
      githubUrl: '',
    }
  ]

  return (
    <section id="projects" className={`section ${isVisible ? 'fade-in' : ''}`}>
      <div className="projects-container">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                  onError={(e) => {
                    e.target.src = `https://dummyimage.com/600x300/1f2937/818cf8?text=${project.title.replace(/\s+/g, '+')}`
                  }}
                />
                <div className="project-overlay">
                  <div className="overlay-content">
                    <h3 className="overlay-title">{project.title}</h3>
                    <p className="overlay-desc">{project.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-header">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <Check size={16} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View live demo"
                    >
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      className="btn btn-secondary"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View on GitHub"
                    >
                      <Github size={18} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
