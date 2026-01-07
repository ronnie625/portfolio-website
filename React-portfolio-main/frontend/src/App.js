import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Hobbies from './components/Hobbies';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useScrollAnimation from './hooks/useScrollAnimation';
import './App.css';

function App() {
  useScrollAnimation();

  return (
    <div className="App">
      <Navigation />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Hobbies />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
