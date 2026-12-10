import React from 'react';
import { motion } from 'framer-motion';

const Logo3D = ({ size = 28 }) => {
  return (
    <div
      className="logo-3d-scene"
      style={{ width: `${Math.round(size * 1.32)}px`, height: `${size}px` }}
    >
      <motion.div
        className="logo-3d-stage"
        animate={{
          rotateY: [0, 360],
          rotateX: [6, -6, 6],
        }}
        transition={{
          rotateY: {
            duration: 6,
            repeat: Infinity,
            ease: 'linear',
          },
          rotateX: {
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        whileHover={{
          scale: 1.18,
          transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        }}
        whileTap={{
          scale: 0.92,
        }}
      >
        {/* Crimson 3D Extrusion Depth Layers */}
        <img
          src="/logo_transparent.png"
          alt=""
          aria-hidden="true"
          className="logo-3d-layer logo-3d-depth-3"
        />
        <img
          src="/logo_transparent.png"
          alt=""
          aria-hidden="true"
          className="logo-3d-layer logo-3d-depth-2"
        />
        <img
          src="/logo_transparent.png"
          alt=""
          aria-hidden="true"
          className="logo-3d-layer logo-3d-depth-1"
        />
        {/* Crisp White Front Face */}
        <img
          src="/logo_transparent.png"
          alt="VD Logo"
          className="logo-3d-layer logo-3d-front"
        />
      </motion.div>
    </div>
  );
};

export default Logo3D;
