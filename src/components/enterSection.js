import './enterSection.css';

// Only enhance ordinary clicks from the 3D homepage. Leave the anchors
// intact for new tabs, reduced motion, classic mode and older browsers.
export function enterSection(event) {
  const link = event.currentTarget;
  const hash = link.hash;
  if (
    (hash !== '#projects' && hash !== '#experience') ||
    event.defaultPrevented || event.button !== 0 ||
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
    !document.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !document.querySelector('#home.hero-spatial')
  ) return;

  const section = document.getElementById(hash.slice(1));
  const root = document.documentElement;
  if (!section || root.dataset.entering) return;

  // Use the button center for both keyboard and pointer activation.
  const { left, top, width, height } = link.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 8;
  event.preventDefault();

  const transition = document.startViewTransition(() => {
    root.style.setProperty('--entry-x', x + 'px');
    root.style.setProperty('--entry-y', y + 'px');
    root.style.setProperty('--entry-scale', radius / 120);
    root.dataset.entering = section.id;

    // A real fragment navigation preserves Back and shareable URLs.
    if (window.location.hash !== hash) window.location.hash = hash;
    section.scrollIntoView({ behavior: 'instant' });
    section.querySelector('h2')?.focus({ preventScroll: true });
  });

  // Allow the last marker to finish after the page is already interactive.
  transition.ready.then(async () => {
    section.dataset.arriving = '';
    const accents = section.getAnimations({ subtree: true }).filter(animation =>
      animation.animationName === 'project-arrival' || animation.animationName === 'timeline-arrival'
    );
    await Promise.allSettled(accents.map(animation => animation.finished));
    delete section.dataset.arriving;
  }, () => {
    // The browser can skip a transition if the tab is hidden or resized.
  });

  transition.finished.finally(() => {
    delete root.dataset.entering;
    for (const prop of ['--entry-x', '--entry-y', '--entry-scale']) root.style.removeProperty(prop);
  });
}
