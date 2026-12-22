import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Mount the video only when a visitor asks to watch the intro.
export default function IntroPlayer({ onClose }) {
  const player = useRef(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const dialog = player.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <motion.dialog
      className="intro-player"
      ref={player}
      aria-label="VD logo animation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: reduceMotion ? 0 : .18 } }}
      exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : {
        y: '-100%',
        transition: { duration: .72, ease: [.65, 0, .22, 1] }
      }}
      onCancel={event => { event.preventDefault(); onClose(); }}
    >
      <video src="/logo_intro.mp4" autoPlay muted playsInline disablePictureInPicture
        onEnded={onClose} onError={onClose} />
      <button type="button" onClick={onClose}>Skip <span aria-hidden="true">→</span></button>
    </motion.dialog>
  );
}
