# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thay CV dài 10 khổ bằng portfolio gọn 3–4 màn hình, một case study riêng có demo tìm kiếm chạy được, và `cv.pdf` mới một trang A4.

**Architecture:** Site tĩnh HTML/CSS/ES module, không build step. Một lớp `tokens/base/reveal` dùng chung; trang chủ và trang case study có CSS/JS riêng. Logic demo tách thành module thuần (data, allocator, fingerprint) để test bằng Node; `demo.js` chỉ lo DOM/form/state. Bốn moment có sẵn (`cursor-spotlight`, `counter-rolls`, `pinned-chapters`, `picture-develops`) được load qua `assets/moments/moments.js`.

**Tech Stack:** HTML5, CSS, vanilla ES modules, Node 24 test runner, PHP 8.2 local server, Chrome headless cho PDF và QA.

**Spec:** `docs/superpowers/specs/2026-11-29-portfolio-redesign-design.md`

## Global Constraints

- GitHub Pages, static, **không build step**; HTML/CSS/JS thuần, ES modules.
- Nội dung tiếng Việt; thuật ngữ kỹ thuật giữ tiếng Anh.
- Số thật: **22 bảng**, **11 tệp**, **1.856 dòng** = 1.623 dòng PHP/view + 98 dòng `search.js` + 135 dòng test; **7 tệp test**, **9 unit + 18 integration**, **805 assertion**.
- Demo: **30 cơ sở**, **120 loại phòng**, 27 `ACTIVE`, 1 `DRAFT`, 1 `PENDING_REVIEW`, 1 `SUSPENDED`.
- Chỉ `SystemRoomBookingManagement` có case study; ba repo còn lại là thẻ nhỏ mở GitHub.
- Không ảnh chân dung; dùng `project/hero-search.png`, `search.png`, `detail.png`.
- Màu: paper `#F5F0E6`, surface `#EAE3D4`, ink `#1E1B16`, accent `#F25C2A`, accent-text `#B83A12`, ink-bg `#1A1712`.
- Font: Fraunces (display), Be Vietnam Pro (text), JetBrains Mono (mono). Không quá 3 family.
- Motion: base reveal chạy lại mỗi lần vào viewport; tối đa 2 moment/trang; reduced motion và no-JS hiện đủ nội dung.
- Demo client-side: không API, không lưu trữ, không đặt phòng thật; mọi chỗ có số liệu mẫu phải ghi rõ.
- Không load `assets/system.css`, `assets/layout/layout.css`, `assets/ui/ui.js` trên trang mới.
- Local server: `php -S 127.0.0.1:8123 -t E:\cv`; live: `https://son0778713447-beep.github.io/cv/`.
- Không gradient cầu vồng, glassmorphism, hero căn giữa + blob, lưới 3 feature card giống nhau, icon chung chung, màu tím/xanh neon, ảnh stock/AI.

## Decisions

- Thêm `package.json` chỉ để Node coi `.js` là ESM và chạy test; không có dependency runtime, không ảnh hưởng GitHub Pages.
- Thêm `assets/portfolio/reveal.js` (lớp reveal dùng chung) và `assets/portfolio/demo/hash.js` (FNV-1a dùng chung) ngoài danh sách file trong spec.
- Nav mobile ẩn link **chỉ khi có `.js`**; no-JS vẫn thấy link. Menu mở full-screen bằng cách thêm `.is-open` vào chính `.nav__links`, không nhân đôi link.
- Demo có thêm lựa chọn `Cả hai` (mặc định) bên cạnh hai lựa chọn thanh toán bắt buộc, để thấy allocator thử cả hai nhánh.
- Thuế demo 8% + phí dịch vụ 5%, khớp seed `003_properties.sql` (spec §8.3 đã sửa theo); nhãn “Dữ liệu mẫu” hiển thị trong demo và panel.
- OG trang chủ: tạo lại `share.png` 1200×630 từ thiết kế mới; OG trang detail dùng `project/search.png` (spec cho phép).
- `pinned-chapters` là con trực tiếp của `<main>` để khớp selector `main > [data-moment]` của moment.
- File map dùng đúng 11 tệp cũ với số dòng `Get-Content.Count`, tổng đúng 1.856:
  `SearchCriteriaFactory.php` 252, `SearchCatalogRepository.php` 436, `DeterministicRoomAllocator.php` 221, `PropertyAllocationService.php` 79, `PropertyAvailabilityService.php` 176, `SearchService.php` 126, `PublicSearchController.php` 232, `views/search/index.php` 52, `views/properties/public/show.php` 49, `public/assets/js/search.js` 98, `tests/Integration/Modules/Search/SearchQueryPlanTest.php` 135.

## Review Focus

Năm loại input/dữ liệu dễ làm hỏng trang hoặc demo, kèm task sở hữu test:

1. **Stay không hợp lệ** — check-out ≤ check-in, quá 30 đêm, hoặc check-in ở quá khứ. Phải báo lỗi rõ, không render kết quả. Test ở Task 4 và Task 5.
2. **Không có phân bổ** — nhóm 5 khách trong 1 phòng, tồn 0 một đêm, hoặc cơ sở không `ACTIVE`. Phải hiện empty state, không crash. Test ở Task 4 và Task 5.
3. **Lựa chọn bị cũ** — đổi ngày/khách/thanh toán sau khi mở panel. Phải hiện `selectionChanged`, giữ nút đặt phòng disabled. Test ở Task 4 và Task 5.
4. **Motion/JS lỗi** — reduced motion, no-JS, hoặc moment module fail. Mọi nội dung phải hiện; pinned chapters stack, terminal hiện đủ, demo có `<noscript>`. Test ở Task 2, 5, 6, 7, 8.
5. **Màn hẹp + chữ Việt dài** — 360px với tên/địa chỉ cơ sở dài, label form, nav. Không tràn ngang; menu và form vẫn dùng được. Test ở Task 2, 5, 6, 7.

---

## File Structure

```
package.json                                  type: module + npm test
index.html                                    trang chủ mới
du-an/system-room-booking/index.html          case study + demo
assets/portfolio/tokens.css                   màu, chữ, spacing, token tương thích moments
assets/portfolio/base.css                     reset, typography, button, link, focus, reveal, print
assets/portfolio/home.css                     layout trang chủ
assets/portfolio/detail.css                   layout case study + override moment
assets/portfolio/reveal.js                    base reveal dùng chung (split/observe/replay)
assets/portfolio/home.js                      nav, menu, active section, tilt, moments
assets/portfolio/detail.js                    reveal, demo mount, terminal, diagram, code
assets/portfolio/demo/hash.js                 FNV-1a 32-bit + unit()
assets/portfolio/demo/data.js                 30 cơ sở, 120 loại phòng, giá/tồn deterministic
assets/portfolio/demo/allocator.js            parseStay, splitParties, quote, searchProperties
assets/portfolio/demo/fingerprint.js          fingerprint, selectionChanged
assets/portfolio/demo/demo.js                 form, stepper, loading, results, panel, states
assets/portfolio/demo/demo.css                style demo
assets/portfolio/cv-print.css                 CSS in A4
cv-print.html                                 nguồn của cv.pdf
cv.pdf                                        PDF một trang A4
share.png                                     OG 1200×630 mới
docs/og/home.html                             nguồn render share.png
sitemap.xml, robots.txt, 404.html             SEO + trang lỗi
tests/*.test.mjs                              test nội dung + logic demo
```

Không commit thư mục QA Playwright; dùng harness local ở `C:\Users\ADMIN\AppData\Local\Temp\opencode\pw`.

---

### Task 1: Foundation, homepage shell, hero

**Files:**
- Create: `package.json`
- Create: `assets/portfolio/tokens.css`
- Create: `assets/portfolio/base.css`
- Create: `assets/portfolio/reveal.js`
- Create: `assets/portfolio/home.js`
- Modify: `index.html` (thay toàn bộ)
- Test: `tests/home-shell.test.mjs`

**Interfaces:**
- Produces: `initReveal({ root = document, replay = true } = {}) -> { destroy() }` từ `assets/portfolio/reveal.js`.
- Produces: `initHome() -> void` từ `assets/portfolio/home.js`; tự gọi khi DOM ready.
- Consumes: `split`, `lines`, `fontsReady` từ `assets/moments/lib.js`; `assets/moments/moments.js` tự mount các `[data-moment]`.

