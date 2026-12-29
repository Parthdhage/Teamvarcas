import test from 'node:test';
import assert from 'node:assert/strict';
import { previewPhotoIndex, adjacentPhoto, applyImageFallback } from '../src/gallery.js';
test('clamps fractional and invalid initial indexes', () => {
  assert.equal(previewPhotoIndex(1.9, 3), 1);
  assert.equal(previewPhotoIndex(Infinity, 3), 0);
  assert.equal(previewPhotoIndex(12, 3), 2);
  assert.equal(previewPhotoIndex(-1, 3), 0);
});
test('wraps gallery navigation', () => {
  assert.equal(adjacentPhoto(0, 3, -1), 2);
  assert.equal(adjacentPhoto(2, 3, 1), 0);
});
test('does not repeatedly replace a failed fallback', () => {
  let count = 0;
  const el = { get src() { return 'fallback'; }, set src(value) { if (value) count++; } };
  applyImageFallback({ currentTarget: el }, 'fallback');
  assert.equal(count, 0);
});
