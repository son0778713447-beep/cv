# Projects Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the approved editorial-gallery projects page at `/du-an/`, refresh the homepage/CV/detail cross-links, and keep every verified number and the one-page CV intact.

**Architecture:** Static HTML/CSS/JS on GitHub Pages. `du-an/index.html` reuses the existing tokens/base/home styles, adds one page stylesheet (`projects.css`) and one small script (`projects.js`) for the sticky index. The existing `home.js` mounts the two moments and the base reveal layer. No framework, no build step.

**Tech Stack:** HTML, CSS, vanilla ES modules, Node `node:test`, Playwright (local QA only), Chrome print-to-PDF.

**Spec:** `docs/superpowers/specs/2026-12-02-projects-page-design.md`

## Global Constraints

- Work on `E:\cv`, branch `main`; no worktree.
- All user-facing copy is Vietnamese, matching the approved mockup `docs/mockups/projects-v2.html`.
- Verified numbers only: 22 tables, 11 files, 1,856 lines, 27 tests, 805 assertions, 117 tests (97 unit + 20 Room), 57 tests, 201 total, 2 signed APKs, SmartAlarm APK 12.9 MB.
- Internship: status only (`Tuần 2/7`, repo private); no link and no internal details.
- Exactly **2** `[data-moment]` on `/du-an/`: `counter-rolls` and `picture-develops` (look `film`). No third moment.
- `cv.pdf` must stay exactly one A4 page; no portrait photo anywhere.
- No new runtime dependencies, frameworks, analytics, or backend.
- Every page must work at 360px without horizontal overflow, under `prefers-reduced-motion: reduce`, and without JavaScript.
- Keep GitHub Pages paths relative except the 404 page's absolute `/cv/` links.

## Review Focus

- **360px layout:** the contact sheet, three-phone triptych and stats must collapse without horizontal scroll. Pinned by the Task 2 QA run at 360×800.
- **No-JS / reduced motion:** headings, stats, images and index links must be readable and final-state. Pinned by the Task 2 QA runs with JS disabled and reduced motion.
- **Private internship:** only week 2/7 and “repo private”; no sweetsoft URL or internal detail. Pinned by the Task 1 test (`doesNotMatch` sweetsoft link).
- **Number integrity:** 201 must equal 27 + 117 + 57; APK size and test splits must match the spec. Pinned by the Task 1 test.
- **Sticky index at page end:** the last chapter must activate and the progress line must clamp at 100%. Pinned by the Task 2 QA run scrolled to the bottom.

---

### Task 1: Projects page markup and content

**Files:**
- Create: `tests/projects-page.test.mjs`
- Create: `du-an/index.html`
- Create: `assets/portfolio/projects.css` (skeleton comment only in this task)
- Create: `assets/portfolio/projects.js` (no-op skeleton in this task)

**Interfaces:**
- Consumes: `assets/portfolio/tokens.css`, `base.css`, `home.css`, `home.js`, `assets/moments/moments.js`; images in `project/apps/` and `project/search-800.png`.
- Produces: section IDs `p-01`…`p-04`, classes `.p-index`, `.p-chapters`, `.p-feature`, `.p-contact`; exactly two `[data-moment]` attributes; `CollectionPage` JSON-LD with `numberOfItems: 5`.

- [ ] **Step 1: Write the failing test**

Create `tests/projects-page.test.mjs`:

```js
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
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `node --test tests/projects-page.test.mjs`
Expected: FAIL with `ENOENT: no such file or directory ... du-an/index.html`.

- [ ] **Step 3: Create the page from the approved mockup**

Create `du-an/index.html` by copying the structure and copy of `docs/mockups/projects-v2.html`, then apply these path/metadata changes:

- `<link>` and `<script>` paths: `../assets/...`, `../cv.pdf`, `../index.html`, `../project/...`, `system-room-booking/`.
- Nav: `Trang chủ` → `../index.html`; `Dự án` → `./` with `aria-current="page"`; `Case study` → `system-room-booking/`; `Tải CV` → `../cv.pdf`.
- Brand → `../index.html`; footer GitHub link unchanged.
- Add the full head metadata: canonical `https://son0778713447-beep.github.io/cv/du-an/`, description, `og:type=website`, `og:url`, `og:title`, `og:description`, `og:image` → `https://son0778713447-beep.github.io/cv/share-du-an.png`, `twitter:card`, `theme-color`, and `CollectionPage` + `ItemList` JSON-LD with five `ListItem`s.
- Keep the internship band exactly: `Đang xây dựng · Repo private`, `Đề tài thực tập .NET tại Sweetsoft — tuần 2/7.`, two of seven bars lit. No link around Sweetsoft.
- Keep exactly the two moments: `.p-stats` with `data-moment="counter-rolls"` and the featured `.browser__body` with `data-moment="picture-develops"` + `data-moment-opts='{"look":"film"}'`.
- Images: contact sheet uses `../project/search-800.png` and the three `../project/apps/...` phones; app chapters use the remaining two phones. All have `width`, `height`, Vietnamese alt text; below-fold images add `loading="lazy" decoding="async"`.

