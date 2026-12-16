// Class abilities. Each one is a small state machine the fighter runs while in its 'skill' state.
//   start(f, foe, game, s)        set up; s is this use's scratch state (s.t = time in skill)
//   update(f, foe, game, s, dt)   return true when finished
//   pose(f, s)                    { p: pose array, rate, pitch?, spin? }
//   land(f, game, s)              optional: called when the fighter touches down mid-skill
//   end(f, s)                     optional: cleanup if interrupted or finished
//   aiWhen(f, foe, d, dy)         should the AI use it right now?
// s.grav: gravity multiplier (0 = float). s.trail: blade trail on. s.ghost: afterimages on.
import * as THREE from 'three';
import { pose, P, I, clamp, TAU } from './pose.js';
import { MOVES } from './moves.js';

const flat = (dx, dz) => Math.hypot(dx, dz) || 0.0001;
const rel = (f, foe) => {
  const dx = foe.pos.x - f.pos.x, dz = foe.pos.z - f.pos.z;
  return { dx, dz, d: flat(dx, dz), dy: foe.pos.y - f.pos.y };
};
const LEGS = { lLx: -0.45, lLz: 0.14, kL: 0.6, lRx: 0.35, lRz: 0.16, kR: 0.55 };
const CROUCH = { bodyY: 0.6, lLx: -1.0, lLz: 0.2, kL: 1.7, lRx: -0.5, lRz: 0.2, kR: 1.5 };


// did the grabbed fighter Break free? Locally we can see their state; online the other side tells us.
const escaped = (foe, s) => !foe || (foe.puppetMode ? !!s.broken : foe.state !== 'grabbed');

// reach out and try to grab: shared by Grab and Suplex. Returns true when the grab connects.
function reachGrab(f, foe, game, s) {
  const d = f.dir;
  const stretch = f.perks && f.perks.has('b_stretch');
  if (s.t < 0.16) { f.vel.x = d.x * 6; f.vel.z = d.z * 6; } else f.friction(1 / 60, 12);
  if (stretch && foe) {
    // Stretch Grab: the stick arms reach out toward them
    const r = rel(f, foe);
    f.face(foe, 4.5);
    f.stretchK = clamp(1 + Math.max(0, Math.min(r.d, 3.4) - 0.7) * 0.75 * Math.min(1, s.t / 0.1), 1, 3);
  }
  if (s.t > 0.07 && foe) {
    const r = rel(f, foe);
    const busy = foe.state === 'attack' && foe.atk && foe.atk.ph === 1; // loses to attacks
    const guardWall = foe.perks && foe.perks.has('k_unbreak') && (foe.state === 'guard' || foe.state === 'blockstun');
    if (r.d < 1.45 + f.mods.grabR && Math.abs(r.dy) < 1.2 && foe.hittable() && foe.iframes <= 0 && !busy && !guardWall) {
      if (game.grab(f, foe)) { s.ht = s.t; f.vel.set(0, 0, 0); game.sfx('block'); s.broken = false; return true; }
    }
  }
  if (s.t > (stretch ? 0.36 : 0.3)) { s.phase = 'miss'; s.ht = s.t; }
  return false;
}

// Chain Grab (tree): snatch them again right after a throw
function regrab(f, foe, game, s) {
  if (!f.perks || !f.perks.has('b_chain') || s.chained || !foe || foe.ko || !foe.hittable()) return false;
  if (Math.hypot(foe.pos.x - f.pos.x, foe.pos.z - f.pos.z) > 3.5) return false;
  s.chained = true;
  if (!game.grab(f, foe)) return false;
  s.broken = false;
  game.callout?.('Chain grab!', f);
  return true;
}

// ---------------- Brawler ----------------
const PP = {
  hop: pose({ bodyY: 1.0, pitch: -0.15, aLx: -2.9, aLz: 0.3, eL: -0.5, aRx: -2.9, aRz: 0.3, eR: -0.5, lLx: -1.5, kL: 2.0, lRx: -1.2, kR: 1.9 }),
  dive: pose({ bodyY: 0.95, pitch: 0.5, aLx: -2.2, aLz: 0.2, eL: -0.2, aRx: -2.2, aRz: 0.2, eR: -0.2, lLx: -0.6, kL: 1.0, lRx: -0.3, kR: 1.2 }),
  slam: pose({ ...CROUCH, pitch: 0.85, headX: -0.5, aLx: -0.7, aLz: 0.2, eL: -0.1, aRx: -0.7, aRz: 0.2, eR: -0.1 }),
  reach: pose({ bodyY: 0.86, pitch: 0.35, aLx: -1.5, aLz: -0.15, eL: -0.25, aRx: -1.5, aRz: -0.15, eR: -0.25, ...LEGS }),
  lift: pose({ bodyY: 0.92, pitch: -0.25, headX: -0.4, aLx: -2.95, aLz: 0.2, eL: -0.4, aRx: -2.95, aRz: 0.2, eR: -0.4, ...LEGS }),
  toss: pose({ bodyY: 0.84, pitch: 0.45, aLx: -1.1, aLz: 0.3, eL: -0.1, aRx: -1.1, aRz: 0.3, eR: -0.1, lLx: -0.7, kL: 0.7, lRx: 0.5, kR: 0.3 }),
  punchL: pose({ bodyY: 0.86, pitch: 0.2, twist: -0.6, aLx: -1.6, aLz: 0.55, eL: -0.05, aRx: -0.9, aRz: 0.4, eR: -2.1, ...LEGS }),
  punchR: pose({ bodyY: 0.86, pitch: 0.2, twist: 0.7, aLx: -0.9, aLz: 0.4, eL: -2.1, aRx: -1.6, aRz: 0.6, eR: -0.05, ...LEGS }),
  upWind: pose({ ...CROUCH, bodyY: 0.68, pitch: 0.3, twist: 0.5, aLx: -0.9, aLz: 0.4, eL: -2.0, aRx: 0.4, aRz: 0.3, eR: -1.6 }),
  upper: pose({ bodyY: 1.05, pitch: -0.3, twist: -0.4, headX: -0.4, aLx: -0.6, aLz: 0.6, eL: -1.4, aRx: -3.0, aRz: 0.1, eR: -0.2,
    lLx: -0.3, kL: 0.2, lRx: 0.4, kR: 0.4 }),
  sprint: pose({ bodyY: 0.85, pitch: 0.55, headX: -0.45, aLx: -1.0, aLz: 0.3, eL: -1.9, aRx: -0.8, aRz: 0.3, eR: -2.0, lLx: -1.0, kL: 1.1, lRx: 0.9, kR: 0.5 }),
};

