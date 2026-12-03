import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../du-an/system-room-booking/index.html', import.meta.url), 'utf8');

test('proof sections carry tests, screenshots, limits and next links', () => {
  assert.match(html, /27 tests, 805 assertions/);
  assert.match(html, /26\/27 test pass/);
  assert.match(html, /1 failure/);
  assert.match(html, /terminal__line--fail/);
  assert.match(html, /9<\/span>\s*<span[^>]*>unit/s);
  assert.match(html, /18<\/span>\s*<span[^>]*>integration/s);
  assert.match(html, /Xem bản mô phỏng/);
  assert.match(html, /01 \/ Case study/);
  assert.match(html, /02 \/ Bản mô phỏng/);
  assert.match(html, /Bản mô phỏng chạy hoàn toàn trên trình duyệt/);
  assert.match(html, /Bản mô phỏng không gọi API/);
  assert.match(html, /MariaDB 10\.4/);
  assert.match(html, /query plan chọn <code>ref<\/code>/);
  assert.match(html, /d-tests__note/);
  assert.match(html, /data-terminal/);
  assert.match(html, /data-moment="picture-develops"/);
  assert.match(html, /project\/search\.png/);
  assert.match(html, /project\/detail\.png/);
  assert.match(html, /Chưa có người dùng thật/);
  assert.match(html, /Bản mô phỏng/);
  assert.match(html, /href="\.\.\/\.\.\/index\.html#du-an"/);
  assert.match(html, /SmartAlarmReminder/);
  assert.match(html, /mailto:son\.nt\.65cntt@ntu\.edu\.vn/);
});
