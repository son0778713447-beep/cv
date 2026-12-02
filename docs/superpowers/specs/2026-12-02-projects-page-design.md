# Thiết kế: Trang dự án + cập nhật portfolio

**Ngày:** 2026-12-02  
**Repo:** `son0778713447-beep/cv`  
**Trạng thái:** đã duyệt — hướng editorial gallery

## 1. Mục đích

Trang chủ hiện chỉ có một case study và ba thẻ repo nhỏ. Trong khi đó GitHub vừa có thêm `SmartAlarmReminder` (app Kotlin mới) và `65133051-AppQuanLyChiTieu` vừa được build lại với test, CI và APK. Đề tài thực tập .NET cũng đang ở tuần 2 nhưng là repo private.

Mục tiêu: thêm một **trang dự án riêng** để khoe đủ chiều sâu của các sản phẩm mới, giữ trang chủ gọn 3–4 màn hình, và cập nhật CV cho khớp.

## 2. Người xem và thành công

- Người xem: nhà tuyển dụng/tech lead cho vị trí backend, .NET hoặc Android fresher.
- Trong 10 giây đầu ở trang dự án, họ thấy: 5 dự án, 201 bài test, 2 APK đã ký, và trạng thái thực tập tuần 2/7.
- Trong 30 giây, họ phân biệt được: đồ án web có case study, hai app Android có test/APK, hai repo bài tập.
- Thành công = họ thấy **chiều rộng nhưng vẫn có chiều sâu**, không phải một lưới card giống nhau.

## 3. Phạm vi

### Làm

- Trang mới `/du-an/` với 5 dự án, ảnh chụp màn hình, số liệu và link.
- Cập nhật trang chủ: thay card `AndroidProgramming` bằng `SmartAlarmReminder`, viết lại card `AppQuanLyChiTieu`, thêm link “Xem tất cả dự án”.
- Cập nhật mục kỹ năng ở trang chủ và CV: Kotlin, Compose, Room, Firebase, GitHub Actions.
- Cập nhật CV một trang A4 và xuất lại `cv.pdf`.
- Cập nhật SEO, OG image, sitemap, 404 và test.

### Không làm

- Không làm case study riêng cho `SmartAlarmReminder` (đó là hướng B đã loại).
- Không đưa nội dung, link hay chi tiết của đề tài thực tập private; chỉ ghi trạng thái tuần 2/7.
- Không thêm filter JS, blog, dark mode, backend hay form liên hệ.
- Không bịa số test, số dòng, số bảng hay kết quả chạy.
- Không dùng ảnh chân dung.

## 4. Dữ kiện đã kiểm tra

| Dự án | Nền tảng | Số liệu dùng trên web | Link |
|---|---|---|---|
| SystemRoomBookingManagement | PHP 8.2 · MySQL · JS | 22 bảng · 11 tệp · 1.856 dòng · 27 test · 805 assertion | Case study + GitHub |
| SmartAlarmReminder | Kotlin · Compose · Room · Hilt | 97 unit + 20 Room test = 117 · APK 12,9 MB · exact alarm · đã sửa bug snooze sau reboot | GitHub |
| 65133051-AppQuanLyChiTieu | Java · Firebase · Material 3 | 57 test · CI GitHub Actions · APK v1.0.0 đã ký · 10 ảnh sáng/tối | GitHub + APK + YouTube |
| 65133051-AndroidProgramming | Java · Android | 18 ứng dụng nhỏ | GitHub |
| MaNguonMo_CNTT2 | PHP · HTML | 34 tệp bài tập | GitHub |
| Đề tài thực tập Sweetsoft | .NET | Tuần 2/7 · repo private | Không link |

Tổng test của ba dự án chính: **27 + 117 + 57 = 201**. Hai APK đã ký: `AppQuanLyChiTieu` và `SmartAlarmReminder`. “Ba nền tảng” trên trang = Web (PHP/MySQL), Android (Kotlin/Java) và .NET (kỳ thực tập đang diễn ra).

## 5. Hướng đã chọn

**A. Trang dự án riêng + làm mới card.** Đã chốt cấu trúc.

**Visual: editorial gallery.** Không dùng lưới card đồng hạng. Trang được dựng như một tạp chí sản phẩm:

- **Phân cấp rõ:** SystemRoom là chương featured nền tối; SmartAlarm và AppQuanLy là hai chương app; hai repo bài tập là danh sách gọn.
- **Ẩn dụ bản in:** contact sheet ảnh thật ở đầu trang, khung browser/phone như bản rửa, đường kẻ mảnh, số chương serif cỡ lớn.
- **Tiết chế chuyển động:** đúng 2 moment, không thêm hiệu ứng thứ ba.

