import React from 'react'
import './Skills.css'

const Skills = () => {


return (
    <div id='skill'>
    <section className="technical-skills">
      <h2>Technical Skills</h2>
      <div className="skills-groups">

        <div className="skill-group">
          <h3>Programming Languages</h3>
          <p>C, C++, C#</p>
        </div>

        <div className="skill-group">
          <h3>Frontend</h3>
          <p>HTML, CSS, JavaScript, React.js, ASP.NET</p>
        </div>

        <div className="skill-group">
          <h3>Backend</h3>
          <p>Node.js, Express.js</p>
        </div>

        <div className="skill-group">
          <h3>Database</h3>
          <p>MySQL, MongoDB</p>
        </div>
        
      </div>
    </section>
    </div>
  );
}

export default Skills