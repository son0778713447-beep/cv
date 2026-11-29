# Thiết kế: Portfolio gọn + case study tương tác

**Ngày:** 2026-11-29  
**Repo:** `son0778713447-beep/cv`  
**Trạng thái:** chờ duyệt

## 1. Mục đích

Trang hiện tại là một CV dài khoảng 10 khổ, nội dung tốt nhưng đọc như một báo cáo. Mục tiêu là làm lại thành một portfolio gọn, trẻ, năng động nhưng vẫn chuyên nghiệp:

- Trang chủ 3–4 màn hình, trả lời nhanh: **ai, đang làm gì, mạnh nhất ở đâu, liên hệ thế nào**.
- Chi tiết dự án chỉ mở khi bấm vào dự án, ở một **trang riêng**.
- Điểm nhấn là một **demo chạy được** của module tìm kiếm, lấy cảm hứng từ chính đồ án.

## 2. Người xem và thành công

- Người xem chính: nhà tuyển dụng, tech lead cho vị trí backend/.NET fresher; có thể chỉ dành 30–60 giây.
- Trong 10 giây đầu, họ phải thấy: tên, vai trò, trường, kỳ thực tập hiện tại, dự án chính.
- Trong 30 giây, họ phải thấy bằng chứng: 11 tệp, 1.856 dòng, 7 tệp test, 805 assertion, và một demo bấm được.
- Trong 2 phút, nếu quan tâm, họ mở case study và thấy cách bạn nghĩ: chuẩn hoá query, phân bổ phòng, fingerprint, kiểm thử.
- Thành công = họ nhớ **"sinh viên này viết module tìm kiếm và biết kiểm thử"**, không phải "một CV đẹp".

## 2.1 Fact-check số liệu

Trước khi dựng, các số trên trang cũ đã được đếm lại từ repo `SystemRoomBookingManagement`:

| Số trên trang cũ | Đếm lại từ repo | Ghi chú |
|---|---|---|
| 8 module | 8 module | Khớp README |
| 28 bảng | **22 bảng** | 22 `CREATE TABLE` trong `001_create_schema.sql`; không có view |
| 11 tệp | 11 tệp | 7 class PHP + `search.js` + 2 view + 1 test |
| 1.623 dòng | **1.856 dòng** | 1.623 dòng PHP/view + 98 dòng `search.js` + 135 dòng test |
| 7 tệp test | 7 tệp test | 2 unit + 5 integration |
| 9 unit + 18 integration | 9 + 18 | Khớp số test method |
| 805 assertion | 805 | Chưa chạy lại; giữ số người dùng đã cung cấp |
| 30 cơ sở | 30 | 30 dòng trong CSV/seed; 27 `ACTIVE`, 3 còn lại `DRAFT`/`PENDING_REVIEW`/`SUSPENDED` |
| 120 loại phòng | 120 | 120 dòng `LoaiPhong` trong seed |

**Quyết định tạm thời:** dùng số đếm lại (22 bảng, 1.856 dòng) trên trang mới; trong case study có bảng breakdown để người xem thấy 1.623 dòng PHP/view + 98 dòng JS + 135 dòng test. Nếu người dùng muốn giữ số cũ, cần nói rõ cách đếm.

## 3. Mục tiêu / Không mục tiêu / Chống mục tiêu

### Mục tiêu

- Trang chủ gọn, có nhịp, đọc được trên điện thoại trong 3–4 màn hình.
- Một thẻ dự án lớn dẫn tới case study riêng; ba repo còn lại là thẻ nhỏ mở GitHub.
- Demo tìm kiếm chạy được trên trang case study, dùng dữ liệu mẫu lấy từ đồ án.
- Một ngôn ngữ hình ảnh riêng: giấy ấm, mực đậm, cam tín hiệu, chữ serif lớn, chi tiết mono.
- Motion có mục đích: làm rõ thứ tự và tạo cảm giác sống, không che nội dung.
- Giữ được sự trung thực của bản hiện tại: không bịa số, không nhận công việc của nhóm, nói rõ đâu là demo.
- Tạo `cv.pdf` mới, một trang A4, khớp số liệu và nội dung mới.

### Không mục tiêu

- Không làm CMS, backend, đăng nhập, database hay form liên hệ thật.
- Không dựng lại toàn bộ app PHP/MySQL; demo là bản mô phỏng client-side.
- Không thêm blog, trang blog, newsletter hay analytics.
- Không làm dark mode toggle.

### Chống mục tiêu

- Một trang CV dài 10 khổ lần nữa.
- Một portfolio developer tối om với gradient neon và chữ "I build things".
- Demo giả vờ là app thật, không ghi chú dữ liệu mẫu.
- Animation tự chạy, chiếm quyền cuộn, hoặc làm nội dung nhấp nháy.
- Bỏ mất các fact quan trọng để trông "nghệ" hơn.
- Bất kỳ dấu hiệu "giao diện do AI sinh ra": hero căn giữa + gradient blob, glassmorphism, lưới 3 feature card giống nhau, icon chung chung, màu tím/xanh neon, chữ "I build digital experiences".

## 3.1 Chuẩn thiết kế: chuyên nghiệp, không "giao diện AI"

Đây là yêu cầu ngang hàng với tính năng, không phải trang trí.

### Những thứ không được có

- Hero căn giữa với headline + subheadline + hai nút + gradient blob/aurora.
- Glassmorphism, card kính mờ, bóng đổ tím, gradient xanh-tím.
- Lưới 3 feature card giống nhau, icon outline chung chung, tiêu đề "Nhanh chóng / An toàn / Hiện đại".
- Chữ "I build digital experiences", "Passionate developer", emoji trong tiêu đề.
- Ảnh stock người, ảnh AI generic, mockup laptop/điện thoại giả.
- Animation vô nghĩa: parallax mọi thứ, chữ chạy liên tục, cursor tùy biến.
- Màu nhấn dùng cho mọi thứ; không có hệ thống.
- Section nào cũng cùng một nhịp: label nhỏ, h2, paragraph, 3 card.

### Những thứ phải có