const pound = {
  id: 'pound', name: 'Ground Pound', label: 'Pound', cd: 4,
  start(f, foe, game, s) {
    f.face(foe, 4);
    if (f.grounded) { s.phase = 'hop'; f.vel.set(f.vel.x * 0.3, 9.5, f.vel.z * 0.3); f.grounded = false; f.pos.y += 0.02; }
    else s.phase = 'dive';
    game.sfx('jump');
  },
  update(f, foe, game, s) {
    if (s.phase === 'hop' && (s.t > 0.24 || f.vel.y < 1.5)) s.phase = 'dive';
    if (s.phase === 'dive') {
      const d = f.dir;
      f.vel.set(d.x * 3, -26, d.z * 3);
      s.grav = 0;
    }
    if (s.phase === 'recover') return s.t - s.rt > 0.28;
    return s.t > 1.6;
  },
  land(f, game, s) {
    s.phase = 'recover'; s.rt = s.t; s.grav = 1;
    f.vel.set(0, 0, 0);
    const R = 2.6 * (1 + f.mods.poundR);
    game.shock(f, f.pos.x, f.pos.y, f.pos.z, R);
    for (const foe of f.foesNear ? f.foesNear() : [f.foeRef]) {
      if (!foe) continue;
      const r = rel(f, foe);
      if (r.d < R && r.dy > -0.6 && r.dy < 1.8) f.hitDirect(foe, game, 'pound');
    }
    game.perks?.ev(f, 'poundLand', { x: f.pos.x, y: f.pos.y, z: f.pos.z, R });
  },
  pose(f, s) {
    if (s.phase === 'hop') return { p: PP.hop, rate: 20 };
    if (s.phase === 'dive') return { p: PP.dive, rate: 26 };
    return { p: PP.slam, rate: 30 };
  },
  aiWhen: (f, foe, d, dy) => d < 2.4 && Math.abs(dy) < 1.2,
};

const grab = {
  id: 'grab', name: 'Grab', label: 'Grab', cd: 7,
  start(f, foe, game, s) { f.face(foe, f.perks && f.perks.has('b_stretch') ? 4.5 : 3); s.phase = 'reach'; },
  update(f, foe, game, s, dt) {
    const d = f.dir;
    if (s.phase === 'reach') {
      if (reachGrab(f, foe, game, s)) { s.phase = f.perks && f.perks.has('b_swing') ? 'swing' : 'hold'; s.swung = new Set(); s.rev = 0; }
    } else if (s.phase === 'hold') {
      f.vel.set(0, 0, 0);
      if (escaped(foe, s)) { s.phase = 'miss'; s.ht = s.t; return false; }
      if (foe && (foe.state === 'grabbed' || foe.puppetMode)) foe.holdAt(f.pos.x + d.x * 0.45, f.pos.y + 1.75, f.pos.z + d.z * 0.45, f.yaw);
      if (s.t - s.ht > 0.38) {
        s.phase = 'toss'; s.ht = s.t;
        if (foe) f.hitDirect(foe, game, 'throw', true);
        if (regrab(f, foe, game, s)) { s.phase = 'hold'; s.ht = s.t + 0.05; }
      }
    } else if (s.phase === 'swing') {
      // Giant Swing: spin them around, smashing anyone close, then hurl them
      f.vel.set(0, 0, 0);
      if (escaped(foe, s)) { s.phase = 'miss'; s.ht = s.t; return false; }
      const k = s.t - s.ht;
      f.yaw += (6 + Math.min(10, k * 16)) * (dt || 1 / 60);
      const R = 1.55 * f.scale, hx = f.pos.x + Math.sin(f.yaw) * R, hz = f.pos.z + Math.cos(f.yaw) * R;
      if (foe) foe.holdAt(hx, f.pos.y + 1.15 * f.scale, hz, f.yaw);
      const rev = Math.floor(k / 0.38);
      if (rev !== s.rev) { s.rev = rev; s.swung.clear(); game.sfx('swing', 1); }
      for (const o of f.foesNear ? f.foesNear() : []) {
        if (!o || o === foe || s.swung.has(o) || !o.hittable()) continue;
        if (Math.hypot(o.pos.x - hx, o.pos.z - hz) < 1.6 && Math.abs(o.pos.y - f.pos.y) < 2) { s.swung.add(o); f.hitDirect(o, game, 'swingHit'); }
      }
      if (k > 1.15) {
        s.phase = 'toss'; s.ht = s.t;
        if (foe) f.hitDirect(foe, game, 'swingThrow', true);
        game.cam?.addTrauma(0.4);
      }
    } else if (s.phase === 'toss') return s.t - s.ht > 0.28;
    else if (s.phase === 'miss') return s.t - s.ht > 0.25;
    return false;
  },
  pose(f, s) {
    if (s.phase === 'hold') return { p: PP.lift, rate: 16 };
    if (s.phase === 'swing') return { p: PP.reach, rate: 20 };
    if (s.phase === 'toss') return { p: PP.toss, rate: 30 };
    return { p: PP.reach, rate: 28 };
  },
  aiWhen: (f, foe, d) => d < 1.8 && (foe.state === 'guard' || foe.state === 'blockstun' || Math.random() < 0.3),
};

const rage = {
  id: 'rage', name: 'Rage Rush', label: 'Rage', ult: true,
  start(f, foe, game, s) {
    const d = f.face(foe, 10);
    s.phase = d > 1.6 && d < 10 ? 'run' : 'flurry'; s.n = 0; s.ft = 0;
    f.invuln = 3;
    game.onUlt(f, this);
  },
  update(f, foe, game, s, dt) {
    if (s.phase === 'run') {
      if (!foe) { s.phase = 'flurry'; s.ft = s.t; return false; }
      const r = rel(f, foe);
      f.yaw = Math.atan2(r.dx, r.dz);
      f.vel.set((r.dx / r.d) * 22, f.vel.y, (r.dz / r.d) * 22);
      if (r.d < 1.4 || s.t > 0.4) { s.phase = 'flurry'; s.ft = s.t; f.vel.x = f.vel.z = 0; }
      return false;
    }
    if (s.phase === 'flurry') {
      const d = f.dir;
      f.vel.x = d.x * 1.6; f.vel.z = d.z * 1.6;
      if (s.t - s.ft >= s.n * 0.075 + 0.05) {
        s.n++;
        const r = foe ? rel(f, foe) : null;
        if (r && r.d < 2.1 && Math.abs(r.dy) < 1.6) { f.yaw = Math.atan2(r.dx, r.dz); f.hitDirect(foe, game, 'rush'); }
        else game.sfx('swing', 0.5);
        if (s.n >= 7) { s.phase = 'upper'; s.ut = s.t; }
      }
      return false;
    }
    if (s.phase === 'upper') {
      f.vel.x = f.vel.z = 0;
      if (!s.hitDone && s.t - s.ut > 0.13) {
        s.hitDone = true;
        const r = foe ? rel(f, foe) : null;
        if (r && r.d < 2.2 && Math.abs(r.dy) < 1.8) f.hitDirect(foe, game, 'rushEnd');
        game.perks?.ev(f, 'rageEnd');
      }
      return s.t - s.ut > 0.5;
    }
    return true;
  },
  end(f) { f.invuln = 0; },
  pose(f, s) {
    if (s.phase === 'run') return { p: PP.sprint, rate: 26 };
    if (s.phase === 'flurry') return { p: s.n % 2 ? PP.punchR : PP.punchL, rate: 60 };
    return { p: s.t - s.ut < 0.13 ? PP.upWind : PP.upper, rate: 40 };
  },
  aiWhen: (f, foe, d) => d < 6,
};

