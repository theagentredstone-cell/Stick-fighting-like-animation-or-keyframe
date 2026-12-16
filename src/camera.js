import * as THREE from 'three';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const damp = (k, dt) => 1 - Math.exp(-k * dt);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// motion: how much the camera swings and leans. shake: screen shake strength. lock: how fast it turns to keep the foe in view.
export const CAM_PRESETS = {
  calm: { motion: 0.5, shake: 0.45, lock: 3.2 },
  normal: { motion: 1.0, shake: 1.0, lock: 5 },
  wild: { motion: 1.5, shake: 1.4, lock: 7 },
};

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3();

// A close, always-moving third-person camera.
// Near the foe it frames both fighters from over your shoulder; far away it follows your movement.
// Big hits trigger short cinematic swings. Drag (or right stick) nudges it; the nudge fades back when fighting.
export class CineCam {
  constructor(camera, world) {
    this.cam = camera; this.world = world;
    this.baseYaw = Math.PI; this.yaw = Math.PI;
    this.manualYaw = 0; this.manualPitch = 0; this.manualIdle = 9;
    this.dist = 6; this.engage = 1; this.roll = 0; this.t = 0;
    this.look = new THREE.Vector3(0, 1.2, 0);
    this.trauma = 0; this.fovKick = 0; this.fov = 60; this.baseFov = 60;
    this.cine = null; this.preset = CAM_PRESETS.normal; this.shakeOn = true;
    this.vpitch = 0; this.obstruct = 0; this.colDist = 6; this.occl = 0;
  }

  setAspect(a) {
    this.portrait = a < 1;
    // keep a wide enough view in portrait
    this.baseFov = a >= 1 ? 60 : clamp((2 * Math.atan(Math.tan((72 * Math.PI) / 360) / a) * 180) / Math.PI, 60, 92);
  }

  addTrauma(a) { this.trauma = Math.min(1, this.trauma + a * this.preset.shake); }

  cinematic(o) { this.cine = { t: 0, dur: 1, yaw: 0, dist: 0, pitch: 0, focus: null, ...o }; }

  snap(player, foe) {
    const dx = foe.pos.x - player.pos.x, dz = foe.pos.z - player.pos.z;
    this.baseYaw = this.yaw = Math.atan2(dx, dz);
    this.manualYaw = this.manualPitch = 0;
    this.look.set(player.pos.x, player.pos.y + 1.2, player.pos.z);
    this.cine = null; this.trauma = 0;
  }

