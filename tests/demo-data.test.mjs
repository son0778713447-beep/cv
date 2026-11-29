import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDataset, inventoryFor, ROOM_TYPES, TAX_RATE, SERVICE_FEE_RATE } from '../assets/portfolio/demo/data.js';

test('dataset has 30 properties, 120 room types and the seed statuses', () => {
  const data = buildDataset();
  assert.equal(data.length, 30);
  assert.equal(data.reduce((n, p) => n + p.roomTypes.length, 0), 120);
  assert.equal(data.filter((p) => p.status === 'ACTIVE').length, 27);
  assert.deepEqual(
    data.filter((p) => p.status !== 'ACTIVE').map((p) => p.status).sort(),
    ['DRAFT', 'PENDING_REVIEW', 'SUSPENDED'],
  );
  assert.deepEqual(data.map((p) => p.id), Array.from({ length: 30 }, (_, i) => i + 1));
});

test('room types and rates are fixed', () => {
  assert.deepEqual(
    ROOM_TYPES.map((r) => [r.id, r.capacity, r.multiplier]),
    [['STD', 2, 1], ['DLX', 2, 1.35], ['FAM', 4, 1.8], ['STE', 3, 2.4]],
  );
  assert.equal(TAX_RATE, 0.08);
  assert.equal(SERVICE_FEE_RATE, 0.05);
});

test('inventory is deterministic, in range, and includes sold-out nights', () => {
  const a = inventoryFor(1, 'STD', '2026-12-06');
  const b = inventoryFor(1, 'STD', '2026-12-06');
  assert.equal(a, b);
  assert.ok(a >= 0 && a <= 6);
  const values = new Set();
  for (let d = 1; d <= 30; d++) {
    values.add(inventoryFor(1, 'STD', `2026-12-${String(d).padStart(2, '0')}`));
  }
  assert.ok(values.has(0));
  assert.ok([...values].some((v) => v >= 2));
});

test('two builds are identical and use the verified CSV names', () => {
  const a = buildDataset();
  assert.deepEqual(a, buildDataset());
  assert.equal(a[0].name, 'Silverland Yen Hotel');
  assert.equal(a[0].address, '73-75 Thủ Khoa Huân, Thành phố Hồ Chí Minh');
  assert.equal(a[29].name, 'Hotel Continental Saigon');
});
