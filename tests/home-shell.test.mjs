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
