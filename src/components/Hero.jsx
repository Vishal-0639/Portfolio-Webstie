import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../portfolioData';
import Logo3D from './Logo3D';

// 55 smoothly falling & swaying particles + 24 twinkling stars (negative delay ensures immediate full-screen presence)
const DRIFTING_PARTICLES = Array.from({ length: 55 }, (_, i) => {
  const left = ((i * 19.7 + 3) % 96) + 2;
  const size = 1.8 + (i % 4) * 0.85;
  const dur = 9 + (i % 7) * 1.4;
  const delay = -((i * 1.37) % dur);
  const drift = (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 6);
  const opacity = 0.45 + (i % 4) * 0.14;
  const crimson = i % 3 === 1;
  return { id: i + 1, left: `${left.toFixed(1)}%`, size, dur, delay, drift, opacity, crimson };
});

const TWINKLING_STARS = Array.from({ length: 24 }, (_, i) => {
  const left = ((i * 23.3 + 7) % 94) + 3;
  const top = ((i * 17.9 + 6) % 72) + 4;
  const size = 1.5 + (i % 3) * 0.8;
  const dur = 3.2 + (i % 5) * 0.8;
  const delay = -((i * 0.9) % dur);
  const crimson = i % 4 === 0;
  return { id: `star-${i}`, left: `${left.toFixed(1)}%`, top: `${top.toFixed(1)}%`, size, dur, delay, crimson };
});

// Page 1 Radial Arrowed Navigation Crown (converging around center portrait like user sketch)
const ARROW_NAV_ITEMS = [
  { label: 'ABOUT', target: 'about', left: '16%', top: '21%', angle: 34, lineLen: 56 },
  { label: 'SKILLS', target: 'skills', left: '29%', top: '11%', angle: 56, lineLen: 48 },
  { label: 'PROJECTS', target: 'projects', left: '43%', top: '6.5%', angle: 82, lineLen: 42 },
  { label: 'EXPERIENCE', target: 'experience', left: '57%', top: '6.5%', angle: 98, lineLen: 42 },
  { label: 'CERTIFICATES', target: 'nptel', left: '71%', top: '11%', angle: 124, lineLen: 48 },
  { label: 'CONTACT', target: 'contact', left: '84%', top: '21%', angle: 146, lineLen: 56 },
];

const HERO_WORD = ['V', 'I', 'S', 'H', 'A', 'L'];

const Hero = () => {
  const { name, heroBgImg } = portfolioData.personalInfo;
  const heroRef = useRef(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      setTheme(current);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setTheme(next);
  };

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 22 });

  // Opposing 3D parallax & gentle 3D perspective tilt
  const textParallaxX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const textParallaxY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const textRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const textRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const portraitParallaxX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const portraitParallaxY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 84;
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

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-khaled-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Layer 0: Atmospheric Dark Crimson Sky + Smooth Drifting Snow/Ember Particles */}
      <div className="hero-cosmic-backdrop" aria-hidden="true">
        <div className="hero-crimson-nebula" />
        <div className="hero-horizon-glow" />
        <div className="hero-orbital-ring" />
        {DRIFTING_PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`hero-star-particle ${p.crimson ? 'is-crimson' : ''}`}
            style={{
              left: p.left,
              top: '-4%',
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--drift-x': `${p.drift}px`,
              '--p-opacity': p.opacity,
              animation: `hero-snow-fall ${p.dur}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
        {TWINKLING_STARS.map((s) => (
          <span
            key={s.id}
            className={`hero-twinkle-star ${s.crimson ? 'is-crimson' : ''}`}
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animation: `hero-star-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Page 1 Only: Top Brand Corner + Corner Utility + Radial Arrowed Navigation Fan */}
      <div className="hero-top-corners" aria-label="First Page Header">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="hero-corner-brand hero-corner-logo-pill"
          aria-label="Home"
        >
          <Logo3D size={26} />
        </a>

        <div className="hero-corner-actions">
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
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="btn-nav-hire"
          >
            HIRE ME
          </a>
        </div>
      </div>

      {/* Radial Arrowed Nav Nodes (First Page Only - Desktop) */}
      <nav className="hero-arrow-nav-crown" aria-label="First Page Radial Navigation">
        {ARROW_NAV_ITEMS.map((item, idx) => (
          <motion.button
            key={item.target}
            type="button"
            className="hero-arrow-node"
            style={{
              left: item.left,
              top: item.top,
              '--arrow-angle': `${item.angle}deg`,
              '--arrow-len': `${item.lineLen}px`,
            }}
            onClick={() => scrollToSection(item.target)}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.06 }}
          >
            <span className="hero-arrow-label">{item.label}</span>
            <span className="hero-arrow-ray" aria-hidden="true">
              <span className="hero-arrow-shaft"></span>
              <span className="hero-arrow-head"></span>
            </span>
          </motion.button>
        ))}
      </nav>

      {/* Layer 1: Centered 3D Extruded Typography Behind Portrait */}
      <div className="hero-backdrop-word-wrapper" aria-hidden="true">
        <motion.div
          className="hero-backdrop-3d-stage"
          style={{
            x: textParallaxX,
            y: textParallaxY,
            rotateX: textRotateX,
            rotateY: textRotateY,
          }}
        >
          <div className="hero-backdrop-word">
            {HERO_WORD.map((char, idx) => (
              <motion.span
                key={idx}
                className="hero-backdrop-char"
                initial={{ y: 70, opacity: 0, rotateX: 30 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1 + idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Layer 2: Centered Animated Portrait Cutout Solidly Grounded at Bottom */}
      <motion.div
        className="hero-portrait-stage"
        style={{ x: portraitParallaxX, y: portraitParallaxY }}
      >
        <motion.div
          className="hero-portrait-float"
          initial={{ opacity: 0, y: 45, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={heroBgImg || "/hero_sunglasses.png"}
            alt={name}
            className="hero-cutout-img"
            animate={{ y: [10, 2, 10] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/hero_portrait.jpg';
            }}
          />
        </motion.div>
      </motion.div>

      {/* Layer 3: Minimal Bottom Edge Signature (Left Bottom) & Action Links (Right Bottom) */}
      <div className="hero-khaled-container hero-minimal-container">
        <div className="hero-bottom-minimal-bar">
          <motion.div
            className="hero-left-signature"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-sig-name">VISHAL DHARSAN</span>
            <span className="hero-sig-role">SOFTWARE DEVELOPER • JAVA &amp; SPRING BOOT</span>
          </motion.div>

          <motion.div
            className="hero-action-links hero-minimal-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="hero-link-primary"
              title="Explore featured projects"
            >
              <span>See selected work</span>
              <ArrowDown size={14} />
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="hero-link-secondary"
              title="Get in touch"
            >
              <span>Let's talk</span>
              <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
