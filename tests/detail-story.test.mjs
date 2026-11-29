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
