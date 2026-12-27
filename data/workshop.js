/** Technical stack benches. Tool-to-project notes only where the brief ties them. */
export const workshop = [
  {
    id: "sim-robotics",
    title: "Simulation & robotics",
    items: [
      { name: "NVIDIA Isaac Sim 5.1", usedIn: "Bright Machines unpacking pipeline" },
      { name: "Isaac Lab", usedIn: "Bright Machines fan study" },
      { name: "ROS 2 (Humble / Jazzy)" },
      { name: "MoveIt 2" },
      { name: "cuRobo", usedIn: "Bright Machines trajectory replay" },
      { name: "LeRobot", usedIn: "Bright Machines 100 training episodes" },
      { name: "PhysX surface deformables", usedIn: "Bright Machines ESD bag" },
      { name: "Onshape / URDF / USD", usedIn: "Bright Machines CAD-to-sim" },
      { name: "Unitree Go2", usedIn: "Sequential-EQA field experiments" },
      { name: "Universal Robots (UR15)", usedIn: "Bright Machines fan study" },
      { name: "Robotiq Hand-E", usedIn: "Bright Machines fan study" },
      { name: "Intel RealSense D435i", usedIn: "Sequential-EQA field experiments" },
      { name: "LiDAR", usedIn: "Sequential-EQA onboard LiDAR L2" },
      { name: "laser-line 3D scanning" },
    ],
  },
  {
    id: "ai-control",
    title: "AI & control",
    items: [
      { name: "Vision-Language-Action (VLA) models" },
      { name: "3D world models", usedIn: "TraceGen" },
      { name: "Diffusion Policy (ResNet-18 / UNet / Transformer temporal encoders)", usedIn: "Bright Machines fan study" },
      { name: "VLM / multimodal perception" },
      { name: "frontier mapping and A* planning", usedIn: "Sequential-EQA deployment" },
      { name: "classical control (PID, MPC, trajectory optimization)" },
    ],
  },
];