- Một hệ thống typography có chủ đích: display serif lớn, body sans, mono cho dữ liệu; tracking/line-height chỉnh tay.
- Bố cục bất đối xứng có lý do: 7/5, 5/7, lệch cột, khoảng trắng lớn; không phải mọi section đều căn giữa.
- Chi tiết thật: browser chrome, file map, query plan, allocation tree, fingerprint, terminal test, caption ảnh, footnote.
- Màu tiết chế: 90% giấy/mực, 10% cam; cam chỉ cho hành động/trạng thái/nhấn.
- Đường kẻ mảnh, số thứ tự section, nhãn nhỏ, dữ liệu mono; cảm giác biên tập/báo chí kỹ thuật.
- Ảnh thật của đồ án, đặt trong khung có chú thích; không dùng ảnh minh hoạ chung.
- Motion ít nhưng đúng: 2 moment/trang, reveal theo cấu trúc, không loop vô hạn.
- Microcopy cụ thể, trung thực, không buzzword.

### Cách kiểm tra "AI look"

- Chụp màn hình 1440 và 390; nhìn có thể đoán đây là portfolio của một người cụ thể, không phải template?
- Nếu xoá tên và ảnh, trang vẫn còn dấu vết của đồ án (search, allocation, test) — đúng.
- Nếu thay màu cam bằng xanh, trang có mất cá tính? Nếu có, thiết kế đang dựa vào màu quá nhiều.
- So với hai reference: Sweetsoft cho cảm giác "dự án là bằng chứng"; tasteskill cho cảm giác "chữ và nhịp có gu". Trang mới phải có cả hai, nhưng không copy.
- Không dùng bất kỳ component nào "trông quen" từ template AI.

### Quality gate

- Mỗi section phải có ít nhất một chi tiết riêng của đồ án hoặc của người viết.
- Không có section nào chỉ gồm chữ + card.
- Trước khi báo xong: screenshot desktop/mobile, kiểm tra 3 giây đầu, kiểm tra không có yếu tố generic.

## 4. Ràng buộc

- GitHub Pages, static, **không build step**; HTML/CSS/JS thuần, ES modules.
- Nội dung tiếng Việt; thuật ngữ kỹ thuật giữ tiếng Anh.
- Dùng lại ảnh chụp, code fragment và engine `assets/moments` đã có.
- Không dùng ảnh chân dung; hero dựa vào typography + ảnh dự án.
- Phải chạy tốt trên mobile, bàn phím, `prefers-reduced-motion`.
- Tạo `cv.pdf` mới từ nội dung đã chốt; nếu người dùng có file riêng thì thay thế.
- Ngân sách hiệu năng: LCP < 2.5s trên 4G, CLS < 0.1, JS mới < 120KB gzipped (không tính moment đã có).

## 5. Các hướng đã cân nhắc

### A. CV như một cỗ máy tìm kiếm

Hero là một thanh search thật, gõ từ khoá thì lọc nội dung; cả trang là một trang kết quả.

- Ưu: rất trẻ, rất đúng chất module tìm kiếm, tương tác mạnh.
- Nhược: dễ thành trò diễn; người xem phải hiểu cơ chế mới đọc được; nội dung khó quét; không hợp với người chỉ có 30 giây.
- Kết luận: **loại**.

### B. Đồ án lên sân khấu

Trang chủ gọn, thẻ dự án lớn; bấm vào mở case study riêng. Case study có demo tìm kiếm chạy được, bốn quyết định kỹ thuật, ảnh và test.

- Ưu: biến lời khoe mạnh nhất thành thứ bấm được; cân bằng trẻ + chuyên nghiệp; đúng với thế mạnh thật; không cần backend.
- Nhược: công hơn một trang CV; demo phải trung thực và đủ tốt để không phản tác dụng.
- Kết luận: **chọn**, có điều chỉnh: trang chủ gọn, chi tiết tách trang riêng.

### C. Tạp chí chuyển động

Giữ layout editorial hiện tại, thêm màu, chữ lớn, parallax, timeline ngang.

- Ưu: ít rủi ro, nhanh, giữ được nội dung.
- Nhược: vẫn là "báo cáo đẹp"; không có khoảnh khắc nhớ được; không giải quyết yêu cầu "gọn".
- Kết luận: **loại**.

## 6. Kiến trúc thông tin

```
/                                   Trang chủ gọn
/du-an/system-room-booking/         Case study + demo
/cv.pdf                             CV PDF hiện tại
https://github.com/...              Ba repo còn lại
/404.html                           Trang lỗi đơn giản (tùy chọn)
```

- Trang chủ có anchor: `#du-an`, `#kinh-nghiem`, `#ky-nang`, `#lien-he`.
- Case study có anchor: `#demo`, `#boi-canh`, `#phan-toi-viet`, `#quyet-dinh`, `#kiem-thu`, `#gioi-han`.
- Không có trang "About" riêng; phần giới thiệu nằm trong hero + kinh nghiệm/học vấn.

## 7. Trang chủ

### 7.1 Cấu trúc

1. **Nav** — logo, 4 link, nút `Tải CV`.
2. **Hero** — tên, vai trò, một đoạn ngắn, CTA, trạng thái hiện tại, ảnh dự án.
3. **Proof strip** — 4 con số của phần việc trong đồ án.
4. **Selected work** — 1 thẻ lớn + 3 thẻ nhỏ.
5. **Kinh nghiệm & học vấn** — hai cột.
6. **Kỹ năng** — 4 nhóm chip, có phân biệt "đã dùng" / "đã học".
7. **Liên hệ** — band tối, email lớn, CTA, footer.

Ước lượng: desktop ~3.5 màn hình; mobile ~5 màn hình.

### 7.2 Nội dung (copy nháp)

#### Nav

- Logo: `S.` trong ô vuông nhỏ, chữ `Trường Sơn` bên cạnh.
- Link: `Dự án`, `Kinh nghiệm`, `Kỹ năng`, `Liên hệ`.
- CTA: `Tải CV` (tải `cv.pdf`).

#### Hero

- Kicker: `Software Engineering Student · Nha Trang`
- H1: hai dòng
  - `Nguyễn`
  - `Trường Sơn.`