// ---------------- Ninja ----------------
const NP = {
  throwWind: pose({ bodyY: 0.9, pitch: 0.05, twist: -0.5, aLx: -1.2, aLz: 0.4, eL: -1.4, aRx: -2.6, aRz: 0.5, eR: -1.4, ...LEGS }),
  throw: pose({ bodyY: 0.88, pitch: 0.2, twist: 0.6, aLx: -0.4, aLz: 0.7, eL: -1.0, aRx: -1.6, aRz: 0.15, eR: -0.05, ...LEGS }),
  crouch: pose({ ...CROUCH, bodyY: 0.66, pitch: 0.45, aLx: 0.5, aLz: 0.5, eL: -0.4, aRx: -0.9, aRz: 0.5, eR: -0.8 }),
  zip: pose({ bodyY: 0.9, pitch: 0.75, headX: -0.5, twist: 0.5, aLx: 1.1, aLz: 0.5, eL: -0.2, aRx: -1.4, aRz: -0.8, eR: 0, lLx: -1.1, kL: 1.3, lRx: 0.9, kR: 0.6 }),
  finWind: pose({ bodyY: 0.8, pitch: 0.2, twist: -0.6, aLx: -0.6, aLz: 0.6, eL: -1.2, aRx: -1.4, aRz: 1.3, eR: -0.4, ...LEGS }),
  fin: pose({ bodyY: 0.9, pitch: -0.2, twist: 0.5, headX: -0.3, aLx: 0.3, aLz: 0.8, eL: -0.6, aRx: -2.9, aRz: -0.2, eR: 0, lLx: -0.4, kL: 0.3, lRx: 0.4, kR: 0.3 }),
};

const kunai = {
  id: 'kunai', name: 'Kunai', label: 'Kunai', cd: 4,
  start(f, foe, game, s) {
    f.face(foe, 30);
    if (!f.grounded) { f.vel.y = Math.max(f.vel.y, 2); s.grav = 0.3; }
    f.vel.x *= 0.3; f.vel.z *= 0.3;
  },
  update(f, foe, game, s) {
    if (!s.thrown && s.t > 0.08) {
      s.thrown = true;
      const d = f.dir;
      const ox = f.pos.x + d.x * 0.5, oy = f.pos.y + 1.45, oz = f.pos.z + d.z * 0.5;
      let tx = ox + d.x * 20, ty = oy, tz = oz + d.z * 20;
      if (foe && !foe.ko) {
        const r = rel(f, foe);
        if (r.d < 30) { tx = foe.pos.x; ty = foe.pos.y + 1.1; tz = foe.pos.z; }
      }
      const vx = tx - ox, vy = ty - oy, vz = tz - oz, l = Math.hypot(vx, vy, vz) || 1;
      const n = 3 + (f.mods.kunaiN | 0);
      for (let i = 0; i < n; i++) {
        const a = (i - (n - 1) / 2) * 0.09;
        const c = Math.cos(a), sn = Math.sin(a);
        const rx = (vx * c + vz * sn) / l, rz = (-vx * sn + vz * c) / l;
        game.shoot(f, ox, oy, oz, rx * 30, (vy / l) * 30, rz * 30);
      }
      game.sfx('swing', 0.8);
      game.perks?.ev(f, 'kunaiThrow', { foe });
    }
    return s.t > 0.3;
  },
  pose(f, s) { return { p: s.t < 0.08 ? NP.throwWind : NP.throw, rate: 40 }; },
  aiWhen: (f, foe, d) => d > 3.5 && d < 16,
};

const step = {
  id: 'step', name: 'Shadow Step', label: 'Step', cd: 7, cdMod: 'stepCd',
  start(f, foe, game, s) {
    const w = f.world;
    const from = f.pos.clone();
    const to = new THREE.Vector3();
    let behind = false;
    if (foe && !foe.ko) {
      const r = rel(f, foe);
      if (Math.hypot(r.d, r.dy) < 10) {
        behind = true;
        const fx = Math.sin(foe.yaw), fz = Math.cos(foe.yaw);
        to.set(foe.pos.x - fx * 1.3, foe.pos.y, foe.pos.z - fz * 1.3);
      }
    }
    if (!behind) {
      const d = f.dir;
      to.copy(f.pos);
      for (let i = 0; i < 12; i++) { to.x += d.x * 0.5; to.z += d.z * 0.5; w.resolveXZ(to, f.r, f.h); }
    }
    w.resolveXZ(to, f.r, f.h);
    const gy = w.groundAt(to.x, to.z, f.r * 0.6, to.y + 0.05);
    if (to.y < gy) to.y = gy;
    f.pos.copy(to);
    f.vel.set(0, 0, 0);
    f.grounded = to.y - gy < 0.05;
    if (!f.grounded) s.grav = 0.2;
    if (foe) f.yaw = Math.atan2(foe.pos.x - f.pos.x, foe.pos.z - f.pos.z);
    f.iframes = 0.25;
    if (f.mods.ambush) f.ambushT = 1.5;
    game.blink(f, from);
    game.perks?.ev(f, 'stepDone', { from, foe });
  },
  update(f, foe, game, s) { return s.t > 0.14; },
  pose() { return { p: NP.crouch, rate: 40 }; },
  aiWhen: (f, foe, d) => (d > 2.5 && d < 10) || (d < 3 && (foe.state === 'guard' || foe.state === 'blockstun')),
};

