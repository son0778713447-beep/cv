function initIndex() {
  const links = [...document.querySelectorAll('.p-index a[href^="#"]')];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const fill = document.querySelector('.p-index ol');
  if (!links.length || !sections.length) return;

  const activate = (id) => {
    for (const link of links) {
      if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) activate(entry.target.id);
    }
  }, { rootMargin: '-32% 0px -58% 0px', threshold: 0 });
  sections.forEach((section) => io.observe(section));

  if (!fill) return;
  const onScroll = () => {
    const first = sections[0].getBoundingClientRect();
    const last = sections[sections.length - 1].getBoundingClientRect();
    const start = first.top + scrollY - innerHeight * 0.32;
    const end = last.bottom + scrollY - innerHeight * 0.58;
    // Above the first chapter's activation band the observer sees no section,
    // so returning to the hero would otherwise leave the last chapter active.
    if (scrollY < start) activate(sections[0].id);
    const p = end > start ? (scrollY - start) / (end - start) : 0;
    const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    if (atBottom) activate(sections[sections.length - 1].id);
    fill.style.setProperty('--p-progress', atBottom ? '100%' : `${Math.max(0, Math.min(1, p)) * 100}%`);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initIndex, { once: true });
} else {
  initIndex();
}