- Subline: `Backend developer. PHP, JavaScript, đang chuyển sang .NET.`
- Lead: `Sinh viên Công nghệ phần mềm tại Đại học Nha Trang. Đang thực tập .NET tại Sweetsoft. Tôi viết service, giữ dữ liệu nhất quán và kiểm thử ở tầng tích hợp.`
- CTA: `Xem dự án` (primary), `Tải CV` (secondary).
- Link nhỏ: email, GitHub.
- Status chip: `Đang thực tập .NET tại Sweetsoft · Tuần 1/7` kèm chấm cam nhấp nháy (dừng khi reduced motion).
- Ghi chú ảnh: `Ảnh là bản chạy thử của đồ án với dữ liệu mẫu.`

#### Hero visual

- Một cửa sổ trình duyệt giả, thanh địa chỉ `systemroombooking.local/search`, chứa `project/hero-search.png`.
- Một badge nổi: `11 tệp · 1.856 dòng`.
- Một badge nhỏ: `Search module`.
- Nghiêng nhẹ 1–2° trên desktop; trả về 0° khi hover hoặc reduced motion.
- Trên mobile: ảnh phẳng, không nghiêng, tỉ lệ 16:10.

#### Proof strip

- Label: `Phần tôi viết trong đồ án`
- Bốn stat:
  - `11` — `tệp`
  - `1.856` — `dòng`
  - `7` — `tệp test`
  - `805` — `assertion`
- Dùng `counter-rolls`; chạy một lần khi 60% vào màn hình.

#### Selected work

- Section head:
  - Label: `Dự án`
  - H2: `Một đồ án, một module, 1.856 dòng.`
  - Lead: `Đồ án nhóm ba người. Tôi viết toàn bộ module tìm kiếm: từ chuẩn hoá query tới phân bổ phòng, giao diện kết quả và bảy tệp kiểm thử.`
- Featured card (link tới case study):
  - Label: `Đồ án nhóm · 2026`
  - Title: `SystemRoomBookingManagement`
  - Description: `Mini OTA cho TP.HCM. Khách tìm chỗ theo ngày và số khách; đối tác đăng cơ sở và giá; quản trị duyệt trước khi lên sàn.`
  - Stack: `PHP 8.2 · MySQL · PHPUnit 11 · JavaScript`
  - CTA: `Xem case study` + `Chạy demo`
  - Visual: browser frame với `project/search.png`; badge `8 module · 22 bảng`.
- Three small cards:
  1. `AppQuanLyChiTieu` — `Ứng dụng quản lý chi tiêu Android: Firebase Auth, Firestore, MVVM, MPAndroidChart.` — `Java · Android · Firebase` — `Mở kho ↗`
  2. `AndroidProgramming` — `18 ứng dụng nhỏ trong học phần Android: intent, fragment, RecyclerView, một bản demo Firebase.` — `Java · Android` — `Mở kho ↗`
  3. `MaNguonMo_CNTT2` — `34 tệp bài tập PHP: form, mảng, đọc ghi tệp, không framework.` — `PHP · HTML` — `Mở kho ↗`
- Link cuối: `Còn lại trên GitHub →`

#### Kinh nghiệm & học vấn

- Section head: `Kinh nghiệm & học vấn`
- Left card — Sweetsoft:
  - Label: `Hiện tại`
  - Title: `Sweetsoft`
  - Role: `Thực tập .NET`
  - Meta: `11/2026 — nay · 7 tuần`
  - Progress: `Tuần 1/7` + 7 đoạn, đoạn 1 đang active.
  - Text: `Kỳ thực tập .NET bảy tuần. Tuần đầu tiên đang diễn ra; chưa có kết quả nào để trình bày, nên phần này chỉ ghi đúng những gì đã xảy ra.`
- Right card — Education:
  - Title: `Đại học Nha Trang`
  - Role: `Công nghệ phần mềm`
  - Meta: `GPA 3.05 / 4.0 · cuối năm 3`
  - Place: `Nha Trang, Khánh Hòa`
  - Text: `Học phần: C#, Java, C/C++, cơ sở dữ liệu quan hệ, phân tích thiết kế hệ thống, kiểm thử.`
- Maybe a small line: `Định hướng: backend · .NET · phát triển web.`

#### Kỹ năng

- Section head: `Kỹ năng` + legend:
  - chấm đầy = `Đã dùng trong đồ án`
  - chấm rỗng = `Đã học trên lớp`
- Four groups:
  - `Ngôn ngữ`: PHP, JavaScript, C#, Java, C/C++
  - `Phát triển web`: HTML, CSS, DOM & fetch, route/controller
  - `Dữ liệu`: MySQL, truy vấn có tham số, chỉ mục tổng hợp, SQL Server
  - `Công cụ`: Git, GitHub, Composer, PHPUnit, VS Code
- Note cuối: `Chi tiết cách tôi dùng những thứ này nằm trong case study.` + link.

#### Liên hệ

- Band tối.
- Eyebrow: `Liên hệ`
- Quote lớn: `Tôi muốn làm ở một nhóm mà mã nguồn được đọc lại, lỗi được ghi lại và mỗi thay đổi đều có người kiểm.`
- H2: `Cùng xem code?`
- Text: `Gửi câu hỏi về đồ án, tôi gửi lại phần code và cách tôi kiểm thử. Tôi trả lời trong ngày.`
- Email lớn: `son.nt.65cntt@ntu.edu.vn`
- CTA: `Gửi email`, `Tải CV`.
- Footer: `© 2026 Nguyễn Trường Sơn`, GitHub, `Trang này viết bằng HTML/CSS/JS, không framework.`

### 7.3 Layout

- 12 cột, max-width 1240px, gutter `clamp(20px, 4vw, 48px)`.
- Hero: 7 cột chữ / 5 cột ảnh; trên desktop cao ~88vh, tối đa 860px.
- Proof strip: 4 cột đều, border-top mảnh.
- Featured card: 5 cột chữ / 7 cột ảnh; card nền tối, ảnh trong browser frame sáng.
- Small cards: 3 cột đều; mobile xếp dọc.
- Experience: 2 cột đều; skills: 4 cột đều; mobile 2 cột hoặc 1 cột.
- Section padding: `clamp(64px, 9vw, 128px)`.

### 7.4 Mobile