const cuts = {
  id: 'cuts', name: 'Thousand Cuts', label: 'Cuts', ult: true,
  start(f, foe, game, s) {
    const r = foe ? rel(f, foe) : null;
    s.ok = r && Math.hypot(r.d, r.dy) < 14 && foe.hittable();
    s.n = 0; s.zt = 0; s.phase = s.ok ? 'zip' : 'done';
    f.invuln = 3; s.grav = 0; s.ghost = true; s.trail = true;
    game.onUlt(f, this);
    if (s.ok) this.newZip(f, foe, s);
  },
  newZip(f, foe, s) {
    const a = Math.random() * TAU, h = foe.pos.y + 0.2 + Math.random() * 0.9;
    s.ax = foe.pos.x + Math.cos(a) * 2.7; s.az = foe.pos.z + Math.sin(a) * 2.7; s.ay = h;
    s.bx = foe.pos.x - Math.cos(a) * 2.7; s.bz = foe.pos.z - Math.sin(a) * 2.7; s.by = h + (Math.random() - 0.5) * 0.6;
    s.zt = s.t; s.hit = false;
    f.pos.set(s.ax, s.ay, s.az);
    f.grounded = false;
    f.yaw = Math.atan2(s.bx - s.ax, s.bz - s.az);
  },
  update(f, foe, game, s) {
    if (s.phase === 'done') return s.t > 0.2;
    if (s.phase === 'zip') {
      const k = clamp((s.t - s.zt) / 0.1, 0, 1);
      f.pos.set(s.ax + (s.bx - s.ax) * k, s.ay + (s.by - s.ay) * k, s.az + (s.bz - s.az) * k);
      f.vel.set((s.bx - s.ax) / 0.1, 0, (s.bz - s.az) / 0.1);
      if (!s.hit && k > 0.45) { s.hit = true; f.hitDirect(foe, game, 'cut'); }
      if (k >= 1) {
        s.n++;
        if (s.n >= 5) {
          s.phase = 'final'; s.ft = s.t;
          const fx = foe.pos.x - f.pos.x, fz = foe.pos.z - f.pos.z, l = flat(fx, fz);
          f.pos.set(foe.pos.x - (fx / l) * 1.2, foe.pos.y, foe.pos.z - (fz / l) * 1.2);
          f.world.resolveXZ(f.pos, f.r, f.h);
          f.yaw = Math.atan2(foe.pos.x - f.pos.x, foe.pos.z - f.pos.z);
          f.vel.set(0, 0, 0);
          s.ghost = false;
        } else this.newZip(f, foe, s);
      }
      return false;
    }
    if (s.phase === 'final') {
      f.vel.set(0, 0, 0);
      if (!s.fin && s.t - s.ft > 0.16) { s.fin = true; f.hitDirect(foe, game, 'cutEnd'); }
      if (s.t - s.ft > 0.5) return true;
    }
    return false;
  },
  end(f, s) { f.invuln = 0; if (s.phase !== 'done') f.vel.set(0, 0, 0); },
  pose(f, s) {
    if (s.phase === 'zip') return { p: NP.zip, rate: 50 };
    if (s.phase === 'final') return { p: s.t - s.ft < 0.16 ? NP.finWind : NP.fin, rate: 40 };
    return { p: NP.crouch, rate: 30 };
  },
  aiWhen: (f, foe, d) => d < 11,
};

// Unarmed version for the karate Ninja: blink in, a quick flurry of punches and kicks, then a
// launching flying kick. Short on purpose (about 1.5 s with the slow motion).
const SP = {
  pL: pose({ bodyY: 0.86, pitch: 0.2, twist: -0.6, aLx: -1.6, aLz: 0.55, eL: -0.05, aRx: -0.9, aRz: 0.4, eR: -2.1, ...LEGS }),
  pR: pose({ bodyY: 0.86, pitch: 0.2, twist: 0.7, aLx: -0.9, aLz: 0.4, eL: -2.1, aRx: -1.6, aRz: 0.6, eR: -0.05, ...LEGS }),
  kF: pose({ bodyY: 0.94, pitch: -0.25, aLx: -1.0, aLz: 0.45, eL: -1.8, aRx: -0.4, aRz: 0.55, eR: -1.5,
    lLx: 0.15, lLz: 0.1, kL: 0.3, lRx: -1.5, lRz: 0.05, kR: 0.05 }),
  kH: pose({ bodyY: 0.94, pitch: -0.2, roll: 0.3, aLx: -0.5, aLz: 0.9, eL: -1.2, aRx: -0.9, aRz: 0.4, eR: -1.9,
    lLx: -1.2, lLz: 0.9, kL: 0.3, lRx: 0.2, lRz: 0.1, kR: 0.4 }),
  finWind: pose({ ...CROUCH, bodyY: 0.7, pitch: 0.3, aLx: -1.1, aLz: 0.4, eL: -1.8, aRx: -0.6, aRz: 0.4, eR: -2.0 }),
  fin: pose({ bodyY: 1.15, roll: -0.45, spin: Math.PI / 2, headX: 0.1, aLx: -0.3, aLz: 1.1, eL: -0.9, aRx: 0.5, aRz: 0.8, eR: -0.6,
    lLx: -1.4, lLz: 0.15, kL: 2.0, lRx: -0.1, lRz: 1.5, kR: 0.02 }),
};
const SEQ = ['pL', 'pR', 'kF', 'pL', 'kH', 'pR', 'kF', 'kH'];

const strikes = {
  id: 'strikes', name: 'Thousand Strikes', label: 'Strikes', ult: true,
  start(f, foe, game, s) {
    const r = foe ? rel(f, foe) : null;
    s.ok = r && Math.hypot(r.d, r.dy) < 14 && foe.hittable();
    s.n = 0; s.phase = s.ok ? 'in' : 'done';
    f.invuln = 3; s.grav = 0;
    game.onUlt(f, this);
    if (!s.ok) return;
    // blink in front of them
    const from = f.pos.clone();
    const l = Math.max(0.001, r.d);
    f.pos.set(foe.pos.x - (r.dx / l) * 1.1, foe.pos.y, foe.pos.z - (r.dz / l) * 1.1);
    f.world.resolveXZ(f.pos, f.r, f.h);
    f.yaw = Math.atan2(foe.pos.x - f.pos.x, foe.pos.z - f.pos.z);
    f.vel.set(0, 0, 0);
    f.grounded = f.pos.y < 0.05;
    game.blink(f, from);
    s.next = 0.08;
  },
  update(f, foe, game, s) {
    if (s.phase === 'done') return s.t > 0.2;
    // stay glued to them, even if they get knocked up a little
    const r = rel(f, foe);
    if (r.d > 1.3 || Math.abs(r.dy) > 0.3) {
      const l = Math.max(0.001, r.d);
      f.pos.set(foe.pos.x - (r.dx / l) * 1.1, foe.pos.y, foe.pos.z - (r.dz / l) * 1.1);
      f.world.resolveXZ(f.pos, f.r, f.h);
    }
    f.yaw = Math.atan2(foe.pos.x - f.pos.x, foe.pos.z - f.pos.z);
    f.vel.set(0, 0, 0);
    if (s.phase === 'in' && s.t >= s.next) {
      f.hitDirect(foe, game, 'strike');
      s.n++; s.next = s.t + 0.06;
      if (s.n >= SEQ.length) { s.phase = 'wind'; s.ft = s.t; }
      return false;
    }
    if (s.phase === 'wind' && s.t - s.ft > 0.12) {
      s.phase = 'fin';
      f.hitDirect(foe, game, 'strikeEnd');
    }
    if (s.phase === 'fin') { s.grav = 1; return s.t - s.ft > 0.42; }
    return s.t > 2;
  },
  end(f) { f.invuln = 0; },
  pose(f, s) {
    if (s.phase === 'in') return { p: SP[SEQ[Math.max(0, s.n - 1) % SEQ.length]], rate: 60 };
    if (s.phase === 'wind') return { p: SP.finWind, rate: 40 };
    if (s.phase === 'fin') return { p: SP.fin, rate: 45 };
    return { p: NP.crouch, rate: 30 };
  },
  aiWhen: (f, foe, d) => d < 11,
};

