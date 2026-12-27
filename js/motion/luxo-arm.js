import { createSpring, PRESETS } from "./spring.js";
import { prefersReducedMotion, subscribe, wake } from "./scheduler.js";

const L1 = 115;
const L2 = 98;
const SHOULDER = { x: 230, y: 334 };
const REST = { t1: -78, t2: 68, t3: -12 };

function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }
function deg(r) { return (r * 180) / Math.PI; }
function rad(d) { return (d * Math.PI) / 180; }

function solveIK(tx, ty) {
  let dx = tx - SHOULDER.x;
  let dy = ty - SHOULDER.y;
  let r = Math.hypot(dx, dy) || 0.0001;
  const minR = 0.35 * (L1 + L2);
  const maxR = 0.92 * (L1 + L2);
  const reach = clamp(r, minR, maxR);
  dx *= reach / r;
  dy *= reach / r;
  r = reach;
  let cos2 = (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2);
  cos2 = clamp(cos2, -1, 1);
  let t2 = Math.acos(cos2);
  const t1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2));
  return {
    t1: clamp(deg(t1), -138, -38),
    t2: clamp(deg(t2), 22, 132),
  };
}

export function initLuxoArm() {
  const svg = document.getElementById("luxo-arm");
  if (!svg) return;

  const j1 = svg.querySelector("#luxo-j1");
  const j2 = svg.querySelector("#luxo-j2");
  const j3 = svg.querySelector("#luxo-j3");
  const root = svg.querySelector("#luxo-root");
  const shadow = svg.querySelector("#luxo-shadow");
  const eye = svg.querySelector("#luxo-eye-aperture");
  const spot = svg.querySelector("#luxo-spotlight");
  const reticle = svg.querySelector("#luxo-scan-reticle");
  const hero = document.getElementById("opening");

  const s1 = createSpring(PRESETS.luxoJoint, REST.t1);
  const s2 = createSpring(PRESETS.luxoJointSoft, REST.t2);
  const s3 = createSpring(PRESETS.luxoHead, REST.t3);
  const hop = createSpring(PRESETS.luxoHop, 0);

  let pointer = { x: 300, y: 180, active: false, lastMove: performance.now() };
  let ctaTarget = null;
  let visible = true;
  let booping = false;
  let lastBoop = 0;
  let blinkAt = performance.now() + 4500;
  let blinking = 0;
  let reduced = prefersReducedMotion();

  function applyPose(t, hopY, squashX, squashY) {
    j1.setAttribute("transform", `translate(0,-28) rotate(${s1.get()})`);
    j2.setAttribute("transform", `translate(${L1},0) rotate(${s2.get()})`);
    j3.setAttribute("transform", `translate(${L2},0) rotate(${s3.get()})`);
    root.setAttribute(
      "transform",
      `translate(230,${362 + hopY}) scale(${squashX},${squashY})`
    );
    const shadowScale = hopY < -4 ? 0.82 : 1;
    shadow.setAttribute(
      "transform",
      `translate(230,368) scale(${shadowScale + (booping ? 0.08 : 0)},1)`
    );
    if (spot) spot.style.opacity = ctaTarget ? "0.42" : "0.22";
  }

  applyPose(0, 0, 1, 1);
  s1.jump(REST.t1); s2.jump(REST.t2); s3.jump(REST.t3);

  function svgPoint(clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 300, y: 180 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  function aimFromPointer() {
    if (ctaTarget) {
      const box = ctaTarget.getBoundingClientRect();
      return svgPoint(box.left + box.width / 2, box.top + box.height / 2);
    }
    if (pointer.active) return pointer;
    return { x: 168, y: 210 };
  }

  function blink(now) {
    if (now < blinkAt) return;
    if (!blinking) blinking = now;
    const elapsed = now - blinking;
    let sy = 1;
    if (elapsed < 90) sy = 1 - (elapsed / 90) * 0.92;
    else if (elapsed < 230) sy = 0.08 + ((elapsed - 90) / 140) * 0.92;
    else {
      blinking = 0;
      blinkAt = now + 4500 + Math.random() * 3000;
      if (Math.random() < 0.15) blinkAt = now + 180;
      sy = 1;
    }
    eye.setAttribute("transform", `scale(1,${sy})`);
  }

  function boop() {
    const now = performance.now();
    if (now - lastBoop < 650) return;
    lastBoop = now;
    if (reduced) {
      eye.style.opacity = "0.45";
      setTimeout(() => { eye.style.opacity = "1"; }, 150);
      return;
    }
    booping = true;
    hop.set(-22);
    setTimeout(() => hop.set(0), 240);
    setTimeout(() => { booping = false; }, 720);
    if (reticle) {
      reticle.style.opacity = "1";
      setTimeout(() => { reticle.style.opacity = "0"; }, 400);
    }
    wake();
  }

  svg.addEventListener("click", boop);
  svg.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      boop();
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (reduced || e.pointerType === "touch") return;
    const p = svgPoint(e.clientX, e.clientY);
    pointer = { ...p, active: true, lastMove: performance.now() };
    wake();
  }, { passive: true });

  document.querySelectorAll("[data-luxo-target='cta']").forEach((el) => {
    el.addEventListener("pointerenter", () => { ctaTarget = el; wake(); });
    el.addEventListener("pointerleave", () => { if (ctaTarget === el) ctaTarget = null; });
    el.addEventListener("focus", () => { ctaTarget = el; wake(); });
    el.addEventListener("blur", () => { if (ctaTarget === el) ctaTarget = null; });
  });

  const io = new IntersectionObserver((entries) => {
    visible = entries.some((en) => en.isIntersecting);
    if (visible) wake();
  }, { threshold: 0.08 });
  if (hero) io.observe(hero);

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    reduced = e.matches;
    if (reduced) {
      s1.jump(REST.t1); s2.jump(REST.t2); s3.jump(REST.t3);
      applyPose(0, 0, 1, 1);
    } else wake();
  });

  if (reduced) return;

  subscribe((dt, now) => {
    if (!visible || document.hidden) return false;
    const t = now / 1000;
    const idle = now - pointer.lastMove > 5000;
    const target = idle && !ctaTarget ? { x: 150, y: 200 } : aimFromPointer();
    const ik = solveIK(target.x, target.y);
    const breath1 = 1.6 * Math.sin(t * 1.75);
    const breath2 = -2.2 * Math.sin(t * 1.75 - 0.5);
    let t1 = ik.t1 + breath1;
    let t2 = ik.t2 + breath2;
    const scrollP = clamp(window.scrollY / Math.max(hero?.offsetHeight || 1, 1), 0, 1);
    const gaze = scrollP > 0.3 ? 18 * ((scrollP - 0.3) / 0.7) : 0;
    const dx = target.x - SHOULDER.x;
    const dy = target.y - SHOULDER.y;
    let t3 = clamp(deg(Math.atan2(dy, dx)) - (t1 + t2), -42, 42) + gaze;
    if (booping) {
      t1 += 14;
      t2 += 18;
    }
    s1.set(t1); s2.set(t2); s3.set(t3);
    s1.tick(dt); s2.tick(dt); s3.tick(dt); hop.tick(dt);
    const hopY = hop.get();
    const squashX = booping && hopY > -8 ? 1.06 : hopY < -8 ? 0.96 : 1;
    const squashY = booping && hopY > -8 ? 0.92 : hopY < -8 ? 1.05 : 1;
    applyPose(t, hopY, squashX, squashY);
    blink(now);
    if (idle && reticle && Math.sin(t * 0.7) > 0.96) reticle.style.opacity = "0.8";
    return true;
  });
}