- Hero xếp dọc: status chip → tên → subline → lead → CTA → ảnh.
- H1 giảm còn `clamp(40px, 13vw, 64px)`; không dùng hai dòng nếu quá chật, có thể xuống 3 dòng.
- Proof strip: 2×2 grid.
- Featured card: ảnh trên, chữ dưới; CTA full width.
- Nav: logo + nút menu; menu mở full-screen với 4 link lớn + `Tải CV`.
- Không hover-only; mọi thứ bấm được.

## 8. Trang case study

Đường dẫn: `/du-an/system-room-booking/`.

### 8.1 Cấu trúc

1. **Nav** — `← Trang chủ`, logo, `Tải CV`.
2. **Hero** — label, H1, subline, meta, CTA.
3. **Demo** — cửa sổ tìm kiếm chạy được.
4. **Tóm tắt** — 3 cột: bài toán, phần tôi viết, kết quả.
5. **Bối cảnh** — sơ đồ 8 module, Search ở giữa.
6. **Phần tôi viết** — stat, file map, code snippet.
7. **Bốn quyết định** — pinned chapters.
8. **Kiểm thử** — terminal + 3 stat.
9. **Ảnh** — 2 screenshot lớn.
10. **Giới hạn** — nói thật.
11. **Tiếp theo** — link về home, dự án khác, email.

Ước lượng: 6–8 màn hình desktop; pinned chapters làm dài hơn nhưng có chủ đích.

### 8.2 Nội dung (copy nháp)

#### Hero

- Kicker: `Case study · Đồ án nhóm · 2026`
- H1: `Tìm phòng. Giữ giá. Kiểm thử.`
- Subline: `Một module tìm kiếm cho hệ thống đặt phòng TP.HCM: chuẩn hoá query, phân bổ phòng, giữ giá khớp giữa trang kết quả và trang chi tiết.`
- Meta: `Vai trò: module tìm kiếm · Nhóm 3 người · PHP 8.2 · MySQL · PHPUnit 11`
- CTA: `Chạy demo` (anchor `#demo`), `Mã nguồn trên GitHub` (external).
- Note: `Demo và ảnh dùng dữ liệu mẫu, không phải dữ liệu khách thật.`

#### Demo

- Heading: `Thử tìm phòng`
- Note: `Mô phỏng client-side từ logic của đồ án. 30 cơ sở, 120 loại phòng, dữ liệu mẫu.`
- Form:
  - `TP.HCM` (fixed)
  - `Nhận phòng` / `Trả phòng` (date inputs, mặc định +7 / +10 ngày)
  - `Người lớn` (stepper 1–10), `Trẻ em` (0–10), `Phòng` (1–5)
  - Toggle: `Thanh toán online` / `Thanh toán tại khách sạn`
  - Button: `Tìm phòng`
- Kết quả: tối đa 3 thẻ, sort theo tổng giá.
  - Tên cơ sở, địa chỉ, số sao.
  - `2 phòng · 3 đêm`
  - Tổng giá đã gồm thuế và phí.
  - `Xem phân bổ`.
- Panel phân bổ:
  - Bảng: loại phòng, số khách, số đêm, giá/đêm, tạm tính.
  - Tổng, thuế/phí, fingerprint 8 ký tự.
  - Giải thích tie-break.
  - Nút `Đặt phòng` disabled + label `Bản mô phỏng — chưa có đặt phòng`.
- Trạng thái:
  - Loading skeleton 300–500ms.
  - Empty: `Không còn phòng cho lựa chọn này. Thử đổi ngày hoặc số khách.`
  - Invalid dates: `Ngày trả phòng phải sau ngày nhận phòng.`
  - `selectionChanged`: nếu người dùng đã chọn một cơ sở rồi đổi ngày/khách, panel hiện cảnh báo `Lựa chọn đã thay đổi: tồn hoặc giá không còn khớp.`
- Note dưới demo: `Demo không gọi API, không lưu dữ liệu, không đặt phòng thật. Mã nguồn của đồ án ở GitHub.`

#### Tóm tắt

- `Bài toán`: `Giá và tồn phòng nằm rải ở ba module. Nếu trang kết quả tự tính giá theo cách riêng, khách thấy một con số trong danh sách và một con số khác khi mở chi tiết.`
- `Phần tôi viết`: `11 tệp · 1.856 dòng · 7 tệp test. Từ chuẩn hoá query, đọc catalog, phân bổ phòng, hai route công khai, giao diện kết quả tới kiểm thử.`
- `Kết quả`: `9 bài unit + 18 bài tích hợp, 805 assertion, chạy trên MySQL thật. Chưa có người dùng thật.`

#### Bối cảnh

- H2: `Bài toán`
- Text: `Hệ thống có 8 module nghiệp vụ và 22 bảng. Module Search không sở hữu bảng nào; nó chỉ đọc catalog của Properties, Commercial và Inventory.`
- Diagram: 8 module, Search ở giữa, ba mũi tên sang Properties/Commercial/Inventory. Hover/tap một module để xem một dòng mô tả.
- Quote: `Một module chỉ đọc dữ liệu của module khác qua hợp đồng, không đụng thẳng vào bảng.`

#### Phần tôi viết

- H2: `Phần tôi viết`
- Stat: `11 tệp`, `1.856 dòng`, `7 tệp test`.
- Breakdown: `1.623 dòng PHP/view + 98 dòng search.js + 135 dòng test`.
- File map: 11 tệp, nhóm theo `Application`, `Infrastructure`, `Http`, `View`, `Tests`; mỗi tệp một dòng, có số dòng thật lấy từ repo.
- Code snippet: `DeterministicRoomAllocator.php`, dòng 76–92, highlight dòng 87–88; hint `cắt nhánh và so hoà`.
- Text: `Toàn bộ phần tôi viết trong module tìm kiếm: chuẩn hoá truy vấn, đọc catalog, phân bổ phòng, hai route công khai, giao diện kết quả và bảy tệp kiểm thử.`

#### Bốn quyết định (pinned chapters)

Mỗi chương: số, tiêu đề, 2–3 câu, một visual, một dòng `Điều tôi học được`.

1. **Không đoán query**
   - Text: `Đọc query string, chặn tối đa 5 phòng, 10 người lớn và 30 đêm; mọi bộ lọc chỉ nhận giá trị trong danh sách cho phép. Sai thì báo lỗi thay vì đoán.`
   - Visual: form nhỏ với input sai và thông báo lỗi; hoặc snippet `SearchCriteriaFactory`.
   - Learn: `Input xấu phải trả lỗi rõ, không âm thầm sửa.`