// ---------------- Knight ----------------
const KP = {
  bash: pose({ bodyY: 0.84, pitch: 0.45, headX: -0.35, twist: -0.4, aLx: -1.55, aLz: -0.25, eL: -0.35, aRx: 0.5, aRz: 0.4, eR: -0.6,
    lLx: -1.0, kL: 1.0, lRx: 0.8, kR: 0.4 }),
  whirl: pose({ bodyY: 0.86, pitch: 0.05, aLx: -1.5, aLz: 1.25, eL: -0.3, aRx: -1.5, aRz: 1.3, eR: -0.02, ...LEGS }),
  leap: pose({ bodyY: 1.0, pitch: -0.25, headX: -0.3, aLx: -2.9, aLz: 0.1, eL: -0.3, aRx: -2.95, aRz: 0.05, eR: -0.2, lLx: -1.3, kL: 1.8, lRx: -0.3, kR: 1.2 }),
  smash: pose({ ...CROUCH, bodyY: 0.62, pitch: 0.7, headX: -0.4, aLx: -0.7, aLz: 0.3, eL: -0.3, aRx: -0.6, aRz: 0.05, eR: -0.02 }),
};

const bash = {
  id: 'bash', name: 'Shield Bash', label: 'Bash', cd: 4,
  start(f, foe, game, s) {
    f.face(foe, 12);
    // Shield Boomerang (tree): throw the shield instead (unless it's already out)
    if (f.perks && f.perks.has('k_boomer') && !f.shieldOut) {
      s.phase = 'throw';
      f.vel.x *= 0.2; f.vel.z *= 0.2;
      return;
    }
    s.phase = 'charge'; s.wall = f.perks && f.perks.has('k_wall');
    game.sfx('dash');
  },
  update(f, foe, game, s) {
    const d = f.dir;
    if (s.phase === 'throw') {
      if (!s.thrown && s.t > 0.1) {
        s.thrown = true; f.shieldOut = true;
        game.perks?.c.spawn(f, { k: 'proj', look: 'boomer', x: f.pos.x + d.x * 0.6, y: f.pos.y + 1.2 * f.scale, z: f.pos.z + d.z * 0.6, dx: d.x, dz: d.z, sp: 20, range: 14, r: 0.85, ret: true, mv: 'bash' });
        game.sfx('dash');
      }
      return s.t > 0.32;
    }
    if (s.phase === 'charge') {
      f.vel.x = d.x * 18; f.vel.z = d.z * 18;
      for (const t of s.wall ? (f.foesNear ? f.foesNear() : [foe]) : [foe]) {
        if (!t || (s.hitSet && s.hitSet.has(t))) continue;
        // Shield Wall (tree): pin them to the shield and drive on into a wall
        const res = f.strikeSphere(t, game, 'bash', 1.0, 1.15, 0.85, s.wall ? { kb: [20, 5], ln: 1 } : undefined);
        if (!res) continue;
        if (s.wall) { (s.hitSet || (s.hitSet = new Set())).add(t); continue; }
        s.phase = 'recover'; s.rt = s.t; f.vel.x *= 0.15; f.vel.z *= 0.15; break;
      }
      if (s.phase === 'charge' && s.t > (s.wall ? 0.5 : 0.32)) { s.phase = 'recover'; s.rt = s.t; }
      return false;
    }
    f.friction(1 / 60, 10);
    return s.t - s.rt > 0.28;
  },
  pose(f, s) { return { p: s.phase === 'throw' ? (s.t < 0.1 ? KP.bash : TP.throwS) : KP.bash, rate: 30 }; },
  aiWhen: (f, foe, d) => (d > 2 && d < 8) || ((foe.state === 'guard' || foe.state === 'blockstun') && d < 3),
};

const whirl = {
  id: 'whirl', name: 'Whirlwind', label: 'Spin', cd: 7,
  start(f, foe, game, s) { f.armor = true; s.next = 0.1; s.hits = 0; s.trail = true; game.sfx('swing', 1); },
  update(f, foe, game, s) {
    const sp = 4;
    const holy = f.perks && f.perks.has('k_holy');
    const end = holy ? 1.3 : 0.86;
    f.vel.x = f.move.x * sp; f.vel.z = f.move.z * sp;
    if (s.t >= s.next && foe) {
      const last = s.t >= end;
      s.next += 0.18;
      // Holy Whirlwind (tree): hit everyone around, and drag the rest in
      const list = holy ? (f.foesNear ? f.foesNear() : [foe]) : [foe];
      let any = false;
      for (const t of list) {
        if (!t) continue;
        const r = rel(f, t);
        if (r.dy < -0.8 || r.dy > 1.8) continue;
        if (r.d < (holy ? 2.5 : last ? 2.2 : 2.1)) { f.hitDirect(t, game, last ? 'whirlEnd' : 'whirl'); any = true; }
        else if (holy && r.d < 5.5) f.hitDirect(t, game, 'whirlPull', false, { src: 'perk' });
      }
      if (holy) { game.perks?.c.fx.ring(f.pos.x, f.pos.y + 0.9, f.pos.z, 2.6, 0xf2b705); game.perks?.c.fx.puff(f.pos.x, f.pos.y + 0.3, f.pos.z, 1.4, 2, 0xfff4cf, 0.5); }
      if (!any) game.sfx('swing', 0.7);
      if (last) s.next = 99;
    }
    return s.t > end + 0.14;
  },
  end(f) { f.armor = false; },
  pose(f, s) { return { p: KP.whirl, rate: 30, spin: s.t * 17 }; },
  aiWhen: (f, foe, d) => d < 2.3,
};

const judgment = {
  id: 'judgment', name: 'Judgment', label: 'Judge', ult: true,
  start(f, foe, game, s) {
    f.invuln = 3;
    let tx = f.pos.x + f.dir.x * 6, tz = f.pos.z + f.dir.z * 6;
    if (foe && !foe.ko) {
      const r = rel(f, foe);
      if (r.d < 14) { tx = foe.pos.x; tz = foe.pos.z; f.yaw = Math.atan2(r.dx, r.dz); }
    }
    const vy = 15, tAir = 0.85;
    f.vel.set((tx - f.pos.x) / tAir * 0.5, vy, (tz - f.pos.z) / tAir * 0.5);
    f.grounded = false; f.pos.y += 0.02;
    s.phase = 'leap';
    game.onUlt(f, this);
    game.sfx('jump2');
  },
  update(f, foe, game, s) {
    if (s.phase === 'leap' && f.vel.y < 0) { s.phase = 'hang'; s.ht = s.t; s.grav = 0; f.vel.set(0, 0, 0); }
    if (s.phase === 'hang') {
      f.vel.set(0, 0, 0);
      if (foe) f.yaw = Math.atan2(foe.pos.x - f.pos.x, foe.pos.z - f.pos.z);
      if (s.t - s.ht > 0.16) { s.phase = 'slam'; s.trail = true; }
    }
    if (s.phase === 'slam') {
      let hx = 0, hz = 0;
      if (foe && !foe.ko) {
        hx = clamp((foe.pos.x - f.pos.x) * 3, -10, 10);
        hz = clamp((foe.pos.z - f.pos.z) * 3, -10, 10);
      }
      f.vel.set(hx, -32, hz);
    }
    if (s.phase === 'recover') return s.t - s.rt > 0.45;
    return s.t > 2.5;
  },
  land(f, game, s) {
    if (s.phase === 'leap') return; // still rising off a ledge
    s.phase = 'recover'; s.rt = s.t; s.grav = 1; s.trail = false;
    f.vel.set(0, 0, 0);
    const R = 4.5 * (1 + f.mods.judgR);
    game.shock(f, f.pos.x, f.pos.y, f.pos.z, R, true);
    game.perks?.ev(f, 'judgLand', { x: f.pos.x, y: f.pos.y, z: f.pos.z, R });
    for (const foe of f.foesNear ? f.foesNear() : [f.foeRef]) {
      if (!foe) continue;
      const r = rel(f, foe);
      if (r.d < R && r.dy > -1 && r.dy < 2.5) f.hitDirect(foe, game, 'judgment');
    }
  },
  end(f) { f.invuln = 0; },
  pose(f, s) {
    if (s.phase === 'leap' || s.phase === 'hang') return { p: KP.leap, rate: 18 };
    if (s.phase === 'slam') return { p: KP.smash, rate: 26 };
    return { p: KP.smash, rate: 20 };
  },
  aiWhen: (f, foe, d) => d < 12,
};

