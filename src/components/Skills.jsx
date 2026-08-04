import React, { useState } from 'react'
import { Code2, Palette, Server, Brain, Wrench } from 'lucide-react'
import './Skills.css'

const Skills = ({ isVisible }) => {
  const [activeTab, setActiveTab] = useState('languages')

  const skillCategories = {
    languages: {
      title: 'Languages',
      icon: <Code2 size={24} />,
      skills: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL']
    },
    frontend: {
      title: 'Frontend',
      icon: <Palette size={24} />,
      skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS']
    },
    backend: {
      title: 'Backend',
      icon: <Server size={24} />,
      skills: ['Node.js', 'Express.js', 'MongoDB', 'MySQL']
    },
    core: {
      title: 'Core CS',
      icon: <Brain size={24} />,
      skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems']
    },
    tools: {
      title: 'Tools',
      icon: <Wrench size={24} />,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux', 'Wireshark', 'VeraCrypt']
    }
  }

  const tabs = Object.keys(skillCategories)

  return (
    <section id="skills" className={`section ${isVisible ? 'fade-in' : ''}`}>
      <div className="skills-container">
        <h2 className="section-title">
          My <span className="gradient-text">Skills & Expertise</span>
        </h2>

        <div className="skills-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`skill-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {skillCategories[tab].icon}
              {skillCategories[tab].title}
            </button>
          ))}
        </div>

        <div className="skills-content">
          <div className="skill-category-header">
            <div className="category-icon">
              {skillCategories[activeTab].icon}
            </div>
            <div>
              <h3>{skillCategories[activeTab].title}</h3>
              <p>Proficient in {skillCategories[activeTab].skills.length} skills</p>
            </div>
          </div>

          <div className="skills-pills">
            {skillCategories[activeTab].skills.map((skill, index) => (
              <div key={index} className="skill-pill">
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-grid-view">
          {tabs.map((tab) => (
            <div key={tab} className="skill-card card">
              <div className="card-header">
                <div className="card-icon">{skillCategories[tab].icon}</div>
                <h4>{skillCategories[tab].title}</h4>
              </div>
              <div className="card-skills">
                {skillCategories[tab].skills.map((skill, idx) => (
                  <span key={idx} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