2. **Đọc catalog một lần**
   - Text: `Lấy cơ sở đang hoạt động tại TP.HCM, sản phẩm đang mở bán, kèm tồn và giá từng đêm, gom theo lô để không phát sinh truy vấn N+1.`
   - Visual: sơ đồ 3 query theo lô thay vì N+1; hoặc bảng query plan.
   - Learn: `Một màn hình có thể giấu 30 query nếu không nhìn query plan.`

3. **Phân bổ phòng có thứ tự**
   - Text: `Thử tối đa hai nhánh theo thời điểm thanh toán, cắt nhánh khi tổng tiền đã vượt phương án tốt nhất; hoà giá thì so tuple (loại phòng, sản phẩm) để kết quả lặp lại được.`
   - Visual: cây phân bổ, nhánh thắng màu cam, nhánh bị cắt mờ; snippet code.
   - Learn: `Cùng input phải ra cùng output, nếu không thì không viết được test.`

4. **Giữ giá khớp giữa hai trang**
   - Text: `Trang kết quả và trang chi tiết dùng chung bộ tính giá, bộ phân bổ và một fingerprint. Mở chi tiết mà fingerprint lệch thì trả selectionChanged kèm lý do.`
   - Visual: hai panel giá + fingerprint; một panel đổi ngày và hiện cảnh báo.
   - Learn: `Dữ liệu hiển thị phải có nguồn và thời điểm rõ ràng.`

#### Kiểm thử

- H2: `Kiểm thử`
- Terminal:
  ```
  $ phpunit
  ...........................
  27 tests, 805 assertions
  OK (27 tests, 805 assertions)
  ```
- Stats: `9` unit, `18` integration, `805` assertion.
- Text: `Chạy trên MySQL thật. Query plan được khóa bằng SearchQueryPlanTest để chắc rằng chỉ mục tổng hợp được dùng.`

#### Ảnh

- Hai screenshot lớn:
  - `project/search.png` — `Trang kết quả: bộ lọc theo giá, thanh toán, loại chỗ nghỉ; mỗi thẻ hiển thị phòng được phân bổ, tổng giá ba đêm và thời điểm thanh toán.`
  - `project/detail.png` — `Trang chi tiết: ảnh, tiện ích, hai lựa chọn thanh toán và tổng giá.`
- Dùng `picture-develops` cho ảnh đầu.

#### Giới hạn

- H2: `Giới hạn`
- Text: `Đây là đồ án nhóm ba người; phần tôi viết là module tìm kiếm. Chưa có người dùng thật. Demo trên trang này là bản mô phỏng client-side, dữ liệu mẫu 30 cơ sở; bản gốc chạy PHP/MySQL. Nút đặt phòng chưa hoạt động trong giai đoạn này.`

#### Tiếp theo

- H2: `Tiếp theo`
- Links: `Về trang chủ`, `Các dự án khác`, `Gửi email`.
- Maybe a small card: `AppQuanLyChiTieu` / `AndroidProgramming` / `MaNguonMo_CNTT2`.

### 8.3 Demo: đặc tả kỹ thuật

- Dữ liệu:
  - 30 cơ sở lấy tên/địa chỉ/số sao từ `database/source/hcmc_accommodations_verified.csv`; 27 `ACTIVE` tham gia tìm kiếm, 3 còn lại (`DRAFT`, `PENDING_REVIEW`, `SUSPENDED`) để demo việc lọc trạng thái.
  - Mỗi cơ sở 4 loại phòng: Standard (2 khách), Deluxe (2), Family (4), Suite (3) → 120 loại phòng trong toàn bộ dataset mẫu.
  - Giá gốc theo cơ sở (1.2–4.5 triệu VND/đêm), nhân hệ số loại phòng (1.0 / 1.35 / 1.8 / 2.4).
  - Tồn phòng 2–6 phòng/loại/đêm, sinh deterministically từ ID cơ sở + ngày; một số đêm = 0 để demo trạng thái hết phòng.
  - Thuế 8% + phí dịch vụ 5% (khớp seed `003_properties.sql`); hiển thị tổng đã gồm thuế và phí.
  - Nhãn rõ: `Dữ liệu mẫu, không phải giá thật.`
- Input:
  - Check-in/check-out: date, mặc định hôm nay +7 / +10; max 30 đêm.
  - Adults 1–10, children 0–10, rooms 1–5.
  - Payment timing: `PAY_ONLINE` / `PAY_AT_PROPERTY`.
- Allocator:
  - Với mỗi cơ sở, tìm tổ hợp loại phòng (có lặp) phủ đủ số khách, tối đa `rooms` phòng.
  - Mỗi phòng chỉ chứa một nhóm; không tách một nhóm qua nhiều phòng.
  - Cắt nhánh khi tổng tiền > best hiện tại.
  - Tie-break: tổng giá ↑, rồi ưu tiên `PAY_AT_PROPERTY`, rồi tuple mã loại phòng.
  - Nếu không có tổ hợp: bỏ qua cơ sở.
- Giá:
  - `online = base * nights * (1 + tax + fee)`
  - `at_property = base * 1.02 * nights * (1 + tax + fee)`
  - Allocator thử cả hai nhánh, chọn tổng thấp hơn; hoà thì ưu tiên at-property.
- Fingerprint:
  - FNV-1a 32-bit của `propertyId|roomTypeIds|checkIn|checkOut|paymentTiming`.
  - Hiển thị 8 hex.
- `selectionChanged`:
  - Lưu fingerprint của lựa chọn đang mở.
  - Khi input đổi, tính lại; nếu fingerprint khác và allocation cũ không còn hợp lệ, hiện cảnh báo.
- UI:
  - Form là `<form>` thật; label; `aria-live="polite"` cho kết quả.
  - Stepper là button + input number; keyboard được.
  - Kết quả là `<ul>` các card; mỗi card có nút `Xem phân bổ`.
  - Panel phân bổ là `<details>` hoặc dialog inline; focus management đơn giản.
  - Không dùng thư viện; vanilla JS.