  update(dt, player, foe, input) {
    const pr = this.preset, M = pr.motion;
    this.t += dt;
    const P = player.pos, O = foe.pos;
    const dx = O.x - P.x, dz = O.z - P.z, d = Math.hypot(dx, dz), dy = O.y - P.y;

    // How "in the fight" are we? 1 = close to the foe, 0 = far away exploring.
    const eT = 1 - smooth(10, 17, d);
    this.engage += (eT - this.engage) * damp(2, dt);
    const E = this.engage;
    const lockW = E * smooth(0.7, 2.2, d);

    // manual nudges
    this.manualYaw -= input.camDX;
    this.manualPitch = clamp(this.manualPitch + input.camDY, -0.3, 0.75);
    if (input.camDX || input.camDY) this.manualIdle = 0; else this.manualIdle += dt;
    const moved = this.manualYaw * (1 - E); // when exploring, nudges stick
    this.baseYaw += moved; this.manualYaw -= moved;
    if (this.manualIdle > 0.9) {
      this.manualYaw *= 1 - damp(1.8, dt);
      this.manualPitch *= 1 - damp(0.8, dt);
    }

    // base direction: turn toward the foe, or drift behind the way you run
    const lockYaw = Math.atan2(dx, dz);
    this.baseYaw += wrap(lockYaw - this.baseYaw) * damp(pr.lock, dt) * lockW;
    const sp = Math.hypot(player.vel.x, player.vel.z);
    if (sp > 2 && lockW < 0.99) {
      const diff = wrap(Math.atan2(player.vel.x, player.vel.z) - this.baseYaw);
      if (Math.abs(diff) < 2.3) this.baseYaw += diff * damp(1.4 * Math.min(1, sp / 8), dt) * (1 - lockW);
    }
    this.baseYaw = wrap(this.baseYaw);

    // cinematic moment
    let w = 0, c = this.cine;
    if (c) {
      c.t += dt;
      w = smooth(0, 0.16, c.t) * (1 - smooth(c.dur - 0.5, c.dur, c.t));
      if (c.t >= c.dur) { this.cine = null; c = null; w = 0; }
    }
    const cw = w * M;

    const wantYaw = this.baseYaw + this.manualYaw + (c ? c.yaw * cw : 0);
    this.yaw = wrap(this.yaw + wrap(wantYaw - this.yaw) * damp(9, dt));

    // Is the foe hiding behind you on screen? (measured with last frame's camera)
    v1.set(P.x, P.y + 1.1, P.z).project(this.cam);
    v2.set(O.x, O.y + 1.1, O.z).project(this.cam);
    const hidden = d < 8 && v2.z > v1.z && Math.abs(v2.x - v1.x) < (this.portrait ? 0.3 : 0.16) && Math.abs(v2.y - v1.y) < 0.5;
    this.occl += ((hidden ? 1 : 0) - this.occl) * damp(hidden ? 4 : 1.2, dt);

    let pitch = 0.27 + this.manualPitch + (c ? c.pitch * cw : 0);
    pitch += this.occl * E * (this.portrait ? 0.24 : 0.14); // look from higher up so both show
    pitch -= clamp(dy * 0.05, -0.2, 0.25) * E; // look up at a foe above you
    if (this.portrait) pitch += 0.13;
    // falling: tilt down to show where you'll land. Rising: tilt up a little.
    const vp = player.grounded ? 0 : clamp(-player.vel.y * 0.014, -0.1, 0.24);
    this.vpitch += (vp - this.vpitch) * damp(4, dt);
    // something between camera and player: rise above it instead of zooming in
    pitch += this.vpitch + this.obstruct;
    pitch = clamp(pitch, -0.25, 1.2);

    // what to look at: between you and the foe, leaning toward you
    const pc = v1.set(P.x, P.y + 1.2, P.z);
    const oc = v2.set(O.x, O.y + 1.1, O.z);
    const tgt = v3.copy(pc).lerp(oc, 0.42 * lockW);
    tgt.x += player.vel.x * 0.15 * (1 - E);
    tgt.z += player.vel.z * 0.15 * (1 - E);
    if (!player.grounded && player.state !== 'launched') tgt.y += clamp(player.vel.y * 0.1, -1.4, 0.9);
    if (c && c.focus) tgt.lerp(c.focus.chest(v2), 0.55 * w);
    const kxz = damp(10, dt), ky = damp(5 + Math.min(8, Math.abs(tgt.y - this.look.y) * 2), dt);
    this.look.x += (tgt.x - this.look.x) * kxz;
    this.look.z += (tgt.z - this.look.z) * kxz;
    this.look.y += (tgt.y - this.look.y) * ky;

    let distT = 6.8 + (4.9 + clamp(d - 2, 0, 9) * 0.45 + Math.min(3, Math.abs(dy) * 0.35) - 6.8) * E + (c ? c.dist * w : 0);
    if (player.state === 'attack' && d < 3) distT *= 1 - 0.1 * M;
    if (this.portrait) distT += 1.3;
    this.dist += (distT - this.dist) * damp(4, dt);

    // over-the-shoulder offset (you sit left of center, the foe right)
    const rx = -Math.cos(this.yaw), rz = Math.sin(this.yaw);
    const shoulder = 0.85 * (0.35 + 0.65 * E) * (this.portrait ? 0.75 : 1) * (1 + 0.8 * this.occl);
    const fx = Math.sin(this.yaw) * Math.cos(pitch), fy = -Math.sin(pitch), fz = Math.cos(this.yaw) * Math.cos(pitch);
    const lx = this.look.x + rx * shoulder * 0.45, ly = this.look.y, lz = this.look.z + rz * shoulder * 0.45;
    let cx = lx - fx * this.dist + rx * shoulder * 0.55;
    let cy = ly - fy * this.dist;
    let cz = lz - fz * this.dist + rz * shoulder * 0.55;

    // keep the camera out of walls and blocks
    v1.set(lx, ly, lz);
    v2.set(cx - lx, cy - ly, cz - lz);
    const len = v2.length();
    v2.divideScalar(len || 1);
    const hit = this.world.raycast(v1, v2, len);
    const blocked = hit < len - 0.05;
    this.obstruct += ((blocked ? 0.5 : 0) - this.obstruct) * damp(blocked ? 3 : 1.2, dt);
    // pull in at once when blocked, ease back out when clear
    const want = blocked ? Math.max(0.9, hit - 0.3) : len;
    this.colDist = want < this.colDist ? want : this.colDist + (want - this.colDist) * damp(4, dt);
    cx = lx + v2.x * this.colDist; cy = ly + v2.y * this.colDist; cz = lz + v2.z * this.colDist;

    // shake + a little handheld sway
    this.trauma = Math.max(0, this.trauma - dt * 1.6);
    const a = this.shakeOn ? this.trauma * this.trauma : 0;
    const t = this.t;
    const nx = Math.sin(t * 31.7) * 0.6 + Math.sin(t * 47.3 + 1.3) * 0.4;
    const ny = Math.sin(t * 37.1 + 2.1) * 0.6 + Math.sin(t * 53.9 + 0.4) * 0.4;
    const nr = Math.sin(t * 29.3 + 4.2);
    const sway = 0.02 * M;
    const ox = (nx * a * 0.45) + Math.sin(t * 0.9) * sway;
    const oy = (ny * a * 0.45) + Math.sin(t * 1.3 + 1) * sway;
    cx += rx * ox; cz += rz * ox; cy += oy;

    this.cam.position.set(cx, cy, cz);
    this.cam.lookAt(lx + rx * ox * 0.3, ly + oy * 0.3, lz + rz * ox * 0.3);

    // lean into sideways movement, plus a tilt during cinematic moments
    const lateral = player.vel.x * rx + player.vel.z * rz;
    const rollT = clamp(-lateral * 0.006 * M, -0.06, 0.06) + (c ? (c.yaw > 0 ? 1 : -1) * 0.05 * cw : 0);
    this.roll += (rollT - this.roll) * damp(3, dt);
    this.cam.rotateZ(this.roll + nr * a * 0.05);

    // field of view: wider while dashing, quick punch on big hits
    this.fovKick += (0 - this.fovKick) * damp(4, dt);
    const fovT = this.baseFov + (player.state === 'dash' ? 7 * M : 0) + this.fovKick * M;
    this.fov += (fovT - this.fov) * damp(6, dt);
    if (Math.abs(this.cam.fov - this.fov) > 0.01) {
      this.cam.fov = this.fov;
      this.cam.updateProjectionMatrix();
    }
  }
}