Create the two skeletons so the page references resolve:

```css
/* projects.css — editorial layout for /du-an/ */
```

```js
/* projects.js — sticky index for /du-an/ */
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `node --test tests/projects-page.test.mjs`
Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add du-an/index.html assets/portfolio/projects.css assets/portfolio/projects.js tests/projects-page.test.mjs docs/superpowers/specs/2026-12-02-projects-page-design.md docs/superpowers/plans/2026-12-02-projects-page.md
git commit -m "Them trang du an voi nam du an"
```

---

### Task 2: Editorial styles, sticky index and responsive QA

**Files:**
- Modify: `assets/portfolio/projects.css`
- Modify: `assets/portfolio/projects.js`
- Modify: `tests/projects-page.test.mjs`

**Interfaces:**
- Consumes: the markup/classes from Task 1.
- Produces: `.p-index a[aria-current="true"]` state, `--p-progress` custom property on `.p-index ol`, and the responsive breakpoints 1023/900/639.

- [ ] **Step 1: Add failing wiring assertions**

Append to `tests/projects-page.test.mjs`:

```js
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
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `node --test tests/projects-page.test.mjs`
Expected: FAIL on the first missing selector.

- [ ] **Step 3: Implement the visual system and index**

Replace `assets/portfolio/projects.css` with the content of `docs/mockups/projects-v2.css`. Keep these decisions:

- Hero: top rule with `Dự án · 2025 — 2026` / `05 dự án · 03 nền tảng`; H1 `clamp(50px, 7vw, 98px)`; stats row with 3 columns.
- Contact sheet: `.p-contact` on `--surface` with dot grid; browser print `min(42vw, 520px)` rotated -1.2deg; phones `clamp(112px, 11vw, 164px)` with three rotations; hover straightens all prints.
- Body: `.p-body` grid `190px minmax(0, 1fr)`; `.p-index` sticky at `top: 104px`; progress line via `.p-index ol::after { height: var(--p-progress, 0%) }`.
- Chapters: `gap: clamp(60px, 7vw, 100px)`; featured `.p-feature` dark (`--ink-bg`/`--ink-ink`), 2 columns; app chapters 2 columns, reverse for AppQuanLy; drills 40px / 1fr / auto.
- Responsive exactly as the mockup: at 1023px hide `.p-index`, stack hero/feature/app/chapter grids; at 900px hide the third contact-sheet phone; at 639px make the contact sheet a 2-column grid with the browser full width, captions static, phone width 96px, feature padding 20px.
- Reduced motion: stop the pulse, print/phone transitions.

Replace `assets/portfolio/projects.js` with the mockup script, keeping the guard:

```js
function initIndex() {
  const links = [...document.querySelectorAll('.p-index a[href^="#"]')];
  const sections = links.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const fill = document.querySelector('.p-index ol');
  if (!links.length || !sections.length) return;

  const activate = (id) => {
    for (const link of links) {
      if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) activate(entry.target.id);
  }, { rootMargin: '-32% 0px -58% 0px', threshold: 0 });
  sections.forEach((section) => io.observe(section));

  if (!fill) return;
  const onScroll = () => {
    const first = sections[0].getBoundingClientRect();
    const last = sections[sections.length - 1].getBoundingClientRect();
    const start = first.top + scrollY - innerHeight * 0.32;
    const end = last.bottom + scrollY - innerHeight * 0.58;
    const p = end > start ? (scrollY - start) / (end - start) : 0;
    fill.style.setProperty('--p-progress', `${Math.max(0, Math.min(1, p)) * 100}%`);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initIndex, { once: true });
} else {
  initIndex();
}
```

- [ ] **Step 4: Run the node tests**

Run: `node --test tests/projects-page.test.mjs`
Expected: PASS (2 tests).

- [ ] **Step 5: Browser QA at desktop and mobile**

Start the server if needed: `D:\xampp1\php\php.exe -S 127.0.0.1:8123 -t E:\cv`.

Create a temporary Playwright script (not committed) that opens `http://127.0.0.1:8123/du-an/` at 1440×900 and 390×844 and checks:

