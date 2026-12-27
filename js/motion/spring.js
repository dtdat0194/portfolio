export const PRESETS = {
  luxoJoint: { mass: 1.2, stiffness: 140, damping: 18, restDelta: 0.002 },
  luxoJointSoft: { mass: 1.2, stiffness: 125, damping: 16, restDelta: 0.002 },
  luxoHead: { mass: 0.7, stiffness: 210, damping: 15, restDelta: 0.002 },
  luxoHop: { mass: 0.9, stiffness: 320, damping: 14, restDelta: 0.001 },
  tactilePress: { mass: 0.6, stiffness: 420, damping: 24, restDelta: 0.001 },
  lightbox: { mass: 1.0, stiffness: 260, damping: 25, restDelta: 0.001 },
};

export function createSpring(preset, initial = 0) {
  const { mass, stiffness, damping, restDelta } = preset;
  let x = initial;
  let v = 0;
  let target = initial;
  return {
    set(next) { target = next; },
    jump(next) { x = target = next; v = 0; },
    get() { return x; },
    settled() {
      return Math.abs(x - target) < restDelta && Math.abs(v) < restDelta;
    },
    tick(dt) {
      const force = -stiffness * (x - target) - damping * v;
      v += (force / mass) * dt;
      x += v * dt;
      return this.settled();
    },
  };
}
