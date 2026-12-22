import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Mount the video only when a visitor asks to watch the intro.
export default function IntroPlayer({ onClose }) {
  const player = useRef(null);
  useEffect(() => {
    const dialog = player.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog className="intro-player" ref={player} aria-label="VD logo animation" onCancel={onClose}>
      <video src="/logo_intro.mp4" autoPlay muted playsInline controls onEnded={onClose} onError={onClose} />
      <button type="button" aria-label="Close intro" onClick={onClose}><X /></button>
    </dialog>
  );
}