- `document.documentElement.scrollWidth - clientWidth === 0`.
- `document.documentElement.dataset.momentsReady === '2'` and no `data-moments-over`.
- No console errors or failed requests.
- All images complete after scrolling to the bottom.
- At top, `aria-current` is on `#p-01`; after scrolling to `#p-02`, on `#p-02`; at the bottom, on `#p-04`.
- `.p-index ol` `--p-progress` parses to 0–100%.
- Under `prefers-reduced-motion: reduce`, stats read `5`, `201`, `2` and the featured image is visible.
- With JavaScript disabled, the h1, all five project links and the internship band are visible.

Expected: all checks true; fix CSS/JS and re-run until clean.

- [ ] **Step 6: Commit**

```bash
git add assets/portfolio/projects.css assets/portfolio/projects.js tests/projects-page.test.mjs
git commit -m "Dung giao dien editorial cho trang du an"
```

---

### Task 3: Homepage card refresh and skills

**Files:**
- Modify: `tests/home-content.test.mjs`
- Modify: `index.html`
- Modify: `assets/portfolio/home.css`

**Interfaces:**
- Consumes: `/du-an/` from Task 1; existing `.repo`, `.repo-grid`, `.link-arrow` styles.
- Produces: nav `Dự án` → `du-an/`; three cards SmartAlarm/AppQuanLy/MaNguonMo; “Xem tất cả dự án” link; skills Kotlin/Firebase/Room/GitHub Actions/Android Studio.

- [ ] **Step 1: Update the failing test**

In `tests/home-content.test.mjs`, replace the AndroidProgramming link assertion with:

```js
assert.match(html, /href="du-an\/"/);
assert.match(html, /SmartAlarmReminder/);
assert.match(html, /117/);
assert.match(html, /57/);
assert.match(html, /Kotlin/);
assert.match(html, /GitHub Actions/);
assert.match(html, /Xem tất cả dự án/);
assert.doesNotMatch(html, /65133051-AndroidProgramming/);
```

Keep the existing section IDs, counter numbers, case study link, Sweetsoft, week 2, university and email assertions.

- [ ] **Step 2: Run the test and confirm it fails**

Run: `node --test tests/home-content.test.mjs`
Expected: FAIL on `href="du-an/"` or `SmartAlarmReminder`.

- [ ] **Step 3: Edit `index.html`**

- Nav: `<a href="du-an/">Dự án</a>` (hero CTA stays `#du-an`).
- Section heading:

```html
<h2 id="du-an-h" data-rv="heading">Một đồ án sâu.<br>Vài app<br><em>đã kiểm thử.</em></h2>
```

- Lead: “Đồ án nhóm ba người: tôi viết trọn module tìm kiếm. Bên cạnh đó là hai app Android đã build lại, có test và APK, cùng vài bài tập còn giữ trong repo.”
- Replace the three `.repo` cards in this order:
  1. SmartAlarmReminder → `https://github.com/son0778713447-beep/SmartAlarmReminder`; copy “Nhắc lịch và báo thức exact alarm trên Android: Room, Hilt, hoãn và khôi phục sau reboot.”; meta `Kotlin · Compose · Room · 117 test`.
  2. AppQuanLyChiTieu → existing repo URL; copy “Quản lý chi tiêu Android: Firestore transaction, tìm kiếm không dấu, xuất CSV, giao diện sáng/tối.”; meta `Java · Firebase · 57 test · APK v1.0.0`.
  3. MaNguonMo_CNTT2 → unchanged.
- After `.repo-grid`:

