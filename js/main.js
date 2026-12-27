import { initLuxoArm } from "./motion/luxo-arm.js";
import { initMotes } from "./motion/motes.js";
import { initBrightMachinesScene } from "./motion/bm-assembly.js";
import { initCatfishWeldScene } from "./motion/catfish-weld.js";
import { initTabs, initMenu } from "./tabs.js";
import { initLightbox, initBibtex } from "./lightbox.js";

initTabs();
initMenu();
initLuxoArm();
initMotes();
initBrightMachinesScene();
initCatfishWeldScene();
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