- [ ] **Step 1: Write the failing shell test**

```js
// tests/home-shell.test.mjs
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
  assert.doesNotMatch(html, /assets\/system\.css/);
  assert.doesNotMatch(html, /assets\/layout\/layout\.css/);
  assert.match(html, /class="skip"/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.match(html, /Nguyễn/);
  assert.match(html, /Trường Sơn/);
  assert.match(html, /data-moment="cursor-spotlight"/);
  assert.match(html, /data-rv="heading"/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/home-shell.test.mjs`
Expected: FAIL because `index.html` still loads `assets/system.css` and has no new files.

- [ ] **Step 3: Add `package.json`**

```json
{
  "name": "cv-portfolio",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test tests"
  }
}
```

- [ ] **Step 4: Create `tokens.css` with the approved palette and moment-compatibility tokens**

Copy values from spec §9.1–§9.3 and mockup `docs/mockups/home-v1.html` lines 12–29. Add:

```css
:root {
  --s-2: 8px; --s-3: 12px; --s-4: 16px; --s-5: 24px; --s-6: 32px; --s-7: 48px;
  --gutter: clamp(16px, 2.4vw, 32px);
  --t-lead: 18px;
  --r-md: 12px;
  --ground-bg: var(--surface);
  --bg: var(--paper);
  --nav: 76px;
  --u-bg: var(--paper); --u-fill: var(--surface); --u-fill-2: #e0d8c8;
  --u-ink: var(--ink); --u-muted: var(--muted); --u-soft: #8d8578;
  --u-line: var(--line); --u-accent: var(--accent-text); --u-r3: 6px;
  --u-ease: cubic-bezier(.16, 1, .3, 1);
}
@media (max-width: 639px) { :root { --nav: 66px; } }
```

- [ ] **Step 5: Create `base.css`**

Port reset/typography/buttons/chips/links/focus/skip link from the mockup, then add the reveal layer exactly as mockup lines 57–90, plus:

```css
.js.rv-safe .rv-rise,
.js.rv-safe [data-rv="heading"],
.js.rv-safe .mo-i {
  opacity: 1 !important;
  transform: none !important;
  animation: none !important;
}
@media (prefers-reduced-motion: reduce) {
  .js .rv-rise, .js .mo-i, .js [data-rv="heading"] {
    opacity: 1 !important; transform: none !important; animation: none !important;
  }
}
```

Also add the no-JS nav rule:

```css
@media (max-width: 1023px) {
  .js .nav__links { display: none; }
  .js .nav__toggle { display: inline-flex; }
  .js .nav__links.is-open { display: flex; }
}
```

- [ ] **Step 6: Create `reveal.js`**

Use `split`, `lines`, `fontsReady` from `../moments/lib.js`. Behaviour:
- If `prefers-reduced-motion: reduce` or no `IntersectionObserver`: remove `js`, return `{ destroy() {} }`.
- `await fontsReady(900)`; split every `[data-rv="heading"]`, add `is-split`, set `--rv-l`/`--rv-w`.
- `document.fonts.ready.then(refreshLines)` recomputes line groups after font swap.
- IntersectionObserver `{ threshold: [0, 0.1], rootMargin: '0px 0px -4% 0px' }`: add `is-in` when `intersectionRatio >= 0.1`; remove when `!isIntersecting`.
- Observe `.hero` plus every `[data-rv="heading"], .rv-rise` outside the hero.
- On resize (150ms debounce), recompute line groups.
- On any error, remove `js` and `console.warn('reveal: off', err)`.

- [ ] **Step 7: Create `home.js`**

Imports `initReveal` and `../moments/moments.js`. Adds:
- `.nav.is-scrolled` when `scrollY > 8`.
- Mobile menu toggle: `aria-expanded`, `.nav__links.is-open`, `html.style.overflow`, focus first link, Escape closes and returns focus.
- Active section: IntersectionObserver on `#du-an, #kinh-nghiem, #ky-nang, #lien-he`, set `aria-current="true"` on the matching nav link.
- Tilt: on `.hero__visual` and `.feature__visual`, pointermove sets `--tx`/`--ty` max ±2deg; pointerleave resets. Skip if reduced motion or `(pointer: coarse)`.
- `[data-year]` textContent = current year.

- [ ] **Step 8: Replace `index.html` with the new head, nav, hero and closing shell**

Use the approved markup from `docs/mockups/home-v1.html` lines 615–672 for nav/hero. Required changes:
- Head: `<html lang="vi">`, title/description placeholders (full SEO in Task 8), font link, inline:
  ```html
  <script>document.documentElement.classList.add('js','mo-js');setTimeout(()=>document.documentElement.classList.add('rv-safe','mo-safe'),2500)</script>
  ```
- CSS links: `tokens.css`, `base.css`, `home.css`; modulepreload `moments.js`, `lib.js`, `cursor-spotlight/moment.js`, `counter-rolls/moment.js`.
- Nav: brand links `index.html`; links to `#du-an`, `#kinh-nghiem`, `#ky-nang`, `#lien-he`; CV link `cv.pdf`; toggle button with `aria-expanded="false"` and `aria-controls="nav-menu"`; add `.nav__cv` link inside `.nav__links`.
- Hero: copy exactly from mockup; `data-moment="cursor-spotlight"` and `data-moment-opts='{"rest":[0.72,0.28],"radius":420}'` on `.hero__visual`; image `project/hero-search.png` with `srcset` 800/1440, `sizes`, width/height, `fetchpriority="high"`, alt from mockup; caption “Bản chạy thử với dữ liệu mẫu, không phải dữ liệu khách thật.”
- Add skip link before header: `<a class="skip" href="#main">Bỏ qua điều hướng</a>`.
- `<main id="main">` contains hero; close it. Task 2 adds sections.
- Footer can be a minimal `<footer>` for now; Task 2 replaces it with the contact band.

- [ ] **Step 9: Run shell test to verify it passes**

Run: `node --test tests/home-shell.test.mjs`
Expected: PASS.

- [ ] **Step 10: Browser smoke check**

