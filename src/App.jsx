import React, { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import IntroPlayer from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import DSA from './components/DSA';
import NPTELCertifications from './components/NPTELCertifications';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ThankYou from './components/ThankYou';
import CustomCursor from './components/CustomCursor';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [introOpen, setIntroOpen] = useState(false);
  const controls = {
    theme,
    toggleTheme: () => setTheme(current => current === 'dark' ? 'light' : 'dark'),
    playIntro: () => setIntroOpen(true),
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (!target) return;
    // The title font can change line wrapping throughout this long page.
    target.scrollIntoView({ behavior: 'instant' });
    const start = window.scrollY;
    let active = true;
    document.fonts.ready.then(() => {
      if (active && window.scrollY === start && window.location.hash === '#' + hash) {
        target.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => { active = false; };
  }, []);

  // Intersection Observer scroll trigger to set scene active classes
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const observerOptions = {
      root: null,
      threshold: 0,
      rootMargin: "0px 0px -10% 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scene-active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <div className="page-wrapper">
        <AnimatePresence>
          {introOpen && <IntroPlayer onClose={() => setIntroOpen(false)} />}
        </AnimatePresence>
        <CustomCursor />
        <Navbar {...controls} />
        <main>
          <Hero {...controls} />
          <Projects />
          <About />
          <Skills />
          <Experience />
          <Education />
          <DSA />
          <NPTELCertifications />
          <Certifications />
          <Contact />
          <ThankYou />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
