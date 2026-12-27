import { initLuxoArm } from "./motion/luxo-arm.js";
import { initMotes } from "./motion/motes.js";
import { initTabs, initMenu } from "./tabs.js";
import { initLightbox, initBibtex } from "./lightbox.js";

initTabs();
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