- Không có JS:
  - `<noscript>` hiện một screenshot + note + link GitHub.

### 8.4 Pinned chapters: markup

- Dùng lại cấu trúc `assets/moments/pinned-chapters/demo.html`:
  - `.mo-pc__grid`, `.mo-pc__text`, `.mo-pc__steps`, `.mo-pc__step`, `.mo-pc__visual`, `.mo-pc__visuals`.
  - Mỗi step có h3, p, figure visual.
  - Desktop: text trái, visual phải; pin 2–3 màn hình.
  - Mobile: stack; không pin.
- Nếu moment fail, CSS phải hiện tất cả step như bình thường (`.mo-safe`).

## 9. Hệ thống hình ảnh

### 9.1 Màu

| Token | Giá trị | Dùng |
|---|---|---|
| `--paper` | `#F5F0E6` | nền chính |
| `--surface` | `#EAE3D4` | band phụ, card |
| `--ink` | `#1E1B16` | chữ chính |
| `--muted` | `#6B6458` | chữ phụ |
| `--line` | `rgba(30,27,22,.14)` | hairline |
| `--accent` | `#F25C2A` | cam tín hiệu, CTA |
| `--accent-ink` | `#1E1B16` | chữ trên cam |
| `--accent-text` | `#B83A12` | cam cho chữ nhỏ trên giấy |
| `--ink-bg` | `#1A1712` | band tối |
| `--ink-ink` | `#F5F0E6` | chữ trên band tối |
| `--ink-muted` | `#A9A296` | chữ phụ trên band tối |
| `--code-bg` | `#211E18` | panel code |
| `--code-ink` | `#F5F0E6` | chữ code |
| `--ok` | `#2F7D4A` | test pass |
| `--warn` | `#B3261E` | lỗi, selectionChanged |

- Không dùng gradient cầu vồng. Chỉ một radial glow cam rất nhẹ ở hero (tùy chọn).
- Nền có thể có dot grid 24px, opacity thấp, chỉ ở hero.
- Đảm bảo tương phản: chữ nhỏ trên giấy dùng `--ink` hoặc `--accent-text`, không dùng `--accent`.

### 9.2 Chữ

- Display: `Fraunces`, opsz 9..144, weight 400–600; fallback Georgia. Đã xác nhận có subset Vietnamese.
- Text: `Be Vietnam Pro`, 400/500/600; fallback system-ui.
- Mono: `JetBrains Mono`, 400/500; fallback ui-monospace.
- Scale:
  - Hero H1: `clamp(48px, 7vw, 104px)`, line-height .95, tracking -.03em.
  - H2: `clamp(32px, 4vw, 56px)`, line-height 1.05, tracking -.02em.
  - H3: `clamp(20px, 2vw, 28px)`, line-height 1.2.
  - Body: 16px/1.6; lead 18–20px/1.55.
  - Small: 13–14px/1.5.
  - Label: 11px/1.2, uppercase, tracking .12em, weight 600.
  - Mono: 13px/1.6.
- Không dùng quá 3 font family.

### 9.3 Layout & components

- Wrap: max 1240px, padding inline `clamp(20px, 4vw, 48px)`.
- Grid: 12 cột, gap `clamp(16px, 2.4vw, 32px)`.
- Section: padding-block `clamp(64px, 9vw, 128px)`.
- Card: radius 16px, border 1px `--line`, background `--paper` hoặc `--surface`.
- Button:
  - Primary: nền `--accent`, chữ `--accent-ink`, radius 999px, height 48px, padding 0 24px.
  - Secondary: transparent, border 1px `--ink`, chữ `--ink`.
  - Hover: translateY(-2px), shadow nhẹ; arrow dịch 3px.
  - Focus: outline 2px `--accent-text`, offset 3px.
- Chip: height 32px, radius 999px, border 1px `--line`, padding 0 12px, font 13px.
- Link: underline 1px, underline-offset 4px; hover đổi sang `--accent-text`.
- Browser frame: thanh 36px với 3 chấm, URL mono 12px; body radius 12px; shadow lớn.
- Code panel: nền `--code-bg`, chữ `--code-ink`, tab bar, line numbers, highlight cam.
- Terminal: nền `--code-bg`, chữ xanh `--ok`, dòng lệnh có dấu `$`.
- Stat: số lớn display 48–72px, label nhỏ.
- Timeline: 7 đoạn ngang, đoạn active cam.
- Diagram: SVG 8 node, node Search lớn hơn, mũi tên 1.5px; hover node hiện tooltip.

### 9.4 Hình ảnh

- Dùng lại `project/hero-search.png`, `project/search.png`, `project/detail.png` và bản `-800`.
- Không dùng ảnh stock người.
- Nếu có ảnh chân dung sau: thêm biến thể hero, không bắt buộc.
- Ảnh dự án đặt trong browser frame; không crop mất nội dung quan trọng.
- `width`/`height` cố định; `srcset`; `loading="lazy"` cho ảnh dưới fold.

## 10. Chuyển động

### Nguyên tắc

- Một trang tối đa 2 moment từ `assets/moments` (theo hệ thống hiện có).
- Motion phải có fallback tĩnh; không có nội dung chỉ xuất hiện bằng animation.
- Tôn trọng `prefers-reduced-motion`; không tự chạy loop vô hạn.
- Không scroll hijacking; không pin trên mobile.

### Base reveal (không tính là moment)

- Một lớp reveal dùng chung, chạy khi phần tử vào view; hero chạy khi font sẵn sàng.
- Heading: tách từng từ, mỗi từ nằm trong mask `overflow: clip`; từ trượt lên từ `translateY(112%) rotate(4deg)` về 0; 950ms, ease `cubic-bezier(.16, 1, .3, 1)`, 42ms/từ, 50ms/dòng.
- Đoạn/lead/CTA/card: fade-up 18px, 800ms, delay 120–280ms sau heading.
- Khi phần tử ra khỏi viewport (kéo lên hoặc kéo xuống), gỡ trạng thái `is-in`; lần vào sau chạy lại. Không giữ trạng thái “đã chạy một lần”.
- Không loop tự động; không pin; không animate nav, button hover hay toàn bộ card.
- Reduced motion: bỏ toàn bộ mask, nội dung hiện ngay. No-JS: nội dung hiện ngay.
- Đây là lớp nền, không tính vào giới hạn 2 moment/trang.

