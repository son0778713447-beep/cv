/*
  demo.js - the working search demo on the case-study page. It mounts on [data-demo], fills the dates,
  runs the project's own allocator over the sample dataset, and renders results plus one allocation
  panel. Everything is client-side and deterministic: no fetch, no storage, no Math.random.
*/
import { buildDataset } from './data.js';
import {
  DemoError,
  formatVnd,
  parseStay,
  quote,
  searchProperties,
  splitParties,
} from './allocator.js';
import { selectionChanged } from './fingerprint.js';

const REDUCED = '(prefers-reduced-motion: reduce)';
const EMPTY = 'Không còn phòng cho lựa chọn này. Thử đổi ngày hoặc số khách.';
const TIMING = { PAY_ONLINE: 'Thanh toán online', PAY_AT_PROPERTY: 'Tại khách sạn' };
const FOCUS = {
  INVALID_DATES: 'checkOut',
  MAX_NIGHTS: 'checkOut',
  PAST_DATE: 'checkIn',
  ROOMS_OVER_ADULTS: 'rooms',
  INVALID_PARTY: 'adults',
};

const pad = (n) => String(n).padStart(2, '0');
const iso = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const atNoon = (date = new Date()) => {
  const copy = new Date(date);
  copy.setHours(12, 0, 0, 0);
  return copy;
};
const plusDays = (date, days) => {
  const copy = atNoon(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};
const reduced = () => typeof matchMedia === 'function' && matchMedia(REDUCED).matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const node = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
};

