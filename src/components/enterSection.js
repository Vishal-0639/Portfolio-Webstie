import './enterSection.css';

// Leave modified clicks, classic mode and reduced motion on native anchors.
export function enterSection(event) {
  const link = event.currentTarget;
  const hash = link.hash;
  if (
    !hash || hash === '#home' || event.defaultPrevented || event.button !== 0 ||
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  const home = document.querySelector('#home.hero-spatial');
  const section = document.getElementById(hash.slice(1));
  if (!home || !section || home.hasAttribute('data-leaving')) return;
  if (!CSS.supports('overflow', 'clip') || !CSS.supports('clip-path', 'circle(1px)')) return;

  const pages = section.parentElement;
  const { left, top, width, height } = link.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 6;
  const offset = section.offsetTop - parseFloat(getComputedStyle(section).scrollMarginTop);
  event.preventDefault();

  // Temporarily pin the hero behind the actual content. Both layers share
  // a single animation clock with no screenshot capture or frame loop.
  home.style.setProperty('--pin-top', -window.scrollY + 'px');
  pages.style.setProperty('--entry-x', x + 'px');
  pages.style.setProperty('--entry-y', y + offset + 'px');
  pages.style.setProperty('--scale', radius / 120);
  document.documentElement.dataset.entering = '';
  home.dataset.leaving = '';
  section.dataset.arriving = '';

  if (window.location.hash !== hash) window.location.hash = hash;
  else section.scrollIntoView({ behavior: 'instant' });
  section.querySelector('h2')?.focus({ preventScroll: true });

  function finish(e) {
    if (e?.animationName && e.animationName !== 'open-section') return;
    delete document.documentElement.dataset.entering;
    delete home.dataset.leaving;
    home.style.removeProperty('--pin-top');
    for (const prop of ['--entry-x', '--entry-y', '--scale']) pages.style.removeProperty(prop);
    pages.removeEventListener('animationend', finish);
    pages.removeEventListener('animationcancel', finish);
    window.removeEventListener('popstate', finish);
    window.removeEventListener('resize', finish);
    window.clearTimeout(safety);
    // Let the last timeline marker settle after the ring has gone.
    window.setTimeout(() => { delete section.dataset.arriving; }, 500);
  }
  pages.addEventListener('animationend', finish);
  pages.addEventListener('animationcancel', finish);
  window.addEventListener('popstate', finish);
  window.addEventListener('resize', finish);
  const safety = window.setTimeout(finish, 1000);
}
