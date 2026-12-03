import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('homepage shell uses the new design system', () => {
  assert.match(html, /<html lang="vi">/);
  assert.match(html, /assets\/portfolio\/tokens\.css/);
  assert.match(html, /assets\/portfolio\/base\.css/);
  assert.match(html, /assets\/portfolio\/home\.css/);
  assert.match(html, /assets\/portfolio\/home\.js/);
  assert.match(html, /assets\/portfolio\/projects\.css/);
  assert.match(html, /assets\/portfolio\/projects\.js/);
  assert.doesNotMatch(html, /assets\/system\.css/);
  assert.doesNotMatch(html, /assets\/layout\/layout\.css/);
  assert.match(html, /class="skip"/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /Nguyễn/);
  assert.match(html, /Trường Sơn/);
  assert.match(html, /data-moment="cursor-spotlight"/);
  assert.match(html, /data-rv="heading"/);
});

const js = readFileSync(new URL('../assets/portfolio/home.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../assets/portfolio/home.css', import.meta.url), 'utf8');

test('home nav focuses the chosen section and tracks the page boundaries', () => {
  for (const id of ['du-an', 'kinh-nghiem', 'ky-nang', 'lien-he']) {
    assert.match(html, new RegExp(`id="${id}"[^>]*tabindex="-1"`));
  }
  assert.match(js, /const activate = \(id\)/);
  assert.match(js, /activate\(sections\[sections\.length - 1\]\.id\)/);
  assert.match(js, /target\.focus\(\{ preventScroll: true \}\)/);
  assert.match(js, /scrollY \+ innerHeight >= document\.documentElement\.scrollHeight - 4/);
  assert.match(css, /main > section\[tabindex="-1"\]:focus\s*\{[^}]*outline:\s*none/);
});
