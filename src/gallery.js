export function previewPhotoIndex(value, length) {
  const index = Number(value);
  return Math.min(Math.max(0, Number.isFinite(index) ? Math.trunc(index) : 0), Math.max(0, length - 1));
}

export function adjacentPhoto(index, length, direction) {
  if (length <= 0) return 0;
  return ((index + direction) % length + length) % length;
}

export function applyImageFallback(event, fallback) {
  if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
}
