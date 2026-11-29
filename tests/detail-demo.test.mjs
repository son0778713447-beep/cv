import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../du-an/system-room-booking/index.html', import.meta.url), 'utf8');

test('case study shell has hero, demo and no-js fallback', () => {
  assert.match(html, /<html lang="vi"/);
  assert.match(html, /Tìm phòng\. Giữ giá\. Kiểm thử\./);
  for (const id of ['demo', 'boi-canh', 'phan-toi-viet', 'quyet-dinh', 'kiem-thu', 'gioi-han']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /data-demo/);
  for (const name of ['checkIn', 'checkOut', 'adults', 'children', 'rooms']) {
    assert.match(html, new RegExp(`name="${name}"`));
  }
  assert.match(html, /<noscript>/);
  assert.match(html, /project\/search-800\.png/);
  assert.match(html, /href="\.\.\/\.\.\/index\.html"/);
  assert.match(html, /assets\/portfolio\/demo\/demo\.js/);
});