// ---------------- skill tree abilities ----------------
const TP = {
  shoulder: pose({ bodyY: 0.82, pitch: 0.6, twist: -0.7, headX: -0.5, aLx: -0.6, aLz: -0.2, eL: -2.2, aRx: 0.3, aRz: 0.3, eR: -1.2,
    lLx: -1.1, kL: 1.2, lRx: 0.9, kR: 0.5 }),
  arch: pose({ bodyY: 0.9, pitch: -1.1, headX: -0.6, aLx: -2.9, aLz: 0.2, eL: -0.3, aRx: -2.9, aRz: 0.2, eR: -0.3,
    lLx: 0.3, kL: 0.9, lRx: 0.3, kR: 0.9 }),
  hookThrow: pose({ bodyY: 0.9, pitch: 0.05, twist: -0.3, aLx: -0.8, aLz: 0.4, eL: -1.5, aRx: -2.2, aRz: 0.1, eR: -0.05, ...LEGS }),
  hookZip: pose({ bodyY: 0.95, pitch: -0.2, headX: -0.2, aRx: -2.6, aRz: 0.1, eR: -0.05, aLx: 0.4, aLz: 0.5, eL: -0.6,
    lLx: -0.9, kL: 1.4, lRx: -0.2, kR: 0.9 }),
  lance: pose({ bodyY: 0.84, pitch: 0.45, headX: -0.35, twist: 0.5, aLx: -1.4, aLz: -0.2, eL: -1.5, aRx: -1.55, aRz: 0.05, eR: -0.02,
    lLx: -1.0, kL: 1.0, lRx: 0.8, kR: 0.4 }),
  throwS: pose({ bodyY: 0.86, pitch: 0.3, twist: 0.7, aLx: -1.55, aLz: 0.6, eL: -0.05, aRx: 0.4, aRz: 0.4, eR: -0.6,
    lLx: -0.8, kL: 0.8, lRx: 0.6, kR: 0.4 }),
  cry: pose({ bodyY: 0.9, pitch: -0.2, headX: -0.5, aLx: -2.6, aLz: 0.6, eL: -0.3, aRx: -2.8, aRz: 0.4, eR: -0.2,
    lLx: -0.5, lLz: 0.2, kL: 0.5, lRx: 0.4, lRz: 0.2, kR: 0.4 }),
};

// a rushing skill: run forward, hit the first thing in front, stop
function rush(f, foe, game, s, move, speed, maxT, reach, opt = {}) {
  const d = f.dir;
  if (s.phase === 'run') {
    if (opt.steer && Math.hypot(f.move.x, f.move.z) > 0.2) f.turnTo(Math.atan2(f.move.x, f.move.z), 5, 1 / 60);
    f.vel.x = d.x * speed; f.vel.z = d.z * speed;
    if (s.t > 0.04) {
      for (const t of f.foesNear ? f.foesNear() : [foe]) {
        if (!t || (s.hitSet && s.hitSet.has(t))) continue;
        const res = f.strikeSphere(t, game, move, reach, 1.2, 0.85, opt.ex);
        if (!res) continue;
        if (opt.pierce) { (s.hitSet || (s.hitSet = new Set())).add(t); continue; } // keep plowing through
        s.phase = 'recover'; s.rt = s.t; f.vel.x *= 0.12; f.vel.z *= 0.12; break;
      }
    }
    if (s.phase === 'run' && s.t > maxT) { s.phase = 'recover'; s.rt = s.t; }
    return false;
  }
  f.friction(1 / 60, 10);
  return s.t - s.rt > 0.3;
}

const charge = {
  id: 'charge', name: 'Shoulder Charge', label: 'Charge', cd: 6,
  start(f, foe, game, s) { f.face(foe, 10); s.phase = 'run'; f.armor = true; game.sfx('dash'); },
  update(f, foe, game, s) {
    const plow = f.perks && f.perks.has('b_unstop');
    return rush(f, foe, game, s, 'shoulder', 20, plow ? 0.62 : 0.45, 0.95, plow ? { pierce: true, ex: { kb: [21, 4], ln: 1 } } : {});
  },
  end(f) { f.armor = false; },
  pose(f, s) { return { p: s.phase === 'run' ? TP.shoulder : PP.toss, rate: 30 }; },
  aiWhen: (f, foe, d) => d > 2.5 && d < 9,
};

const suplex = {
  id: 'suplex', name: 'Suplex', label: 'Suplex', cd: 8,
  start(f, foe, game, s) { f.face(foe, 3); s.phase = 'reach'; },
  update(f, foe, game, s) {
    const d = f.dir;
    if (s.phase === 'reach') {
      if (reachGrab(f, foe, game, s)) s.phase = 'lift';
    } else if (s.phase === 'lift') {
      f.vel.set(0, 0, 0);
      if (escaped(foe, s)) { s.phase = 'miss'; s.ht = s.t; return false; }
      if (foe && (foe.state === 'grabbed' || foe.puppetMode)) foe.holdAt(f.pos.x + d.x * 0.15, f.pos.y + 2.25, f.pos.z + d.z * 0.15, f.yaw);
      if (s.t - s.ht > 0.32) {
        s.phase = 'slam'; s.ht = s.t;
        if (foe) {
          foe.holdAt(f.pos.x - d.x * 0.9, f.pos.y + 1.2, f.pos.z - d.z * 0.9, f.yaw);
          f.hitDirect(foe, game, 'suplexSlam', true);
        }
        game.shock(f, f.pos.x - d.x * 1.1, f.pos.y, f.pos.z - d.z * 1.1, 1.6);
      }
    } else if (s.phase === 'slam') {
      if (s.t - s.ht > 0.22 && regrab(f, foe, game, s)) { s.phase = 'lift'; s.ht = s.t; return false; }
      return s.t - s.ht > 0.4;
    } else if (s.phase === 'miss') return s.t - s.ht > 0.25;
    return false;
  },
  pose(f, s) {
    if (s.phase === 'lift') return { p: PP.lift, rate: 16 };
    if (s.phase === 'slam') return { p: TP.arch, rate: 26 };
    return { p: PP.reach, rate: 28 };
  },
  aiWhen: (f, foe, d) => d < 1.8 && (foe.state === 'guard' || foe.state === 'blockstun' || Math.random() < 0.3),
};

