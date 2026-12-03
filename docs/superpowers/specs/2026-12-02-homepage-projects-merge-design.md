# Trang chủ thành portfolio đầy đủ — thiết kế

## Mục tiêu

- Trang chủ là nơi duy nhất để xem toàn bộ 5 dự án; bỏ trang chỉ mục `/du-an/`.
- Giữ trang case study SystemRoom ở `/du-an/system-room-booking/`.
- Cả hai app Android đều có nút tải APK đã ký.
- Menu mobile gọn, có cấu trúc, đóng/mở bằng bàn phím và không còn overlay trống.
- Hiệu ứng đủ tinh tế để phù hợp kỳ thực tập doanh nghiệp, không phô trương.

## Phương án

**A. Gộp về trang chủ (đã chọn).** Chuyển toàn bộ chapter dự án sang trang chủ, dùng lại
sticky index và editorial layout đã được duyệt. `/du-an/` thành trang chuyển hướng về
`/#du-an` để link cũ không chết. Ít trùng lặp, một điểm đến duy nhất.

**B. Giữ trang chỉ mục.** Trang chủ chỉ thêm AndroidProgramming. Vẫn còn hai nơi liệt kê
cùng một tập dự án, đúng điều người dùng phàn nàn.

## Thiết kế

### Trang chủ

Thứ tự: nav → hero → proof → **dự án (5 dự án)** → kinh nghiệm → kỹ năng → liên hệ.

Phần dự án dùng lại ngôn ngữ editorial của trang chỉ mục cũ:

- Head: “Năm dự án. Ba nền tảng. Một cách làm.” + lead + 3 số 5 / 201 / 2 APK.
- Sticky index 01–04 (04 gộp 04–05 bài tập), thanh tiến trình theo scroll.
- 01 SystemRoom: card tối, browser screenshot, case study + mã nguồn.
- 02 SmartAlarm: bố cục app, 3 phone, facts, **Tải APK** + mở kho.
- 03 AppQuanLyChiTieu: bố cục đảo, 2 phone, facts, **Tải APK** + video + mở kho.
- 04–05: AndroidProgramming và MaNguonMo_CNTT2 dạng hàng gọn, hover trượt nhẹ.

### Hiệu ứng

- Giữ word-reveal hiện có cho heading; thêm `rv-rise` có stagger cho copy/visual.
- Featured browser dùng moment `picture-develops` đã duyệt; hover làm phẳng góc nghiêng.
- Phone fan thẳng hàng khi hover; card app nâng nhẹ viền/bóng.
- Sticky index có dòng tiến trình accent chạy theo scroll.
- Tất cả tôn trọng `prefers-reduced-motion`; không thêm animation chạy vô hạn.

### Menu mobile

- Panel xổ xuống dưới header, không phủ kín màn hình.
- Có nhãn “Điều hướng”, 4 hàng link 16px kèm số 01–04, đường kẻ mảnh.
- Cuối panel: nút CV đầy đủ, email và GitHub.
- Nền phía sau tối mờ; đóng bằng Escape, bấm nền, hoặc chọn link.
- Panel trượt nhẹ + stagger từng hàng; focus trap; trả focus về nút Menu khi đóng.
- Desktop giữ nav ngang như cũ; không JS vẫn đọc được link.

### Chuyển hướng và SEO

- `/du-an/` = trang redirect `noindex` về `/#du-an`.
- Sitemap còn 2 URL: trang chủ và case study.
- 404 trỏ “Xem dự án” về `/cv/#du-an`.
- Trang case study đổi link “Dự án” và “Các dự án khác” về `../../index.html#du-an`.
- Thêm `ItemList` 5 dự án vào JSON-LD trang chủ.
- Xóa `share-du-an.png` không còn dùng; giữ `share.png`.

### Kiểm thử

- `npm test` cập nhật cho cấu trúc mới.
- QA 6 viewport: overflow, ảnh, console, heading settle, menu, focus trap, sticky index,
  APK links, replay, reduced-motion, no-JS.
- Lighthouse trang chủ + case study; mục tiêu ≥ 95 live, accessibility/SEO 100.
- Ảnh chụp desktop/mobile cho hero, work section, app chapter, menu mở.

## Không làm

- Không thêm dự án mới, không đổi số liệu đã xác minh.
- Không đổi CV PDF (vẫn 1 trang A4).
- Không đưa chi tiết nội bộ Sweetsoft vào portfolio.
