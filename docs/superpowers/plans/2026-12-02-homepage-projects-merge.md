# Kế hoạch: gộp dự án về trang chủ

Spec: `docs/superpowers/specs/2026-12-02-homepage-projects-merge-design.md`

## Task 1 — Dựng work section trên trang chủ

- Thay section `#du-an` cũ (feature + repo-grid) bằng editorial index:
  head + stats 5/201/2, sticky index, 4 chapter (SystemRoom, SmartAlarm,
  AppQuanLyChiTieu, bài tập 04–05).
- Thêm link tải APK SmartAlarm; giữ APK AppQuanLyChiTieu và video.
- Thêm `rv-rise` stagger, `picture-develops` cho browser featured.
- Nạp `projects.css` + `projects.js`; thêm CSS work-stats, scroll-margin, hover.
- Kiểm tra: `npm test` phần home-content/projects-page sau khi cập nhật test.

## Task 2 — Menu mobile mới

- Markup: nhãn Điều hướng, số 01–04, nút CV, email/GitHub; scrim.
- CSS: panel dưới header, trượt + stagger, scrim mờ, desktop ẩn phần thừa.
- JS: đóng bằng Escape/scrim/link, focus trap, trả focus, đóng khi lên desktop.
- Kiểm tra: mở/đóng ở 390×844, 768×1024, 1440×900; no-JS vẫn đọc được.

## Task 3 — Bỏ trang chỉ mục, sửa link và SEO

- `/du-an/index.html` thành redirect `noindex` về `../#du-an`.
- Sửa nav/case study/footer/404; sitemap còn 2 URL.
- Thêm ItemList JSON-LD 5 dự án; xóa `share-du-an.png` nếu không còn tham chiếu.
- Kiểm tra: không còn link nội bộ tới `/du-an/` ngoài redirect và case study.

## Task 4 — Cập nhật test

- `home-content`: đủ 5 dự án, APK SmartAlarm, không còn “Xem tất cả dự án”.
- `projects-page`: đọc trang chủ, kiểm tra chapter/index/effects/redirect.
- `seo`: ItemList, sitemap 2 URL, 404 link mới, không còn share-du-an.
- Chạy `npm test` toàn bộ.

## Task 5 — QA và phát hành

- QA 6 viewport: overflow, ảnh, console, heading, menu/focus, index, APK, replay,
  reduced-motion, no-JS.
- Lighthouse home + detail; mục tiêu ≥ 95 live, a11y/SEO 100.
- Ảnh desktop/mobile; kiểm tra trực quan.
- Commit + push; verify live URLs, redirect, APK links.
