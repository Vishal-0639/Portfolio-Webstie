import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../portfolioData';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFloatingPill, setShowFloatingPill] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Show normal floating pill navbar starting from Page 2 (past the Hero section)
  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('home');
      const threshold = heroEl ? heroEl.offsetHeight * 0.58 : window.innerHeight * 0.58;
      setShowFloatingPill(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Sticky navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const menuItems = [
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Projects', target: 'projects' },
    { label: 'Experience', target: 'experience' },
    { label: 'Certs', target: 'nptel' },
    { label: 'Contact', target: 'contact' }
  ];

  return (
    <nav
      className={`navbar-floating-wrapper ${showFloatingPill ? 'pill-visible' : 'pill-hero-hidden'}`}
      aria-label="Primary Navigation"
    >
      <div className="navbar-pill">
        <a href="#home" className="nav-brand-pill" onClick={(e) => handleNavClick(e, 'home')} aria-label="Home">
          <span className="nav-brand-dot"></span>
          <span className="nav-brand-text">Vishal</span>
        </a>

        {/* Desktop & Mobile Navigation Links */}
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {menuItems.map((item) => (
            <li key={item.target}>
              <a
                href={`#${item.target}`}
                className="nav-link"
                onClick={(e) => handleNavClick(e, item.target)}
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
            onClick={(e) => handleNavClick(e, 'contact')}
            className="btn-nav-hire"
          >
            HIRE ME
          </a>

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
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
