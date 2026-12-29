// Ease wheel and trackpad scrolling. Touch, keyboard and scrollbar stay native.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0, pos, target, last;
function glide(now) {
  pos += (target - pos) * (1 - Math.exp(-(now - last) / 110));
  last = now;
  const done = Math.abs(target - pos) < 0.5;
  scrollTo({ top: done ? target : pos, behavior: 'instant' });
  frame = done ? 0 : requestAnimationFrame(glide);
}
function stop() { cancelAnimationFrame(frame); frame = 0; }
addEventListener('wheel', e => {
  // Leave pinch zoom and sideways scrolling to the browser.
  if (reduced.matches || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault();
  const unit = [1, 16, innerHeight][e.deltaMode];
  const max = document.documentElement.scrollHeight - innerHeight;
  if (!frame) { pos = target = scrollY; last = performance.now(); frame = requestAnimationFrame(glide); }
  target = Math.max(0, Math.min(max, target + e.deltaY * unit));
}, { passive: false });
for (const type of ['pointerdown', 'keydown', 'click']) addEventListener(type, stop);
