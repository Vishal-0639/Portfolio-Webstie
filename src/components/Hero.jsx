import { useCallback, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, Box, Download, Play, Github, Linkedin, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../portfolioData';
import Logo3D from './Logo3D';
import HeroScene from './HeroScene';
import { enterSection } from './enterSection';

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

const Hero = ({ theme, toggleTheme, playIntro, introOpen }) => {
  const { name, heroBgImg } = portfolioData.personalInfo;
  const [show3D, setShow3D] = useState(true);
  const [available, setAvailable] = useState(true);
  const unavailable = useCallback(() => {
    setAvailable(false);
    setShow3D(false);
  }, []);
  const heroRef = useRef(null);
  const visible = useInView(heroRef, { margin: '-16px 0px 0px 0px' });
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 135, damping: 23, restDelta: 0.0002 });
  const smoothY = useSpring(mouseY, { stiffness: 135, damping: 23, restDelta: 0.0002 });

  // Opposing 3D parallax & gentle 3D perspective tilt
  const textParallaxX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const textParallaxY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const textRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const textRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const portraitParallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitParallaxY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);

  const handleMouseMove = (e) => {
    if (reduceMotion || e.pointerType !== 'mouse' || window.innerWidth <= 768 || !heroRef.current) return;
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

  return (
    <section
      id="home"
      ref={heroRef}
      className={show3D ? 'hero-khaled-section hero-spatial' : 'hero-khaled-section'}
      data-paused={!visible || undefined}
      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}
    >
      {/* Layer 0: Atmospheric Dark Crimson Sky + Smooth Drifting Snow/Ember Particles */}
      <div className="hero-cosmic-backdrop" aria-hidden="true">
        <div className="hero-crimson-nebula" />
        <div className="hero-horizon-glow" />
        {!show3D && <div className="hero-orbital-ring" />}
        {!show3D && DRIFTING_PARTICLES.map((p) => (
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
        {!show3D && TWINKLING_STARS.map((s) => (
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

      {available && (
        <button className="hero-mode" type="button" aria-label="3D effects"
          aria-pressed={show3D} onClick={() => setShow3D(value => !value)}>
          <Box size={15} aria-hidden="true" /> 3D {show3D ? 'On' : 'Off'}
        </button>
      )}

      {/* Page 1 Only: Top Brand Corner + Corner Utility + Radial Arrowed Navigation Fan */}
      <div className="hero-top-corners" aria-label="First Page Header">
        <button type="button" className="hero-corner-brand hero-corner-logo-pill intro-button" onClick={playIntro}>
          <Logo3D size={26} />
          <Play size={12} fill="currentColor" /> Play intro
        </button>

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
          <a href="#contact" className="btn-nav-hire" onClick={enterSection}>
            HIRE ME
          </a>
        </div>
      </div>

      {/* Radial Arrowed Nav Nodes (First Page Only - Desktop) */}
      <nav className="hero-arrow-nav-crown" aria-label="First Page Radial Navigation">
        {ARROW_NAV_ITEMS.map((item, idx) => (
          <motion.a
            key={item.target}
            href={'#' + item.target}
            onClick={enterSection}
            className="hero-arrow-node"
            style={{
              left: item.left,
              '--node-top': item.top,
              '--arrow-angle': `${item.angle}deg`,
              '--node-length': `${item.lineLen}px`,
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.14 + Math.abs(idx - 2.5) * 0.065, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.045, transition: { duration: .2 } }}
          >
            <span className="hero-arrow-label">{item.label}</span>
            <span className="hero-arrow-ray" aria-hidden="true">
              <span className="hero-arrow-shaft"></span>
              <span className="hero-arrow-head"></span>
            </span>
          </motion.a>
        ))}
      </nav>

      {show3D ? (
        <HeroScene active={visible && !introOpen} reduceMotion={reduceMotion}
          smoothX={smoothX} smoothY={smoothY} onUnavailable={unavailable} />
      ) : (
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
                  initial={{ y: 38, opacity: 0, rotateX: 16 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.84,
                    delay: 0.04 + idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Layer 2: Centered Animated Portrait Cutout Solidly Grounded at Bottom */}
      <motion.div
        className="hero-portrait-stage"
        style={{ x: portraitParallaxX, y: portraitParallaxY }}
      >
        <motion.div
          className="hero-portrait-float"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            fetchPriority="high"
            src={heroBgImg || "/hero_sunglasses.png"}
            alt={name}
            className="hero-cutout-img"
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
            transition={{ duration: 0.66, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="hero-sig-name">Vishal Dharsan <span>P S</span></h1>
            <p className="hero-sig-role">Software Developer <span>Java &amp; Spring Boot</span></p>
          </motion.div>

          <motion.div
            className="hero-action-links hero-minimal-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.66, delay: 0.30, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#projects" className="hero-link-primary" onClick={enterSection}>
              View projects <ArrowDown size={16} />
            </a>
            <a href={portfolioData.personalInfo.resumeUrl} download className="hero-link-secondary">
              Resume <Download size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
