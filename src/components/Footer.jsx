import React from 'react'
import { Heart, Github, Linkedin, Instagram, Mail } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Github size={20} />, url: 'https://github.com/Tannistha-Pal', label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/tannistha-pal/', label: 'LinkedIn' },
    { icon: <Instagram size={20} />, url: 'https://www.instagram.com/tannistha_24/', label: 'Instagram' },
    { icon: <Mail size={20} />, url: 'mailto:tannisthapal6@gmail.com', label: 'Email' },
    { icon: <LeetCodeIcon size={20} />, url: 'https://leetcode.com/u/Tannistha_Pal/', label: 'LeetCode' }
  ]

  const navigationLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="brand-identity">
              <span className="brand-logo">TP</span>
              <div>
                <h3>Tannistha Pal</h3>
                <p>Full Stack Developer & Problem Solver</p>
              </div>
            </div>
            <p className="brand-motto">Building scalable web solutions and intelligent systems.</p>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4>Navigation</h4>
              <ul>
                {navigationLinks.map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-section">
              <h4>Connect</h4>
              <div className="footer-social">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="footer-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>
              <span>© {currentYear} Tannistha Pal.</span>
              <span>Built with <Heart size={14} className="heart-icon" /> using React & Vite</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

const LeetCodeIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226a1.375 1.375 0 000 1.944l5.407 5.788c.373.373.961.438 1.44.438h4.179V13.5h-5.783l-2.844-3.06 2.844-3.057h5.783V.975h-4.179c-.479 0-1.067.065-1.44.438zM10.516 13.5H6.337l5.407 5.788c.373.373.961.438 1.44.438h4.179v-1.944h-5.783l-2.844-3.06 2.844-3.057h5.783v-1.944h-4.179c-.479 0-1.067.065-1.44.438z" />
  </svg>
)

export default Footer
