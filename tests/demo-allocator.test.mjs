import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDataset } from '../assets/portfolio/demo/data.js';
import { DemoError, parseStay, splitParties, quote, searchProperties } from '../assets/portfolio/demo/allocator.js';
import { fingerprint, selectionChanged } from '../assets/portfolio/demo/fingerprint.js';

const TODAY = new Date(2026, 10, 1, 12, 0, 0);
const stay = { checkIn: '2026-12-06', checkOut: '2026-12-09', adults: 2, children: 0, rooms: 1 };

test('parseStay counts nights and rejects bad stays', () => {
  assert.equal(parseStay('2026-12-06', '2026-12-09', TODAY).nights, 3);
  assert.throws(() => parseStay('2026-12-09', '2026-12-06', TODAY), (e) => e instanceof DemoError && e.code === 'INVALID_DATES');
  assert.throws(() => parseStay('2026-12-06', '2027-01-10', TODAY), (e) => e.code === 'MAX_NIGHTS');
  assert.throws(() => parseStay('2025-01-01', '2025-01-03', TODAY), (e) => e.code === 'PAST_DATE');
});

test('splitParties distributes adults and children deterministically', () => {
  assert.deepEqual(splitParties(2, 0, 1), [{ adults: 2, children: 0, guests: 2 }]);
  assert.deepEqual(splitParties(4, 2, 2), [
    { adults: 2, children: 1, guests: 3 },
    { adults: 2, children: 1, guests: 3 },
  ]);
  assert.deepEqual(splitParties(3, 0, 2), [
    { adults: 2, children: 0, guests: 2 },
    { adults: 1, children: 0, guests: 1 },
  ]);
  assert.throws(() => splitParties(1, 0, 2), (e) => e.code === 'ROOMS_OVER_ADULTS');
});

test('quote prices a standard room with tax and fee', () => {
  const property = { ...buildDataset()[0], basePrice: 2_000_000 };
  const online = quote(property, { ...stay, paymentTiming: 'PAY_ONLINE' }, { inventory: () => 4, today: TODAY });
  assert.equal(online.rooms.length, 1);
  assert.equal(online.rooms[0].roomTypeId, 'STD');
  assert.equal(online.subtotal, 6_000_000);
  assert.equal(online.tax, 480_000);
  assert.equal(online.fee, 300_000);
  assert.equal(online.total, 6_780_000);
  assert.match(online.fingerprint, /^[0-9a-f]{8}$/);
});

test('at-property adds 2% before tax and fee', () => {
  const property = { ...buildDataset()[0], basePrice: 2_000_000 };
  const at = quote(property, { ...stay, paymentTiming: 'PAY_AT_PROPERTY' }, { inventory: () => 4, today: TODAY });
  assert.equal(at.subtotal, 6_120_000);
  assert.equal(at.tax, 489_600);
  assert.equal(at.fee, 306_000);
  assert.equal(at.total, 6_915_600);
});

test('no allocation for a party larger than every room or zero inventory', () => {
  const property = buildDataset()[0];
  assert.equal(quote(property, { ...stay, adults: 5, paymentTiming: 'ANY' }, { inventory: () => 4, today: TODAY }), null);
  assert.equal(quote(property, { ...stay, paymentTiming: 'ANY' }, { inventory: () => 0, today: TODAY }), null);
});

test('search returns at most 3 active properties sorted by total', () => {
  const data = buildDataset();
  const results = searchProperties(data, { ...stay, paymentTiming: 'ANY' }, { inventory: () => 4, today: TODAY });
  assert.ok(results.length <= 3);
  assert.ok(results.every((r) => r.property.status === 'ACTIVE'));
  const totals = results.map((r) => r.allocation.total);
  assert.deepEqual(totals, [...totals].sort((a, b) => a - b));
});

test('fingerprint matches the FNV-1a vector and selectionChanged compares it', () => {
  assert.equal(
    fingerprint({ propertyId: 1, roomTypeIds: ['STD'], checkIn: '2026-12-10', checkOut: '2026-12-13', paymentTiming: 'PAY_ONLINE' }),
    '513b2c20',
  );
  const a = { propertyId: 1, fingerprint: '513b2c20' };
  assert.equal(selectionChanged(a, { propertyId: 1, fingerprint: '513b2c20' }), false);
  assert.equal(selectionChanged(a, { propertyId: 1, fingerprint: 'c3e7d7b4' }), true);
  assert.equal(selectionChanged(a, null), true);
});

test('search is fast enough for 30 properties', () => {
  const data = buildDataset();
  const criteria = { checkIn: '2026-12-06', checkOut: '2026-12-09', adults: 4, children: 2, rooms: 2, paymentTiming: 'ANY' };
  const t0 = performance.now();
  for (let i = 0; i < 10; i++) searchProperties(data, criteria, { today: TODAY });
  const ms = (performance.now() - t0) / 10;
  assert.ok(ms < 50, `search took ${ms.toFixed(1)}ms`);
});
