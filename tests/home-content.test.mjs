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
  assert.match(html, /SmartAlarmReminder/);
  assert.match(html, /117/);
  assert.match(html, /57/);
  assert.match(html, /Kotlin/);
  assert.match(html, /GitHub Actions/);
  assert.doesNotMatch(html, /Xem tất cả dự án/);
  assert.match(html, /href="https:\/\/github\.com\/son0778713447-beep\/65133051-AndroidProgramming"/);
  assert.match(html, /href="https:\/\/github\.com\/son0778713447-beep\/MaNguonMo_CNTT2"/);
  assert.match(html, /SmartAlarmReminder-1\.0\.0\.apk/);
  assert.match(html, /QuanLyChiTieu-v1\.0\.0\.apk/);
  assert.match(html, /Sweetsoft/);
  assert.match(html, /Tuần 2\/7/);
  assert.match(html, /Đại học Nha Trang/);
  assert.match(html, /3\.05/);
  assert.match(html, /son\.nt\.65cntt@ntu\.edu\.vn/);
  assert.match(html, /href="cv\.pdf"/);
  assert.match(html, /Backend Developer Intern/);
  assert.match(html, /CASE STUDY/);
  assert.doesNotMatch(html, /LIVE DEMO/);
  assert.doesNotMatch(html, /systemroombooking\.local/);
  for (const label of ['01 / Dự án', '02 / Kinh nghiệm', '03 / Kỹ năng', '04 / Liên hệ']) {
    assert.ok(html.includes(label), label);
  }
  assert.match(html, /class="exploring"/);
  assert.match(html, /Đang tìm hiểu/);
  assert.match(html, /skills__context/);
  assert.match(html, /Hai nền tảng/);
  assert.match(html, /bài test đã viết/);
  assert.match(html, /34 tệp \(18 PHP \+ HTML\/ảnh\)/);
  assert.match(html, /Software Developer Intern \/ Backend Developer Intern \/ \.NET Developer Intern/);
  assert.match(html, /href="https:\/\/github\.com\/son0778713447-beep"/);
  assert.doesNotMatch(html, /Tôi trả lời trong ngày/);
  assert.doesNotMatch(html, /id="gioi-thieu"/);
  assert.doesNotMatch(html, /id="du-an-chi-tiet"/);
});
