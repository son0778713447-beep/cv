import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const homeCss = readFileSync(new URL('../assets/portfolio/home.css', import.meta.url), 'utf8');

test('hero and app screenshots ship as WebP', () => {
  assert.match(html, /<link rel="preload" as="image" href="project\/hero-search\.webp"[^>]*fetchpriority="high"/);
  assert.match(html, /<picture>\s*<source type="image\/webp"/);
  assert.match(html, /project\/hero-search-800\.webp 800w, project\/hero-search\.webp 1440w/);

  for (const name of [
    'smartalarm-dashboard',
    'smartalarm-detail',
    'smartalarm-alarm',
    'quanlychitieu-light',
    'quanlychitieu-dark',
  ]) {
    assert.ok(html.includes(`src="project/apps/${name}.webp"`), name);
    assert.ok(existsSync(new URL(`../project/apps/${name}.webp`, import.meta.url)), name);
  }
  for (const name of ['hero-search', 'hero-search-800']) {
    assert.ok(existsSync(new URL(`../project/${name}.webp`, import.meta.url)), name);
  }

  assert.match(homeCss, /\.browser__body picture\s*\{[^}]*display:\s*block/);
  assert.match(homeCss, /\.browser__body picture\s*\{[^}]*width:\s*100%/);
  assert.match(homeCss, /\.browser__body picture\s*\{[^}]*height:\s*100%/);
});
