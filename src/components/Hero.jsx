import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { portfolioData } from '../portfolioData';

const HERO_PARTICLES = [
  { id: 1, left: '8%', top: '18%', size: 3, dur: 6.2, delay: 0.2 },
  { id: 2, left: '16%', top: '42%', size: 2, dur: 7.4, delay: 1.1 },
  { id: 3, left: '24%', top: '26%', size: 4, dur: 8.1, delay: 0.5 },
  { id: 4, left: '34%', top: '14%', size: 2, dur: 5.8, delay: 2.0 },
  { id: 5, left: '66%', top: '16%', size: 3, dur: 6.8, delay: 0.7 },
  { id: 6, left: '74%', top: '30%', size: 2, dur: 7.5, delay: 1.4 },
  { id: 7, left: '83%', top: '20%', size: 4, dur: 8.4, delay: 0.3 },
  { id: 8, left: '91%', top: '44%', size: 2, dur: 6.5, delay: 1.8 },
  { id: 9, left: '12%', top: '65%', size: 3, dur: 7.2, delay: 0.9 },
  { id: 10, left: '88%', top: '62%', size: 3, dur: 6.9, delay: 1.5 },
  { id: 11, left: '46%', top: '12%', size: 2, dur: 5.5, delay: 0.4 },
  { id: 12, left: '56%', top: '22%', size: 3, dur: 7.9, delay: 2.3 },
  { id: 13, left: '20%', top: '54%', size: 2, dur: 6.1, delay: 1.2 },
  { id: 14, left: '79%', top: '52%', size: 2, dur: 7.1, delay: 0.6 },
];

const HERO_WORD = ['V', 'I', 'S', 'H', 'A', 'L'];

const Hero = () => {
  const { name, heroBgImg } = portfolioData.personalInfo;
  const heroRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  // Opposite parallax shifts for 3D layered depth
  const textParallaxX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const textParallaxY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const portraitParallaxX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const portraitParallaxY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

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
      {/* Layer 0: Atmospheric Animated Cosmic & Crimson Glow Backdrop */}
      <div className="hero-cosmic-backdrop" aria-hidden="true">
        <div className="hero-crimson-nebula" />
        <div className="hero-horizon-glow" />
        <div className="hero-orbital-ring" />
        {HERO_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="hero-star-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [0, -16, 0],
              opacity: [0.25, 0.9, 0.25],
              scale: [1, 1.35, 1],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Layer 1: Giant Animated Typography Behind Portrait */}
      <motion.div
        className="hero-backdrop-word-wrapper"
        style={{ x: textParallaxX, y: textParallaxY }}
        aria-hidden="true"
      >
        <div className="hero-backdrop-word">
          {HERO_WORD.map((char, idx) => (
            <motion.span
              key={idx}
              className="hero-backdrop-char"
              initial={{ y: 70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.85,
                delay: 0.1 + idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Layer 2: Centered Animated Portrait Cutout In Front Of Typography */}
      <motion.div
        className="hero-portrait-stage"
        style={{ x: portraitParallaxX, y: portraitParallaxY }}
      >
        <motion.div
          className="hero-portrait-float"
          initial={{ opacity: 0, y: 45, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.img
            src={heroBgImg || "/hero_sunglasses.png"}
            alt={name}
            className="hero-cutout-img"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/hero_portrait.jpg';
            }}
          />
        </motion.div>
        <div className="hero-bottom-vignette" aria-hidden="true" />
      </motion.div>

      {/* Layer 3: Availability Pill + Bottom Copy & Action Links */}
      <div className="hero-khaled-container">
        <motion.div
          className="hero-status-pill"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="status-indicator-dot"></span>
          <span className="status-text">AVAILABLE FOR FULL-STACK & BACKEND ROLES</span>
        </motion.div>

        <div className="hero-bottom-grid">
          <motion.div
            className="hero-headline-col"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="hero-statement-title">
              Building backend systems that work <span className="title-italic-accent">under real-world pressure.</span>
            </h1>
          </motion.div>

          <motion.div
            className="hero-details-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-statement-desc">
              Pre-final-year Computer Science student at <strong>SKCT, Coimbatore</strong>. Specializing in <strong>Java, Spring Boot, React, and MySQL</strong>. I architect resilient microservices, high-concurrency pipelines, and clean transactional APIs.
            </p>

            <div className="hero-action-links">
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
