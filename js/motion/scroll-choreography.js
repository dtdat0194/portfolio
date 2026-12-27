import { prefersReducedMotion } from "./scheduler.js";

const ACT_FOR_ID = {
  opening: "opening",
  "act-1": "predict",
  thesis: "predict",
  predict: "predict",
  remember: "remember",
  "act-2": "act",
  "act-3": "workshop",
  credits: "credits",
};

export function initScrollChoreography() {
  const html = document.documentElement;
  html.dataset.js = "on";
  html.dataset.motion = prefersReducedMotion() ? "reduce" : "full";
  html.dataset.act = "opening";

  const reveals = document.querySelectorAll(".reveal, .storyboard, .laser-rule");
  const revealIo = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-revealed");
      if (entry.target.classList.contains("laser-rule")) entry.target.classList.add("is-swept");
      revealIo.unobserve(entry.target);
    }
  }, { threshold: 0.18, rootMargin: "0px 0px -10% 0px" });
  reveals.forEach((el) => revealIo.observe(el));

  if (prefersReducedMotion()) {
    reveals.forEach((el) => el.classList.add("is-revealed"));
  }

  const sections = [...document.querySelectorAll("section[data-act]")];

  function setAct(act) {
    html.dataset.act = act;
    document.querySelectorAll(".chapter-nav a, .menu-panel a").forEach((a) => {
      const id = a.getAttribute("href")?.slice(1);
      const current = ACT_FOR_ID[id] === act || (id === "act-1" && (act === "predict" || act === "remember"));
      a.setAttribute("aria-current", current ? "true" : "false");
    });
    document.querySelectorAll(".color-rail span").forEach((seg) => {
      const key = seg.dataset.rail;
      const on = key === act || (key === "predict" && act === "remember");
      seg.classList.toggle("is-active", on);
    });
  }

  function spyAct() {
    const line = window.innerHeight * 0.32;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section;
    }
    if (current) setAct(current.dataset.act);
  }

  spyAct();
  window.addEventListener("scroll", spyAct, { passive: true });
  window.addEventListener("resize", spyAct, { passive: true });

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    html.dataset.motion = e.matches ? "reduce" : "full";
  });

  document.querySelectorAll("[data-pillar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.parentElement;
      group.querySelectorAll("[data-pillar]").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      const svg = document.getElementById("story-thesis");
      if (!svg) return;
      svg.querySelectorAll("[data-beat]").forEach((layer) => {
        layer.style.opacity = layer.dataset.beat === btn.dataset.pillar ? "1" : "0.35";
      });
    });
  });
}