Lý do loại B (case study thứ hai): trang chủ nặng và app mới chưa đủ câu chuyện. Loại C (chỉ sửa card): không khoe được 117 test, APK và câu chuyện sửa bug.

## 6. Thiết kế trang `/du-an/`

### 6.1 Cấu trúc

1. **Hero + contact sheet** — dòng meta trên cùng, H1 serif lớn, lead + 3 số; ngay dưới là dải ảnh in: 1 browser + 3 phone.
2. **Băng “Đang xây dựng”** — đề tài thực tập .NET tại Sweetsoft, tuần 2/7, repo private; 7 thanh tuần, 2 thanh sáng.
3. **Body** — cột mục lục dính bên trái + 4 chương:
   - `01` SystemRoom (featured nền tối, browser print, `picture-develops`).
   - `02` SmartAlarmReminder (3 phone).
   - `03` AppQuanLyChiTieu (2 phone sáng/tối).
   - `04—05` Bài tập (AndroidProgramming, MaNguonMo_CNTT2).
4. **Đọc tiếp** — khối tối như contact trang chủ: quote, “Đọc case study.”, email, nút case study/CV, footer.

### 6.2 Nội dung chính

**Hero**

- Trái trên: `Dự án · 2025 — 2026`; phải trên: `05 dự án · 03 nền tảng`.
- H1: `Năm dự án.` / `Ba nền tảng.` / `Một cách làm.` (dòng cuối in nghiêng, màu `--accent-text`).
- Lead: “Từ module tìm kiếm PHP tới app báo thức Kotlin. Mỗi dự án đều có phần tôi tự viết, số liệu kiểm thử và một thứ tôi học được.”
- Stats: `5` dự án · `201` bài test · `2` APK đã ký.
- Contact sheet captions:
  - `01` SystemRoomBookingManagement · search
  - `02` SmartAlarmReminder · alarm
  - `03` AppQuanLyChiTieu · wallet
  - `04` SmartAlarmReminder · detail

**Băng đang xây dựng**

- `Đang xây dựng · Repo private`
- “Đề tài thực tập .NET tại Sweetsoft — tuần 2/7.”
- 7 thanh tuần, 2 thanh đầu màu cam.

**Mục lục**

- `01` SystemRoom · `02` SmartAlarmReminder · `03` AppQuanLyChiTieu · `04—05` Bài tập.
- Link neo; mục đang xem có `aria-current="true"`; thanh tiến trình cam chạy theo scroll.

**SystemRoomBookingManagement**

- Label: `Đồ án nhóm · 2026`; H2 `SystemRoomBookingManagement`.
- Copy: “Mini OTA cho TP.HCM. Tôi viết trọn module tìm kiếm: từ chuẩn hoá query tới phân bổ phòng, giao diện kết quả và bảy tệp kiểm thử.”
- Tags: PHP 8.2 · MySQL · PHPUnit 11 · JavaScript.
- Facts: `11 tệp · 1.856 dòng` / `27 test · 805 assertion` / `22 bảng`.
- Links: “Đọc case study →”, “Mã nguồn ↗”.
- Visual: browser `project/search-800.png` (develops), float `8 module` + `22 bảng`.

**SmartAlarmReminder**

- Label: `Android · Kotlin · 2026`; H2 `SmartAlarmReminder`.
- Copy: “Nhắc lịch và báo thức exact alarm. Hoãn, tắt, khôi phục sau reboot; dữ liệu chỉ nằm trên máy, không tài khoản, không backend.”
- Tags: Kotlin · Jetpack Compose · Room · Hilt.
- Facts: `117 · 97 unit + 20 Room` / `APK 12,9 MB · đã ký` / `Snooze sau reboot`.
- Link: “Mở kho ↗”.
- Visual: 3 phone — dashboard, chi tiết lịch hẹn, màn hình báo thức.

**65133051-AppQuanLyChiTieu**

- Label: `Android · Java · 2026`; H2 `AppQuanLyChiTieu`.
- Copy: “Quản lý chi tiêu: Firestore transaction, tìm kiếm không dấu, xuất CSV. Giao diện sáng/tối, số dư và hạn mức cập nhật nguyên tử.”
- Tags: Java · Firebase · Material 3 · GitHub Actions.
- Facts: `57 unit test` / `CI GitHub Actions` / `APK v1.0.0 · đã ký`.
- Links: “Mở kho ↗”, “Tải APK ↓”, “Video demo ↗”.
- Visual: 2 phone — main light và main dark.

**Bài tập**

