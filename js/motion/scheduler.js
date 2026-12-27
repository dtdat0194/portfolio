const subscribers = new Set();
let raf = 0;
let last = 0;
let running = false;

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function subscribe(fn) {
  subscribers.add(fn);
  start();
  return () => subscribers.delete(fn);
}

function start() {
  if (running || document.hidden || prefersReducedMotion()) return;
  running = true;
  last = performance.now();
  raf = requestAnimationFrame(tick);
}

function stop() {
  running = false;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

function tick(now) {
  if (!running) return;
  const dt = Math.min((now - last) / 1000, 0.032);
  last = now;
  let live = false;
  for (const fn of subscribers) {
    if (fn(dt, now) !== false) live = true;
  }
  if (!live || subscribers.size === 0) {
    stop();
    return;
  }
  raf = requestAnimationFrame(tick);
}

export function wake() {
  if (subscribers.size) start();
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
  else wake();
});

window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => {
  if (prefersReducedMotion()) stop();
  else wake();
});