### Trang chủ

- `cursor-spotlight` trên hero (desktop): ánh sáng nhẹ theo con trỏ, dot grid; mobile đứng yên.
- `counter-rolls` trên proof strip: 4 số chạy một lần.
- Hero: tên rise từng từ; eyebrow, sub, lead, CTA, meta, status và ảnh fade-up theo sau.
- Section heading: rise từng từ khi vào view; lead, card và lưới nội dung fade-up theo sau.
- Contact quote: rise từng từ.
- Project card: ảnh scale 1.02 + tilt nhẹ theo con trỏ; hover border cam; reduced motion tắt tilt.
- Nav: underline chạy; nav nền đổi khi scroll.
- Button arrow: dịch 3px; không magnetic để giữ chuyên nghiệp.
- Skills chip: stagger nhẹ khi vào view; hover lift 2px.
- Không dùng marquee.

### Case study

- `pinned-chapters` cho 4 quyết định: text trái, visual phải; pin 2–3 màn hình; mobile stack.
- `picture-develops` cho screenshot đầu tiên.
- Demo: kết quả stagger 60ms; số đếm nhẹ; panel phân bổ mở bằng height/opacity.
- Code line highlight: dòng 87–88 sáng lên khi chương 3 vào view.
- Diagram: đường vẽ bằng `stroke-dashoffset` khi vào view.
- Terminal: chạy một lần, hiện từng dòng 120ms; reduced motion hiện tất cả.
- Hero title: rise; sub/meta fade.
- Không dùng `word-highlight` để giữ 2 moment.

## 11. Nội dung & biên tập

### Giữ nguyên fact

- Tên, vai trò, trường, ngành, GPA 3.05/4.0 (cuối năm 3), Nha Trang.
- Sweetsoft, thực tập .NET, 7 tuần, bắt đầu 11/2026, tuần 1/7, chưa có kết quả.
- SystemRoomBookingManagement, nhóm 3 người, module tìm kiếm.
- 8 module, 22 bảng; 11 tệp, 1.856 dòng; 7 tệp test; 9 unit + 18 integration; 805 assertion.
- 30 cơ sở, 120 loại phòng (demo data).
- Ba repo còn lại: AppQuanLyChiTieu, AndroidProgramming, MaNguonMo_CNTT2.
- Email, GitHub, CV PDF.

### Cắt / gộp

- Bỏ đoạn "Giới thiệu" dài 2 đoạn; thay bằng lead 2 câu ở hero + card kinh nghiệm/học vấn.
- Bỏ "Về bốn ngôn ngữ" dài; thay bằng legend "đã dùng / đã học" ở skills.
- Bỏ "Mục tiêu nghề nghiệp" dài; thay bằng quote ở contact.
- Bỏ danh sách 11 tệp khỏi home; chuyển vào case study.
- Bỏ danh sách học phần dài; gộp thành 1 dòng.
- Giữ giọng trung thực: "chưa có kết quả", "dữ liệu mẫu", "chưa có người dùng thật".

### Giọng

- Ngắn, trực tiếp, không buzzword.
- Xưng "tôi" trong nội dung; "bạn" trong CTA/contact.
- Không dùng "đam mê", "năng động", "sáng tạo" để tự khen; để thiết kế và hành động nói.

## 12. Kỹ thuật

### Cấu trúc file

```
index.html
du-an/system-room-booking/index.html
assets/portfolio/tokens.css
assets/portfolio/base.css
assets/portfolio/home.css
assets/portfolio/detail.css
assets/portfolio/home.js
assets/portfolio/detail.js
assets/portfolio/demo/data.js
assets/portfolio/demo/allocator.js
assets/portfolio/demo/fingerprint.js
assets/portfolio/demo/demo.js
assets/portfolio/demo/demo.css
assets/moments/... (dùng lại)
assets/ui/code/fragment.css (dùng lại, override token)
project/... (dùng lại ảnh)
cv-print.html
assets/portfolio/cv-print.css
cv.pdf
```

- Không load `assets/system.css`, `assets/layout/layout.css`, `assets/ui/ui.js` trên trang mới; giữ file cũ cho tham khảo.
- `tokens.css`: biến màu/chữ/spacing.
- `base.css`: reset nhẹ, typography, button, chip, link, focus, utility.
- `home.css` / `detail.css`: layout từng trang.
- `home.js`: nav, menu mobile, reveal, tilt, active section, year.
- `detail.js`: demo mount, pinned chapters fallback, terminal, diagram, code highlight.
- `demo/data.js`: 30 cơ sở + hàm sinh phòng/giá/tồn.
- `demo/allocator.js`: allocator + price + fingerprint.
- `demo/demo.js`: UI/form/state.
- `demo/demo.css`: style demo.

### Moment

- Home: `cursor-spotlight`, `counter-rolls`.
- Detail: `pinned-chapters`, `picture-develops`.
- Load `assets/moments/moments.js` bằng module; set `mo-js`/`mo-safe` sớm như các demo.
- Nếu moment fail, nội dung vẫn hiện; test bằng cách chặn JS.

### Font

- Google Fonts: `Fraunces:opsz,wght@9..144,400..600`, `Be Vietnam Pro:wght@400;500;600`, `JetBrains Mono:wght@400;500`.
- `display=swap`; preconnect.
- Fallback: Georgia / system-ui / ui-monospace.

### Ảnh

- Dùng `srcset` 800/1440; `sizes` đúng.
- `width`/`height`; `loading="lazy"` trừ hero.
- `alt` mô tả nội dung, không nhồi keyword.

### Demo

- Không fetch; data và logic nằm trong JS.
- Data generation deterministic; không dùng `Math.random()` cho kết quả.
- Allocator chạy < 16ms cho 30 cơ sở × 4 loại phòng; nếu cần, cache theo input.
- Không lưu state vào localStorage; URL không cần sync (có thể thêm sau).
- Không có thư viện date; dùng `Date` và format `vi-VN`.

### CV PDF mới