- `04 / AndroidProgramming` — 18 ứng dụng nhỏ: intent, fragment, RecyclerView, demo Firebase.
- `05 / MaNguonMo_CNTT2` — 34 tệp bài tập PHP: form, mảng, đọc ghi tệp, không framework.
- Ghi chú: “Còn vài repo bài tập khác trên GitHub.”

**Đọc tiếp**

- Quote: “Tôi muốn làm ở một nhóm mà mã nguồn được đọc lại, lỗi được ghi lại và mỗi thay đổi đều có người kiểm.”
- H2 “Đọc case study.” + lead về module tìm kiếm/805 assertion.
- Email, nút “Xem case study →”, “Tải CV ↓”, footer.

### 6.3 Hình ảnh

- 5 ảnh app 540×960 trong `project/apps/`:
  - `smartalarm-dashboard.png`
  - `smartalarm-detail.png`
  - `smartalarm-alarm.png`
  - `quanlychitieu-light.png`
  - `quanlychitieu-dark.png`
- Browser print dùng `project/search-800.png` (800×500).
- Ảnh dưới fold `loading="lazy"`, có `width`/`height`, alt text mô tả màn hình.
- Khung browser/phone bằng CSS: viền tối, bo góc, bóng nhẹ; 2–3 máy xếp lớp, nghiêng nhẹ; hover đưa về thẳng; tắt chuyển động khi reduced motion.

### 6.4 Motion và tương tác

- **Đúng 2 moment** (tránh cảnh báo `data-moments-over`):
  1. `counter-rolls` cho 3 số hero (5 / 201 / 2).
  2. `picture-develops` look `film` cho ảnh browser trong chương 01.
- **Sticky index** bằng JS thường (`projects.js`), không phải moment: IntersectionObserver với `rootMargin: -32% 0px -58% 0px`, `aria-current`, thanh tiến trình theo scroll.
- **Hover CSS:** contact sheet và phone triptych duỗi thẳng; link gạch chân cam.
- **Base layer:** `reveal.js` tách từ heading, `.rv-rise` 18px; replay khi rời viewport như trang chủ.
- **Reduced motion:** moments giữ trạng thái cuối, tắt pulse và transition.
- **Không JS:** toàn bộ nội dung đọc được; ảnh hiện; link mục lục vẫn nhảy neo.

### 6.5 Responsive

- `≥1024px`: hero 2 cột (1.35fr / 0.65fr); body 190px + 1fr; feature 2 cột; app 2 cột.
- `900–1023px`: ẩn mục lục; feature 1 cột (visual trước); app 1 cột; contact sheet còn 1 browser + 2 phone (ẩn phone thứ ba dưới 900px).
- `640–899px`: browser print ~50vw; phone nhỏ hơn.
- `<640px`: contact sheet thành grid 2 cột (browser full width + 2 phone); caption xuống dưới ảnh; H1 44–64px; stats 32px; feature padding 20px; phone 96px; drills 2 cột.
- `360px`: không tràn ngang.

## 7. Thay đổi trang chủ

- Nav “Dự án” trỏ tới `du-an/`; CTA hero vẫn cuộn tới `#du-an`.
- Heading mục dự án: `Một đồ án sâu.` / `Vài app` / `đã kiểm thử.`
- Lead: “Đồ án nhóm ba người: tôi viết trọn module tìm kiếm. Bên cạnh đó là hai app Android đã build lại, có test và APK, cùng vài bài tập còn giữ trong repo.”
- 3 card nhỏ:
  1. `SmartAlarmReminder` — 117 test; Kotlin/Compose/Room/Hilt; link GitHub.
  2. `65133051-AppQuanLyChiTieu` — 57 test, CI, APK v1.0.0; Java/Firebase/GitHub Actions; link GitHub.
  3. `MaNguonMo_CNTT2` — giữ nguyên.
- Thêm link cuối grid: “Xem tất cả dự án →” trỏ `du-an/`.
- Kỹ năng:
  - Ngôn ngữ: PHP, JavaScript, Kotlin, Java, C#, C/C++.
  - Dữ liệu: MySQL, Firebase/Firestore, Room, Truy vấn có tham số, Chỉ mục tổng hợp, SQL Server.
  - Công cụ: Git, GitHub, GitHub Actions, Android Studio, Composer, PHPUnit, VS Code.
  - `Java` và `Kotlin` bỏ class `learned`; legend đổi “Đã dùng trong dự án”.
- Meta description/JSON-LD thêm Android/Kotlin; title giữ nguyên.

## 8. Thay đổi CV

