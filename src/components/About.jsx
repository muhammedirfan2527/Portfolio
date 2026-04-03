import React from 'react'
import './About.css'
import PDF from "../assets/Irfan_Resume.pdf"

const About = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = PDF;
    link.download = "Irfan_Resume.pdf"; // The name for the downloaded file
    link.click();
  };

  return (
    <div id='about' className='about'>
      <div className="about-text">
        <h2>About me</h2>
        <p>
          I'm Muhammed Irfan C.S. I am from Thrissur, Kerala. I studied B.Sc Computer Science (Hearing Impaired) at University of Kerala (2020-2024), NISH College, Thiruvananthapuram.
        </p>
        <div className="about-buttons">
          <button className="hire-button" onClick={() => window.open(PDF, "_blank")}>
            View CV
          </button>
          <button className="cv-button" onClick={handleDownload}>
            Download CV
          </button>
        </div>
        <p className="contact-email">irfanchaneliparambil@gmail.com</p>
      </div>
    </div>
  )
}

export default About
