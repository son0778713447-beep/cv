import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../cv-print.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../assets/portfolio/cv-print.css', import.meta.url), 'utf8');

test('CV print page is A4 and carries the approved facts', () => {
  assert.match(css, /@page\s*\{[^}]*size:\s*A4[^}]*margin:\s*14mm/s);
  assert.match(html, /Nguyễn Trường Sơn/);
  assert.match(html, /Backend Developer Intern/);
  assert.match(html, /\.NET/);
  assert.match(html, /Software Developer Intern \/ Backend Developer Intern \/ \.NET Developer Intern/);
  assert.match(html, /class="exploring"/);
  assert.match(html, /cv-legend/);
  assert.match(html, /đang tìm hiểu/i);
  assert.match(html, /chưa có dự án \.NET công khai/);
  assert.match(css, /@media screen and \(max-width: 760px\)/);
  assert.match(css, /grid-template-columns: 1fr;/);
  assert.match(html, /son\.nt\.65cntt@ntu\.edu\.vn/);
  assert.match(html, /github\.com\/son0778713447-beep/);
  assert.match(html, /Đại học Nha Trang/);
  assert.match(html, /3\.05 \/ 4\.0/);
  assert.match(html, /Sweetsoft/);
  assert.match(html, /Tuần 2\/7/);
  assert.match(html, /SystemRoomBookingManagement/);
  assert.match(html, /22 bảng/);
  assert.match(html, /11 tệp/);
  assert.match(html, /1\.856/);
  assert.match(html, /805/);
  assert.match(html, /AppQuanLyChiTieu/);
  assert.match(html, /SmartAlarmReminder/);
  assert.match(html, /117/);
  assert.match(html, /57/);
  assert.match(html, /Kotlin/);
  assert.doesNotMatch(html, /AndroidProgramming/);
  assert.match(html, /MaNguonMo_CNTT2/);
});
