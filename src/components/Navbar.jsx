import React, { useState, useEffect, useRef } from 'react';
import { Menu, Play, X, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../portfolioData';
import Logo3D from './Logo3D';
import { enterSection } from './enterSection';

const Navbar = ({ theme, toggleTheme, playIntro }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFloatingPill, setShowFloatingPill] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const menuToggle = useRef(null);
  const firstLink = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    firstLink.current?.focus({ preventScroll: true });
    const dismiss = event => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuToggle.current?.focus();
      } else if (event.type === 'pointerdown' && !event.target.closest('.navbar-pill')) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [isMenuOpen]);

  // Reveal the floating navigation when 42% of the hero remains visible.
  useEffect(() => {
    const hero = document.getElementById("home");
    const observer = new IntersectionObserver(([entry]) => {
      setShowFloatingPill(entry.intersectionRatio < 0.42);
    }, { threshold: 0.42 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Track the first section below the floating bar, including manual scroll.
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const id = sections.find(section => visible.has(section))?.id;
      setActiveSection(id === 'certifications' ? 'nptel' : id);
    }, { rootMargin: '-116px 0px 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const menuItems = [
    { label: 'Projects', target: 'projects' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Experience', target: 'experience' },
    { label: 'Certificates', target: 'nptel' },
    { label: 'Contact', target: 'contact' }
  ];

  return (
    <nav
      className={`navbar-floating-wrapper ${showFloatingPill ? 'pill-visible' : 'pill-hero-hidden'}`}
      aria-label="Primary Navigation"
    >
      <div className="navbar-pill">
        <a href="#home" className="nav-brand-pill nav-brand-logo-only" onClick={() => setIsMenuOpen(false)} aria-label="Home">
          <Logo3D size={24} />
        </a>

        <button type="button" className="mobile-intro intro-button" onClick={() => { setIsMenuOpen(false); playIntro(); }}>
          <Play size={12} fill="currentColor" /> Play intro
        </button>
        <ul id="site-links" className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {menuItems.map((item, index) => (
            <li key={item.target}>
              <a
                ref={index === 0 ? firstLink : null}
                href={`#${item.target}`}
                className="nav-link"
                aria-current={activeSection === item.target ? 'location' : undefined}
                onClick={event => {
                  if (!showFloatingPill) enterSection(event);
                  setIsMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="nav-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label="Toggle Light/Dark Mode"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {portfolioData.socialLinks.github && (
            <a
              href={portfolioData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-nav-link"
              aria-label="GitHub"
            >
              <Github size={15} />
            </a>
          )}
          {portfolioData.socialLinks.linkedin && (
            <a
              href={portfolioData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-nav-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={15} />
            </a>
          )}

          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="btn-nav-hire"
          >
            HIRE ME
          </a>

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            ref={menuToggle}
            aria-controls="site-links"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