Use the local Playwright harness (Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`). At 1440×900 and 390×844:
- `document.documentElement.scrollWidth === clientWidth`.
- `h1` has 3 `.mo-i`; after 2s all opacity 1.
- Scroll to `#du-an` then back to top; `.hero` loses and regains `is-in`; words reset to `translateY(112%)` when out.
- At 390, toggle menu: `.nav__links.is-open`, `aria-expanded="true"`, Escape closes and focus returns.
- Screenshot `home-shell-desktop.png`, `home-shell-mobile.png`.

- [ ] **Step 11: Commit**

```bash
git add package.json index.html assets/portfolio/tokens.css assets/portfolio/base.css assets/portfolio/reveal.js assets/portfolio/home.js tests/home-shell.test.mjs
git commit -m "feat: add portfolio foundation and hero"
```

---

### Task 2: Homepage proof, work, experience, skills, contact

**Files:**
- Modify: `index.html`
- Modify: `assets/portfolio/home.css`
- Modify: `assets/portfolio/home.js`
- Test: `tests/home-content.test.mjs`

**Interfaces:**
- Consumes: `initReveal` and `home.js` from Task 1.
- Produces: complete homepage with anchors `#du-an`, `#kinh-nghiem`, `#ky-nang`, `#lien-he`; `data-moment="counter-rolls"` on the proof stats; `data-count` on each stat number.

- [ ] **Step 1: Write the failing content test**

```js
// tests/home-content.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('homepage carries the approved sections, numbers and links', () => {
  for (const id of ['du-an', 'kinh-nghiem', 'ky-nang', 'lien-he']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /data-moment="counter-rolls"/);
  for (const n of ['11', '1\\.856', '7', '805']) {
    assert.match(html, new RegExp(`data-count[^>]*>\\s*${n}\\s*<`));
  }
  assert.match(html, /href="du-an\/system-room-booking\/"/);
  assert.match(html, /href="https:\/\/github\.com\/son0778713447-beep\/65133051-AppQuanLyChiTieu"/);
  assert.match(html, /href="https:\/\/github\.com\/son0778713447-beep\/65133051-AndroidProgramming"/);
  assert.match(html, /href="https:\/\/github\.com\/son0778713447-beep\/MaNguonMo_CNTT2"/);
  assert.match(html, /Sweetsoft/);
  assert.match(html, /Tuần 1\/7/);
  assert.match(html, /Đại học Nha Trang/);
  assert.match(html, /3\.05/);
  assert.match(html, /son\.nt\.65cntt@ntu\.edu\.vn/);
  assert.match(html, /href="cv\.pdf"/);
  assert.doesNotMatch(html, /id="gioi-thieu"/);
  assert.doesNotMatch(html, /id="du-an-chi-tiet"/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/home-content.test.mjs`
Expected: FAIL because the sections and links do not exist yet.

- [ ] **Step 3: Add the homepage sections**

Port the approved markup from `docs/mockups/home-v1.html` lines 674–871, with these exact changes:

- Proof: `<div class="proof__stats rv-rise" data-moment="counter-rolls" style="--rv-delay:80ms">`; each `.stat__num` gets `data-count` and keeps the final text (`11`, `1.856`, `7`, `805`). Add `font-variant-numeric: tabular-nums` to `.stat__num`.
- Featured card: `<a class="feature" href="du-an/system-room-booking/">`; keep title `SystemRoomBookingManagement`, tags, description, CTA labels. Add `aria-label="Xem case study SystemRoomBookingManagement"`.
- Small repos: exact three URLs above; `target="_blank" rel="noopener"`.
- Experience: Sweetsoft, `Tuần 1/7`, 7 segments with first `is-on`; education GPA `3.05 / 4.0`, `cuối năm 3`.
- Skills: 4 groups, `learned` class on C#, Java, C/C++, SQL Server; legend “Đã dùng trong đồ án / Đã học trên lớp”.
- Contact: dark band, quote, `Cùng xem code?`, email, `Gửi email`, `Tải CV`, footer with GitHub link and “HTML/CSS/JS, không framework.”
- All section headings use `data-rv="heading"`; all lead/card/grid wrappers use `rv-rise` with delays from the mockup.
- Below-fold images use `loading="lazy"`; `project/search.png` gets `srcset` 800/1440 and `sizes`.

- [ ] **Step 4: Add `home.css`**

Port the mockup styles for proof/feature/repo/experience/skills/contact and responsive rules (lines 335–607), refactored to use tokens. Add:
- `.stat__num { font-variant-numeric: tabular-nums; }`
- `.feature__visual, .hero__visual { transform: perspective(900px) rotateX(var(--tx, 0deg)) rotateY(var(--ty, 0deg)); transition: transform .35s ease; }`
- `.nav.is-scrolled .nav__inner { background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(8px); }` only if it does not read as glassmorphism; otherwise use a solid paper background and a hairline.
- `.nav__links.is-open` full-screen fixed overlay on mobile: inset 0, paper background, column layout, large Fraunces links, CV link visible, close via Escape/toggle.
- Reduced motion: disable tilt/menu transitions.

- [ ] **Step 5: Update `home.js` for the new sections**

- Active-section observer covers all four anchors.
- Menu links close the menu when clicked.
- Counter-rolls is mounted by `moments.js`; do not duplicate its logic.
- Keep `initReveal` replay behavior.

- [ ] **Step 6: Run test to verify it passes**

Run: `node --test tests/home-content.test.mjs`
Expected: PASS.

- [ ] **Step 7: Browser QA**

At 1440, 1024, 768, 390, 360:
- No horizontal overflow: `scrollWidth === clientWidth`.
- Scroll through all sections; after 1.5s no `[data-rv="heading"], .rv-rise` has opacity < 0.9.
- Scroll down to `#du-an`, back to top, down again; heading words reset and replay.
- Counter shows final `11 / 1.856 / 7 / 805` at rest and after roll.
- Mobile menu opens/closes; links navigate; Escape returns focus.
- Reduced motion: all content visible, no counter roll, no tilt.
- No-JS: all sections visible; mobile nav links visible (wrapped), toggle hidden.
- Screenshots `home-desktop.png`, `home-mobile.png`, `home-360.png`.

- [ ] **Step 8: Commit**

```bash
git add index.html assets/portfolio/home.css assets/portfolio/home.js tests/home-content.test.mjs
git commit -m "feat: build compact portfolio homepage"
```

---

### Task 3: Deterministic demo dataset

**Files:**
- Create: `assets/portfolio/demo/hash.js`
- Create: `assets/portfolio/demo/data.js`
- Test: `tests/demo-data.test.mjs`

**Interfaces:**
- Produces: `fnv1a32(input: string) -> number` (unsigned 32-bit) and `unit(seed: string) -> number` in `[0,1)` from `hash.js`.
- Produces: `ROOM_TYPES`, `TAX_RATE = 0.08`, `SERVICE_FEE_RATE = 0.05`, `buildDataset() -> Property[]`, `inventoryFor(propertyId, roomTypeId, isoDate) -> number` from `data.js`.
- `Property`: `{ id, slug, name, address, status, rating, basePrice, roomTypes }`.
- `RoomType`: `{ id, name, capacity, multiplier }`; ids `STD`, `DLX`, `FAM`, `STE`.

- [ ] **Step 1: Write the failing dataset tests**

```js
// tests/demo-data.test.mjs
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/demo-data.test.mjs`
Expected: FAIL with “Cannot find module …/data.js”.

- [ ] **Step 3: Implement `hash.js`**

```js
export function fnv1a32(input) {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
export const unit = (seed) => fnv1a32(seed) / 0x100000000;
```

- [ ] **Step 4: Implement `data.js`**

- `ROOM_TYPES` exact values from the spec; names in Vietnamese: `Phòng tiêu chuẩn`, `Phòng hai giường`, `Phòng gia đình`, `Phòng hạng sang`.
- `PROPERTY_ROWS` = 30 records parsed from `E:\SystemRoomBookingManagement\database\source\hcmc_accommodations_verified.csv` (`verified_name`, `address`). Use the exact strings; do not transliterate.
- `buildDataset()` maps each row:
  - `status`: `id <= 27 ? 'ACTIVE' : id === 28 ? 'DRAFT' : id === 29 ? 'PENDING_REVIEW' : 'SUSPENDED'`.
  - `basePrice`: `1_200_000 + Math.round(unit('price:' + id) * 33) * 100_000` (1.2–4.5M, 100k steps).
  - `rating`: `4 + Math.round(unit('rating:' + id) * 10) / 10` (4.0–5.0).
  - `slug`: lower-case ASCII slug from name + id.
  - `roomTypes`: `ROOM_TYPES` (same four per property).
- `inventoryFor(propertyId, roomTypeId, isoDate)` = `fnv1a32('inv:' + propertyId + ':' + roomTypeId + ':' + isoDate) % 7` (0–6). No `Math.random()`.
- Export `PROPERTY_ROWS` for tests if useful; keep `buildDataset()` pure.

- [ ] **Step 5: Run tests to verify they pass**

Run: `node --test tests/demo-data.test.mjs`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add assets/portfolio/demo/hash.js assets/portfolio/demo/data.js tests/demo-data.test.mjs
git commit -m "feat: add deterministic demo dataset"
```

---

### Task 4: Allocator, pricing, fingerprint

**Files:**
- Create: `assets/portfolio/demo/fingerprint.js`
- Create: `assets/portfolio/demo/allocator.js`
- Test: `tests/demo-allocator.test.mjs`

**Interfaces:**
- Produces: `DemoError` (with `.code`), `parseStay(checkIn, checkOut, today = new Date()) -> { checkIn, checkOut, nights }`, `splitParties(adults, children, rooms) -> Party[]`, `quote(property, criteria, { inventory = inventoryFor } = {}) -> Allocation | null`, `searchProperties(dataset, criteria, opts) -> { property, allocation }[]`, `formatVnd(amount) -> string` from `allocator.js`.
- Produces: `fingerprint({ propertyId, roomTypeIds, checkIn, checkOut, paymentTiming }) -> string` (8 hex), `selectionChanged(previous, next) -> boolean` from `fingerprint.js`.
- `criteria`: `{ checkIn, checkOut, adults, children, rooms, paymentTiming }`, where `paymentTiming` is `ANY | PAY_ONLINE | PAY_AT_PROPERTY`.
- `Allocation`: `{ propertyId, paymentTiming, rooms, nights, guests, roomsCount, subtotal, tax, fee, total, fingerprint }`.
- `AllocationRoom`: `{ roomTypeId, roomTypeName, capacity, guests, nightly, subtotal }`.

- [ ] **Step 1: Write the failing allocator tests**

```js
// tests/demo-allocator.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDataset } from '../assets/portfolio/demo/data.js';
import { DemoError, parseStay, splitParties, quote, searchProperties } from '../assets/portfolio/demo/allocator.js';
import { fingerprint, selectionChanged } from '../assets/portfolio/demo/fingerprint.js';

const stay = { checkIn: '2026-12-06', checkOut: '2026-12-09', adults: 2, children: 0, rooms: 1 };

test('parseStay counts nights and rejects bad stays', () => {
  assert.equal(parseStay('2026-12-06', '2026-12-09').nights, 3);
  assert.throws(() => parseStay('2026-12-09', '2026-12-06'), (e) => e instanceof DemoError && e.code === 'INVALID_DATES');
  assert.throws(() => parseStay('2026-12-06', '2027-01-10'), (e) => e.code === 'MAX_NIGHTS');
  assert.throws(() => parseStay('2025-01-01', '2025-01-03'), (e) => e.code === 'PAST_DATE');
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
  const online = quote(property, { ...stay, paymentTiming: 'PAY_ONLINE' }, { inventory: () => 4 });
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
  const at = quote(property, { ...stay, paymentTiming: 'PAY_AT_PROPERTY' }, { inventory: () => 4 });
  assert.equal(at.subtotal, 6_120_000);
  assert.equal(at.tax, 489_600);
  assert.equal(at.fee, 306_000);
  assert.equal(at.total, 6_915_600);
});

test('no allocation for a party larger than every room or zero inventory', () => {
  const property = buildDataset()[0];
  assert.equal(quote(property, { ...stay, adults: 5, paymentTiming: 'ANY' }, { inventory: () => 4 }), null);
  assert.equal(quote(property, { ...stay, paymentTiming: 'ANY' }, { inventory: () => 0 }), null);
});

test('search returns at most 3 active properties sorted by total', () => {
  const data = buildDataset();
  const results = searchProperties(data, { ...stay, paymentTiming: 'ANY' }, { inventory: () => 4 });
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
  for (let i = 0; i < 10; i++) searchProperties(data, criteria);
  const ms = (performance.now() - t0) / 10;
  assert.ok(ms < 50, `search took ${ms.toFixed(1)}ms`);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/demo-allocator.test.mjs`
Expected: FAIL with “Cannot find module …/allocator.js”.

- [ ] **Step 3: Implement `fingerprint.js`**

```js
import { fnv1a32 } from './hash.js';

export function fingerprint({ propertyId, roomTypeIds, checkIn, checkOut, paymentTiming }) {
  const ids = [...roomTypeIds].sort().join(',');
  return fnv1a32([propertyId, ids, checkIn, checkOut, paymentTiming].join('|')).toString(16).padStart(8, '0');
}

export function selectionChanged(previous, next) {
  if (!previous) return false;
  if (!next) return true;
  if (next.propertyId !== previous.propertyId) return true;
  return next.fingerprint !== previous.fingerprint;
}
```

- [ ] **Step 4: Implement `allocator.js`**

Rules to implement exactly:
- `parseStay`: parse ISO `YYYY-MM-DD` as local noon (avoid DST edge); check-in not before today; check-out > check-in; nights ≤ 30. Throw `DemoError('PAST_DATE' | 'INVALID_DATES' | 'MAX_NIGHTS', message)`.
- `splitParties`: `rooms > adults` -> `DemoError('ROOMS_OVER_ADULTS')`; distribute adults and children round-robin, first `adults % rooms` parties get one extra adult, first `children % rooms` get one extra child; `guests = adults + children`.
- `quote`:
  - Return `null` unless `property.status === 'ACTIVE'`.
  - `timings = criteria.paymentTiming === 'ANY' ? ['PAY_AT_PROPERTY', 'PAY_ONLINE'] : [criteria.paymentTiming]`.
  - For each timing, run `bestForTiming`; compare results by `total` asc, then timing rank (`PAY_AT_PROPERTY` 0, `PAY_ONLINE` 1), then tuple of sorted room type ids.
  - `bestForTiming`: recursive search over parties. Candidates per party are room types with `capacity >= party.guests` and `minAvailability >= 1`; sort by `basePrice * multiplier` asc, then id. Track `used` counts; require `used[id] + 1 <= minAvailability[id]`. Prune when `subtotal > bestSubtotal` (tax/fee are proportional). At leaf compute `subtotal`, `tax = Math.round(subtotal * 0.08)`, `fee = Math.round(subtotal * 0.05)`, `total = subtotal + tax + fee`; compare total, then tuple.
  - `minAvailability[roomTypeId]` = minimum `inventory(property.id, roomTypeId, date)` over every night from check-in to check-out - 1. If 0, exclude.
  - `nightly = Math.round(basePrice * multiplier * (timing === 'PAY_AT_PROPERTY' ? 1.02 : 1))`; `roomSubtotal = nightly * nights`.
  - Return allocation with `fingerprint` from `fingerprint.js`.
- `searchProperties`: filter `ACTIVE`, quote each, sort by total asc, timing rank, `property.id`; return `slice(0, 3)`.
- `formatVnd`: `new Intl.NumberFormat('vi-VN').format(amount) + ' ₫'`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `node --test tests/demo-allocator.test.mjs`
Expected: PASS (8 tests). If the perf test fails, cache `minAvailability` per property/stay inside `quote`; do not raise the threshold.

- [ ] **Step 6: Commit**

```bash
git add assets/portfolio/demo/fingerprint.js assets/portfolio/demo/allocator.js tests/demo-allocator.test.mjs
git commit -m "feat: add deterministic room allocator and fingerprint"
```

---

### Task 5: Case-study shell and working demo UI

**Files:**
- Create: `du-an/system-room-booking/index.html`
- Create: `assets/portfolio/detail.css`
- Create: `assets/portfolio/detail.js`
- Create: `assets/portfolio/demo/demo.js`
- Create: `assets/portfolio/demo/demo.css`
- Test: `tests/detail-demo.test.mjs`

**Interfaces:**
- Consumes: `buildDataset` from `data.js`; `parseStay`, `splitParties`, `quote`, `searchProperties`, `formatVnd`, `DemoError` from `allocator.js`; `selectionChanged` from `fingerprint.js`.
- Produces: `mountDemo(root = document.querySelector('[data-demo]')) -> { destroy() }` from `demo.js`.
- Produces: detail page anchors `#demo`, `#boi-canh`, `#phan-toi-viet`, `#quyet-dinh`, `#kiem-thu`, `#gioi-han`.

- [ ] **Step 1: Write the failing detail/demo test**

```js
// tests/detail-demo.test.mjs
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/detail-demo.test.mjs`
Expected: FAIL because the page does not exist.

- [ ] **Step 3: Create the detail page shell**

Head:
- `<html lang="vi" data-type="software">`; `<meta name="site-kind" content="software">` so `picture-develops` uses the print look.
- Title/description placeholders; fonts; inline `js`/`mo-js` + `rv-safe`/`mo-safe` timer; CSS `../../assets/portfolio/tokens.css`, `base.css`, `detail.css`, `demo/demo.css`, `../../assets/ui/code/fragment.css`; modulepreload `moments.js`, `lib.js`, `pinned-chapters/moment.js`, `picture-develops/moment.js`.
- Nav: `← Trang chủ` -> `../../index.html`; brand `S. Trường Sơn` -> `../../index.html`; `Tải CV` -> `../../cv.pdf`.
- Hero: copy exactly from spec §8.2; CTA `Chạy demo` -> `#demo`; `Mã nguồn trên GitHub` external; note “Demo và ảnh dùng dữ liệu mẫu, không phải dữ liệu khách thật.”
- Demo section `#demo`:
  - Heading `Thử tìm phòng`; note `Mô phỏng client-side từ logic của đồ án. 30 cơ sở, 120 loại phòng, dữ liệu mẫu.`
  - Form: `TP.HCM` static; date inputs; number inputs with stepper buttons; payment segmented control with `ANY` (Cả hai, checked), `PAY_ONLINE`, `PAY_AT_PROPERTY`; submit `Tìm phòng`.
  - Results region `[data-demo-results] aria-live="polite"`; summary `[data-demo-summary]`; panel `[data-demo-panel] hidden`; `<noscript>` with `project/search-800.png`, note, GitHub link.
- Placeholder sections for `#boi-canh`, `#phan-toi-viet`, `#quyet-dinh`, `#kiem-thu`, `#gioi-han` (filled in Task 6/7).
- Footer: back home, email, GitHub.

- [ ] **Step 4: Implement `demo.js`**

Behaviour:
- `mountDemo(root)` no-ops if root missing. Build dataset once.
- Default dates: today +7 and +10, local time, `YYYY-MM-DD`. Do not override a non-empty input.
- Stepper buttons: `[data-step]` with `data-target="adults"` etc.; clamp to input min/max; dispatch `input`.
- `readCriteria()` reads numbers and the checked `input[name="paymentTiming"]`.
- Submit:
  1. `preventDefault`.
  2. `parseStay` + `splitParties`; catch `DemoError`, show `[data-demo-error]` with `role="alert"`, focus the offending input (`INVALID_DATES` -> checkOut; `ROOMS_OVER_ADULTS` -> rooms).
  3. Clear error; set `aria-busy="true"`; show 3 skeleton cards for 350ms unless `prefers-reduced-motion: reduce`.
  4. `searchProperties(dataset, criteria)`; render.
  5. Summary text: `N cơ sở phù hợp, sắp theo tổng giá.` or empty message.
- Results:
  - `<li class="result" data-property-id="...">` with name, address, rating, `${roomsCount} phòng · ${nights} đêm`, `formatVnd(total)`, timing label, button `Xem phân bổ`.
  - Max 3 from `searchProperties`.
- Panel:
  - Table columns `Loại phòng`, `Số khách`, `Số đêm`, `Giá/đêm`, `Tạm tính`.
  - Rows `Tạm tính`, `Thuế (8%)`, `Phí dịch vụ (5%)`, `Tổng`.
  - `Mã lựa chọn: <fingerprint>`; tie-break note; disabled button `Đặt phòng` + `Bản mô phỏng — chưa có đặt phòng`.
  - Open: unhide, focus close button, store `open = { propertyId, fingerprint, allocation, criteria }`.
  - Close: hide, return focus to the result button.
- `selectionChanged`:
  - On any input change while `open`, silently re-run search for the same property.
  - If `selectionChanged(open, next?.allocation ?? null)` is true, show warning `Lựa chọn đã thay đổi: tồn hoặc giá không còn khớp.` Keep the old table visible; add `Cập nhật` button. If `next` exists, `Cập nhật` replaces the panel with the new allocation; if not, it closes the panel and shows `Cơ sở này không còn phù hợp với lựa chọn mới.`
  - If false, hide warning.
- Empty: `Không còn phòng cho lựa chọn này. Thử đổi ngày hoặc số khách.`
- Error messages: `Ngày trả phòng phải sau ngày nhận phòng.`, `Tối đa 30 đêm.`, `Ngày nhận phòng không được ở quá khứ.`, `Số phòng không thể nhiều hơn số người lớn.`
- No `localStorage`, no `fetch`, no `Math.random`.

- [ ] **Step 5: Create `demo.css` and `detail.css`**

- `demo.css`: two-column form/results at ≥1024, stacked below; 44px touch targets; skeleton shimmer disabled under reduced motion; panel table with horizontal scroll on mobile (inside panel only); warning uses `--warn` and text, not color alone.
- `detail.css`: hero, section rhythm, browser frame, summary grid, context grid, file map, code panel overrides (`.ui-code { width: 100%; }`), pinned chapters compatibility (`.mo-pc__visual` max-height, `.decision-card` fills), tests terminal, screenshots, limitations, next. Add `--u-*` tokens already in `tokens.css`.

- [ ] **Step 6: Create `detail.js`**

```js
import { initReveal } from '../reveal.js';
import '../moments/moments.js';
import { mountDemo } from './demo/demo.js';

initReveal();
mountDemo();
```

Task 6/7 add diagram/terminal/code behaviour here.

- [ ] **Step 7: Run test to verify it passes**

Run: `node --test tests/detail-demo.test.mjs`
Expected: PASS.

- [ ] **Step 8: Browser QA for the demo**

At 1440 and 390:
- Default 2 adults, 1 room -> 3 results; each total > 0; summary says 3.
- 5 adults, 1 room -> empty state.
- check-out before check-in -> error, focus check-out.
- 31 nights -> `Tối đa 30 đêm.`
- Open allocation -> panel visible, fingerprint 8 hex, disabled booking button.
- Change dates while panel open -> `selectionChanged` warning; `Cập nhật` works or closes.
- Payment filter `PAY_ONLINE` / `PAY_AT_PROPERTY` -> results update; labels match.
- Reduced motion -> no skeleton, results immediate.
- No-JS -> `<noscript>` screenshot and note visible; rest of page readable.
- No horizontal page overflow at 360; panel table scrolls inside panel only.
- Screenshots `detail-demo-desktop.png`, `detail-demo-panel.png`, `detail-demo-mobile.png`.

- [ ] **Step 9: Commit**

```bash
git add du-an/system-room-booking/index.html assets/portfolio/detail.css assets/portfolio/detail.js assets/portfolio/demo/demo.js assets/portfolio/demo/demo.css tests/detail-demo.test.mjs
git commit -m "feat: add case-study shell and working search demo"
```

---

### Task 6: Case-study story, context diagram, file map, pinned decisions

**Files:**
- Modify: `du-an/system-room-booking/index.html`
- Modify: `assets/portfolio/detail.css`
- Modify: `assets/portfolio/detail.js`
- Test: `tests/detail-story.test.mjs`

**Interfaces:**
- Consumes: `pinned-chapters` markup contract from `assets/moments/pinned-chapters/moment.js`:
  `.mo-pc__grid`, `.mo-pc__text`, `.mo-pc__steps`, `.mo-pc__step`, `.mo-pc__visual`, `.mo-pc__visuals`.
- Produces: `initDiagram(root = document) -> { destroy() }` in `detail.js`; 8 `[data-module]` controls update `[data-diagram-note]` on hover/focus/click.

- [ ] **Step 1: Write the failing story test**

```js
// tests/detail-story.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../du-an/system-room-booking/index.html', import.meta.url), 'utf8');

test('story sections carry the exact file map and four decisions', () => {
  assert.match(html, /1\.623 dòng PHP\/view \+ 98 dòng search\.js \+ 135 dòng test/);
  const rows = [
    ['SearchCriteriaFactory.php', 252],
    ['SearchCatalogRepository.php', 436],
    ['DeterministicRoomAllocator.php', 221],
    ['PropertyAllocationService.php', 79],
    ['PropertyAvailabilityService.php', 176],
    ['SearchService.php', 126],
    ['PublicSearchController.php', 232],
    ['views/search/index.php', 52],
    ['views/properties/public/show.php', 49],
    ['search.js', 98],
    ['SearchQueryPlanTest.php', 135],
  ];
  for (const [name, lines] of rows) {
    assert.match(html, new RegExp(`${name.replace('.', '\\.')}[^\\n]*?${lines}`));
  }
  assert.equal((html.match(/class="mo-pc__step"/g) || []).length, 4);
  assert.match(html, /data-moment="pinned-chapters"/);
  assert.match(html, /class="mo-pc__visuals/);
  assert.match(html, /data-n="87"/);
  assert.match(html, /data-n="88"/);
  assert.equal((html.match(/data-module="/g) || []).length, 8);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/detail-story.test.mjs`
Expected: FAIL because the story sections are placeholders.

- [ ] **Step 3: Add the summary and context sections**

Copy exact copy from spec §8.2:
- Summary 3 columns: `Bài toán`, `Phần tôi viết`, `Kết quả`.
- `#boi-canh`: H2 `Bài toán`, text “Hệ thống có 8 module nghiệp vụ và 22 bảng…”, quote “Một module chỉ đọc dữ liệu của module khác qua hợp đồng, không đụng thẳng vào bảng.”
- Diagram desktop: inline SVG `viewBox="0 0 800 520"` with 8 `<g class="diagram__node" data-module="..." tabindex="0" role="button" aria-label="...">`:
  `bookings`, `properties`, `commercial`, `identity`, `search`, `inventory`, `reviews`, `admin`.
  Search center (400,260), larger; arrows from Search to `properties`, `commercial`, `inventory` only. Add `<title>`/`<desc>`.
- Diagram mobile: a 3×3 CSS grid with the same 8 `<button data-module="...">` and Search in the center; hide the SVG under 640px. Both share `[data-diagram-note] aria-live="polite"` below.
- Descriptions: Search “Đọc catalog, phân bổ phòng, giữ fingerprint.”; Properties “Cơ sở, loại phòng, tiện nghi.”; Commercial “Sản phẩm phòng, giá, chính sách.”; Inventory “Tồn phòng theo từng đêm.”; Identity “Tài khoản, đăng nhập.”; Bookings “Đặt chỗ, giữ tồn.”; Reviews “Đánh giá sau lưu trú.”; Admin “Duyệt cơ sở, nhật ký.”

- [ ] **Step 4: Add `#phan-toi-viet`**

- Stats `11 tệp`, `1.856 dòng`, `7 tệp test`.
- Breakdown exact: `1.623 dòng PHP/view + 98 dòng search.js + 135 dòng test`.
- File map table with the 11 rows and exact counts from the test. Group rows by `Application`, `Infrastructure`, `Http`, `View`, `Tests`; put `search.js` under `View` with path `public/assets/js/search.js`.
- Code panel: reuse `assets/ui/code/fragment.css`; copy the exact 17-line snippet from `index.html` lines 483–499 (source lines 76–92); `is-mark` on lines 87–88; hint “DeterministicRoomAllocator.php, dòng 76–92: cắt nhánh và so hoà.”
- Text: “Toàn bộ phần tôi viết trong module tìm kiếm: chuẩn hoá truy vấn, đọc catalog, phân bổ phòng, hai route công khai, giao diện kết quả và bảy tệp kiểm thử.”

- [ ] **Step 5: Add `#quyet-dinh` as a direct child of `<main>`**

Required markup shape:

```html
<section class="section" id="quyet-dinh" data-moment="pinned-chapters" aria-labelledby="quyet-dinh-h">
  <div class="wrap mo-pc__grid">
    <div class="mo-pc__text">
      <span class="mono">04 / Bốn quyết định</span>
      <h2 id="quyet-dinh-h">...</h2>
      <ol class="mo-pc__steps">
        <li class="mo-pc__step">
          <h3>Không đoán query</h3>
          <p>...</p>
          <figure class="mo-pc__visual decision-visual">...</figure>
        </li>
        <!-- 3 more -->
      </ol>
    </div>
    <div class="mo-pc__visuals frame" aria-hidden="true"></div>
  </div>
</section>
```

Four steps with exact copy from spec §8.2:
1. `Không đoán query`; visual: mini form “Số phòng: 7” -> “Tối đa 5 phòng.”; learn line.
2. `Đọc catalog một lần`; visual: three batch query rows instead of N+1; learn line.
3. `Phân bổ phòng có thứ tự`; visual: allocation tree with pruned branches + the code panel; learn line.
4. `Giữ giá khớp giữa hai trang`; visual: two price panels + fingerprint; one panel shows warning; learn line.
Each step ends with `<p class="decision-learn">Điều tôi học được: …</p>`.

- [ ] **Step 6: Add `detail.css` for the story**

- Summary 3 columns -> 1 on mobile.
- Diagram: SVG width 100%, nodes with paper fill/ink stroke, Search accent stroke; arrows `stroke-dasharray: 600; stroke-dashoffset: 600;` and `.is-in` -> 0; reduced motion -> 0.
- Mobile diagram grid 3×3; hide SVG under 640px.
- File map table with mono names, right-aligned line counts; horizontal scroll inside table only on mobile.
- Code panel width 100%; font-size clamp(9px, 1vw, 12px); `overflow: auto` inside panel.
- Pinned chapters static rows: `.mo-pc__visual { max-height: 30svh; overflow: hidden; }`; `.decision-card { height: 100%; }`; live `.mo-pc__visual .decision-card { height: 100%; }`.
- Code mark animation: `.mo-pc__visual.is-on .ui-code__ln.is-mark { animation: mark-in .4s .25s both; }`; reduced motion no animation.

- [ ] **Step 7: Add `initDiagram()` to `detail.js`**

- Query `[data-module]` (SVG groups and mobile buttons).
- On `pointerenter`, `focus`, `click`, set `[data-diagram-note]` textContent to the module description.
- Add `aria-pressed="true"` to the active control; remove from others.
- On Escape, clear the note to the default “Chọn một module để xem vai trò.”
- Keyboard: `Enter`/`Space` on SVG groups triggers click.
- Call `initDiagram()` from `detail.js`.

- [ ] **Step 8: Run test to verify it passes**

Run: `node --test tests/detail-story.test.mjs`
Expected: PASS.

- [ ] **Step 9: Browser QA**

At 1440:
- `#quyet-dinh` is a direct child of `main`; section height is ~2 screens; `.mo-pc__grid` sticky; 4 steps; visuals crossfade.
- Chapter 3 code lines 87–88 mark; chapter 4 warning visible.
- Diagram hover/focus updates the note; arrows draw once.
At 390:
- No pin; 4 steps stack with visuals under text; no horizontal page overflow.
- Mobile diagram 3×3 buttons work.
Reduced motion:
- Pinned section static; all steps and visuals visible; arrows drawn; code marks visible.
Screenshots `detail-story-desktop.png`, `detail-story-mobile.png`, `detail-pinned-3.png`.

- [ ] **Step 10: Commit**

```bash
git add du-an/system-room-booking/index.html assets/portfolio/detail.css assets/portfolio/detail.js tests/detail-story.test.mjs
git commit -m "feat: add case-study story and pinned decisions"
```

---

### Task 7: Tests, screenshots, limitations, next links

**Files:**
- Modify: `du-an/system-room-booking/index.html`
- Modify: `assets/portfolio/detail.css`
- Modify: `assets/portfolio/detail.js`
- Test: `tests/detail-proof.test.mjs`

**Interfaces:**
- Consumes: `once` from `../moments/lib.js` for the terminal; `picture-develops` via `[data-moment="picture-develops"]`.
- Produces: `initTerminal(root = document) -> { destroy() }` in `detail.js`.

- [ ] **Step 1: Write the failing proof test**

```js
// tests/detail-proof.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../du-an/system-room-booking/index.html', import.meta.url), 'utf8');

test('proof sections carry tests, screenshots, limits and next links', () => {
  assert.match(html, /27 tests, 805 assertions/);
  assert.match(html, /OK \(27 tests, 805 assertions\)/);
  assert.match(html, /9<\/span>\s*<span[^>]*>unit/s);
  assert.match(html, /18<\/span>\s*<span[^>]*>integration/s);
  assert.match(html, /data-terminal/);
  assert.match(html, /data-moment="picture-develops"/);
  assert.match(html, /project\/search\.png/);
  assert.match(html, /project\/detail\.png/);
  assert.match(html, /Chưa có người dùng thật/);
  assert.match(html, /Bản mô phỏng/);
  assert.match(html, /href="\.\.\/\.\.\/#du-an"/);
  assert.match(html, /mailto:son\.nt\.65cntt@ntu\.edu\.vn/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/detail-proof.test.mjs`
Expected: FAIL because the proof sections are placeholders.

- [ ] **Step 3: Add `#kiem-thu`**

- H2 `Kiểm thử`.
- Terminal `<div class="terminal" data-terminal>` with lines:
  ```
  $ phpunit
  ...........................
  27 tests, 805 assertions
  OK (27 tests, 805 assertions)
  ```
  Use 27 dots. Each line `<span class="terminal__line" style="--i:0">`.
- Stats `9 unit`, `18 integration`, `805 assertion`.
- Text: “Chạy trên MySQL thật. Query plan được khóa bằng SearchQueryPlanTest để chắc rằng chỉ mục tổng hợp được dùng.”
- `initTerminal`: use `once(terminal, () => terminal.classList.add('is-on'), { threshold: 0.4 })`; reduced motion or no-JS shows all lines. CSS only hides lines under `.js:not(.mo-safe)`.

- [ ] **Step 4: Add the screenshots section**

- First figure:
  ```html
  <figure class="shot shot--wide" data-moment="picture-develops" data-moment-opts='{"look":"print"}'>
    <img src="../../project/search.png" srcset="../../project/search-800.png 800w, ../../project/search.png 1440w"
         sizes="(max-width: 1023px) 92vw, 1100px" width="1440" height="800"
         alt="Trang kết quả tìm kiếm..." loading="lazy" decoding="async" crossorigin="anonymous">
  </figure>
  ```
- Caption exact from spec §8.2.
- Second figure `project/detail.png` (1440×900) with `srcset` 800/1440, caption exact.
- `shot--wide` aspect ratios 1440/800 and 1440/900; `overflow: hidden; border-radius`.

- [ ] **Step 5: Add `#gioi-han`**

- H2 `Giới hạn`.
- Exact text from spec §8.2: “Đây là đồ án nhóm ba người; phần tôi viết là module tìm kiếm. Chưa có người dùng thật. Demo trên trang này là bản mô phỏng client-side, dữ liệu mẫu 30 cơ sở; bản gốc chạy PHP/MySQL. Nút đặt phòng chưa hoạt động trong giai đoạn này.”

- [ ] **Step 6: Add `#tiep-theo` (inside `#gioi-han` or after it)**

- H2 `Tiếp theo`.
- Links: `Về trang chủ` -> `../../index.html`; `Các dự án khác` -> `../../#du-an`; `Gửi email` -> `mailto:son.nt.65cntt@ntu.edu.vn`.
- Three compact repo links with exact URLs and one-line descriptions from the homepage. No case study.

- [ ] **Step 7: Add `detail.css` for the proof sections**

- Terminal: dark panel, mono, green `--ok`, line animation `term-in` 300ms with `calc(var(--i) * 120ms)`; reduced motion/no-JS all visible.
- Stats 3 columns -> 1 on mobile.
- Screenshots full width; captions mono 10px muted; no crop of important content (use `object-fit: contain` if needed).
- Limitations section: surface band, max-width 62ch, no card grid.
- Next links: large editorial links, not buttons.

- [ ] **Step 8: Run test to verify it passes**

Run: `node --test tests/detail-proof.test.mjs`
Expected: PASS.

- [ ] **Step 9: Browser QA**

- Terminal reveals lines in order; reduced motion shows all immediately.
- First screenshot develops once (print look) and settles; second screenshot loads; no layout shift.
- No horizontal overflow at 360/390/768/1440.
- All next links work; email link opens `mailto:`.
- Screenshots `detail-tests.png`, `detail-screenshots.png`, `detail-mobile.png`.

- [ ] **Step 10: Commit**

```bash
git add du-an/system-room-booking/index.html assets/portfolio/detail.css assets/portfolio/detail.js tests/detail-proof.test.mjs
git commit -m "feat: add case-study tests, screenshots and limits"
```

---

### Task 8: SEO, accessibility, performance, 404, OG image

**Files:**
- Modify: `index.html` head
- Modify: `du-an/system-room-booking/index.html` head
- Create: `sitemap.xml`
- Create: `robots.txt`
- Create: `404.html`
- Modify: `favicon.svg`
- Create: `docs/og/home.html`
- Modify: `share.png` (generated)
- Test: `tests/seo.test.mjs`

**Interfaces:**
- Consumes: final page copy from Tasks 1–7.
- Produces: canonical/OG/Twitter/JSON-LD on both pages; 2-URL sitemap; 404 page.

- [ ] **Step 1: Write the failing SEO test**

```js
// tests/seo.test.mjs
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/seo.test.mjs`
Expected: FAIL because meta/sitemap/robots/404 are missing.

- [ ] **Step 3: Add home head metadata**

- Title/description exact from spec §12.
- `<link rel="canonical" href="https://son0778713447-beep.github.io/cv/">`.
- OG: `profile`, title, description, image `share.png` 1200×630, alt, url.
- Twitter `summary_large_image`.
- `theme-color #F5F0E6`.
- JSON-LD `Person` with `name`, `jobTitle`, `affiliation` (`CollegeOrUniversity` “Đại học Nha Trang”), `email`, `url`, `sameAs` GitHub.
- Preload hero: `<link rel="preload" as="image" href="project/hero-search.png" imagesrcset="project/hero-search-800.png 800w, project/hero-search.png 1440w" imagesizes="(max-width: 1023px) 92vw, 45vw">`.
- Ensure only 2 moments: `cursor-spotlight`, `counter-rolls`.

- [ ] **Step 4: Add detail head metadata**

- Title/description exact from spec §12.
- Canonical detail URL.
- OG `article` or `website`, image `project/search.png` 1440×800, alt, url.
- Twitter card.
- JSON-LD `SoftwareSourceCode`: `name`, `description`, `codeRepository` GitHub, `programmingLanguage` `["PHP","JavaScript"]`, `author` Person, `about` “Search module for an HCMC room-booking system”.
- Ensure only 2 moments: `pinned-chapters`, `picture-develops`.

- [ ] **Step 5: Create `sitemap.xml`, `robots.txt`, `404.html`**

- Sitemap: 2 `<url>` entries with `<lastmod>2026-11-29</lastmod>`, `<changefreq>monthly</changefreq>`, priorities 1.0 and 0.8.
- Robots: `User-agent: *`, `Allow: /`, `Sitemap: ...`.
- 404: same tokens/base CSS; skip link; brand; large `404`; `Không tìm thấy trang.`; links `Về trang chủ`, `Xem case study`, `Gửi email`; no JS required.

- [ ] **Step 6: Update `favicon.svg`**

Paper `#F5F0E6` background, ink `#1E1B16` rounded square, paper `S`, orange `#F25C2A` dot. Keep 32×32 viewBox.

- [ ] **Step 7: Create the OG image**

- `docs/og/home.html`: 1200×630 fixed, paper background, Fraunces name, role, project line “11 tệp · 1.856 dòng · 805 assertion”, URL, orange rule. No external images.
- Render:
  ```powershell
  & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --screenshot="E:\cv\share.png" "file:///E:/cv/docs/og/home.html"
  ```
- Verify `share.png` is 1200×630; update OG width/height to 1200/630.

- [ ] **Step 8: Accessibility pass**

- Skip link on both pages.
- One `<h1>` per page; heading order.
- `header/nav/main/footer` landmarks; `aria-label` on nav.
- Focus visible; no `outline: none` without replacement.
- Demo: labels, `aria-describedby`, `aria-live`, error `role="alert"`, stepper `aria-label`, 44px targets.
- Status not color-only: text labels for `selectionChanged`, errors, test pass.
- `aria-current="true"` on active nav link.
- Reduced motion/no-JS checked.
- Run Lighthouse a11y; fix serious issues.

- [ ] **Step 9: Performance pass**

- Only needed font weights; preconnect.
- Hero preload; below-fold lazy.
- No old CSS/JS on new pages.
- Only 2 moment modules per page.
- Images have width/height/srcset.
- Demo logic under 50ms; no layout shift on skeleton.
- Lighthouse mobile:
  ```powershell
  npx --yes lighthouse http://127.0.0.1:8123/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless" --output=json --output-path="C:\Users\ADMIN\AppData\Local\Temp\opencode\pw\lh-home.json"
  npx --yes lighthouse http://127.0.0.1:8123/du-an/system-room-booking/ --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless" --output=json --output-path="C:\Users\ADMIN\AppData\Local\Temp\opencode\pw\lh-detail.json"
  ```
  Expected: Performance ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95. If not, fix and rerun.

- [ ] **Step 10: Run test to verify it passes**

Run: `node --test tests/seo.test.mjs`
Expected: PASS.

- [ ] **Step 11: Commit**

```bash
git add index.html du-an/system-room-booking/index.html sitemap.xml robots.txt 404.html favicon.svg docs/og/home.html share.png tests/seo.test.mjs
git commit -m "feat: add SEO, accessibility and performance polish"
```

---

### Task 9: One-page A4 CV

**Files:**
- Create: `cv-print.html`
- Create: `assets/portfolio/cv-print.css`
- Modify: `cv.pdf` (generated)
- Test: `tests/cv.test.mjs`

**Interfaces:**
- Consumes: final facts/copy from Tasks 1–8.
- Produces: `cv.pdf` one A4 page, text selectable, links clickable.

- [ ] **Step 1: Write the failing CV test**

```js
// tests/cv.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../cv-print.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../assets/portfolio/cv-print.css', import.meta.url), 'utf8');

test('CV print page is A4 and carries the approved facts', () => {
  assert.match(css, /@page\s*\{[^}]*size:\s*A4[^}]*margin:\s*14mm/s);
  assert.match(html, /Nguyễn Trường Sơn/);
  assert.match(html, /Backend developer/);
  assert.match(html, /son\.nt\.65cntt@ntu\.edu\.vn/);
  assert.match(html, /github\.com\/son0778713447-beep/);
  assert.match(html, /Đại học Nha Trang/);
  assert.match(html, /3\.05 \/ 4\.0/);
  assert.match(html, /Sweetsoft/);
  assert.match(html, /Tuần 1\/7/);
  assert.match(html, /SystemRoomBookingManagement/);
  assert.match(html, /22 bảng/);
  assert.match(html, /11 tệp/);
  assert.match(html, /1\.856/);
  assert.match(html, /805/);
  assert.match(html, /AppQuanLyChiTieu/);
  assert.match(html, /AndroidProgramming/);
  assert.match(html, /MaNguonMo_CNTT2/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/cv.test.mjs`
Expected: FAIL because `cv-print.html` does not exist.

- [ ] **Step 3: Create `cv-print.html`**

Layout: header + two columns.
- Header: `Nguyễn Trường Sơn`, `Backend developer · .NET & Web`, contact line with email, GitHub, portfolio, Nha Trang.
- Left column:
  - `Học vấn`: Đại học Nha Trang, Công nghệ phần mềm, GPA 3.05/4.0 (cuối năm 3), Nha Trang; coursework one line.
  - `Kinh nghiệm`: Sweetsoft, Thực tập .NET, 11/2026–nay, tuần 1/7; “Kỳ thực tập bảy tuần. Tuần đầu tiên đang diễn ra; chưa có kết quả nào để trình bày.”
  - `Dự án chọn`: SystemRoomBookingManagement, nhóm 3, module tìm kiếm; facts 8 module, 22 bảng, 11 tệp, 1.856 dòng, 7 tệp test, 9 unit + 18 integration, 805 assertion; 4 bullets (query normalization, batch catalog, deterministic allocator, shared price/fingerprint).
  - `Dự án khác`: 3 repos, one line each.
- Right column:
  - `Kỹ năng`: 4 groups, `đã dùng`/`đã học` markers.
  - `Liên kết`: portfolio, GitHub, email, project GitHub.
- No portrait, no large image, no dark background.
- Links: `mailto:`, `https://github.com/...`, portfolio URL.

- [ ] **Step 4: Create `cv-print.css`**

- `@page { size: A4; margin: 14mm; }`
- `html, body { margin: 0; padding: 0; background: #fff; color: #1E1B16; }`
- Body 9.5pt/1.35, small 8.5pt, labels 7.5pt uppercase; Fraunces for name/section titles, Be Vietnam Pro for body, JetBrains Mono for numbers.
- Header name 26pt; section titles 12pt; orange 2px rules; no shadows.
- Two columns `grid-template-columns: 1.55fr 1fr; gap: 8mm;`.
- `a { color: inherit; text-decoration: none; border-bottom: 0.4pt solid #B83A12; }`
- `ul { margin: 0; padding-left: 4mm; }`
- `@media print { a { color: inherit; } }`
- Ensure no element has `break-inside: avoid` that pushes content to page 2; use compact spacing.

- [ ] **Step 5: Render `cv.pdf`**

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="E:\cv\cv.pdf" "file:///E:/cv/cv-print.html"
```

- [ ] **Step 6: Verify exactly one A4 page**

```powershell
$bytes = [IO.File]::ReadAllBytes("E:\cv\cv.pdf")
$text = [Text.Encoding]::ASCII.GetString($bytes)
([regex]::Matches($text, '/Type\s*/Page[^s]')).Count
```
Expected: `1`.

If `2`: reduce body to 9pt, trim the “Dự án khác” descriptions to one short line each, reduce section gaps; rerender. Do not remove facts or numbers.

- [ ] **Step 7: Visual check**

- Playwright open `file:///E:/cv/cv-print.html`, `emulateMedia({ media: 'print' })`, viewport 794×1123; screenshot `cv-print.png`.
- Check `document.documentElement.scrollHeight <= 1123` and no element extends past 794px.
- Open `cv.pdf` in Chrome: one page, no clipped text, links clickable, text selectable.
- Screenshot/print preview at 100%.

- [ ] **Step 8: Run test to verify it passes**

Run: `node --test tests/cv.test.mjs`
Expected: PASS.

- [ ] **Step 9: Commit**

```bash
git add cv-print.html assets/portfolio/cv-print.css cv.pdf tests/cv.test.mjs
git commit -m "feat: add one-page A4 CV"
```

---

### Task 10: Full QA, deploy and live verification

**Files:**
- Modify: any file needed for fixes
- Test: full suite + browser matrix

- [ ] **Step 1: Run the full Node test suite**

Run: `npm test`
Expected: all tests pass (home shell/content, demo data/allocator, detail demo/story/proof, SEO, CV).

- [ ] **Step 2: Run the browser matrix**

At 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 360×800:
- `/` and `/du-an/system-room-booking/` and `/404.html`.
- `scrollWidth === clientWidth` on every page.
- No console errors; no failed requests except intentional 404 test.
- All images load; all internal links return 200.
- All `[data-rv="heading"]` split and settle; no hidden content after 2s.
- Hero/detail replay: down, up, down.
- Mobile menu: open, link, Escape, focus return.
- Demo: default 3 results; 5 adults/1 room empty; invalid dates; 31 nights; panel; fingerprint; `selectionChanged`; payment filters.
- Keyboard: skip link, nav, form, steppers, panel close, next links.
- Reduced motion: all content, no pin, no counter, no tilt, no skeleton.
- No-JS: home readable; detail demo `<noscript>`; pinned chapters stacked; terminal all lines.
- CV PDF: one page; open on mobile; links work.

- [ ] **Step 3: Run Lighthouse again**

Run the two Lighthouse commands from Task 8. Expected: Performance ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95. Fix any regression and rerun.

- [ ] **Step 4: Run the “AI look” quality gate**

- Screenshot 1440 and 390; does the page read as one specific person’s portfolio?
- Remove the name: can you still see search/allocation/test details? Must be yes.
- Replace orange with blue: does the design lose character? If yes, reduce color dependence.
- Check no glassmorphism, gradient blob, 3 identical feature cards, generic icons, purple/blue neon, stock/AI people, buzzwords.
- Every section has at least one project/person-specific detail.
- No number is invented; all match the repo/CV.

- [ ] **Step 5: Fix and commit**

```bash
git add -A
git commit -m "chore: finish portfolio QA pass"
```

- [ ] **Step 6: Push to GitHub Pages**

```bash
git push origin main
```

If credentials/permissions fail, stop and ask the user to confirm; do not force-push.

- [ ] **Step 7: Verify live**

Wait for GitHub Pages to build, then:
```powershell
Invoke-WebRequest -UseBasicParsing https://son0778713447-beep.github.io/cv/ | Select-Object StatusCode
Invoke-WebRequest -UseBasicParsing https://son0778713447-beep.github.io/cv/du-an/system-room-booking/ | Select-Object StatusCode
Invoke-WebRequest -UseBasicParsing https://son0778713447-beep.github.io/cv/cv.pdf | Select-Object StatusCode
```
Expected: `200` for all. Open both pages in Chrome at 1440 and 390; run the demo once; check the CV PDF opens.

- [ ] **Step 8: Clean up**

- Close all browser tabs opened for QA.
- Stop the PHP server background shell (`sh_227e3262e001k8VvnLrvI5hDAU`).
- Leave the local screenshots/video in `docs/mockups` untracked; do not commit them unless the user asks.

---

## Self-Review Notes

- **Spec coverage:** homepage §7 (Tasks 1–2), case study §8 (Tasks 5–7), demo §8.3 (Tasks 3–5), visual system §9 (Tasks 1–8), motion §10 (Tasks 1–7), content §11 (Tasks 1–2, 6–9), technical §12 (Tasks 1–10), QA §13 (Task 10), deploy §14 (Task 10).
- **Type consistency:** `buildDataset`, `inventoryFor`, `parseStay`, `splitParties`, `quote`, `searchProperties`, `fingerprint`, `selectionChanged`, `DemoError` are used with the same signatures in tests and UI tasks.
- **Review Focus mapping:** invalid stay (Task 4/5), no allocation (Task 4/5), stale selection (Task 4/5), motion/JS failure (Tasks 2/5/6/7/8), narrow viewport (Tasks 2/5/6/7/10).
- **Proportion:** the plan pins decisions, exact values, file boundaries and test assertions; full CSS/HTML bodies stay in the approved mockup/spec and the implementation.
