import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursor = useRef(null);

  useEffect(() => {
    const node = cursor.current;
    const enabled = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    const hide = () => { node.hidden = true; };
    const move = event => {
      if (!enabled.matches || event.target.closest('input, textarea, select, dialog')) {
        hide();
        return;
      }
      node.hidden = false;
      node.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
      node.classList.toggle('over-control', !!event.target.closest('a, button, summary'));
    };
    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
    };
  }, []);

  return <div ref={cursor} className="pointer-dot" aria-hidden="true" hidden />;
}
