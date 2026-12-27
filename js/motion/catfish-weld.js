import {
  clamp,
  createCanvasScene,
  easeInOut,
  lerp,
  phase,
  solvePlanarIK,
} from "./canvas-scene.js";

const W = 800;
const H = 420;
const CYCLE = 10.4;
const SEAM = { x0: 400, x1: 528, y: 292 };
const BASE = { x: 228, y: 328 };
const SHOULDER = { x: 228, y: 196 };
const L1 = 150;
const L2 = 158;

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function seamY(x) {
  const u = (x - SEAM.x0) / (SEAM.x1 - SEAM.x0);
  return SEAM.y + Math.sin(u * Math.PI * 1.8) * 6 + Math.sin(u * 8.6) * 1.8;
}

function drawShop(ctx) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#F7F8FB");
  bg.addColorStop(1, "#E6EAF2");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, 18, 14, 764, 392, 14);
  ctx.fill();
  ctx.strokeStyle = "#D5D8E2";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  roundRect(ctx, 18, 14, 764, 392, 14);
  ctx.clip();

  ctx.fillStyle = "#F1F3F8";
  ctx.fillRect(34, 30, 732, 22);
  ctx.fillStyle = "#BF1F33";
  ctx.fillRect(34, 30, 8, 22);
  ctx.fillStyle = "#1C2757";
  ctx.font = "600 11px 'IBM Plex Mono', monospace";
  ctx.fillText("CATFISH VANGUARD   ·   AUTOMATED WELD CELL", 52, 45);

  ctx.strokeStyle = "rgba(28, 39, 87, 0.07)";
  ctx.lineWidth = 1;
  for (let x = 48; x < 760; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 58);
    ctx.lineTo(x, 338);
    ctx.stroke();
  }
  for (let y = 70; y < 338; y += 34) {
    ctx.beginPath();
    ctx.moveTo(34, y);
    ctx.lineTo(766, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#F7F8FA";
  ctx.fillRect(34, 338, 732, 52);
  ctx.restore();
}

function drawWorkpiece(ctx, beadUntil) {
  ctx.fillStyle = "rgba(28, 39, 87, 0.10)";
  ctx.beginPath();
  ctx.ellipse(536, 348, 198, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#AEB6C8";
  ctx.beginPath();
  ctx.moveTo(372, 236);
  ctx.lineTo(700, 236);
  ctx.lineTo(724, 278);
  ctx.lineTo(348, 278);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#7A849C";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const plate = ctx.createLinearGradient(338, 278, 734, 332);
  plate.addColorStop(0, "#E4E8F0");
  plate.addColorStop(0.45, "#C9D0DE");
  plate.addColorStop(1, "#B4BCCE");
  ctx.fillStyle = plate;
  ctx.beginPath();
  ctx.moveTo(360, 278);
  ctx.lineTo(712, 278);
  ctx.lineTo(734, 332);
  ctx.lineTo(338, 332);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#8B93A8";
  ctx.stroke();

  ctx.fillStyle = "#8E97AC";
  ctx.fillRect(338, 332, 396, 16);
  ctx.fillStyle = "#D5D8E2";
  ctx.fillRect(338, 332, 396, 2);

  ctx.strokeStyle = "#5C647C";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(SEAM.x0, seamY(SEAM.x0) - 7);
  for (let x = SEAM.x0; x <= SEAM.x1; x += 4) ctx.lineTo(x, seamY(x) - 7);
  ctx.stroke();

  if (beadUntil > SEAM.x0) {
    ctx.lineCap = "round";
    ctx.strokeStyle = "#BF1F33";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(SEAM.x0, seamY(SEAM.x0));
    for (let x = SEAM.x0; x <= beadUntil; x += 3) ctx.lineTo(x, seamY(x));
    ctx.stroke();
    ctx.strokeStyle = "#F3C7B8";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(SEAM.x0, seamY(SEAM.x0) - 1.2);
    for (let x = SEAM.x0; x <= beadUntil; x += 3) ctx.lineTo(x, seamY(x) - 1.2);
    ctx.stroke();
  }
}

function drawProfile(ctx, scanX, welding) {
  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, 548, 62, 220, 84, 8);
  ctx.fill();
  ctx.strokeStyle = "#D5D8E2";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = "#1C2757";
  ctx.font = "600 9px 'IBM Plex Mono', monospace";
  ctx.fillText(welding ? "SEAM TRACK" : "LASER PROFILE", 560, 78);

  ctx.strokeStyle = welding ? "#BF1F33" : "#E23A4C";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i <= 42; i += 1) {
    const x = 560 + i * 4.6;
    const worldX = SEAM.x0 + (i / 42) * (SEAM.x1 - SEAM.x0);
    const y = 120 - (seamY(worldX) - SEAM.y) * 1.9;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const u = clamp((scanX - SEAM.x0) / (SEAM.x1 - SEAM.x0), 0, 1);
  ctx.strokeStyle = "#1C2757";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(560 + u * 193, 86);
  ctx.lineTo(560 + u * 193, 136);
  ctx.stroke();
}

function joint(ctx, x, y, r) {
  ctx.fillStyle = "#1C2757";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#D5D8E2";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#E8ECF4";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#BF1F33";
  ctx.beginPath();
  ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fill();
}

function armPose(tip) {
  const ik = solvePlanarIK(tip.x - SHOULDER.x, tip.y - SHOULDER.y, L1, L2, 1);
  return {
    elbow: {
      x: SHOULDER.x + Math.cos(ik.t1) * L1,
      y: SHOULDER.y + Math.sin(ik.t1) * L1,
    },
    wrist: {
      x: SHOULDER.x + ik.x,
      y: SHOULDER.y + ik.y,
    },
  };
}

function drawRobot(ctx, tip, scanning, welding) {
  const pose = armPose(tip);
  const wristAngle = Math.atan2(tip.y - pose.wrist.y, tip.x - pose.wrist.x);

  ctx.fillStyle = "rgba(28, 39, 87, 0.16)";
  ctx.beginPath();
  ctx.ellipse(BASE.x, BASE.y + 22, 78, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#303A66";
  ctx.beginPath();
  ctx.ellipse(BASE.x, BASE.y + 10, 68, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1C2757";
  roundRect(ctx, BASE.x - 50, BASE.y - 18, 100, 34, 6);
  ctx.fill();
  ctx.fillStyle = "#D5D8E2";
  for (const dx of [-34, -16, 16, 34]) {
    ctx.beginPath();
    ctx.arc(BASE.x + dx, BASE.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#1C2757";
  roundRect(ctx, BASE.x - 26, BASE.y - 86, 52, 70, 10);
  ctx.fill();
  ctx.fillStyle = "#D5D8E2";
  ctx.fillRect(BASE.x - 16, BASE.y - 74, 32, 5);
  ctx.fillStyle = "#BF1F33";
  ctx.fillRect(BASE.x - 16, BASE.y - 62, 10, 4);

  ctx.strokeStyle = "#1C2757";
  ctx.lineWidth = 24;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(SHOULDER.x, SHOULDER.y);
  ctx.lineTo(pose.elbow.x, pose.elbow.y);
  ctx.stroke();

  ctx.strokeStyle = "#303A66";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(pose.elbow.x, pose.elbow.y);
  ctx.lineTo(pose.wrist.x, pose.wrist.y);
  ctx.stroke();

  ctx.strokeStyle = "#BF1F33";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(SHOULDER.x + 8, SHOULDER.y + 4);
  ctx.lineTo(pose.elbow.x + 6, pose.elbow.y);
  ctx.stroke();

  joint(ctx, BASE.x, BASE.y - 78, 12);
  joint(ctx, SHOULDER.x, SHOULDER.y, 16);
  joint(ctx, pose.elbow.x, pose.elbow.y, 13);
  joint(ctx, pose.wrist.x, pose.wrist.y, 11);
  joint(ctx, tip.x, tip.y, 9);

  ctx.save();
  ctx.translate(pose.wrist.x, pose.wrist.y);
  ctx.rotate(wristAngle);
  ctx.fillStyle = "#C5CAD6";
  roundRect(ctx, 8, -7, 22, 14, 3);
  ctx.fill();
  ctx.fillStyle = "#1C2757";
  ctx.fillRect(28, -4, 16, 8);
  ctx.fillStyle = scanning ? "#E23A4C" : welding ? "#FFB15A" : "#9BA0B5";
  ctx.beginPath();
  ctx.moveTo(44, -3.4);
  ctx.lineTo(44, 3.4);
  ctx.lineTo(54, 1.5);
  ctx.lineTo(54, -1.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparks(ctx, x, y, t) {
  for (let i = 0; i < 26; i += 1) {
    const life = (t * 3.8 + i * 0.17) % 1;
    const ang = -1.35 + ((i * 37) % 100) / 100 * 2.5;
    const dist = 6 + life * (34 + (i % 6) * 7);
    const px = x + Math.cos(ang) * dist;
    const py = y + Math.sin(ang) * dist * 0.65 + life * life * 30;
    ctx.fillStyle = life < 0.3 ? "#FFF4C2" : life < 0.65 ? "#FF9A3C" : "#BF1F33";
    ctx.globalAlpha = 1 - life * 0.85;
    ctx.fillRect(px, py, 2.8, 2.8);
  }
  ctx.globalAlpha = 1;
}

function sceneState(t) {
  const scan = easeInOut(phase(t, 0.35, 4.15));
  const weld = easeInOut(phase(t, 4.75, 9.35));
  const scanning = t >= 0.35 && t < 4.35;
  const welding = t >= 4.75 && t < 9.45;
  const scanX = lerp(SEAM.x0, SEAM.x1, scanning ? scan : t >= 4.35 ? 1 : 0);
  const weldX = lerp(SEAM.x0, SEAM.x1, welding ? weld : t >= 9.45 ? 1 : 0);
  const followX = welding || t >= 9.45 ? weldX : scanX;
  const tip = { x: followX - 6, y: seamY(followX) - (scanning ? 54 : 40) };
  if (t < 0.35) {
    tip.x = 356;
    tip.y = 188;
  }
  if (t >= 9.45) {
    const back = easeInOut(phase(t, 9.45, 10.4));
    tip.x = lerp(SEAM.x1 - 6, 356, back);
    tip.y = lerp(seamY(SEAM.x1) - 40, 188, back);
  }
  return {
    tip,
    scanning,
    welding,
    followX,
    beadUntil: welding || t >= 9.45 ? weldX : SEAM.x0 - 1,
  };
}

function draw(ctx, t) {
  const s = sceneState(t);
  drawShop(ctx);
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, 18, 14, 764, 392, 14);
  ctx.clip();
  drawWorkpiece(ctx, s.beadUntil);
  drawProfile(ctx, s.followX, s.welding);

  if (s.scanning) {
    const y = seamY(s.followX);
    const glow = ctx.createLinearGradient(s.followX, y - 78, s.followX, y + 6);
    glow.addColorStop(0, "rgba(191, 31, 51, 0)");
    glow.addColorStop(1, "rgba(191, 31, 51, 0.55)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.moveTo(s.followX - 8, y - 74);
    ctx.lineTo(s.followX + 8, y - 74);
    ctx.lineTo(s.followX + 34, y + 3);
    ctx.lineTo(s.followX - 34, y + 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#BF1F33";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(s.followX - 36, y);
    ctx.lineTo(s.followX + 36, y);
    ctx.stroke();
    ctx.strokeStyle = "#FFD0D6";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(s.followX - 36, y);
    ctx.lineTo(s.followX + 36, y);
    ctx.stroke();
  }

  if (s.welding) {
    const y = seamY(s.followX);
    const bloom = ctx.createRadialGradient(s.followX, y, 2, s.followX, y, 38);
    bloom.addColorStop(0, "rgba(255, 252, 230, 1)");
    bloom.addColorStop(0.18, "rgba(255, 196, 92, 0.92)");
    bloom.addColorStop(0.48, "rgba(191, 31, 51, 0.42)");
    bloom.addColorStop(1, "rgba(191, 31, 51, 0)");
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(s.followX, y, 38, 0, Math.PI * 2);
    ctx.fill();
    drawSparks(ctx, s.followX, y, t);
  }

  drawRobot(ctx, s.tip, s.scanning, s.welding);

  ctx.fillStyle = "#545D80";
  ctx.font = "600 11px 'IBM Plex Mono', monospace";
  ctx.fillText(s.welding ? "WELD TRACK   ·   ARC ON" : s.scanning ? "LASER SCAN   ·   SEAM MAP" : "CELL READY", 48, 368);
  ctx.restore();
}

export function initCatfishWeldScene() {
  createCanvasScene(document.getElementById("catfish-weld"), {
    width: W,
    height: H,
    cycle: CYCLE,
    reducedTime: 7.1,
    draw,
  });
}
