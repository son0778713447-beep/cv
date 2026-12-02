import { initReveal } from './reveal.js';
import '../moments/moments.js';
import { once } from '../moments/lib.js';
import { mountDemo } from './demo/demo.js';

const MODULES = {
  search: 'Đọc catalog, phân bổ phòng, giữ fingerprint.',
  properties: 'Cơ sở, loại phòng, tiện nghi.',
  commercial: 'Sản phẩm phòng, giá, chính sách.',
  inventory: 'Tồn phòng theo từng đêm.',
  identity: 'Tài khoản, đăng nhập.',
  bookings: 'Đặt chỗ, giữ tồn.',
  reviews: 'Đánh giá sau lưu trú.',
  admin: 'Duyệt cơ sở, nhật ký.',
};

export function initDiagram(root = document) {
  const note = root.querySelector('[data-diagram-note]');
  const controls = [...root.querySelectorAll('[data-module], [data-module-ref]')];
  if (!note || !controls.length) return { destroy() {} };

  const fallback = note.textContent;
  const keyOf = (el) => el.dataset.module || el.dataset.moduleRef || '';
  const listeners = [];
  const on = (el, type, fn) => {
    el.addEventListener(type, fn);
    listeners.push([el, type, fn]);
  };

  const activate = (el) => {
    const description = MODULES[keyOf(el)];
    if (!description) return;
    note.textContent = description;
    for (const control of controls) {
      if (control === el) control.setAttribute('aria-pressed', 'true');
      else control.removeAttribute('aria-pressed');
    }
  };

  const clear = () => {
    note.textContent = fallback;
    for (const control of controls) control.removeAttribute('aria-pressed');
  };

  for (const control of controls) {
    on(control, 'pointerenter', () => activate(control));
    on(control, 'focus', () => activate(control));
    on(control, 'click', (event) => {
      event.preventDefault();
      activate(control);
    });
    if (control.tagName.toLowerCase() === 'g') {
      on(control, 'keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate(control);
        }
      });
    }
  }

  const onKey = (event) => { if (event.key === 'Escape') clear(); };
  document.addEventListener('keydown', onKey);

  const diagram = root.querySelector('.diagram');
  let io = null;
  if (diagram) {
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        diagram.classList.add('is-in');
        io.disconnect();
        io = null;
      }, { threshold: 0.3 });
      io.observe(diagram);
    } else {
      diagram.classList.add('is-in');
    }
  }

  return {
    destroy() {
      document.removeEventListener('keydown', onKey);
      for (const [el, type, fn] of listeners) el.removeEventListener(type, fn);
      io?.disconnect();
    },
  };
}

export function initTerminal(root = document) {
  const terminal = root.querySelector('[data-terminal]');
  if (!terminal) return { destroy() {} };
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    terminal.classList.add('is-on');
    return { destroy() {} };
  }
  const handle = once(terminal, () => terminal.classList.add('is-on'), { threshold: 0.4 });
  return { destroy() { handle.destroy(); } };
}

function initDemo() {
  const demo = document.querySelector('[data-demo]');
  if (!demo || !('IntersectionObserver' in window)) {
    mountDemo();
    return;
  }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    io.disconnect();
    mountDemo();
  }, { threshold: 0 });
  io.observe(demo);
}

initReveal();
initDemo();
initDiagram();
initTerminal();
