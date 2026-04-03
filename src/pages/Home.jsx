import React, { useEffect } from 'react';
import './Home.css';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Footer from '../components/Footer';
import Skills from '../components/Skills';
import Project from '../components/Project';

const Home = () => {

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 700) {
        document.body.style.background = '#121322';
      } else {
        document.body.style.background = '#0e0f1a';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Project />
      <Footer />
    </div>
  );
};

export default Home;