```html
<p class="section__more rv-rise"><a href="du-an/">Xem tất cả dự án <span aria-hidden="true">→</span></a></p>
```

- Skills:
  - Languages: `PHP`, `JavaScript`, `Kotlin`, `Java`, `C#` (learned), `C/C++` (learned).
  - Data: add `Firebase/Firestore`, `Room`; keep MySQL, parameterized queries, composite index, SQL Server (learned).
  - Tools: add `GitHub Actions`, `Android Studio`; keep Git, GitHub, Composer, PHPUnit, VS Code.
  - Legend: “Đã dùng trong dự án”.
- Meta description: add “hai app Android 117 và 57 test, 2 APK đã ký”; JSON-LD Person add `"knowsAbout": ["PHP", "JavaScript", "Kotlin", "Android", "MySQL", "Firebase", ".NET"]`.

- [ ] **Step 4: Add the section link style**

In `assets/portfolio/home.css` add:

```css
.section__more { margin-top: 26px; }
.section__more a {
  display: inline-flex; align-items: center; gap: 8px;
  padding-bottom: 3px; border-bottom: 1px solid var(--accent);
  color: var(--ink); font-size: 12.5px; font-weight: 600; text-decoration: none;
}
.section__more a:hover { color: var(--accent-text); }
```

- [ ] **Step 5: Run the test**

Run: `node --test tests/home-content.test.mjs`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add index.html assets/portfolio/home.css tests/home-content.test.mjs
git commit -m "Cap nhat du an va ky nang tren trang chu"
```

---

### Task 4: Case-study cross-links

**Files:**
- Modify: `tests/detail-proof.test.mjs`
- Modify: `du-an/system-room-booking/index.html`

**Interfaces:**
- Consumes: `/du-an/` from Task 1.
- Produces: detail nav link `../../du-an/`, “Các dự án khác” → `../../du-an/`, SmartAlarm repo card.

- [ ] **Step 1: Update the failing test**

In `tests/detail-proof.test.mjs`, replace `assert.match(html, /href="\.\.\/\.\.\/#du-an"/);` with:

```js
assert.match(html, /href="\.\.\/\.\.\/du-an\/"/);
assert.match(html, /SmartAlarmReminder/);
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `node --test tests/detail-proof.test.mjs`
Expected: FAIL on the new link.

- [ ] **Step 3: Edit the detail page**

- Nav: add `<a href="../../du-an/">Dự án</a>` between “Trang chủ” and “Tải CV”.
- Next links: change `<a href="../../#du-an">` to `<a href="../../du-an/">`.
- In `.d-next__repos`, add as the first card:

```html
<a class="d-next__repo" href="https://github.com/son0778713447-beep/SmartAlarmReminder" target="_blank" rel="noopener">
  <span class="d-next__repo-name">SmartAlarmReminder</span>
  <span class="d-next__repo-desc">Nhắc lịch và báo thức exact alarm trên Android: Room, Hilt, hoãn và khôi phục sau reboot.</span>
  <span class="d-next__repo-meta">Kotlin · Compose · 117 test ↗</span>
</a>
```

- [ ] **Step 4: Run the test**

Run: `node --test tests/detail-proof.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add du-an/system-room-booking/index.html tests/detail-proof.test.mjs
git commit -m "Noi case study voi trang du an"
```

---

### Task 5: One-page CV refresh

**Files:**
- Modify: `tests/cv.test.mjs`
- Modify: `cv-print.html`
- Modify: `cv.pdf` (regenerated)

**Interfaces:**
- Consumes: verified facts from the spec.
- Produces: CV text containing SmartAlarmReminder, 117, 57, Kotlin; no AndroidProgramming; one A4 page.

- [ ] **Step 1: Update the failing test**

In `tests/cv.test.mjs`, replace the `AndroidProgramming` assertion with:

