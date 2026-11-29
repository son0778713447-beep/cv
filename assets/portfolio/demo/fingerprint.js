/*
  fingerprint.js - the short code that ties a shown price to the stay, rooms and payment timing it was
  quoted for. The detail page keeps it next to the allocation; when any input changes, a fresh quote
  with a different code means the old panel is stale.
*/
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
