import React from 'react';
import './Hero.css';
import image from '../assets/PXL_20240310_120051223-removebg-preview.png'

const Hero = () => {
  const handleEmailClick = () => {
  const email = "irfanchaneliparambil@gmail.com";
  const subject = "Hello Irfan";
  const body = "I would like to connect with you.";

  const isMobile = /Mobi|Android/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = `mailto:${email}`
  } else {
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`, "_blank");
  }
};

  return (
    <div id='home' className='hero'>
        <div className="hero-background">
  </div>
  <div className="hero-content">
    <div className="hero-text">
      <h1>
        HELLO, I'M A<br />
        <span>Website developer.</span>
      </h1>
      <p>
        Hi! I'm Muhammed Irfan C.S
      </p>
      <button onClick={handleEmailClick}>Hire me</button>
    </div>
    <div className="hero-image">
     <img src={image} alt="Alex Portrait" /> 
    </div>
  </div>
    </div>
  )
}

export default Hero