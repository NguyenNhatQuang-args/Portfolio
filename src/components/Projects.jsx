import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const projectsRef = useRef([]);

  const projects = [
    {
      title: 'Full-Stack Coffee Shop App',
      description: 'Full-stack application for a coffee shop with ordering, inventory, and customer management features.',
      tech: ['React', 'ASP.NET Core', 'SQL Server'],
      link: 'https://coffe-shop-front-end.vercel.app/',
      image: 'https://i.postimg.cc/66ZW5hpC/Screenshot-2026-04-10-212402.png'
    },
    {
      title: 'Task Management System',
      description: 'Real-time task management system with team collaboration features and analytics.',
      tech: ['React Vite', 'RESTful API', 'PostgreSQL'],
      link: 'https://github.com/yourusername/project2',
      image: 'https://via.placeholder.com/400x250/764ba2/ffffff?text=Task+Manager'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics with data visualization and reporting.',
      tech: ['React', 'Entity Framework', 'JWT'],
      link: 'https://github.com/yourusername/project3',
      image: 'https://via.placeholder.com/400x250/667eea/ffffff?text=Dashboard'
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;

    projectsRef.current.forEach((project, index) => {
      gsap.fromTo(
        project,
        { 
          y: 100, 
          opacity: 0,
          rotateX: -15
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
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
    if (el && !projectsRef.current.includes(el)) {
      projectsRef.current.push(el);
    }
  };

  return (
    <section id="projects" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="project-card"
              ref={addToRefs}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="view-project"
                  >
                    View Project →
                  </a>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
