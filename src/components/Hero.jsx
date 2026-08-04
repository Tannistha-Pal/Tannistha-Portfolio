import React from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import './Hero.css'
import profileImage from '../assets/profile.jpg'

const Hero = ({ isVisible }) => {
  return (
    <section id="home" className={`hero ${isVisible ? 'fade-in' : ''}`}>
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Full Stack Developer & Problem Solver</span>
            </div>
            
            <h1 className="hero-title">
              Engineering <span className="gradient-text">Scalable Web Solutions</span> & <span className="gradient-text">Intelligent Systems</span>
            </h1>
            
            <p className="hero-description">
              Computer Science student at Chitkara University with expertise in React, Node.js, and DSA. Building intuitive user experiences and scalable backend systems. 70+ LeetCode problems solved. Always learning, always building.
            </p>

            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">9.24</span>
                <span className="stat-label">CGPA</span>
              </div>
              <div className="stat">
                <span className="stat-number">70+</span>
                <span className="stat-label">LeetCode</span>
              </div>
              <div className="stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Projects</span>
              </div>
            </div>
            
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowRight size={20} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let's Connect
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="profile-container">
              <img
                src={profileImage}
                alt="Tannistha Pal"
                className="profile-image"
                onError={(e) => {
                  e.target.src = 'https://dummyimage.com/400x400/1f2937/818cf8?text=Tannistha'
                }}
              />
              <div className="profile-glow"></div>
              <div className="floating-badge">
                <span className="badge-dot"></span>
                <span>Available for Internship</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
    </section>
  )
}

export default Hero