```js
assert.match(html, /SmartAlarmReminder/);
assert.match(html, /117/);
assert.match(html, /57/);
assert.match(html, /Kotlin/);
assert.doesNotMatch(html, /AndroidProgramming/);
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `node --test tests/cv.test.mjs`
Expected: FAIL on `SmartAlarmReminder`.

- [ ] **Step 3: Edit `cv-print.html`**

- Summary: append “Hai app Android có test/CI: 117 và 57 test, 2 APK đã ký.”
- Skills:
  - Languages: add `Kotlin`; remove `learned` from `Java`.
  - Data: add `Firebase/Firestore`, `Room`.
  - Tools: add `GitHub Actions`, `Android Studio`.
  - Legend: “đã dùng trong dự án”.
- “Dự án khác” becomes:
  - `SmartAlarmReminder` — Kotlin/Compose/Room/Hilt; 97 unit + 20 Room test; APK 12,9 MB đã ký.
  - `65133051-AppQuanLyChiTieu` — Java/Firebase; 57 test; CI; APK v1.0.0.
  - `MaNguonMo_CNTT2` — 34 tệp PHP.
- Footer: `Cập nhật 12/2026`.

- [ ] **Step 4: Run the test**

Run: `node --test tests/cv.test.mjs`
Expected: PASS.

- [ ] **Step 5: Regenerate and verify the PDF**

Create a temporary Playwright script:

```js
import { chromium } from 'playwright-core';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const page = await browser.newPage();
await page.goto('file:///E:/cv/cv-print.html', { waitUntil: 'networkidle' });
await page.pdf({ path: 'E:/cv/cv.pdf', preferCSSPageSize: true, printBackground: true });
await browser.close();
```

Run it, then:

```powershell
node C:\Users\ADMIN\AppData\Local\Temp\opencode\pdfinfo.mjs E:\cv\cv.pdf
& "C:\Program Files\Git\mingw64\bin\pdftotext.exe" E:\cv\cv.pdf -
node -e "const b=require('fs').readFileSync('E:/cv/cv.pdf').toString('latin1'); console.log('URI', (b.match(/\/URI/g)||[]).length); console.log('images', (b.match(/\/Subtype\s*\/Image/g)||[]).length); console.log('portfolio', b.includes('https://son0778713447-beep.github.io/cv/'))"
```

Expected: `countEntry: 1`; MediaBox `594.96 x 841.92`; text contains `SmartAlarmReminder`, `117`, `57`, `Kotlin`, `Tuần 2/7`; no `AndroidProgramming`; `URI` at least 20; `images` 0; `portfolio` true. If the page count is 2, shorten the summary first, then drop the two query/index skill chips; never remove facts.

- [ ] **Step 6: Commit**

```bash
git add cv-print.html cv.pdf tests/cv.test.mjs
git commit -m "Cap nhat CV voi hai app Android"
```

---

### Task 6: SEO image, sitemap and 404

**Files:**
- Create: `docs/og/projects.html`
- Create: `share-du-an.png`
- Modify: `du-an/index.html` (only if OG tags were placeholders)
- Modify: `sitemap.xml`
- Modify: `404.html`
- Modify: `tests/seo.test.mjs`

**Interfaces:**
- Consumes: `/du-an/` page from Task 1.
- Produces: 1200×630 `share-du-an.png`; sitemap URL; 404 link; SEO test coverage.

- [ ] **Step 1: Update the failing test**

In `tests/seo.test.mjs`:

```js
const projects = readFileSync(new URL('../du-an/index.html', import.meta.url), 'utf8');
const notFound = readFileSync(new URL('../404.html', import.meta.url), 'utf8');

test('projects page has SEO, CollectionPage JSON-LD, sitemap and 404 link', () => {
  assert.match(projects, /<title>Dự án — Nguyễn Trường Sơn \| Web, Android & Backend<\/title>/);
  assert.match(projects, /rel="canonical" href="https:\/\/son0778713447-beep\.github\.io\/cv\/du-an\/"/);
  assert.match(projects, /property="og:image" content="https:\/\/son0778713447-beep\.github\.io\/cv\/share-du-an\.png"/);
  assert.match(projects, /"@type": "CollectionPage"/);
  assert.match(projects, /"numberOfItems": 5/);
  assert.match(sitemap, /<loc>https:\/\/son0778713447-beep\.github\.io\/cv\/du-an\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-12-02<\/lastmod>/);
  assert.match(notFound, /href="\/cv\/du-an\/"/);
  assert.ok(existsSync(new URL('../share-du-an.png', import.meta.url)));
});
```

- [ ] **Step 2: Run the test and confirm it fails**

Run: `node --test tests/seo.test.mjs`
Expected: FAIL on the missing sitemap URL or image.

- [ ] **Step 3: Build the OG image**

Create `docs/og/projects.html` as a 1200×630 card in the editorial style: paper background, brand mark, mono tag `Dự án · 2025—2026`, H1 “Năm dự án. / Ba nền tảng. / Một cách làm.” with the last line italic `#B83A12`, stats `5 / 201 / 2`, bottom rule with `son0778713447-beep.github.io/cv/du-an`. Use the same fonts as `docs/og/home.html`.

