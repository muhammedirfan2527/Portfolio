import React, { useEffect, useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled2, setIsScrolled2] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { 
    const handleScroll = () => {
      setIsScrolled2(window.scrollY > 450);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/8943434188/`;

  const handleWhatsapp = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className={`navbar ${isScrolled2 ? "second-Change-Color" : ""}`}>
      <div className="container">
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skill" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#project" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button 
          className={`talk-button ${isScrolled2 ? "change-talk-button" : ""}`} 
          onClick={handleWhatsapp}
        >
          Let's Talk
        </button>

      </div>
    </div>
  );
};

export default Navbar;