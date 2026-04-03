import React from 'react'
import './Project.css'
import Supermarket_Delivery from '../assets/Supermarket Delivery.png'
import SeaFood_Website from '../assets/SeaFood_Website.jpg'
import CRUD from '../assets/CRUD.jpg'

const Project = () => {
const projects = [
    {
      title: "Supermarket Delivery",
      description: "A personal responsive portfolio site.",
      stack: "MERN",
      image: Supermarket_Delivery,
      live: "https://yourportfolio.com",
      github: "https://github.com/muhammedirfan2527/Supermarket-Delivery.git"
    },
    {
      title: "SeaFood Website",
      description: "Full-stack shopping website.",
      stack: "MERN",
      image: SeaFood_Website,
      live: "#",
      github: "https://github.com/muhammedirfan2527/SeaFood_website.git"
    },
    {
      title: "CRUD",
      description: "Real-time messaging app.",
      stack: "React Js",
      image: CRUD,
      live: "#",
      github: "https://github.com/muhammedirfan2527/CRUD.git"
    }
  ];

  return (
    <section className="projects-section" id="project">
      <h2>Projects</h2>
      <p className="subtitle">Some of My Recent Work</p>

      <div className="projects-grid">
        {projects.map((proj, i) => (
          <div className="project-card" key={i}>
            <img src={proj.image} alt={proj.title} />
            <div className="project-info">
              <h3>{proj.title}</h3>
              <small><strong>Tech:</strong> {proj.stack}</small>
              <div className="buttons">
                <a href={proj.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Project