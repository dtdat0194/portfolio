import { prefersReducedMotion, subscribe, wake } from "./scheduler.js";

export function initMotes() {
  const canvas = document.getElementById("workshop-motes");
  if (!canvas) return;
  if (prefersReducedMotion() || navigator.connection?.saveData) {
    canvas.hidden = true;
    return;
  }

  const ctx = canvas.getContext("2d");
  const mobile = window.matchMedia("(max-width: 639px), (pointer: coarse)").matches;
  const count = mobile ? 12 : 28;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let motes = [];
  let visible = true;

  function resize() {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn() {
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.6 + Math.random() * 1.6,
      vx: 4 + Math.random() * 8,
      vy: -(6 + Math.random() * 8),
      a: 0.08 + Math.random() * 0.16,
    }));
  }

  resize();
  spawn();
  window.addEventListener("resize", () => { resize(); spawn(); }, { passive: true });

  const hero = document.getElementById("home");
  const io = new IntersectionObserver((entries) => {
    const onHome = document.documentElement.dataset.tab === "home";
    visible = onHome && entries.some((e) => e.isIntersecting);
    canvas.style.opacity = visible ? "1" : "0";
    if (visible) wake();
  }, { threshold: 0.05 });
  if (hero) io.observe(hero);
  window.addEventListener("hashchange", () => {
    const onHome = document.documentElement.dataset.tab === "home";
    visible = onHome;
    canvas.style.opacity = visible ? "1" : "0";
    if (visible) wake();
  });

  subscribe((dt) => {
    if (!visible || document.hidden || prefersReducedMotion()) return false;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const lightX = window.innerWidth * 0.72;
    const lightY = window.innerHeight * 0.18;
    for (const m of motes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -8) { m.y = window.innerHeight + 8; m.x = Math.random() * window.innerWidth; }
      if (m.x > window.innerWidth + 8) m.x = -8;
      const dx = m.x - lightX;
      const dy = m.y - lightY;
      const inBeam = Math.hypot(dx, dy) < 280;
      ctx.beginPath();
      ctx.fillStyle = `rgba(191, 31, 51, ${inBeam ? m.a + 0.12 : m.a})`;
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    return true;
  });
}
