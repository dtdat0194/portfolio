/** Thesis and publications. Facts match the 26 Dec 2026 public brief. */
export const thesis = {
  title: "Structured World Models: Predict, Remember, Act",
  degree: "M.S. in Computer Science",
  school: "University of Maryland, College Park",
  when: "Fall 2026",
  advisor: "Prof. Furong Huang",
  committee: [
    "Prof. James Purtilo",
    "Prof. Abhinav Shrivastava",
    "Prof. Ruohan Gao",
  ],
  summary:
    "The thesis studies structured world models across prediction, memory, and action.",
  logo: "images/logos/umd.png",
};

export const publications = [
  {
    id: "tracegen",
    gallery: "tracegen",
    kicker: ["CVPR 2026", "19 citations"],
    title:
      "TraceGen: World Modeling in 3D Trace-Space Enables Learning from Cross-Embodiment Videos",
    idea:
      "A world model that predicts future motion in 3D trace-space rather than pixel space, so learning can use cross-embodiment video.",
    role:
      "Contributed to the TraceForge data engine — automated event chunking, VLM instruction augmentation, 3D point tracking, depth and camera-pose estimation, and speed retargeting for moving-camera videos. Led DROID dataset preparation: 76,000 in-the-wild manipulation trajectories, contributing about 13,000 videos to TraceForge-123K (123K videos / 1.8M observation–trace–language triplets).",
    metrics: [
      { value: "80%", label: "manipulation success from 5 target robot videos" },
      { value: "50–600×", label: "faster inference than video-based world models" },
      { value: "67.5%", label: "real-robot success from 5 handheld phone human videos" },
    ],
    links: [
      { text: "Project page", href: "https://tracegen.github.io/" },
      { text: "arXiv", href: "https://arxiv.org/abs/2511.21690" },
    ],
    bibtex: `@inproceedings{lee2026tracegen,
  title={TraceGen: World Modeling in 3D Trace Space Enables Learning from Cross-Embodiment Videos},
  author={Lee, Seungjae and Jung, Yoonkyo and Chun, Inkook and Lee, Yao-Chih and Cai, Zikui and Huang, Hongjia and Talreja, Aayush and Dao, Tan Dat and Liang, Yongyuan and Huang, Jia-Bin and Huang, Furong},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  year={2026}
}`,
    figures: [
      {
        src: "images/figures/tracegen-fig1-overview.png",
        alt: "TraceForge data engine collage of 123K videos beside the TraceGen world model producing an actionable 3D trace.",
        caption: "TraceGen — TraceForge data engine and 3D trace-space world model. CVPR 2026.",
        width: 1496,
        height: 635,
      },
      {
        src: "images/figures/tracegen-fig4-traceforge-pipeline.png",
        alt: "TraceForge pipeline from input video through event chunking, instruction generation, pose and depth, 3D tracking, and speed retargeting.",
        caption: "TraceForge — event chunking, pose, depth, tracking, and speed retargeting.",
        width: 1513,
        height: 521,
      },
      {
        src: "images/figures/tracegen-fig5-architecture.png",
        alt: "TraceGen architecture fusing language, RGB, and depth tokens into a denoised trajectory unprojected to a 3D point cloud.",
        caption: "TraceGen architecture — language, RGB, and depth fused into a 3D trace.",
        width: 1513,
        height: 468,
      },
      {
        src: "images/figures/tracegen-fig6-real-world-tasks.png",
        alt: "Four point-cloud panels of real-world Clothes, Ball, Brush, and Block tasks with predicted 3D traces.",
        caption: "Real-world Clothes, Ball, Brush, and Block tasks with predicted 3D traces.",
        width: 1513,
        height: 159,
      },
      {
        src: "images/figures/tracegen-main-result.png",
        alt: "Success rate versus inference efficiency across Clothes, Ball, Brush, Block, and overall tasks.",
        caption: "Success rate versus inference efficiency on the four manipulation tasks.",
        width: 3839,
        height: 848,
      },
    ],
    video: {
      src: "videos/tracegen.mp4",
      poster: "images/figures/tracegen-fig1-overview.png",
      caption: "TraceGen — 3D trace-space prediction. CVPR 2026.",
    },
    thumb: "images/figures/tracegen-fig1-overview.png",
    venue: "CVPR 2026",
    citations: "19 citations",
    summary:
      "A world model that predicts future motion in 3D trace-space rather than pixel space, so robots can learn from cross-embodiment video.",
  },
  {
    id: "seqeqa",
    gallery: "seqeqa",
    kicker: ["IROS 2026", "Co-first author, equal contribution", "3 citations"],
    title:
      "Beyond Episodic Evaluation: Memory Architectural Bottlenecks in Sequential Embodied Question Answering",
    identifier: "arXiv:2607.21571",
    idea:
      "Sequential evaluation asks whether an embodied agent reuses what it has already observed, rather than resetting memory after every question.",
    role:
      "Grew out of UMD’s DARPA TIAMAT navigation project. Adapted and evaluated three of the four methods — ExploreEQA, 3D-Mem, and MemoryEQA — under paired episodic-vs-sequential testing. Engineered physical deployment components: frontier mapping, A* path planning, and real-world experiments on a Unitree Go2 quadruped with an Intel RealSense D435i depth camera and onboard LiDAR L2, across indoor lab, lobby, and outdoor rooftop environments.",
    metrics: [
      { value: "+33.3%", label: "memory advantage, spatially grounded 3D memory (3D-Mem)" },
      { value: "+53.3%", label: "step advantage" },
      { value: "20% → 40%", label: "real-world success" },
    ],
    fieldNote:
      "Indoor lab, lobby, and outdoor rooftop — Unitree Go2, RealSense D435i, LiDAR L2.",
    links: [
      { text: "Project page", href: "https://sequential-eqa.github.io/" },
      { text: "arXiv", href: "https://arxiv.org/abs/2607.21571" },
    ],
    bibtex: `@inproceedings{cai2026beyond,
  title     = {Beyond Episodic Evaluation: Memory Architectural Bottlenecks in Sequential Embodied Question Answering},
  author    = {Cai, Zikui and Janga, Kaushal and Dao, Tan Dat and Lee, Seungjae and Dass, Shivin and Seo, Mingyo and Yue, Kaiyu and Kang, Mintong and Pillai, Nandhu and Hoover, Monte and Palnitkar, Aadi and Rawal, Ruchit and Zheng, Ruijie and Li, Bo and Zhu, Yuke and Mart{\'i}n-Mart{\'i}n, Roberto and Goldstein, Tom and Huang, Furong},
  booktitle = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year      = {2026}
}`,
    figures: [
      {
        src: "images/figures/seqeqa-fig1-episodic-vs-sequential.png",
        alt: "Episodic evaluation resets memory between questions; sequential evaluation preserves memory so later paths are shorter.",
        caption: "Episodic versus sequential evaluation. IROS 2026.",
        width: 1360,
        height: 506,
      },
      {
        src: "images/figures/seqeqa-fig6-unitree-go2.png",
        alt: "Unitree Go2 indoor lab and outdoor rooftop trials for two sequential questions, with path arrows.",
        caption: "Unitree Go2 field trials — indoor lab and outdoor rooftop.",
        width: 799,
        height: 755,
      },
      {
        src: "images/figures/seqeqa-fig5-3dmem-uninavid-trajectories.png",
        alt: "3D-Mem and UniNavid trajectories comparing episodic re-exploration with sequential memory reuse.",
        caption: "3D-Mem and UniNavid trajectories under episodic and sequential evaluation.",
        width: 782,
        height: 946,
      },
      {
        src: "images/figures/seqeqa-fig2-mean-per-method.png",
        alt: "Mean score, time, distance, and accuracy versus efficiency for ExploreEQA, 3D-Mem, UniNavid, and MemoryEQA.",
        caption: "Mean results per method — score, time, distance, and efficiency.",
        width: 2200,
        height: 547,
      },
      {
        src: "images/figures/seqeqa-real-uninavid-indoor.png",
        alt: "Unitree Go2 in an indoor lab approaching a blue pot, with a path overlay.",
        caption: "Indoor lab poster — Unitree Go2 with RealSense D435i.",
        width: 539,
        height: 497,
      },
      {
        src: "images/figures/seqeqa-real-uninavid-outdoor.png",
        alt: "Unitree Go2 on an outdoor rooftop approaching an orange cone, with a path overlay.",
        caption: "Outdoor rooftop poster — Unitree Go2 field trial.",
        width: 543,
        height: 497,
      },
    ],
    thumb: "images/figures/seqeqa-fig6-unitree-go2.png",
    venue: "IROS 2026",
    citations: "3 citations",
    badge: "Co-first author, equal contribution",
    summary:
      "Sequential evaluation tests whether an embodied agent reuses prior observations instead of resetting memory after every question.",
  },
];

export const systemsFigures = [
  {
    src: "images/logos/Gaussian.png",
    alt: "Multi-GPU 3D Gaussian Splatting training pipeline diagram.",
    caption: "Multi-GPU parallelization for 3D Gaussian Splatting.",
    width: 2556,
    height: 986,
  },
  {
    src: "images/logos/DISTMM.png",
    alt: "DISTMM multimodal samples with video frames, audio waveforms, and spectrograms.",
    caption: "DISTMM — distributed multimodal contrastive learning.",
    width: 2823,
    height: 1355,
  },
  {
    src: "images/logos/WallClock.png",
    alt: "Planner and worker agents for wall-clock LLM tool usage.",
    caption: "Wall-clock LLM tool usage optimization.",
    width: 1600,
    height: 564,
  },
];
