import React from 'react'
import { Download, Code2, Brain, Sparkles, Award, BookOpen } from 'lucide-react'
import './About.css'
import resume from '../assets/Tannistha_Resume.pdf'

const About = ({ isVisible }) => {
  const highlights = [
    {
      icon: <Code2 size={20} />,
      label: 'DSA & Problem Solving',
      value: '70+ LeetCode',
      color: '#818cf8'
    },
    {
      icon: <Brain size={20} />,
      label: 'Full-Stack Development',
      value: 'React, Node.js, MongoDB',
      color: '#d946ef'
    },
    {
      icon: <Award size={20} />,
      label: 'Academic Excellence',
      value: '9.24 CGPA',
      color: '#34d399'
    },
    {
      icon: <Sparkles size={20} />,
      label: 'Cybersecurity',
      value: 'TryHackMe Labs',
      color: '#f59e0b'
    }
  ]

  return (
    <section id="about" className={`section ${isVisible ? 'fade-in' : ''}`}>
      <div className="about-container">
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="about-content">
          <div className="about-text">
            <div className="about-intro">
              <p>
                I'm a <strong>Computer Science Engineering student</strong> at Chitkara University with a passion for building scalable web applications and solving complex algorithmic problems.
              </p>
            </div>

            <div className="about-sections">
              <div className="about-section">
                <h4>
                  <BookOpen size={18} />
                  <span>My Journey</span>
                </h4>
                <p>
                  I blend frontend development, backend integration, and cybersecurity with a focus on writing clean, maintainable code and creating meaningful user experiences.
                </p>
              </div>

              <div className="about-section">
                <h4>
                  <Code2 size={18} />
                  <span>Current Focus</span>
                </h4>
                <p>
                  Cybersecurity specialization, hands-on security labs, and continued growth in software development, DSA, and modern web technologies.
                </p>
              </div>

              <div className="about-section">
                <h4>
                  <Award size={18} />
                  <span>Experience</span>
                </h4>
                <p>
                  Frontend Developer Intern at Algrowthm (Sep–Nov 2025). Currently pursuing B.E. Computer Science with a CGPA of 9.24.
                </p>
              </div>
            </div>

            <a href={resume} className="btn btn-primary" download>
              <Download size={20} />
              Download Resume
            </a>
          </div>

          <div className="about-highlights">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-card" style={{ '--highlight-color': highlight.color }}>
                <div className="highlight-icon" style={{ color: highlight.color }}>
                  {highlight.icon}
                </div>
                <div className="highlight-content">
                  <span className="highlight-value">{highlight.value}</span>
                  <span className="highlight-label">{highlight.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