export function mountDemo(root = document.querySelector('[data-demo]')) {
  if (!root) return { destroy() {} };
  const form = root.querySelector('[data-demo-form]');
  const summary = root.querySelector('[data-demo-summary]');
  const error = root.querySelector('[data-demo-error]');
  const results = root.querySelector('[data-demo-results]');
  const panel = root.querySelector('[data-demo-panel]');
  if (!form || !summary || !error || !results || !panel) return { destroy() {} };

  const panelName = panel.querySelector('[data-panel-name]');
  const panelRows = panel.querySelector('[data-panel-rows]');
  const panelSubtotal = panel.querySelector('[data-panel-subtotal]');
  const panelTax = panel.querySelector('[data-panel-tax]');
  const panelFee = panel.querySelector('[data-panel-fee]');
  const panelTotal = panel.querySelector('[data-panel-total]');
  const panelFp = panel.querySelector('[data-panel-fp]');
  const warning = panel.querySelector('[data-panel-warn]');
  const closeBtn = panel.querySelector('[data-panel-close]');
  const updateBtn = panel.querySelector('[data-panel-update]');
  if (!panelName || !panelRows || !panelSubtotal || !panelTax || !panelFee || !panelTotal
    || !panelFp || !warning || !closeBtn || !updateBtn) return { destroy() {} };

  const dataset = buildDataset();
  const checkIn = form.elements.namedItem('checkIn');
  const checkOut = form.elements.namedItem('checkOut');
  const controller = new AbortController();
  const { signal } = controller;
  let open = null;
  let runId = 0;
  let destroyed = false;

  const value = (name) => form.elements.namedItem(name)?.value ?? '';
  const number = (name) => {
    const parsed = Number(value(name));
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const readCriteria = () => ({
    checkIn: value('checkIn'),
    checkOut: value('checkOut'),
    adults: number('adults'),
    children: number('children'),
    rooms: number('rooms'),
    paymentTiming: form.querySelector('input[name="paymentTiming"]:checked')?.value || 'ANY',
  });

  const clearError = () => {
    error.hidden = true;
    error.textContent = '';
    form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
  };

  const showError = (err) => {
    error.textContent = err.message;
    error.hidden = false;
    const field = form.elements.namedItem(FOCUS[err.code] || '');
    if (field && typeof field.focus === 'function') {
      field.setAttribute('aria-invalid', 'true');
      field.focus();
    }
  };

  const defaults = () => {
    const today = atNoon();
    if (!checkIn.value) checkIn.value = iso(plusDays(today, 7));
    if (!checkOut.value) checkOut.value = iso(plusDays(today, 10));
    checkIn.min = iso(today);
    checkOut.min = checkIn.value || iso(today);
  };

  const skeletons = () => {
    const cards = Array.from({ length: 3 }, () => {
      const card = node('li', 'result result--skeleton');
      card.setAttribute('aria-hidden', 'true');
      card.append(node('span', 'sk sk--w40'), node('span', 'sk sk--w60'), node('span', 'sk sk--w80'));
      return card;
    });
    results.replaceChildren(...cards);
  };

  const renderSummary = (items) => {
    if (!items.length) {
      summary.textContent = EMPTY;
      summary.classList.add('is-empty');
      return;
    }
    summary.textContent = `${items.length} cơ sở phù hợp, sắp theo tổng giá.`;
    summary.classList.remove('is-empty');
  };

  const renderResults = (items) => {
    const cards = items.map(({ property, allocation }) => {
      const card = node('li', 'result');
      card.dataset.propertyId = String(property.id);

      const head = node('div', 'result__head');
      const identity = node('div');
      identity.append(node('h3', null, property.name), node('p', 'result__addr', property.address));
      const rating = node('p', 'result__rating', `★ ${property.rating.toFixed(1)}`);
      rating.setAttribute('aria-label', `Điểm ${property.rating.toFixed(1)} trên 5, dữ liệu mẫu`);
      head.append(identity, rating);

      const meta = node(
        'p',
        'result__meta',
        `${allocation.roomsCount} phòng · ${allocation.nights} đêm · ${TIMING[allocation.paymentTiming]}`,
      );

      const foot = node('div', 'result__foot');
      const total = node('p', 'result__total', formatVnd(allocation.total));
      total.append(node('span', null, 'tổng đã gồm thuế và phí'));

      const trigger = node('button', 'btn btn--ghost result__open', 'Xem phân bổ');
      trigger.type = 'button';
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', 'allocation-panel');
      trigger.addEventListener('click', () => openPanel(property, allocation, readCriteria(), trigger), { signal });

      foot.append(total, trigger);
      card.append(head, meta, foot);
      return card;
    });
    results.replaceChildren(...cards);
  };

  const fillPanel = (property, allocation) => {
    panelName.textContent = property.name;
    const rows = allocation.rooms.map((room) => {
      const tr = document.createElement('tr');
      const name = node('th', null, room.roomTypeName);
      name.scope = 'row';
      tr.append(
        name,
        node('td', null, String(room.guests)),
        node('td', null, String(allocation.nights)),
        node('td', null, formatVnd(room.nightly)),
        node('td', null, formatVnd(room.subtotal)),
      );
      return tr;
    });
    panelRows.replaceChildren(...rows);
    panelSubtotal.textContent = formatVnd(allocation.subtotal);
    panelTax.textContent = formatVnd(allocation.tax);
    panelFee.textContent = formatVnd(allocation.fee);
    panelTotal.textContent = formatVnd(allocation.total);
    panelFp.textContent = allocation.fingerprint;
    warning.hidden = true;
    updateBtn.hidden = true;
  };

  const openPanel = (property, allocation, criteria, trigger) => {
    fillPanel(property, allocation);
    panel.hidden = false;
    open = {
      propertyId: property.id,
      fingerprint: allocation.fingerprint,
      allocation,
      criteria,
      trigger,
      next: null,
      nextCriteria: null,
    };
    trigger.setAttribute('aria-expanded', 'true');
    closeBtn.focus({ preventScroll: true });
  };

  const closePanel = ({ focus = true } = {}) => {
    if (!open) {
      panel.hidden = true;
      return;
    }
    const { trigger } = open;
    trigger.setAttribute('aria-expanded', 'false');
    open = null;
    panel.hidden = true;
    warning.hidden = true;
    updateBtn.hidden = true;
    if (focus && trigger.isConnected) trigger.focus();
  };

  const refreshPanel = () => {
    if (!open) return;
    const criteria = readCriteria();
    const property = dataset.find((item) => item.id === open.propertyId);
    let next = null;
    try {
      if (property) next = quote(property, criteria);
    } catch (err) {
      if (err instanceof DemoError) return;
      throw err;
    }
    const changed = selectionChanged(open, next);
    open.next = next;
    open.nextCriteria = criteria;
    warning.hidden = !changed;
    updateBtn.hidden = !changed;
  };

  const runSearch = async ({ initial = false } = {}) => {
    clearError();
    const criteria = readCriteria();
    try {
      parseStay(criteria.checkIn, criteria.checkOut);
      splitParties(criteria.adults, criteria.children, criteria.rooms);
    } catch (err) {
      if (err instanceof DemoError) {
        showError(err);
        return;
      }
      throw err;
    }

    const run = ++runId;
    if (open) closePanel({ focus: false });
    results.setAttribute('aria-busy', 'true');

    if (!initial && !reduced()) {
      summary.classList.remove('is-empty');
      summary.textContent = 'Đang tìm phòng…';
      skeletons();
      await wait(350);
      if (run !== runId || destroyed) return;
    }

    let items = [];
    try {
      items = searchProperties(dataset, criteria);
    } catch (err) {
      if (err instanceof DemoError) {
        results.removeAttribute('aria-busy');
        showError(err);
        return;
      }
      throw err;
    }
    if (run !== runId || destroyed) return;
    renderResults(items);
    renderSummary(items);
    results.removeAttribute('aria-busy');
  };

  for (const button of root.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => {
      const input = form.elements.namedItem(button.dataset.target);
      if (!input) return;
      const min = Number(input.min || 1);
      const max = Number(input.max || 10);
      const current = Number(input.value) || min;
      input.value = String(Math.min(max, Math.max(min, current + Number(button.dataset.dir || 0))));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, { signal });
  }

  form.addEventListener('input', (event) => {
    if (event.target === checkIn && checkIn.value) checkOut.min = checkIn.value;
    if (open) refreshPanel();
  }, { signal });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runSearch();
  }, { signal });

  closeBtn.addEventListener('click', () => closePanel(), { signal });

  updateBtn.addEventListener('click', () => {
    if (!open) return;
    if (!open.next) {
      const { trigger } = open;
      closePanel({ focus: false });
      error.hidden = false;
      error.textContent = 'Cơ sở này không còn phù hợp với lựa chọn mới.';
      if (trigger.isConnected) trigger.focus();
      return;
    }
    const property = dataset.find((item) => item.id === open.propertyId);
    if (!property) {
      closePanel();
      return;
    }
    const allocation = open.next;
    const criteria = open.nextCriteria;
    fillPanel(property, allocation);
    open = {
      propertyId: property.id,
      fingerprint: allocation.fingerprint,
      allocation,
      criteria,
      trigger: open.trigger,
      next: null,
      nextCriteria: null,
    };
    closeBtn.focus({ preventScroll: true });
  }, { signal });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) closePanel();
  }, { signal });

  defaults();
  runSearch({ initial: true });

  return {
    destroy() {
      destroyed = true;
      runId += 1;
      controller.abort();
    },
  };
}
