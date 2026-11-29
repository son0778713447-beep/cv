/*
  reveal.js - the page's base text layer: every [data-rv="heading"] is split into words that rise out
  of a mask, and every .rv-rise settles up 18px. Both replay whenever the element leaves the viewport
  and comes back, so a reader who scrolls up and down sees the page arrive again.

  initReveal({ root = document, replay = true }) -> { destroy() }

  Under prefers-reduced-motion, without IntersectionObserver, or when anything throws, the layer
  removes .js so every word and block stands still and visible. A heading that is already split in
  the HTML (the hero h1 keeps its dot inside the last word) is measured, not split again.
*/
import { split, lines, fontsReady } from '../moments/lib.js';

const REDUCED = '(prefers-reduced-motion: reduce)';

export function initReveal({ root = document, replay = true } = {}) {
  const doc = root.ownerDocument || document;
  const html = doc.documentElement;
  if (!html.classList.contains('js')) return { destroy() {} };
  if ((typeof matchMedia === 'function' && matchMedia(REDUCED).matches) || !('IntersectionObserver' in window)) {
    // keep .js: the nav's mobile menu depends on it; the reduced-motion rules already stand everything up
    window.__revealReady = true;
    return { destroy() {} };
  }

  const headings = [...root.querySelectorAll('[data-rv="heading"]')];
  const rises = [...root.querySelectorAll('.rv-rise')];
  const hero = root.querySelector('.hero');
  const inHero = (el) => !!hero && hero.contains(el);
  let destroyed = false;
  let resizeTimer = 0;

  const layout = (el, words) => {
    const groups = lines(words);
    groups.forEach((group, l) => {
      group.forEach((word, w) => {
        word.style.setProperty('--rv-w', w);
        word.style.setProperty('--rv-l', l);
      });
    });
    el.classList.add('is-split');
  };

  const measure = () => {
    for (const el of headings) {
      const words = [...el.querySelectorAll('.mo-i')];
      if (words.length) layout(el, words);
    }
  };

  try {
    for (const el of headings) {
      const words = el.querySelector('.mo-i') ? [...el.querySelectorAll('.mo-i')] : split(el, 'words');
      layout(el, words);
    }
  } catch (err) {
    html.classList.add('rv-safe');
    window.__revealReady = true;
    console.warn('reveal: off', err);
    return { destroy() {} };
  }

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target;
      if (entry.intersectionRatio >= 0.1) el.classList.add('is-in');
      else if (!entry.isIntersecting && replay) el.classList.remove('is-in');
    }
  }, { threshold: [0, 0.1], rootMargin: '0px 0px -4% 0px' });

  const targets = new Set();
  if (hero) targets.add(hero);
  for (const el of rises) if (!inHero(el)) targets.add(el);
  for (const el of headings) if (!inHero(el)) targets.add(el);
  targets.forEach((el) => io.observe(el));

  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (!destroyed) measure(); }, 150);
  };
  addEventListener('resize', onResize, { passive: true });

  fontsReady(900).then(() => { if (!destroyed) measure(); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => { if (!destroyed) measure(); });

  window.__revealReady = true;

  return {
    destroy() {
      destroyed = true;
      io.disconnect();
      removeEventListener('resize', onResize);
      clearTimeout(resizeTimer);
    },
  };
}
