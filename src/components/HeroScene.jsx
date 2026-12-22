import { useEffect, useRef } from 'react';
import { drawName } from './heroLetters';
import { drawOrbit } from './heroOrbit';

export default function HeroScene({ active, reduceMotion, smoothX, smoothY, onUnavailable }) {
  const canvas = useRef(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext('2d');
    if (!ctx) {
      onUnavailable();
      return;
    }

    // Leave the last frame in place behind the intro and while offscreen.
    if (!active) return;

    const home = node.closest('#home');
    const scene = {};
    let frame, previous;
    function render() {
      const { w, h, mobile } = scene;
      scene.x = mobile || reduceMotion ? 0 : smoothX.get() * 2;
      scene.y = mobile || reduceMotion ? 0 : smoothY.get() * 2;
      scene.age = reduceMotion ? 2 : elapsed.current;
      scene.time = reduceMotion ? 0 : elapsed.current;
      scene.scroll = reduceMotion ? 0 : Math.min(1, Math.max(0, window.scrollY / h));
      ctx.clearRect(0, 0, w, h);
      drawOrbit(ctx, scene);
      drawName(ctx, scene);
    }
    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (!scene.w || home.hasAttribute('data-leaving')) {
        previous = undefined;
        return;
      }
      // Keep the entrance smooth on phones, then ease off for ambient motion.
      const interval = scene.mobile && elapsed.current > 1.3 ? 1000 / 30 : 1000 / 60;
      const delta = now - (previous ?? now);
      if (previous !== undefined && delta < interval - 1.5) return;
      elapsed.current += Math.min(delta / 1000, 0.05);
      previous = now;
      render();
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = undefined;
      if (!document.hidden && !reduceMotion) frame = requestAnimationFrame(tick);
    }
    function resize() {
      if (home.hasAttribute('data-leaving')) return;
      const w = node.clientWidth,
        h = node.clientHeight;
      if (!w || !h) return;
      // Keep small text crisp on phones and limit full-screen pixel work on laptops.
      const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1600000 / (w * h)));
      if (w === scene.w && h === scene.h && dpr === scene.dpr) return;
      if (node.width !== Math.round(w * dpr)) node.width = Math.round(w * dpr);
      if (node.height !== Math.round(h * dpr)) node.height = Math.round(h * dpr);
      ctx.setTransform(node.width / w, 0, 0, node.height / h, 0, 0);
      Object.assign(scene, { w, h, dpr, mobile: w <= 768 });
      render();
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [active, reduceMotion, smoothX, smoothY, onUnavailable]);

  return <canvas className="hero-render" ref={canvas} aria-hidden="true" />;
}
