import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TechnicalSkills.css';

gsap.registerPlugin(ScrollTrigger);

const TechnicalSkills = () => {
  const sectionRef = useRef(null);
  const skillsRef = useRef([]);

  const skills = {
    languages: {
      title: 'Languages',
      items: ['C#', 'JavaScript']
    },
    backend: {
      title: 'Backend',
      items: ['ASP.NET Core', 'RESTful API', 'JWT Authentication', 'Entity Framework']
    },
    frontend: {
      title: 'Frontend',
      items: ['HTML', 'CSS', 'React Vite']
    },
    database: {
      title: 'Database',
      items: ['SQL Server', 'PostgreSQL']
    }
  };

  useEffect(() => {
    const section = sectionRef.current;

    skillsRef.current.forEach((skill, index) => {
      gsap.fromTo(
        skill,
        { y: 100, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );
    });
  }, []);

  const addToRefs = (el) => {
    if (el && !skillsRef.current.includes(el)) {
      skillsRef.current.push(el);
    }
  };

  return (
    <section id="skills" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([key, category], catIndex) => (
            <div 
              key={key} 
              className="skill-category" 
              ref={addToRefs}
            >
              <div className="category-icon">
                {getCategoryIcon(key)}
              </div>
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.items.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-dot"></div>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const getCategoryIcon = (category) => {
  const icons = {
    languages: '💻',
    backend: '⚙️',
    frontend: '🎨',
    database: '🗄️'
  };
  return icons[category] || '📌';
};

export default TechnicalSkills;
