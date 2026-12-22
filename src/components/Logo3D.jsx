import React from 'react';

const Logo3D = ({ size = 28 }) => {
  return (
    <div
      className="logo-3d-scene"
      style={{ width: `${Math.round(size * 1.32)}px`, height: `${size}px` }}
    >
      <div className="logo-3d-stage">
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
      </div>
    </div>
  );
};

export default Logo3D;
