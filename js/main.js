import { initLuxoArm } from "./motion/luxo-arm.js";
import { initMotes } from "./motion/motes.js";
import { initScrollChoreography } from "./motion/scroll-choreography.js";
import { initLightbox, initBibtex, initMenu } from "./lightbox.js";

initScrollChoreography();
initMenu();
initLuxoArm();
initMotes();
initLightbox();
initBibtex();

document.querySelectorAll("video[data-motion-video]").forEach((video) => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => {
    if (reduce.matches) {
      video.pause();
      video.removeAttribute("autoplay");
    }
  };
  sync();
  reduce.addEventListener("change", sync);
});
