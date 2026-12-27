import { prefersReducedMotion, subscribe, wake } from "./scheduler.js";

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function clamp(n, a, b) {
  return Math.min(b, Math.max(a, n));
}

export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
}

export function easeOut(t) {
  return 1 - (1 - t) ** 3;
}

export function phase(t, start, end) {
  if (t <= start) return 0;
  if (t >= end) return 1;
  return (t - start) / (end - start);
}

export function mixPose(a, b, t) {
  const out = {};
  for (const key of Object.keys(a)) out[key] = lerp(a[key], b[key], t);
  return out;
}

export function solvePlanarIK(tx, ty, l1, l2, elbow = 1) {
  const r = Math.hypot(tx, ty) || 0.0001;
  const reach = clamp(r, Math.abs(l1 - l2) + 0.01, l1 + l2 - 0.01);
  const nx = (tx / r) * reach;
  const ny = (ty / r) * reach;
  let cos2 = (reach * reach - l1 * l1 - l2 * l2) / (2 * l1 * l2);
  cos2 = clamp(cos2, -1, 1);
  const t2 = elbow * Math.acos(cos2);
  const t1 = Math.atan2(ny, nx) - Math.atan2(l2 * Math.sin(t2), l1 + l2 * Math.cos(t2));
  return { t1, t2, x: nx, y: ny };
}

export function createCanvasScene(canvas, { width, height, draw, reducedTime = 0, cycle = 8 }) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const research = document.getElementById("research");
  let cssW = width;
  let cssH = height;
  let time = prefersReducedMotion() ? reducedTime : 0;
  let visible = false;
  let reduced = prefersReducedMotion();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(1, Math.round(rect.width || width));
    cssH = Math.max(1, Math.round(rect.height || height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }

  function paint() {
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.save();
    ctx.scale(cssW / width, cssH / height);
    draw(ctx, time, { width, height, reduced });
    ctx.restore();
  }

  function researchActive() {
    return document.documentElement.dataset.tab === "research" && research && !research.hidden;
  }

  function syncVisibility() {
    visible = researchActive();
    if (visible) {
      resize();
      if (!reduced) wake();
    }
  }

  const io = new IntersectionObserver((entries) => {
    visible = researchActive() && entries.some((entry) => entry.isIntersecting);
    if (visible) {
      resize();
      if (!reduced) wake();
    }
  }, { threshold: 0.08 });
  io.observe(canvas);

  window.addEventListener("resize", () => {
    if (visible) resize();
  }, { passive: true });

  window.addEventListener("hashchange", () => {
    requestAnimationFrame(() => {
      syncVisibility();
      requestAnimationFrame(syncVisibility);
    });
  });

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    reduced = e.matches;
    if (reduced) {
      time = reducedTime;
      paint();
    } else {
      wake();
    }
  });

  resize();
  syncVisibility();

  if (reduced) {
    time = reducedTime;
    paint();
    return;
  }

  subscribe((dt) => {
    if (!visible || !researchActive() || document.hidden) return false;
    time = (time + dt) % cycle;
    paint();
    return true;
  });
}
