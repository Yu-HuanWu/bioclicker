export function isTouchPreview() {
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches
}
