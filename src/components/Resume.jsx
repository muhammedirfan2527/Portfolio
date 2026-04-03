import React from "react";
import "./Resume.css";

const Resume = () => {
  return (
    <section id="resume" className="resume-section">
      <h2 className="resume-title">Resume</h2>
      <p className="resume-subtitle">My education and experience</p>

      <div className="resume-container">
        {/* Education */}
        <div className="resume-column">
          <h3 className="column-title">Education</h3>
          <div className="resume-item">
            <h4>B.Sc in Computer Science (HI)</h4>
            <span className="resume-year">2021 – 2024</span>
            <p>University of Kerala, NISH College, Thiruvananthapuram</p>
          </div>
          <div className="resume-item">
            <h4>Higher Secondary</h4>
            <span className="resume-year">2019 – 2021</span>
            <p>GHSS Thrissur, Kerala</p>
          </div>
        </div>

        {/* Experience */}
        <div className="resume-column">
          <h3 className="column-title">Experience</h3>
          <div className="resume-item">
            <h4>Live Project Trainee</h4>
            <span className="resume-year">2025 – Present</span>
            <p>IHRD Trivandrum – MERN Full Stack Development</p>
          </div>
          <div className="resume-item">
            <h4>Intern</h4>
            <span className="resume-year">2024</span>
            <p>Web Development Internship – React.js & Django</p>
          </div>
        </div>
      </div>

      <div className="resume-download">
        <a href="/resume.pdf" download className="resume-btn">
          📄 Download Resume
        </a>
      </div>
    </section>
  );
};

export default Resume;
