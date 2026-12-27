import {
  clamp,
  createCanvasScene,
  easeInOut,
  lerp,
  mixPose,
  phase,
} from "./canvas-scene.js";

const W = 800;
const H = 420;
const CYCLE = 9.2;

const POSES = {
  home: { x: 455, y: 118, z: 0 },
  feeder: { x: 168, y: 118, z: 0 },
  pick: { x: 168, y: 118, z: 1 },
  lift: { x: 168, y: 118, z: 0 },
  hover: { x: 468, y: 118, z: 0 },
  seat: { x: 468, y: 118, z: 1 },
  retreat: { x: 468, y: 118, z: 0 },
};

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

function drawFactory(ctx) {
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

  ctx.fillStyle = "#F1F3F8";
  ctx.fillRect(34, 30, 732, 22);
  ctx.fillStyle = "#FF0000";
  ctx.fillRect(34, 30, 8, 22);
  ctx.fillStyle = "#1C2757";
  ctx.font = "600 11px 'IBM Plex Mono', monospace";
  ctx.fillText("BRIGHT ROBOTIC CELL   ·   AI SERVER MOTHERBOARD LINE", 52, 45);

  ctx.fillStyle = "#F7F8FA";
  ctx.fillRect(34, 338, 732, 52);
}

function drawConveyor(ctx, offset) {
  ctx.fillStyle = "#2B3348";
  roundRect(ctx, 48, 292, 704, 42, 8);
  ctx.fill();
  ctx.fillStyle = "#1A2133";
  ctx.fillRect(58, 302, 684, 22);

  ctx.save();
  ctx.beginPath();
  ctx.rect(58, 302, 684, 22);
  ctx.clip();
  for (let i = -1; i < 32; i += 1) {
    const x = 58 + ((i * 24 + offset) % 708);
    ctx.fillStyle = "#D5D8E2";
    ctx.beginPath();
    ctx.arc(x, 313, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7A84A3";
    ctx.beginPath();
    ctx.arc(x, 313, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = "#AEB4C6";
  ctx.fillRect(48, 288, 704, 5);
  ctx.fillRect(48, 333, 704, 5);
}

function drawMotherboard(ctx, x, y, seated) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(28,39,87,0.12)";
  roundRect(ctx, 4, 8, 196, 108, 6);
  ctx.fill();

  ctx.fillStyle = "#0E7A42";
  roundRect(ctx, 0, 0, 196, 108, 6);
  ctx.fill();
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.strokeStyle = "rgba(232, 197, 71, 0.7)";
  ctx.lineWidth = 1.1;
  const traces = [
    [14, 18, 70, 18], [14, 28, 52, 28], [14, 38, 78, 38], [14, 78, 60, 78],
    [118, 16, 182, 16], [130, 26, 182, 26], [108, 86, 182, 86], [86, 48, 86, 92],
    [142, 42, 142, 78], [70, 58, 108, 58],
  ];
  traces.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  ctx.fillStyle = "#161B28";
  roundRect(ctx, 74, 34, 52, 42, 3);
  ctx.fill();
  ctx.strokeStyle = "#E8C547";
  ctx.stroke();
  ctx.fillStyle = seated ? "#27A36A" : "#2C3448";
  roundRect(ctx, 84, 42, 32, 26, 2);
  ctx.fill();
  ctx.fillStyle = "#D4AF37";
  for (let i = 0; i < 7; i += 1) {
    ctx.fillRect(86 + i * 4.2, 38, 2.2, 4);
    ctx.fillRect(86 + i * 4.2, 68, 2.2, 4);
  }

  ctx.fillStyle = "#121722";
  for (let i = 0; i < 4; i += 1) {
    roundRect(ctx, 138, 20 + i * 14, 46, 10, 1.5);
    ctx.fill();
    ctx.fillStyle = "#C9A227";
    ctx.fillRect(141, 23 + i * 14, 40, 1.6);
    ctx.fillStyle = "#121722";
  }

  ctx.fillStyle = "#E8C547";
  ctx.fillRect(16, 52, 34, 22);
  ctx.fillStyle = "#0E7A42";
  ctx.fillRect(21, 57, 10, 12);
  ctx.fillStyle = "#1C2757";
  ctx.fillRect(36, 58, 10, 10);

  ctx.fillStyle = "#D4AF37";
  [[12, 12], [184, 12], [12, 96], [184, 96], [98, 12], [98, 96]].forEach(([px, py]) => {
    ctx.beginPath();
    ctx.arc(px, py, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0E7A42";
    ctx.beginPath();
    ctx.arc(px, py, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#D4AF37";
  });
  ctx.restore();
}

function drawFeeder(ctx, chipPresent) {
  ctx.fillStyle = "#E4E8F0";
  roundRect(ctx, 96, 248, 150, 58, 7);
  ctx.fill();
  ctx.strokeStyle = "#9BA0B5";
  ctx.stroke();
  ctx.fillStyle = "#1C2757";
  ctx.font = "600 10px 'IBM Plex Mono', monospace";
  ctx.fillText("MODULE FEEDER", 108, 264);
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = "#2A3148";
    roundRect(ctx, 108 + i * 33, 272, 28, 24, 2);
    ctx.fill();
    if (chipPresent || i > 0) {
      ctx.fillStyle = "#D4AF37";
      roundRect(ctx, 113 + i * 33, 277, 18, 14, 1.5);
      ctx.fill();
      ctx.fillStyle = "#1A1F2E";
      ctx.fillRect(118 + i * 33, 281, 8, 6);
    }
  }
}

function drawChip(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#141824";
  roundRect(ctx, -18, -13, 36, 26, 2);
  ctx.fill();
  ctx.fillStyle = "#E0B93A";
  roundRect(ctx, -13, -8, 26, 16, 1.5);
  ctx.fill();
  ctx.fillStyle = "#141824";
  ctx.fillRect(-6, -4, 12, 8);
  ctx.restore();
}

function drawVision(ctx, x, y, lock, pulse) {
  ctx.save();
  ctx.translate(x, y);
  const locked = lock > 0.55;
  ctx.strokeStyle = locked ? "#12C26A" : "#FF2A3C";
  ctx.globalAlpha = 0.75 + 0.25 * Math.max(lock, pulse);
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 30 + pulse * 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-40, 0); ctx.lineTo(-14, 0);
  ctx.moveTo(14, 0); ctx.lineTo(40, 0);
  ctx.moveTo(0, -40); ctx.lineTo(0, -14);
  ctx.moveTo(0, 14); ctx.lineTo(0, 40);
  ctx.stroke();
  ctx.restore();
}

function drawGantry(ctx, pose, grip) {
  const railY = 78;
  ctx.fillStyle = "#D9DEE8";
  roundRect(ctx, 70, railY, 660, 14, 4);
  ctx.fill();
  ctx.fillStyle = "#9BA0B5";
  ctx.fillRect(78, railY + 5, 644, 3);

  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, pose.x - 28, railY - 10, 56, 34, 6);
  ctx.fill();
  ctx.strokeStyle = "#1C2757";
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = "#FF0000";
  ctx.fillRect(pose.x - 18, railY - 4, 16, 5);

  const zLen = 78 + pose.z * 92;
  ctx.fillStyle = "#C5CAD6";
  roundRect(ctx, pose.x - 7, railY + 22, 14, zLen, 4);
  ctx.fill();
  ctx.fillStyle = "#1C2757";
  roundRect(ctx, pose.x - 16, railY + 18 + zLen, 32, 16, 4);
  ctx.fill();

  const tipY = railY + 34 + zLen;
  const open = 8 + (1 - grip) * 7;
  ctx.fillStyle = "#F4F6FA";
  ctx.fillRect(pose.x - open, tipY, 5, 16);
  ctx.fillRect(pose.x + open - 5, tipY, 5, 16);

  ctx.fillStyle = "#FFFFFF";
  roundRect(ctx, pose.x + 22, railY - 8, 28, 18, 4);
  ctx.fill();
  ctx.fillStyle = "#1C2757";
  ctx.beginPath();
  ctx.arc(pose.x + 36, railY + 1, 5, 0, Math.PI * 2);
  ctx.fill();

  return { tipX: pose.x, tipY: tipY + 16 };
}

function sceneState(t) {
  const enter = easeInOut(phase(t, 0.0, 1.3));
  const toFeeder = easeInOut(phase(t, 1.3, 2.3));
  const pick = easeInOut(phase(t, 2.3, 2.85));
  const lift = easeInOut(phase(t, 2.85, 3.35));
  const travel = easeInOut(phase(t, 3.35, 4.55));
  const lock = phase(t, 4.55, 5.25);
  const seat = easeInOut(phase(t, 5.25, 6.05));
  const verify = phase(t, 6.05, 6.75);
  const leave = easeInOut(phase(t, 6.75, 8.15));
  const reset = easeInOut(phase(t, 8.15, 9.2));

  let pose = POSES.home;
  if (t < 1.3) pose = POSES.home;
  else if (t < 2.3) pose = mixPose(POSES.home, POSES.feeder, toFeeder);
  else if (t < 2.85) pose = mixPose(POSES.feeder, POSES.pick, pick);
  else if (t < 3.35) pose = mixPose(POSES.pick, POSES.lift, lift);
  else if (t < 4.55) pose = mixPose(POSES.lift, POSES.hover, travel);
  else if (t < 5.25) pose = POSES.hover;
  else if (t < 6.05) pose = mixPose(POSES.hover, POSES.seat, seat);
  else if (t < 6.75) pose = POSES.seat;
  else if (t < 8.15) pose = mixPose(POSES.seat, POSES.retreat, Math.min(1, leave * 1.4));
  else pose = mixPose(POSES.retreat, POSES.home, reset);

  const boardX = t < 1.3 ? lerp(-210, 370, enter) : t < 6.75 ? 370 : lerp(370, 830, leave);
  const nextX = t < 6.75 ? -230 : lerp(-230, 370, leave);
  return {
    pose,
    boardX,
    nextX,
    holding: t >= 2.85 && t < 6.05,
    seated: t >= 6.0,
    grip: t >= 2.6 && t < 6.1 ? 1 : 0.12,
    chipOnFeeder: t < 2.6,
    vision: t >= 4.5 && t < 6.75,
    lock,
    pulse: t >= 6.05 && t < 6.75 ? Math.sin(verify * Math.PI) : 0,
    conveyor: (t * 52) % 24,
  };
}

function draw(ctx, t) {
  const s = sceneState(t);
  drawFactory(ctx);
  drawConveyor(ctx, s.conveyor);
  drawFeeder(ctx, s.chipOnFeeder);

  ctx.save();
  ctx.beginPath();
  ctx.rect(48, 168, 704, 168);
  ctx.clip();
  if (s.nextX > -210) drawMotherboard(ctx, s.nextX, 196, false);
  drawMotherboard(ctx, s.boardX, 196, s.seated);
  ctx.restore();

  const tool = drawGantry(ctx, s.pose, s.grip);
  if (s.holding) drawChip(ctx, tool.tipX, tool.tipY + 4);
  if (s.vision) drawVision(ctx, 468, 248, clamp(s.lock, 0, 1), s.pulse);

  ctx.fillStyle = "#545D80";
  ctx.font = "600 11px 'IBM Plex Mono', monospace";
  const label = t < 1.3 ? "BOARD INDEX"
    : t < 2.85 ? "PICK MODULE"
    : t < 4.55 ? "TRANSLATE AND ALIGN"
    : t < 5.25 ? "3D VISION LOCK"
    : t < 6.05 ? "SEAT COMPONENT"
    : t < 6.75 ? "VERIFY PLACE"
    : "ADVANCE LINE";
  ctx.fillText(label, 48, 368);
}

export function initBrightMachinesScene() {
  createCanvasScene(document.getElementById("bm-assembly"), {
    width: W,
    height: H,
    cycle: CYCLE,
    reducedTime: 5.7,
    draw,
  });
}
