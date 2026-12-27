import { createSpring, PRESETS } from "./spring.js";
import { prefersReducedMotion, subscribe, wake } from "./scheduler.js";

const L1 = 148;
const L2 = 128;
const ROOT = { x: 292, y: 536 };
const SHOULDER = { x: 292, y: 434 };
const REST = { t0: 0, t1: -72, t2: 58, t3: -10, t4: 0 };

function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }
function deg(r) { return (r * 180) / Math.PI; }

function solveIK(tx, ty) {
  let dx = tx - SHOULDER.x;
  let dy = ty - SHOULDER.y;
  let r = Math.hypot(dx, dy) || 0.0001;
  const minR = 0.38 * (L1 + L2);
  const maxR = 0.94 * (L1 + L2);
  const reach = clamp(r, minR, maxR);
  dx *= reach / r;
  dy *= reach / r;
  r = reach;
  let cos2 = (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2);
  cos2 = clamp(cos2, -1, 1);
  let t2 = Math.acos(cos2);
  const t1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2));
  return {
    t1: clamp(deg(t1), -128, -28),
    t2: clamp(deg(t2), 18, 128),
  };
}

export function initLuxoArm() {
  const svg = document.getElementById("luxo-arm");
  if (!svg) return;

  const j0 = svg.querySelector("#luxo-j0");
  const j1 = svg.querySelector("#luxo-j1");
  const j2 = svg.querySelector("#luxo-j2");
  const j3 = svg.querySelector("#luxo-j3");
  const j4 = svg.querySelector("#luxo-j4");
  const root = svg.querySelector("#luxo-root");
  const shadow = svg.querySelector("#luxo-shadow");
  const eye = svg.querySelector("#luxo-eye-aperture");
  const spot = svg.querySelector("#luxo-spotlight");
  const reticle = svg.querySelector("#luxo-scan-reticle");
  const gripL = svg.querySelector("#luxo-gripper-left");
  const gripR = svg.querySelector("#luxo-gripper-right");
  const led = svg.querySelector("#luxo-led-a");
  const news = document.getElementById("news");

  const s0 = createSpring(PRESETS.luxoHead, REST.t0);
  const s1 = createSpring(PRESETS.luxoJoint, REST.t1);
  const s2 = createSpring(PRESETS.luxoJointSoft, REST.t2);
  const s3 = createSpring(PRESETS.luxoHead, REST.t3);
  const s4 = createSpring(PRESETS.luxoHead, REST.t4);
  const hop = createSpring(PRESETS.luxoHop, 0);
  const jaw = createSpring(PRESETS.tactilePress, 0);

  let pointer = { x: 340, y: 210, active: false, lastMove: performance.now() };
  let ctaTarget = null;
  let visible = true;
  let booping = false;
  let lastBoop = 0;
  let blinkAt = performance.now() + 4500;
  let blinking = 0;
  let reduced = prefersReducedMotion();

  function applyPose(hopY, squashX, squashY) {
    j0.setAttribute("transform", `translate(0,-68) rotate(${s0.get()})`);
    j1.setAttribute("transform", `translate(0,-34) rotate(${s1.get()})`);
    j2.setAttribute("transform", `translate(${L1},0) rotate(${s2.get()})`);
    j3.setAttribute("transform", `translate(${L2},0) rotate(${s3.get()})`);
    if (j4) j4.setAttribute("transform", `rotate(${s4.get()})`);
    root.setAttribute(
      "transform",
      `translate(${ROOT.x},${ROOT.y + hopY}) scale(${squashX},${squashY})`
    );
    const shadowScale = hopY < -4 ? 0.84 : 1;
    shadow.setAttribute(
      "transform",
      `translate(${ROOT.x},548) scale(${shadowScale + (booping ? 0.08 : 0)},1)`
    );
    if (spot) spot.style.opacity = ctaTarget ? "0.48" : "0.26";
    const open = jaw.get();
    if (gripL) gripL.setAttribute("transform", `translate(0,${-open})`);
    if (gripR) gripR.setAttribute("transform", `translate(0,${open})`);
  }

  applyPose(0, 1, 1);
  s0.jump(REST.t0); s1.jump(REST.t1); s2.jump(REST.t2); s3.jump(REST.t3); s4.jump(REST.t4);

  function svgPoint(clientX, clientY) {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 340, y: 210 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  function aimFromPointer() {
    if (ctaTarget) {
      const box = ctaTarget.getBoundingClientRect();
      return svgPoint(box.left + box.width / 2, box.top + box.height / 2);
    }
    if (pointer.active) return pointer;
    return { x: 210, y: 250 };
  }

  function blink(now) {
    if (!eye || now < blinkAt) return;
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
    eye.setAttribute("transform", `translate(24,-6) scale(1,${sy}) translate(-24,6)`);
  }

  function boop() {
    const now = performance.now();
    if (now - lastBoop < 650) return;
    lastBoop = now;
    if (reduced) {
      if (eye) {
        eye.style.opacity = "0.45";
        setTimeout(() => { eye.style.opacity = "1"; }, 150);
      }
      return;
    }
    booping = true;
    hop.set(-18);
    jaw.set(5);
    setTimeout(() => hop.set(0), 240);
    setTimeout(() => jaw.set(0), 280);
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

  document.querySelectorAll("[data-luxo-target='milestone']").forEach((el) => {
    el.addEventListener("pointerenter", () => { ctaTarget = el; wake(); });
    el.addEventListener("pointerleave", () => { if (ctaTarget === el) ctaTarget = null; });
    el.addEventListener("focusin", () => { ctaTarget = el; wake(); });
    el.addEventListener("focusout", () => { if (ctaTarget === el) ctaTarget = null; });
  });

  function newsIsActive() {
    return document.documentElement.dataset.tab === "news" && news && !news.hidden;
  }

  function syncNewsVisibility() {
    visible = newsIsActive();
    if (visible) wake();
  }

  const io = new IntersectionObserver((entries) => {
    visible = newsIsActive() && entries.some((en) => en.isIntersecting);
    if (visible) wake();
  }, { threshold: 0.08 });
  if (news) io.observe(news);

  window.addEventListener("hashchange", () => {
    requestAnimationFrame(syncNewsVisibility);
  });
  syncNewsVisibility();

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    reduced = e.matches;
    if (reduced) {
      s0.jump(REST.t0); s1.jump(REST.t1); s2.jump(REST.t2); s3.jump(REST.t3); s4.jump(REST.t4);
      applyPose(0, 1, 1);
    } else wake();
  });

  if (reduced) return;

  subscribe((dt, now) => {
    if (!visible || !newsIsActive() || document.hidden) return false;
    const t = now / 1000;
    const idle = now - pointer.lastMove > 5000;
    const target = idle && !ctaTarget ? { x: 200, y: 240 } : aimFromPointer();
    const ik = solveIK(target.x, target.y);
    const breath1 = 1.5 * Math.sin(t * 1.7);
    const breath2 = -2.0 * Math.sin(t * 1.7 - 0.5);
    let t1 = ik.t1 + breath1;
    let t2 = ik.t2 + breath2;
    const dx = target.x - SHOULDER.x;
    const dy = target.y - SHOULDER.y;
    let t3 = clamp(deg(Math.atan2(dy, dx)) - (t1 + t2), -38, 38);
    let t0 = clamp((target.x - ROOT.x) * 0.035, -10, 10);
    let t4 = 4 * Math.sin(t * 1.15);
    if (booping) {
      t1 += 12;
      t2 += 16;
    }
    s0.set(t0); s1.set(t1); s2.set(t2); s3.set(t3); s4.set(t4);
    s0.tick(dt); s1.tick(dt); s2.tick(dt); s3.tick(dt); s4.tick(dt);
    hop.tick(dt); jaw.tick(dt);
    const hopY = hop.get();
    const squashX = booping && hopY > -8 ? 1.05 : hopY < -8 ? 0.97 : 1;
    const squashY = booping && hopY > -8 ? 0.93 : hopY < -8 ? 1.04 : 1;
    applyPose(hopY, squashX, squashY);
    blink(now);
    if (led) led.setAttribute("opacity", String(0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 3.2))));
    if (idle && reticle && Math.sin(t * 0.7) > 0.96) reticle.style.opacity = "0.8";
    return true;
  });
}
