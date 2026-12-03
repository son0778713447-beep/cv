import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const detail = readFileSync(new URL('../du-an/system-room-booking/index.html', import.meta.url), 'utf8');
const redirect = readFileSync(new URL('../du-an/index.html', import.meta.url), 'utf8');

test('homepage work index lists five projects with verified numbers and both APKs', () => {
  assert.match(html, /<html lang="vi">/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);

  for (const id of ['p-01', 'p-02', 'p-03', 'p-04']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const href of [
    'du-an/system-room-booking/',
    'https://github.com/son0778713447-beep/SmartAlarmReminder',
    'https://github.com/son0778713447-beep/65133051-AppQuanLyChiTieu',
    'https://github.com/son0778713447-beep/65133051-AndroidProgramming',
    'https://github.com/son0778713447-beep/MaNguonMo_CNTT2',
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  for (const apk of [
    'https://github.com/son0778713447-beep/SmartAlarmReminder/releases/download/v1.0.0/SmartAlarmReminder-1.0.0.apk',
    'https://github.com/son0778713447-beep/65133051-AppQuanLyChiTieu/releases/download/v1.0.0/QuanLyChiTieu-v1.0.0.apk',
  ]) {
    assert.ok(html.includes(`href="${apk}"`), apk);
  }
  for (const n of ['22 bảng', '11 tệp', '1.856', '27 test', '805 assertion', '117', '97 unit + 20 Room', '57', '12,9 MB']) {
    assert.ok(html.includes(n), n);
  }
  assert.match(html, /<strong>5<\/strong><span>dự án<\/span>/);
  assert.match(html, /<strong>201<\/strong><span>bài test đã viết<\/span>/);
  assert.match(html, /<strong>2<\/strong><span>APK đã ký<\/span>/);
  assert.equal(27 + 117 + 57, 201);
  assert.equal(97 + 20, 117);
  assert.match(html, /CASE STUDY/);
  assert.doesNotMatch(html, /LIVE DEMO/);
  assert.doesNotMatch(html, /systemroombooking\.local/);
  assert.match(html, /tuần 2\/7/i);
  assert.doesNotMatch(html, /href="du-an\/"/);
  assert.doesNotMatch(html, /Xem tất cả dự án/);

  assert.match(html, /data-moment="cursor-spotlight"/);
  assert.match(html, /data-moment="counter-rolls"/);
  assert.match(html, /data-moment="picture-develops"/);
  assert.equal((html.match(/data-moment="/g) || []).length, 3);
  assert.match(html, /"@type": "ItemList"/);
  assert.match(html, /"numberOfItems": 5/);
  assert.match(html, /assets\/portfolio\/projects\.css/);
  assert.match(html, /assets\/portfolio\/projects\.js/);
});

const css = readFileSync(new URL('../assets/portfolio/projects.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('../assets/portfolio/projects.js', import.meta.url), 'utf8');

test('homepage work index keeps the editorial layout and sticky index', () => {
  for (const selector of ['.p-index', '.p-feature', '.p-app', '.p-drill', '.p-body--home']) {
    assert.ok(css.includes(selector), selector);
  }
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\.p-feature:hover \.browser \{ transform: rotate\(1deg\)/);
  assert.match(css, /\.p-app__visual:hover \.p-phone--back \{ transform: rotate\(-7deg\)/);
  assert.match(css, /\.p-drill:hover \{ padding-left: 0/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /aria-current/);
  assert.match(js, /--p-progress/);
});

test('projects index returns to the first chapter above the first band', () => {
  assert.match(js, /scrollY < start/);
  assert.match(js, /activate\(sections\[0\]\.id\)/);
});

test('old projects index redirects to the homepage work section', () => {
  assert.match(redirect, /http-equiv="refresh" content="0; url=\.\.\/#du-an"/);
  assert.match(redirect, /location\.replace\('\.\.\/#du-an'\)/);
  assert.match(redirect, /name="robots" content="noindex/);
  assert.doesNotMatch(redirect, /id="p-01"/);
  assert.match(detail, /href="\.\.\/\.\.\/index\.html#du-an"/);
});
