/** Site identity, verified public links, and chapter navigation. */
export const siteConfig = {
  formalName: "Tan Dat Dao",
  shortName: "Dat Dao",
  title: "Tan Dat Dao — Physical AI & Robotics",
  description:
    "Tan Dat Dao builds structured world models for robots — predicting motion in 3D trace-space, remembering what a scene has already shown, and acting in simulation and on real hardware.",
  email: "dtdat@umd.edu",
  links: {
    github: "https://github.com/dtdat0194",
    linkedin: "https://www.linkedin.com/in/dtdat0194/",
    email: "mailto:dtdat@umd.edu",
    cv: "https://drive.google.com/file/d/1mlRWKgCGALcOeiICVmBwmSkq2ExfOURM/view?usp=sharing",
    tracegen: "https://tracegen.github.io/",
    tracegenPaper: "https://arxiv.org/abs/2511.21690",
    sequentialEqa: "https://sequential-eqa.github.io/",
    sequentialEqaArxiv: "https://arxiv.org/abs/2607.21571",
  },
  chapters: [
    { id: "opening", label: "Opening", act: "opening" },
    { id: "act-1", label: "Act I", act: "predict" },
    { id: "act-2", label: "Act II", act: "act" },
    { id: "act-3", label: "Act III", act: "workshop" },
    { id: "credits", label: "Credits", act: "credits" },
  ],
};
