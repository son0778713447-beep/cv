import { initReveal } from './reveal.js';
import '../moments/moments.js';

function initNav() {
  const nav = document.querySelector('.nav');
  const toggle = nav && nav.querySelector('.nav__toggle');
  const menu = nav && nav.querySelector('.nav__links');
  const scrim = nav && nav.querySelector('.nav__scrim');
  if (!nav || !toggle || !menu) return;

  const isOpen = () => menu.classList.contains('is-open');
  const setOpen = (open, focusFirst = false) => {
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open && focusFirst) {
      const first = menu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
  };
  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggle.focus({ preventScroll: true });
  };

  // Pointer users keep focus on the toggle, so the first row has no focus ring;
  // keyboard users land on the first link and get the visible focus state.
  toggle.addEventListener('click', (event) => setOpen(!isOpen(), event.detail === 0));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  if (scrim) scrim.addEventListener('click', () => close());

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    // Keep Tab inside the panel and its toggle while the menu is open.
    const items = [...menu.querySelectorAll('a[href]'), toggle];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const desktop = matchMedia('(min-width: 1024px)');
  const closeOnDesktop = () => { if (desktop.matches && isOpen()) close(false); };
  if (desktop.addEventListener) desktop.addEventListener('change', closeOnDesktop);
  else desktop.addListener(closeOnDesktop);

  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initActive() {
  const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!links.length || !sections.length) return;

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        const on = link.getAttribute('href') === `#${entry.target.id}`;
        if (on) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  sections.forEach((section) => io.observe(section));

  // Scrolling back up through the last section leaves its link current even
  // after the activation band is gone. Above the first section, clear it.
  const clear = () => links.forEach((link) => link.removeAttribute('aria-current'));
  const onScroll = () => {
    const first = sections[0].getBoundingClientRect();
    const start = first.top + scrollY - innerHeight * 0.4;
    if (scrollY < start) clear();
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = year; });
}

function start() {
  initReveal();
  initNav();
  initActive();
  initYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