const smoke = {
  id: 'smoke', name: 'Smoke Bomb', label: 'Smoke', cd: 9,
  start(f, foe, game, s) {
    f.hidden = 1.8; f.iframes = 0.45;
    if (f.mods.ambush) f.ambushT = 2.2;
    const d = f.dir;
    f.vel.set(-d.x * 7, f.grounded ? 0 : Math.max(f.vel.y, 2), -d.z * 7);
    game.smoke(f);
    game.perks?.ev(f, 'smoke');
  },
  update(f, foe, game, s) { f.friction(1 / 60, 8); return s.t > 0.22; },
  pose() { return { p: NP.crouch, rate: 40 }; },
  aiWhen: (f, foe, d) => (d < 3 && (foe.state === 'attack' || foe.state === 'skill')) || (f.hp < f.maxHp * 0.35 && d < 6),
};

// Find something to hook onto: the top of a block (ahead of you, higher than you), else the arena wall ahead.
function findAnchor(f) {
  const w = f.world;
  if (!w) return null;
  let dx = f.move.x, dz = f.move.z, l = Math.hypot(dx, dz);
  if (l < 0.2) { const d = f.dir; dx = d.x; dz = d.z; l = 1; }
  dx /= l; dz /= l;
  const ox = f.pos.x, oy = f.pos.y + 1.2, oz = f.pos.z;
  let best = null, score = Infinity;
  for (const b of w.boxes) {
    if (b.maxY < f.pos.y + 0.4) continue;
    const ax = clamp(ox + dx * 4, b.minX + 0.35, b.maxX - 0.35), az = clamp(oz + dz * 4, b.minZ + 0.35, b.maxZ - 0.35);
    const vx = ax - ox, vz = az - oz, h = Math.hypot(vx, vz) || 0.001;
    const dist = Math.hypot(h, b.maxY - oy);
    if (dist > 17) continue;
    const dot = (vx * dx + vz * dz) / h;
    if (dot < 0.35 && h > 1.5) continue;
    const sc = dist * (2 - dot);
    if (sc < score) { score = sc; best = { x: ax, y: b.maxY, z: az, top: true }; }
  }
  if (!best) {
    const lim = w.half - 0.6;
    let t = Infinity;
    if (dx > 0.01) t = Math.min(t, (lim - ox) / dx);
    if (dx < -0.01) t = Math.min(t, (-lim - ox) / dx);
    if (dz > 0.01) t = Math.min(t, (lim - oz) / dz);
    if (dz < -0.01) t = Math.min(t, (-lim - oz) / dz);
    if (t > 1.5 && t < 16) best = { x: ox + dx * t, y: Math.min(5.2, f.pos.y + 3.5), z: oz + dz * t, top: false };
  }
  return best;
}

const grapple = {
  id: 'grapple', name: 'Grappling Hook', label: 'Hook', cd: 5,
  start(f, foe, game, s) {
    s.grav = 0.3;
    f.vel.x *= 0.3; f.vel.z *= 0.3;
    // an enemy within reach and roughly in front (or close by): yank them over
    let target = null, best = Infinity;
    for (const t of f.foesNear ? f.foesNear() : [foe]) {
      if (!t || !t.hittable()) continue;
      const r = rel(f, t);
      const fd = f.dir, dot = (r.dx * fd.x + r.dz * fd.z) / r.d;
      const dist = Math.hypot(r.d, r.dy);
      if (dist < 13 && r.d > 2 && (dot > 0.3 || r.d < 8) && dist < best) { best = dist; target = t; }
    }
    if (target) {
      s.phase = 'pull'; s.target = target;
      f.yaw = Math.atan2(target.pos.x - f.pos.x, target.pos.z - f.pos.z);
      f.ropeTo = target.chest(new THREE.Vector3());
      game.sfx('kunai');
      return;
    }
    const a = findAnchor(f);
    if (!a) {
      s.phase = 'miss';
      const i = f.abil.indexOf(this);
      if (i >= 0 && i < 2) f.cd[i] = Math.min(f.cd[i], 0.8); // nothing to hook: don't waste the cooldown
      return;
    }
    s.phase = 'shoot'; s.a = a;
    s.sx = f.pos.x; s.sy = f.pos.y; s.sz = f.pos.z;
    s.ty = a.top ? a.y + 0.15 : a.y;
    s.dur = clamp(Math.hypot(a.x - s.sx, s.ty - s.sy, a.z - s.sz) / 26, 0.18, 0.7);
    f.yaw = Math.atan2(a.x - f.pos.x, a.z - f.pos.z);
    f.ropeTo = new THREE.Vector3(a.x, a.y, a.z);
    game.sfx('kunai');
  },
  update(f, foe, game, s) {
    if (s.phase === 'miss') { f.ropeTo = null; return s.t > 0.15; }
    if (s.phase === 'pull') {
      const t = s.target;
      const slam = f.perks && f.perks.has('n_hook');
      if (t && f.ropeTo) t.chest(f.ropeTo);
      if (!s.hit && s.t > 0.1) { s.hit = true; if (t) f.hitDirect(t, game, 'hookPull'); }
      // Grapple Slam (tree): they arrive and get kicked sky-high
      if (slam && s.hit && !s.kicked && s.t > 0.3 && t) {
        s.kicked = true; f.ropeTo = null;
        f.face(t, 6);
        f.hitDirect(t, game, 'grapKick');
        game.callout?.('Grapple slam!', f);
      }
      if (s.t > (slam ? 0.55 : 0.32)) { f.ropeTo = null; return true; }
      return false;
    }
    if (s.phase === 'shoot') {
      if (s.t > 0.08) { s.phase = 'zip'; s.zt = s.t; s.noPhys = true; s.ghost = true; f.grounded = false; game.sfx('chase'); }
      return false;
    }
    // zip along an arc straight to the anchor (no collisions on the way)
    const k = clamp((s.t - s.zt) / s.dur, 0, 1), e = k * k * (3 - 2 * k);
    const a = s.a;
    f.pos.set(s.sx + (a.x - s.sx) * e, s.sy + (s.ty - s.sy) * e + Math.sin(Math.PI * k) * 0.9, s.sz + (a.z - s.sz) * e);
    f.vel.set((a.x - s.sx) / s.dur, 0, (a.z - s.sz) / s.dur);
    if (k >= 1) {
      f.ropeTo = null;
      s.noPhys = false; s.ghost = false;
      if (a.top) {
        f.pos.set(a.x, a.y, a.z); f.vel.set(0, 0, 0);
        f.grounded = true; f.resetAir();
        game.perks?.ev(f, 'grappleLand');
      } else {
        f.vel.set(0, 5, 0); // hanging at the wall: run up it or wall jump next
        f.wallT = 0.2;
      }
      return true;
    }
    return false;
  },
  end(f) { f.ropeTo = null; },
  pose(f, s) {
    if (s.kicked) return { p: SP.kF, rate: 40 };
    return { p: s.phase === 'zip' ? TP.hookZip : TP.hookThrow, rate: 32 };
  },
  aiWhen: (f, foe, d) => d > 4 && d < 12,
};