Screenshot it with Playwright at 1200×630 to `E:\cv\share-du-an.png` (viewport 1200×630, `deviceScaleFactor: 1`, wait for `networkidle`).

- [ ] **Step 4: Update sitemap and 404**

- `sitemap.xml`: set `lastmod` `2026-12-02` on the home and case-study URLs; add:

```xml
<url>
  <loc>https://son0778713447-beep.github.io/cv/du-an/</loc>
  <lastmod>2026-12-02</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.9</priority>
</url>
```

- `404.html`: add `<li><a href="/cv/du-an/">Xem dự án <span>→</span></a></li>` to `.e404__links`.

- [ ] **Step 5: Run the test**

Run: `node --test tests/seo.test.mjs`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add docs/og/projects.html share-du-an.png sitemap.xml 404.html tests/seo.test.mjs
git commit -m "Them SEO va anh chia se cho trang du an"
```

---

### Task 7: Full QA, deploy and cleanup

**Files:**
- Modify: `docs/superpowers/specs/2026-12-02-projects-page-design.md` (only if implementation deviates)
- Modify: `.superpowers/sdd/2026-11-29-portfolio-redesign/progress.md` (append the completion record)

**Interfaces:**
- Consumes: every deliverable above.
- Produces: green suite, six-viewport QA evidence, Lighthouse scores, live URLs.

- [ ] **Step 1: Run the full suite**

Run: `npm test`
Expected: all tests pass (23–24).

- [ ] **Step 2: Six-viewport QA**

Run the local server and a Playwright matrix over `/`, `/du-an/`, `/du-an/system-room-booking/` at 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 360×800. Check for each page:

- horizontal overflow 0;
- no console errors or failed requests;
- all images load after a full scroll;
- headings split and settle; home and detail replay on leave/return;
- mobile menu opens, Escape closes, focus returns;
- `/du-an/` index active state and progress line correct at top/middle/bottom;
- reduced-motion run: no animation, stats final, images visible;
- JS-disabled run: all content readable, links present.

Expected: all clean. Fix and re-run if not.

- [ ] **Step 3: Lighthouse**

Run Lighthouse on `/du-an/` and `/` (headless Chrome). Expected: performance ≥90, accessibility/best-practices/SEO 100. Record the scores in the progress ledger.

- [ ] **Step 4: Push and verify live**

```bash
git push origin main
```

Wait for GitHub Pages, then verify:

- `https://son0778713447-beep.github.io/cv/du-an/` returns 200 and contains `Năm dự án`.
- `https://son0778713447-beep.github.io/cv/share-du-an.png` returns 200.
- `https://son0778713447-beep.github.io/cv/sitemap.xml` contains `/cv/du-an/`.
- `https://son0778713447-beep.github.io/cv/404.html` contains `/cv/du-an/`.
- Home nav “Dự án” resolves to `/cv/du-an/`; detail nav resolves there too.
- `https://son0778713447-beep.github.io/cv/cv.pdf` is 1 page and contains the new text.

- [ ] **Step 5: Cleanup**

- Stop the PHP server on port 8123 (PID 2556 if still running).
- Close every browser tab opened for viewing.
- Leave the mockup files and screenshots untracked unless they are useful references; do not commit them with production.

- [ ] **Step 6: Append the completion record**

Append a dated entry to `.superpowers/sdd/2026-11-29-portfolio-redesign/progress.md` with the commit range, test count, QA matrix, Lighthouse scores, live URLs, and any rulings. Commit only that ledger change if it is tracked:

```bash
git add .superpowers/sdd/2026-11-29-portfolio-redesign/progress.md
git commit -m "Ghi lai ket qua trien khai trang du an"
git push origin main
```
