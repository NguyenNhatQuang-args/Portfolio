import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import AboutMe from './components/AboutMe';
import TechnicalSkills from './components/TechnicalSkills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <AboutMe />
        <TechnicalSkills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