const lance = {
  id: 'lance', name: 'Lance Charge', label: 'Lance', cd: 8,
  start(f, foe, game, s) {
    f.face(foe, 14); s.phase = 'run'; f.armor = true; s.trail = true; game.sfx('dash');
    // Cavalry (tree): two charges before the cooldown
    if (f.perks && f.perks.has('k_cavalry')) {
      const i = f.abil.indexOf(this);
      if (i >= 0 && i < 2) {
        if (!f.lance2) { f.lance2 = true; f.cd[i] = f.cdMax[i] = 0.6; } else f.lance2 = false;
      }
    }
  },
  update(f, foe, game, s) {
    const P = f.perks || new Set();
    return rush(f, foe, game, s, 'lance', 21, P.has('k_pierce') ? 0.84 : 0.6, 1.4, { pierce: P.has('k_pierce'), steer: P.has('k_cavalry') });
  },
  end(f) { f.armor = false; },
  pose(f, s) { return { p: s.phase === 'run' ? TP.lance : KP.bash, rate: 30 }; },
  aiWhen: (f, foe, d) => d > 3 && d < 12,
};

const cry = {
  id: 'cry', name: 'War Cry', label: 'Cry', cd: 12,
  start(f, foe, game, s) { f.buffT = 5; f.vel.x *= 0.2; f.vel.z *= 0.2; game.cry(f); game.perks?.ev(f, 'cry'); },
  update(f, foe, game, s) { return s.t > 0.45; },
  pose() { return { p: TP.cry, rate: 26 }; },
  aiWhen: (f, foe, d) => d < 7 && f.buffT <= 0,
};

// Piledriver (tree): the air slam grabs them, flips them over and dives into the floor
const pile = {
  id: 'pile', name: 'Piledriver', label: 'Pile', cd: 0,
  start(f, foe, game, s) {
    s.phase = 'catch'; s.grav = 0;
    if (!foe || !game.grab(f, foe)) { s.phase = 'done'; s.grav = 1; return; }
    s.broken = false;
    f.vel.set(0, 5, 0); f.grounded = false; f.pos.y += 0.02;
    game.sfx('grab');
  },
  update(f, foe, game, s) {
    if (s.phase === 'done') return s.t > 0.15;
    if (s.phase === 'recover') return s.t - s.rt > 0.35;
    if (escaped(foe, s)) { s.phase = 'done'; s.grav = 1; return false; }
    const d = f.dir;
    if (s.phase === 'catch') {
      f.vel.set(0, s.t < 0.12 ? 5 : 0, 0);
      if (foe) foe.holdAt(f.pos.x + d.x * 0.25, f.pos.y + 2.2, f.pos.z + d.z * 0.25, f.yaw);
      if (s.t > 0.2) s.phase = 'dive';
    } else if (s.phase === 'dive') {
      f.vel.set(0, -30, 0);
      if (foe) foe.holdAt(f.pos.x + d.x * 0.25, f.pos.y + 0.6, f.pos.z + d.z * 0.25, f.yaw);
      if (f.grounded) this.land(f, game, s);
      if (s.t > 1.6) return true;
    }
    return false;
  },
  land(f, game, s) {
    if (s.phase !== 'dive') return;
    s.phase = 'recover'; s.rt = s.t; s.grav = 1;
    f.vel.set(0, 0, 0);
    const foe = s.foe;
    if (foe) {
      foe.holdAt(f.pos.x, f.pos.y + 0.3, f.pos.z, f.yaw);
      f.hitDirect(foe, game, 'piledriver', true);
    }
    game.shock(f, f.pos.x, f.pos.y, f.pos.z, 2.6, true);
    game.callout?.('Piledriver!', f);
  },
  pose(f, s) {
    if (s.phase === 'catch') return { p: PP.lift, rate: 22 };
    if (s.phase === 'dive') return { p: PP.dive, rate: 26 };
    return { p: PP.slam, rate: 26 };
  },
  aiWhen: () => false,
};

export const ABILITIES = { pound, grab, rage, kunai, step, cuts, strikes, bash, whirl, judgment, charge, suplex, smoke, grapple, lance, cry, pile };

// ---------------- projectiles (kunai) ----------------
// The thrower's game owns its projectiles and decides hits; the other screen only shows them.
export class Projectiles {
  constructor(scene, world) {
    this.world = world;
    const g = new THREE.ConeGeometry(0.055, 0.42, 6);
    g.rotateX(Math.PI / 2); // point along +Z
    const mat = new THREE.MeshBasicMaterial({ color: 0x15171f });
    this.list = Array.from({ length: 24 }, () => {
      const m = new THREE.Mesh(g, mat);
      m.visible = false; scene.add(m);
      return { m, v: new THREE.Vector3(), life: 0, owner: null, target: null, live: false };
    });
    this.i = 0;
    this.tmp = new THREE.Vector3();
  }

  spawn(owner, target, x, y, z, vx, vy, vz, live, ex) {
    const p = this.list[this.i];
    this.i = (this.i + 1) % this.list.length;
    p.m.position.set(x, y, z);
    p.v.set(vx, vy, vz);
    p.life = 1.2; p.owner = owner; p.target = target; p.live = live; p.dodged = false; p.ex = ex || null;
    p.m.visible = true;
    p.m.lookAt(this.tmp.set(x + vx, y + vy, z + vz));
  }

  update(dt, game) {
    if (dt <= 0) return;
    const w = this.world, m = MOVES.kunai;
    for (const p of this.list) {
      if (p.life <= 0) continue;
      p.life -= dt;
      const pos = p.m.position;
      pos.addScaledVector(p.v, dt);
      const lim = w.half - 0.1;
      let stop = p.life <= 0 || pos.y < 0.05 || Math.abs(pos.x) > lim || Math.abs(pos.z) > lim;
      if (!stop) for (const b of w.boxes) if (pos.x > b.minX && pos.x < b.maxX && pos.z > b.minZ && pos.z < b.maxZ && pos.y < b.maxY) { stop = true; break; }
      if (!stop && p.live) {
        // hits the first opponent of the thrower it touches (several in waves)
        const list = p.owner && p.owner.foesNear ? p.owner.foesNear() : [p.target];
        for (const t of list) {
          if (!t || !t.hittable() || t.hurtDist(pos.x, pos.y, pos.z) >= m.r + 0.42 * t.scale) continue;
          if (t.iframes > 0) { if (!p.dodged) { p.dodged = true; game.onDodge?.(t, p.owner); } continue; }
          if (game.walls?.(t, pos)) { stop = true; break; } // a Fortress dome stops it
          game.onHit(p.owner, t, m, pos.x, pos.y, pos.z, p.ex); stop = true; break;
        }
      }
      if (stop) { p.life = 0; p.m.visible = false; }
    }
  }

  clear() { for (const p of this.list) { p.life = 0; p.m.visible = false; } }
}
