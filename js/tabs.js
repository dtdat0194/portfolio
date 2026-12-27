import { prefersReducedMotion } from "./motion/scheduler.js";

const TABS = ["home", "research", "publications", "news"];
const RESEARCH_ANCHORS = {
  "research-tracegen": "research",
  "research-seqeqa": "research",
  "research-rapid": "research",
  "research-systems": "research",
  "research-bright-machines": "research",
  "research-catfish": "research",
};

function parseHash() {
  const raw = (location.hash || "#home").slice(1);
  if (TABS.includes(raw)) return { tab: raw, anchor: null };
  if (RESEARCH_ANCHORS[raw]) return { tab: "research", anchor: raw };
  return { tab: "home", anchor: null };
}

function setCurrentNav(tab) {
  document.querySelectorAll("[data-tab-link]").forEach((a) => {
    const on = a.dataset.tabLink === tab;
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function revealVisible() {
  const reduce = prefersReducedMotion();
  document.querySelectorAll(".tab-panel.is-active .reveal").forEach((el) => {
    if (reduce) {
      el.classList.add("is-revealed");
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) el.classList.add("is-revealed");
  });
}

export function showTab(tab, { anchor = null, scroll = true } = {}) {
  const html = document.documentElement;
  html.dataset.tab = tab;
  document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
    const on = panel.dataset.tabPanel === tab;
    panel.classList.toggle("is-active", on);
    panel.hidden = !on;
  });
  setCurrentNav(tab);
  if (scroll) {
    if (anchor) {
      const target = document.getElementById(anchor);
      target?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }
  requestAnimationFrame(revealVisible);
}

export function initTabs() {
  const html = document.documentElement;
  html.dataset.js = "on";
  html.dataset.motion = prefersReducedMotion() ? "reduce" : "full";

  const apply = (opts) => {
    const { tab, anchor } = parseHash();
    showTab(tab, { anchor, ...opts });
  };

  apply({ scroll: Boolean(location.hash && location.hash !== "#home") });

  window.addEventListener("hashchange", () => apply({ scroll: true }));

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      if (!TABS.includes(id) && !RESEARCH_ANCHORS[id]) return;
      e.preventDefault();
      if (location.hash !== `#${id}`) location.hash = id;
      else apply({ scroll: true });
    });
  });

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add("is-revealed");
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  window.addEventListener("scroll", revealVisible, { passive: true });

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    html.dataset.motion = e.matches ? "reduce" : "full";
  });
}

export function initMenu() {
  const btn = document.querySelector(".menu-btn");
  const panel = document.getElementById("tab-menu");
  if (!btn || !panel) return;
  btn.addEventListener("click", () => {
    const open = panel.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });
  panel.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      panel.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}
