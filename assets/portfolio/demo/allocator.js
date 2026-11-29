/*
  allocator.js - the demo's copy of the project's search rules: normalise a stay, split a booking into
  parties, try every room-type assignment that fits the party and the nightly inventory, and keep the
  cheapest deterministic one. No Math.random, no clock inside the comparison: the same input gives the
  same rooms, price and fingerprint.

  quote(property, criteria, { inventory, today }) -> Allocation | null
  searchProperties(dataset, criteria, { inventory, today }) -> [{ property, allocation }]
*/
import { inventoryFor, SERVICE_FEE_RATE, TAX_RATE } from './data.js';
import { fingerprint } from './fingerprint.js';

export class DemoError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'DemoError';
    this.code = code;
  }
}

const DAY = 86_400_000;
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIMINGS = ['PAY_AT_PROPERTY', 'PAY_ONLINE'];
const rank = (timing) => TIMINGS.indexOf(timing);

const parseDate = (iso) => {
  const match = ISO.exec(iso || '');
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12);
  if (date.getFullYear() !== Number(match[1]) || date.getMonth() !== Number(match[2]) - 1 || date.getDate() !== Number(match[3])) return null;
  return date;
};

const toIso = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const addDays = (iso, days) => {
  const date = parseDate(iso);
  return toIso(new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, 12));
};

export function parseStay(checkIn, checkOut, today = new Date()) {
  const start = parseDate(checkIn);
  const end = parseDate(checkOut);
  if (!start || !end) throw new DemoError('INVALID_DATES', 'Ngày không hợp lệ.');
  const midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (start < midnight) throw new DemoError('PAST_DATE', 'Ngày nhận phòng không được ở quá khứ.');
  if (end <= start) throw new DemoError('INVALID_DATES', 'Ngày trả phòng phải sau ngày nhận phòng.');
  const nights = Math.round((end - start) / DAY);
  if (nights > 30) throw new DemoError('MAX_NIGHTS', 'Tối đa 30 đêm.');
  return { checkIn: toIso(start), checkOut: toIso(end), nights };
}

export function splitParties(adults, children, rooms) {
  if (!Number.isInteger(adults) || !Number.isInteger(children) || !Number.isInteger(rooms) || adults < 1 || children < 0 || rooms < 1) {
    throw new DemoError('INVALID_PARTY', 'Số khách hoặc số phòng không hợp lệ.');
  }
  if (rooms > adults) throw new DemoError('ROOMS_OVER_ADULTS', 'Số phòng không thể nhiều hơn số người lớn.');
  const baseAdults = Math.floor(adults / rooms);
  const extraAdults = adults % rooms;
  const baseChildren = Math.floor(children / rooms);
  const extraChildren = children % rooms;
  return Array.from({ length: rooms }, (_, index) => {
    const a = baseAdults + (index < extraAdults ? 1 : 0);
    const c = baseChildren + (index < extraChildren ? 1 : 0);
    return { adults: a, children: c, guests: a + c };
  });
}

function bestForTiming(property, parties, stay, timing, inventory) {
  const nights = stay.nights;
  const minAvailability = {};
  for (const room of property.roomTypes) {
    let min = Infinity;
    for (let night = 0; night < nights; night++) {
      min = Math.min(min, inventory(property.id, room.id, addDays(stay.checkIn, night)));
    }
    minAvailability[room.id] = min;
  }

  const nightlyById = {};
  for (const room of property.roomTypes) {
    const base = property.basePrice * room.multiplier;
    nightlyById[room.id] = Math.round(timing === 'PAY_AT_PROPERTY' ? base * 1.02 : base);
  }

  const candidates = parties.map((party) => property.roomTypes
    .filter((room) => room.capacity >= party.guests && minAvailability[room.id] >= 1)
    .sort((a, b) => (a.multiplier - b.multiplier) || a.id.localeCompare(b.id)));

  if (candidates.some((list) => list.length === 0)) return null;

  let best = null;
  const used = {};
  const chosen = [];

  const walk = (index, subtotal) => {
    if (best && subtotal > best.subtotal) return;
    if (index === parties.length) {
      const tuple = chosen.map((room) => room.roomTypeId).sort().join(',');
      if (!best || subtotal < best.subtotal || (subtotal === best.subtotal && tuple < best.tuple)) {
        best = { subtotal, tuple, rooms: chosen.slice() };
      }
      return;
    }
    for (const room of candidates[index]) {
      if ((used[room.id] || 0) + 1 > minAvailability[room.id]) continue;
      used[room.id] = (used[room.id] || 0) + 1;
      chosen.push({
        roomTypeId: room.id,
        roomTypeName: room.name,
        capacity: room.capacity,
        guests: parties[index].guests,
        nightly: nightlyById[room.id],
        subtotal: nightlyById[room.id] * nights,
      });
      walk(index + 1, subtotal + nightlyById[room.id] * nights);
      chosen.pop();
      used[room.id] -= 1;
    }
  };
  walk(0, 0);
  if (!best) return null;

  const tax = Math.round(best.subtotal * TAX_RATE);
  const fee = Math.round(best.subtotal * SERVICE_FEE_RATE);
  return {
    paymentTiming: timing,
    rooms: best.rooms,
    nights,
    subtotal: best.subtotal,
    tax,
    fee,
    total: best.subtotal + tax + fee,
    tuple: best.tuple,
  };
}

export function quote(property, criteria, { inventory = inventoryFor, today = new Date() } = {}) {
  if (!property || property.status !== 'ACTIVE') return null;
  const stay = parseStay(criteria.checkIn, criteria.checkOut, today);
  const parties = splitParties(criteria.adults, criteria.children, criteria.rooms);
  const timings = criteria.paymentTiming && criteria.paymentTiming !== 'ANY' ? [criteria.paymentTiming] : TIMINGS;

  const results = timings
    .map((timing) => bestForTiming(property, parties, stay, timing, inventory))
    .filter(Boolean)
    .sort((a, b) => (a.total - b.total) || (rank(a.paymentTiming) - rank(b.paymentTiming)) || a.tuple.localeCompare(b.tuple));
  if (!results.length) return null;

  const pick = results[0];
  const roomTypeIds = pick.rooms.map((room) => room.roomTypeId);
  return {
    propertyId: property.id,
    paymentTiming: pick.paymentTiming,
    rooms: pick.rooms,
    nights: stay.nights,
    guests: parties.reduce((sum, party) => sum + party.guests, 0),
    roomsCount: parties.length,
    subtotal: pick.subtotal,
    tax: pick.tax,
    fee: pick.fee,
    total: pick.total,
    fingerprint: fingerprint({
      propertyId: property.id,
      roomTypeIds,
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      paymentTiming: pick.paymentTiming,
    }),
  };
}

export function searchProperties(dataset, criteria, { inventory = inventoryFor, today = new Date() } = {}) {
  return dataset
    .filter((property) => property.status === 'ACTIVE')
    .map((property) => ({ property, allocation: quote(property, criteria, { inventory, today }) }))
    .filter((result) => result.allocation)
    .sort((a, b) => (a.allocation.total - b.allocation.total)
      || (rank(a.allocation.paymentTiming) - rank(b.allocation.paymentTiming))
      || (a.property.id - b.property.id))
    .slice(0, 3);
}

export function formatVnd(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' ₫';
}
