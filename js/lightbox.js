import { publications } from "../data/research.js";
import { prefersReducedMotion } from "./motion/scheduler.js";

const galleries = Object.fromEntries(publications.map((p) => [p.gallery, p.figures]));

export function initLightbox() {
  const dialog = document.getElementById("story-lightbox");
  if (!dialog) return;
  const img = dialog.querySelector("[data-lightbox-image]");
  const caption = dialog.querySelector("[data-lightbox-caption]");
  const closeBtn = dialog.querySelector("[data-lightbox-close]");
  const prevBtn = dialog.querySelector("[data-lightbox-prev]");
  const nextBtn = dialog.querySelector("[data-lightbox-next]");

  let gallery = [];
  let index = 0;
  let origin = null;
  let lastFocus = null;
  let touchY = 0;

  function show(i) {
    index = (i + gallery.length) % gallery.length;
    const fig = gallery[index];
    img.src = fig.src;
    img.alt = fig.alt;
    img.width = fig.width;
    img.height = fig.height;
    img.classList.remove("is-zoomed");
    caption.textContent = fig.caption;
  }

  function flipFrom(rect) {
    if (prefersReducedMotion() || !rect) return;
    const panel = dialog.querySelector(".lightbox-panel");
    const dest = panel.getBoundingClientRect();
    const dx = rect.left - dest.left;
    const dy = rect.top - dest.top;
    const sx = rect.width / dest.width;
    const sy = rect.height / dest.height;
    panel.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 0.7 },
        { transform: "translate(0,0) scale(1)", opacity: 1 },
      ],
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }

  function open(galleryId, figIndex, trigger) {
    gallery = galleries[galleryId] || [];
    if (!gallery.length) return;
    lastFocus = trigger;
    origin = trigger.getBoundingClientRect();
    show(figIndex);
    dialog.showModal();
    flipFrom(origin);
    closeBtn.focus();
  }

  function close() {
    if (!dialog.open) return;
    const finish = () => {
      dialog.close();
      lastFocus?.focus();
    };
    if (prefersReducedMotion() || !origin) {
      finish();
      return;
    }
    const panel = dialog.querySelector(".lightbox-panel");
    const dest = panel.getBoundingClientRect();
    const dx = origin.left - dest.left;
    const dy = origin.top - dest.top;
    const sx = origin.width / dest.width;
    const sy = origin.height / dest.height;
    const anim = panel.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 0.6 },
      ],
      { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    anim.onfinish = finish;
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      open(btn.dataset.lightbox, Number(btn.dataset.index || 0), btn);
    });
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => show(index - 1));
  nextBtn.addEventListener("click", () => show(index + 1));
  img.addEventListener("click", () => img.classList.toggle("is-zoomed"));

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) close();
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  dialog.addEventListener("touchstart", (e) => {
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    const dy = e.changedTouches[0].clientY - touchY;
    if (dy > 80) close();
  }, { passive: true });
}

export function initBibtex() {
  const toast = document.getElementById("toast");
  document.querySelectorAll("[data-bibtex]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const pub = publications.find((p) => p.id === btn.dataset.bibtex);
      if (!pub) return;
      try {
        await navigator.clipboard.writeText(pub.bibtex);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = pub.bibtex;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      if (toast) {
        toast.hidden = false;
        toast.textContent = `Copied ${pub.id === "tracegen" ? "TraceGen" : "Sequential-EQA"} BibTeX`;
        setTimeout(() => { toast.hidden = true; }, 2400);
      }
    });
  });
}

export function initMenu() {
  const btn = document.querySelector(".menu-btn");
  const panel = document.getElementById("chapter-menu");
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
