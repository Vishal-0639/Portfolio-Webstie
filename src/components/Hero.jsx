import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { portfolioData } from '../portfolioData';

// Gentle falling/drifting particles inspired by Winter Hacks backdrop
const DRIFTING_PARTICLES = [
  { id: 1, left: '6%', size: 3, dur: 11, delay: 0, drift: 18, opacity: 0.75, crimson: false },
  { id: 2, left: '12%', size: 2, dur: 14, delay: 2.5, drift: -14, opacity: 0.5, crimson: true },
  { id: 3, left: '18%', size: 4, dur: 12.5, delay: 1.2, drift: 22, opacity: 0.65, crimson: false },
  { id: 4, left: '25%', size: 2.5, dur: 16, delay: 4.1, drift: -18, opacity: 0.55, crimson: false },
  { id: 5, left: '31%', size: 3, dur: 13, delay: 0.8, drift: 15, opacity: 0.7, crimson: true },
  { id: 6, left: '38%', size: 2, dur: 15, delay: 3.3, drift: -12, opacity: 0.45, crimson: false },
  { id: 7, left: '44%', size: 3.5, dur: 12, delay: 5.5, drift: 20, opacity: 0.6, crimson: false },
  { id: 8, left: '52%', size: 2, dur: 17, delay: 1.7, drift: -20, opacity: 0.5, crimson: true },
  { id: 9, left: '59%', size: 4, dur: 13.5, delay: 3.9, drift: 16, opacity: 0.72, crimson: false },
  { id: 10, left: '65%', size: 2.5, dur: 14.5, delay: 0.4, drift: -15, opacity: 0.55, crimson: false },
  { id: 11, left: '72%', size: 3, dur: 11.5, delay: 2.8, drift: 24, opacity: 0.75, crimson: true },
  { id: 12, left: '78%', size: 2, dur: 16.5, delay: 4.9, drift: -16, opacity: 0.45, crimson: false },
  { id: 13, left: '84%', size: 3.5, dur: 12.8, delay: 1.5, drift: 14, opacity: 0.68, crimson: false },
  { id: 14, left: '91%', size: 2.5, dur: 15.2, delay: 3.1, drift: -22, opacity: 0.6, crimson: true },
  { id: 15, left: '95%', size: 3, dur: 13.8, delay: 0.9, drift: 12, opacity: 0.58, crimson: false },
  { id: 16, left: '15%', size: 2, dur: 18, delay: 6.2, drift: 16, opacity: 0.42, crimson: false },
  { id: 17, left: '48%', size: 3, dur: 14.2, delay: 7.0, drift: -14, opacity: 0.62, crimson: false },
  { id: 18, left: '68%', size: 2, dur: 15.8, delay: 5.2, drift: 18, opacity: 0.48, crimson: true },
];

const HERO_WORD = ['V', 'I', 'S', 'H', 'A', 'L'];

const Hero = () => {
  const { name, heroBgImg } = portfolioData.personalInfo;
  const heroRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 22 });

  // Opposing 3D parallax & gentle 3D perspective tilt
  const textParallaxX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const textParallaxY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const textRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const textRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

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
      {/* Layer 0: Atmospheric Dark Crimson Sky + Smooth Drifting Snow/Ember Particles */}
      <div className="hero-cosmic-backdrop" aria-hidden="true">
        <div className="hero-crimson-nebula" />
        <div className="hero-horizon-glow" />
        <div className="hero-orbital-ring" />
        {DRIFTING_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className={`hero-star-particle ${p.crimson ? 'is-crimson' : ''}`}
            style={{
              left: p.left,
              top: '-4%',
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: ['0vh', '108vh'],
              x: [0, p.drift, 0],
              opacity: [0, p.opacity, p.opacity, 0],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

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

      {/* Layer 2: Centered Animated Portrait Cutout In Front Of 3D Text */}
      <motion.div
        className="hero-portrait-stage"
        style={{ x: portraitParallaxX, y: portraitParallaxY }}
      >
        <motion.div
          className="hero-portrait-float"
          initial={{ opacity: 0, y: 45, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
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
