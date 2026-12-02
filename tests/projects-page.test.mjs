import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../du-an/index.html', import.meta.url), 'utf8');

test('projects page lists the five projects with verified numbers and links', () => {
  assert.match(html, /<html lang="vi">/);
  assert.match(html, /<title>Dự án — Nguyễn Trường Sơn \| Web, Android & Backend<\/title>/);
  assert.match(html, /rel="canonical" href="https:\/\/son0778713447-beep\.github\.io\/cv\/du-an\/"/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);

  for (const id of ['p-01', 'p-02', 'p-03', 'p-04']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const href of [
    'system-room-booking/',
    'https://github.com/son0778713447-beep/SmartAlarmReminder',
    'https://github.com/son0778713447-beep/65133051-AppQuanLyChiTieu',
    'https://github.com/son0778713447-beep/65133051-AndroidProgramming',
    'https://github.com/son0778713447-beep/MaNguonMo_CNTT2',
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  for (const n of ['22 bảng', '11 tệp', '1.856', '27 test', '805 assertion', '117', '97 unit + 20 Room', '57', '12,9 MB']) {
    assert.ok(html.includes(n), n);
  }
  assert.match(html, /data-count>5</);
  assert.match(html, /data-count>201</);
  assert.match(html, /data-count>2</);
  assert.match(html, /APK đã ký/);
  assert.match(html, /tuần 2\/7/i);
  assert.equal(27 + 117 + 57, 201);
  assert.equal(97 + 20, 117);
  assert.doesNotMatch(html, /href="[^"]*sweetsoft/i);

  assert.match(html, /data-moment="counter-rolls"/);
  assert.match(html, /data-moment="picture-develops"/);
  assert.equal((html.match(/data-moment="/g) || []).length, 2);
  assert.match(html, /"@type": "CollectionPage"/);
  assert.match(html, /"@type": "ItemList"/);
  assert.match(html, /"numberOfItems": 5/);
  assert.match(html, /assets\/portfolio\/projects\.css/);
  assert.match(html, /assets\/portfolio\/projects\.js/);
});

const css = readFileSync(new URL('../assets/portfolio/projects.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('../assets/portfolio/projects.js', import.meta.url), 'utf8');

test('projects page carries the editorial layout and sticky index', () => {
  for (const selector of ['.p-contact', '.p-index', '.p-feature', '.p-app', '.p-drill']) {
    assert.ok(css.includes(selector), selector);
  }
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /aria-current/);
  assert.match(js, /--p-progress/);
});

test('projects index returns to the first chapter above the first band', () => {
  assert.match(js, /scrollY < start/);
  assert.match(js, /activate\(sections\[0\]\.id\)/);
});