- Tạo `cv-print.html` với print CSS; xuất `cv.pdf` một trang A4.
- Nội dung: tên, role, contact, education, experience, skills, selected project (22 bảng, 11 tệp, 1.856 dòng, 805 assertion), other projects, links.
- Thiết kế: giấy trắng/kem, mực đậm, cam nhấn; 1 cột hoặc 2 cột; không nền tối, không ảnh lớn; chữ 9–10pt; lề 14mm.
- Link GitHub/email clickable; text selectable; không dùng ảnh chụp làm nền.
- Kiểm tra: 1 trang A4, không cắt chữ, không tràn; in thử; PDF mở trên mobile.
- Nếu người dùng có file PDF riêng, thay thế; mặc định mình dựng.

### SEO

- Home title: `Nguyễn Trường Sơn — Backend Developer, .NET & Web`.
- Home description: `Sinh viên Công nghệ phần mềm Đại học Nha Trang. Backend PHP/JavaScript, đang thực tập .NET tại Sweetsoft. Case study module tìm kiếm: 11 tệp, 1.856 dòng, 805 assertion.`
- Detail title: `SystemRoomBookingManagement — Case study module tìm kiếm | Nguyễn Trường Sơn`.
- Detail description: `Case study module tìm kiếm cho hệ thống đặt phòng TP.HCM: chuẩn hoá query, phân bổ phòng, fingerprint, 27 bài test và 805 assertion.`
- Canonical, OG, Twitter card.
- Home OG: `share.png`.
- Detail OG: tạo `share-detail.png` 1200×630 từ screenshot + tiêu đề (hoặc dùng `project/search.png` + overlay).
- JSON-LD: `Person` ở home; `SoftwareSourceCode`/`CreativeWork` ở detail.
- `sitemap.xml` + `robots.txt` (2 URL).
- `404.html` đơn giản (tùy chọn).

### Accessibility

- Skip link.
- Landmark: header/nav/main/footer.
- Một h1 mỗi trang; heading đúng thứ tự.
- Focus visible; không `outline: none` nếu không thay thế.
- Form demo: label, `aria-describedby`, `aria-live`, error summary.
- Button stepper có `aria-label`.
- Màu không phải phương tiện duy nhất: trạng thái có text/icon.
- Motion: `prefers-reduced-motion`; không auto-play.
- Touch target ≥ 44px.
- Kiểm tra contrast bằng Lighthouse/axe.

### Performance

- Không load font weight thừa.
- Hero image preload; below-fold lazy.
- CSS/JS nhỏ; không framework.
- Moment chỉ load 2 cái/trang.
- Tránh layout shift: đặt kích thước ảnh, skeleton demo.
- Mục tiêu Lighthouse mobile: Performance ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO ≥ 95.

## 13. QA & nghiệm thu

- Desktop 1440, 1280, 1024; tablet 768; mobile 390, 360.
- Safari iOS, Chrome Android, Firefox, Edge.
- Keyboard: tab qua nav, CTA, form demo, panel phân bổ; focus không bị mất.
- Screen reader: thử VoiceOver/NVDA cơ bản; form có label; kết quả được thông báo.
- Reduced motion: bật OS setting; tất cả nội dung hiện, không pin, không counter.
- No-JS: home vẫn đọc được; detail hiện screenshot + note; demo có `<noscript>`.
- Slow 4G: LCP < 2.5s; không có ảnh nhảy.
- Demo:
  - 2 người lớn, 1 phòng → 3 kết quả.
  - 4 người lớn, 1 phòng → có thể cần 2 phòng hoặc family room.
  - Ngày trả trước ngày nhận → lỗi rõ.
  - Đổi ngày sau khi mở phân bổ → `selectionChanged` nếu lệch.
  - 30 đêm → chặn.
  - 0 kết quả → empty state.
- Nội dung: không có số bịa; mọi số khớp repo/CV; ghi chú demo rõ.
- CV PDF: một trang A4, không cắt chữ, link hoạt động, số liệu khớp web, mở được trên mobile.
- Lighthouse + axe: không lỗi nghiêm trọng.
- Kiểm tra live sau khi deploy GitHub Pages.

## 14. Triển khai

- Làm trên `E:\cv` (đã clone), branch `main`.
- Test local: `python -m http.server 8000` (hoặc `npx serve`), mở `http://localhost:8000/`.
- Commit theo bước: design doc, home, detail, demo, CV PDF, polish.
- Xuất `cv.pdf` từ `cv-print.html`; kiểm tra một trang A4 trước khi commit.
- Push lên `origin/main`; GitHub Pages tự deploy.
- Kiểm tra `https://son0778713447-beep.github.io/cv/` và `/du-an/system-room-booking/`.
- Nếu push cần quyền, nhờ người dùng xác nhận.

## 15. Những việc builder tự quyết

- Câu chữ cuối cùng trong giới hạn fact; có thể tighten nhưng không đổi số.
- Giá/tồn mẫu cụ thể của demo; miễn deterministic, có nhãn "dữ liệu mẫu", và khớp 30 cơ sở/120 loại phòng.
- Bố cục CV PDF: 1 cột hay 2 cột, miễn một trang A4 và dễ đọc.
- Có làm `404.html`, `sitemap.xml`, `robots.txt` hay không (khuyến khích có).
- Có giữ file CSS/JS cũ hay xoá; khuyến khích giữ nhưng không load.
- Có thêm OG image riêng cho detail hay dùng screenshot.
- Có thêm nút "copy email" hay không.
- Có thêm trang "Tất cả dự án" hay không (mặc định không; 3 card + GitHub là đủ).

## 16. Đã chốt với người dùng

- Dùng **số thật** từ repo: 22 bảng, 11 tệp, 1.856 dòng (1.623 PHP/view + 98 JS + 135 test), 7 tệp test, 9 unit + 18 integration, 805 assertion.
- Ba repo còn lại (`AppQuanLyChiTieu`, `AndroidProgramming`, `MaNguonMo_CNTT2`) là **thẻ nhỏ mở GitHub**, không làm case study riêng.
- **Tạo `cv.pdf` mới** một trang A4, khớp nội dung web; nếu người dùng có file riêng thì thay.
- **Không dùng ảnh chân dung**; hero dùng typography + ảnh dự án.
- Chuẩn thiết kế: **chuyên nghiệp, không "giao diện AI"**; xem mục 3.1.
