/** Industry roles. CATFISH Vanguard and Bright Machines stay surface-level and public-safe. */
export const industry = [
  {
    id: "catfish",
    org: "CATFISH Vanguard Inc.",
    shortOrg: "CATFISH Vanguard",
    place: "Rio Vista, CA",
    role: "AI Research Engineer, Robotics",
    timing: "Full-time starting January 2027",
    scope:
      "Applying embodied AI, multimodal 3D perception, simulation-to-real pipelines, and robot policy training to industrial automation.",
    nearTerm:
      "Near-term focus: automated robotic welding — laser/3D seam perception, seam pose correction, and trajectory tracking.",
    longTerm:
      "Longer-term focus: smart-shipyard / factory-level robotics integration (CATFISH OS vision).",
    chips: [
      "Laser / 3D seam perception",
      "Seam pose correction",
      "Trajectory tracking",
    ],
    posterCaption: "Automated robotic welding — laser and 3D seam perception.",
  },
  {
    id: "bright-machines",
    org: "Bright Machines",
    place: "San Francisco, CA",
    role: "Robotics Engineer Intern (Perception R&D)",
    timing: "Summer 2026",
    supervisor: "Supervised by Director Emmanuel Gallo",
    logo: "images/logos/brightmachines-light.svg",
    mark: "images/logos/brightmachines-mark.png",
    cards: [
      {
        id: "bm-pipeline",
        title: "Unpacking simulation and demonstration pipeline",
        pipeline: "Onshape → URDF/STL → USD → virtual-npi",
        pipelineNote: "in Isaac Sim 5.1",
        body:
          "Modeled a deformable ESD bag using PhysX surface deformables. Converted recorded waypoints into cuRobo trajectories, replayed into 100 LeRobot training episodes (3 camera streams, robot state, contact forces).",
        metrics: [{ value: "100", label: "LeRobot training episodes" }],
      },
      {
        id: "bm-fan",
        title: "Precision fan pick-and-place policy study (Isaac Lab)",
        body:
          "UR15 + Robotiq Hand-E inserting a 40 mm fan within 2 mm per axis and <5° tilt. Four diagnostic probes isolating closed-loop drift; a joint recovery-noise and pick-correction intervention; sim-to-real geometric alignment; ablations.",
        metrics: [
          { value: "22%", label: "closed-loop success, raw state" },
          { value: "65%", label: "ResNet-18 + UNet + Transformer temporal-state encoder" },
        ],
        budget: "300 episodes, 600k steps",
      },
    ],
  },
  {
    id: "rapid",
    org: "RAPID",
    role: "AI Engineer Co-op",
    logo: "images/logos/rapid.png",
    note: "AI Engineer Co-op.",
  },
];
