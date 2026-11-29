/*
  hash.js - the one deterministic function the demo data and the selection fingerprint share.
  FNV-1a over UTF-16 code units, 32-bit, no dependency and no Math.random.
*/
export function fnv1a32(input) {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export const unit = (seed) => mix32(fnv1a32(seed)) / 0x100000000;

/*
  mix32 - the lowbias32 finalizer. FNV-1a alone changes its top bits too slowly for sequential seeds
  ("price:1", "price:2"), which made every sample price and rating cluster; the finalizer spreads them.
  The fingerprint keeps raw fnv1a32, so its published vector stays stable.
*/
export function mix32(h) {
  h ^= h >>> 16;
  h = Math.imul(h, 0x7feb352d) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 0x846ca68b) >>> 0;
  h ^= h >>> 16;
  return h >>> 0;
}
