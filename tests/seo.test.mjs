import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const detail = readFileSync(new URL('../du-an/system-room-booking/index.html', import.meta.url), 'utf8');
const sitemap = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
const robots = readFileSync(new URL('../robots.txt', import.meta.url), 'utf8');

test('home has the approved SEO and Person JSON-LD', () => {
  assert.match(home, /<title>Nguyễn Trường Sơn — Backend Developer, \.NET & Web<\/title>/);
  assert.match(home, /rel="canonical" href="https:\/\/son0778713447-beep\.github\.io\/cv\/"/);
  assert.match(home, /property="og:image" content="https:\/\/son0778713447-beep\.github\.io\/cv\/share\.png"/);
  assert.match(home, /"@type": "Person"/);
  assert.match(home, /"name": "Nguyễn Trường Sơn"/);
});

test('detail has the approved SEO and SoftwareSourceCode JSON-LD', () => {
  assert.match(detail, /<title>SystemRoomBookingManagement — Case study module tìm kiếm \| Nguyễn Trường Sơn<\/title>/);
  assert.match(detail, /rel="canonical" href="https:\/\/son0778713447-beep\.github\.io\/cv\/du-an\/system-room-booking\/"/);
  assert.match(detail, /"@type": "SoftwareSourceCode"/);
  assert.match(detail, /codeRepository/);
});

test('sitemap, robots and 404 exist', () => {
  assert.match(sitemap, /<loc>https:\/\/son0778713447-beep\.github\.io\/cv\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/son0778713447-beep\.github\.io\/cv\/du-an\/system-room-booking\/<\/loc>/);
  assert.match(robots, /Sitemap: https:\/\/son0778713447-beep\.github\.io\/cv\/sitemap\.xml/);
  assert.ok(existsSync(new URL('../404.html', import.meta.url)));
});
