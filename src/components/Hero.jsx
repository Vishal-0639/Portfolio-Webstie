import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { portfolioData } from '../portfolioData';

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