- Tóm tắt thêm “hai app Android có test/CI (117 và 57 test, 2 APK đã ký)”.
- Kỹ năng: thêm Kotlin, Firebase/Firestore, Room, GitHub Actions, Android Studio; `Java` bỏ `learned`; legend “đã dùng trong dự án”.
- “Dự án khác”:
  - `SmartAlarmReminder` — Kotlin/Compose/Room/Hilt; 97 unit + 20 Room test; APK 12,9 MB đã ký.
  - `65133051-AppQuanLyChiTieu` — Java/Firebase; 57 test; CI; APK v1.0.0.
  - `MaNguonMo_CNTT2` — 34 tệp PHP.
- Bỏ `AndroidProgramming` khỏi CV (đã có ở trang dự án) để giữ một trang.
- Footer cập nhật `12/2026`.
- Xuất lại `cv.pdf`, kiểm tra đúng 1 trang A4 và link còn nguyên.

## 9. SEO, share, sitemap, 404

- `/du-an/`: title `Dự án — Nguyễn Trường Sơn | Web, Android & Backend`.
- Description: “Năm dự án: module tìm kiếm PHP, app báo thức Kotlin, quản lý chi tiêu Java và bài tập Android/PHP. 201 bài test, 2 APK đã ký.”
- Canonical, OG/Twitter, theme-color, `CollectionPage` + `ItemList` 5 dự án.
- OG image mới `share-du-an.png` 1200×630, dựng từ `docs/og/projects.html`.
- `sitemap.xml`: thêm `/du-an/`, cập nhật lastmod `2026-12-02` cho cả 3 URL.
- `404.html`: thêm link “Xem dự án” trỏ `/cv/du-an/`.
- Case study: nav thêm “Dự án”, “Các dự án khác” trỏ `/du-an/`, thêm SmartAlarm vào danh sách repo.

## 10. Kiểm thử và tiêu chí hoàn thành

- Test mới `tests/projects-page.test.mjs`: shell, 5 dự án, số liệu, link, trạng thái tuần 2, đúng 2 moment, SEO/JSON-LD.
- Cập nhật `seo.test.mjs`, `home-content.test.mjs`, `cv.test.mjs`, `detail-proof.test.mjs`.
- `npm test` toàn bộ xanh (dự kiến 23–24 test).
- QA 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 360×800:
  - không tràn ngang, không lỗi console;
  - ảnh tải đủ, nav/menu hoạt động, reduced motion đứng yên, no-JS đọc được;
  - heading tách từ và replay như trang chủ;
  - mục lục active đúng ở đầu/giữa/cuối, thanh tiến trình không vượt 100%.
- Lighthouse trang mới ≥90 performance, 100 accessibility/best-practices/SEO.
- `cv.pdf` đúng 1 trang A4, có link, text chứa `SmartAlarmReminder`, `57`, `117`, `Kotlin`.
- Live: `/cv/du-an/` 200, sitemap có URL mới, 404 có link mới.

## 11. Rủi ro

| Rủi ro | Cách xử lý |
|---|---|
| Trang nặng vì 5 ảnh điện thoại | Resize 540×960, lazy-load ảnh dưới fold, không preload ảnh điện thoại |
| CV tràn trang khi thêm Kotlin/Android | Bỏ AndroidProgramming khỏi CV, giữ bullet ngắn, đo lại PDF; nếu vẫn tràn thì rút gọn summary trước, không bỏ số liệu |
| Số liệu không khớp repo | Chỉ dùng số đã đọc từ README/HANDOFF; test ghim số |
| Homepage dài hơn | Giữ 3 card, không thêm card thứ 4; link sang trang dự án |
| Đề tài private bị hiểu là bịa | Ghi rõ “repo private”, không link, không mô tả chi tiết |
| 3 phone tràn ở 360px | Ẩn phone thứ ba dưới 900px; contact sheet thành grid 2 cột dưới 640px |
| Sticky index sai ở cuối trang | IntersectionObserver + thanh tiến trình clamp 0–100%; QA cuối trang |
| Moment thứ ba gây cảnh báo | Chỉ 2 `[data-moment]`; test đếm đúng 2 |

## 12. Quyết định đã chốt

- Copy cuối cùng lấy từ mockup `docs/mockups/projects-v2.html`.
- Kích thước phone/browser lấy từ `docs/mockups/projects-v2.css`.
- Khối “Đọc tiếp” dùng lại `.contact` của trang chủ.
- Không thêm ghi chú `JavaProgramming`; chỉ 2 repo bài tập.
- Mục lục có thanh tiến trình; không dùng moment thứ ba.
- Hero không có nút CTA riêng; contact sheet là điểm nhấn.
