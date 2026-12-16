// How skill-tree nodes show on a fighter: small, cheap accessories hung on the rig's joints
// (flaming fists, iron plates, a cape, a halo...), plus status effects (burning, stunned, marked)
// and a few "mods" that recolor or resize existing gear.
//
// Part spec: { at, g: [shape, ...args], c: color key or hex, p: [x,y,z], r: [x,y,z], s: [x,y,z], a: anim, ink }
//   at: handL handR elbL elbR armL armR torso neck legL legR kneeL kneeR root shield
//   a:  flicker | spin | pulse | bob | wave | ready (only while a once-per-round perk is unused)
import * as THREE from 'three';

const PI = Math.PI;
export const LC = {
  fire: 0xff7a1a, fire2: 0xffd23a, ember: 0xff4a12, steel: 0xdfe3ea, dark: 0x2a2d36, gold: 0xf2b705,
  rock: 0x7a6a58, leather: 0x6b4a2f, red: 0xd8312a, teal: 0x4fd6c8, violet: 0x7b4dff, shadow: 0x3b2a6e,
  smoke: 0x4a4d56, bolt: 0xfff36a, holy: 0xfff4cf, ink: 0x15171f, blue: 0x4f9dff, yellow: 0xf2c94c, white: 0xf6f2e8,
};
const GLOW = new Set(['fire', 'fire2', 'ember', 'teal', 'violet', 'bolt', 'holy', 'blue']);

const GEO = {};
const geoOf = (g) => {
  const k = g.join('_');
  if (GEO[k]) return GEO[k];
  const [t, a = 0.1, b = 0.1, c = 0.1] = g;
  const m = t === 'sphere' ? new THREE.SphereGeometry(a, 10, 8)
    : t === 'ico' ? new THREE.IcosahedronGeometry(a, 0)
    : t === 'cone' ? new THREE.ConeGeometry(a, b, 7)
    : t === 'box' ? new THREE.BoxGeometry(a, b, c)
    : t === 'torus' ? new THREE.TorusGeometry(a, b, 6, 18)
    : t === 'capsule' ? new THREE.CapsuleGeometry(a, b, 3, 8)
    : t === 'cyl' ? new THREE.CylinderGeometry(a, b, c, 14, 1, true)
    : t === 'plane' ? new THREE.PlaneGeometry(a, b)
    : new THREE.SphereGeometry(a, 8, 6);
  return (GEO[k] = m);
};
const MAT = {};
const matOf = (c, op = 1) => {
  const key = `${c}_${op}`;
  if (MAT[key]) return MAT[key];
  const hex = typeof c === 'number' ? c : LC[c] ?? 0xffffff;
  const glow = typeof c === 'string' && GLOW.has(c);
  const m = glow || op < 1
    ? new THREE.MeshBasicMaterial({ color: hex, transparent: op < 1, opacity: op, depthWrite: op >= 1, side: THREE.DoubleSide })
    : new THREE.MeshToonMaterial({ color: hex, side: THREE.DoubleSide });
  return (MAT[key] = m);
};
const INK = new THREE.MeshBasicMaterial({ color: 0x15171f, side: THREE.BackSide });
const UPV = new THREE.Vector3(0, 1, 0);

const both = (at, part) => [{ ...part, at: `${at}L` }, { ...part, at: `${at}R`, p: part.p ? [-part.p[0], part.p[1], part.p[2]] : undefined }];

// ---------- every node's look ----------
export const LOOKS = {
  // Brawler: Inferno
  b_burn: [...both('hand', { g: ['sphere', 0.14], c: 'fire', a: 'flicker' }), ...both('hand', { g: ['cone', 0.09, 0.32], c: 'fire2', p: [0, -0.14, 0], r: [PI, 0, 0], a: 'flicker' })],
  b_ring: both('knee', { g: ['torus', 0.1, 0.03], c: 'ember', p: [0, -0.38, 0], r: [PI / 2, 0, 0], a: 'pulse' }),
  b_pillar: [0, 1, 2].map((i) => ({ at: 'neck', g: ['cone', 0.07, 0.34], c: i === 1 ? 'fire2' : 'fire', p: [0, 0.5 - Math.abs(i - 1) * 0.04, 0.06 - i * 0.1], r: [-0.3 + i * 0.3, 0, 0], a: 'flicker' })),
  b_heat: both('elb', { g: ['capsule', 0.035, 0.2], c: 'fire', p: [0, -0.17, 0.065], a: 'pulse' }),
  b_volcano: [{ at: 'torso', g: ['torus', 0.11, 0.035], c: 'ember', p: [0, 0.03, 0], r: [PI / 2, 0, 0], a: 'pulse' },
    { at: 'torso', g: ['sphere', 0.065], c: 'fire2', p: [0, 0.38, 0.09], a: 'pulse' }],
  b_phoenix: [{ at: 'torso', g: ['cone', 0.24, 0.85], c: 'fire', p: [0.26, 0.5, -0.17], r: [-0.5, 0, -0.75], s: [1, 1, 0.25], a: 'ready' },
    { at: 'torso', g: ['cone', 0.24, 0.85], c: 'fire', p: [-0.26, 0.5, -0.17], r: [-0.5, 0, 0.75], s: [1, 1, 0.25], a: 'ready' },
    { at: 'torso', g: ['cone', 0.14, 0.6], c: 'fire2', p: [0.2, 0.48, -0.15], r: [-0.5, 0, -0.75], s: [1, 1, 0.3], a: 'ready' },
    { at: 'torso', g: ['cone', 0.14, 0.6], c: 'fire2', p: [-0.2, 0.48, -0.15], r: [-0.5, 0, 0.75], s: [1, 1, 0.3], a: 'ready' }],
  // Brawler: Titan
  b_iron: [...both('arm', { g: ['box', 0.17, 0.3, 0.17], c: 'steel', p: [0, -0.18, 0], ink: true }), ...both('elb', { g: ['box', 0.15, 0.24, 0.15], c: 'steel', p: [0, -0.16, 0], ink: true })],
  b_quake: both('knee', { g: ['box', 0.19, 0.15, 0.3], c: 'dark', p: [0, -0.45, 0.05], ink: true }),
  b_unstop: [...both('arm', { g: ['box', 0.26, 0.1, 0.26], c: 'steel', p: [0, 0.03, 0], ink: true }), ...both('arm', { g: ['cone', 0.05, 0.18], c: 'steel', p: [0, 0.16, 0], ink: true })],
  b_counter: [-1, 0, 1].flatMap((i) => both('hand', { g: ['cone', 0.03, 0.12], c: 'steel', p: [i * 0.045, -0.06, 0.07], r: [PI / 2, 0, 0] })),
  b_giant: [{ at: 'neck', g: ['torus', 0.225, 0.045], c: 'red', p: [0, 0.2, 0], r: [PI / 2 - 0.12, 0, 0] }],
  b_earth: both('hand', { g: ['ico', 0.17], c: 'rock', ink: true }),
  // Brawler: Wrestler
  b_stretch: [0.07, 0.15, 0.23].flatMap((y) => both('arm', { g: ['torus', 0.085, 0.018], c: 'yellow', p: [0, -y, 0], r: [PI / 2, 0, 0] })),
  b_boom: [{ at: 'torso', g: ['box', 0.045, 0.62, 0.045], c: 'leather', p: [0, 0.26, 0.095], r: [0, 0, 0.7] },
    ...[-1, 0, 1].map((i) => ({ at: 'torso', g: ['sphere', 0.05], c: 'ink', p: [i * 0.11, 0.26 - i * 0.1, 0.12] }))],
  b_chain: both('elb', { g: ['sphere', 0.085], c: 'dark', p: [0, 0.02, -0.03], ink: true }),
  b_bowl: both('knee', { g: ['sphere', 0.1], c: 'red', p: [0, 0, 0.05], ink: true }),
  b_pile: both('elb', { g: ['torus', 0.075, 0.03], c: 'gold', p: [0, -0.3, 0], r: [PI / 2, 0, 0] }),
  b_swing: [{ at: 'torso', g: ['plane', 0.55, 0.95], c: 'red', p: [0, 0.1, -0.13], r: [0.18, 0, 0], a: 'wave' },
    { at: 'torso', g: ['box', 0.36, 0.05, 0.05], c: 'gold', p: [0, 0.52, -0.1] }],

  // Ninja: Shadow
  n_clone: [{ at: 'torso', g: ['sphere', 0.08], c: 'violet', p: [0.1, 0.32, -0.16], a: 'bob' }, { at: 'torso', g: ['sphere', 0.06], c: 'violet', p: [-0.12, 0.2, -0.18], a: 'bob' }],
  n_blind: [[0.13, 0.08], [-0.13, 0.08], [0, -0.12]].map(([x, z]) => ({ at: 'torso', g: ['sphere', 0.06], c: 'smoke', p: [x, 0.04, z] })),
  n_assassin: [{ at: 'neck', g: ['box', 0.32, 0.1, 0.08], c: 'dark', p: [0, 0.17, 0.18] }],
  n_vanish: [{ at: 'neck', g: ['cone', 0.27, 0.36], c: 'dark', p: [0, 0.43, -0.04] }],
  n_dance: [{ at: 'neck', g: ['sphere', 0.032], c: 'violet', p: [0.075, 0.27, 0.2] }, { at: 'neck', g: ['sphere', 0.032], c: 'violet', p: [-0.075, 0.27, 0.2] }],
  n_army: [{ at: 'root', g: ['sphere', 0.1], c: 'violet', p: [0.6, 1.3, 0], a: 'spin' }, { at: 'root', g: ['sphere', 0.1], c: 'violet', p: [-0.6, 1.3, 0], a: 'spin' }],
  // Ninja: Storm
  n_wind: [{ mod: 'tails', len: 2.8, color: 'teal' }],
  n_sky: both('knee', { g: ['torus', 0.1, 0.025], c: 'teal', p: [0, -0.38, 0], r: [PI / 2, 0, 0], a: 'spin' }),
  n_lightning: both('hand', { g: ['box', 0.03, 0.22, 0.03], c: 'bolt', p: [0.05, -0.08, 0.05], r: [0, 0, 0.6], a: 'flicker' }),
  n_cyclone: [{ at: 'torso', g: ['torus', 0.32, 0.02], c: 'teal', p: [0, 0.1, 0], r: [PI / 2, 0, 0], a: 'spin' }],
  n_hook: [{ at: 'torso', g: ['torus', 0.06, 0.02], c: 'steel', p: [0.15, -0.02, 0.06] }, { at: 'torso', g: ['cone', 0.03, 0.12], c: 'steel', p: [0.15, -0.1, 0.06], r: [PI, 0, 0] }],
  n_storm: [{ mod: 'band', color: 'bolt' }, { at: 'neck', g: ['box', 0.03, 0.2, 0.03], c: 'bolt', p: [0.22, 0.4, 0], r: [0, 0, 0.5], a: 'flicker' }, { at: 'neck', g: ['box', 0.03, 0.2, 0.03], c: 'bolt', p: [-0.22, 0.36, 0], r: [0, 0, -0.5], a: 'flicker' }],
  // Ninja: Strike
  n_bomb: [{ at: 'legR', g: ['box', 0.09, 0.2, 0.07], c: 'dark', p: [-0.06, -0.12, 0.05] }, { at: 'legR', g: ['cone', 0.025, 0.1], c: 'red', p: [-0.06, 0.02, 0.05] }],
  n_endless: [0.1, 0.18, 0.26].flatMap((y) => both('elb', { g: ['torus', 0.07, 0.022], c: 'red', p: [0, -y, 0], r: [PI / 2, 0, 0] })),
  n_pressure: both('hand', { g: ['sphere', 0.05], c: 'ember', p: [0, -0.07, 0.03], a: 'pulse' }),
  n_ricochet: [0, 1, 2, 3].map((i) => ({ at: 'torso', g: ['cone', 0.05, 0.2], c: 'steel', p: [0, 0.32, -0.12], r: [0, 0, i * PI / 2], s: [1, 1, 0.3] })),
  n_rain: [-0.09, -0.03, 0.03, 0.09].map((x) => ({ at: 'torso', g: ['cone', 0.025, 0.22], c: 'ink', p: [x, 0.58, -0.12] })),
  n_mark: [{ at: 'torso', g: ['torus', 0.07, 0.02], c: 'red', p: [0, 0.32, 0.09] }, { at: 'neck', g: ['sphere', 0.03], c: 'ember', p: [0.075, 0.27, 0.2] }, { at: 'neck', g: ['sphere', 0.03], c: 'ember', p: [-0.075, 0.27, 0.2] }],

  // Knight: Bulwark
  k_mirror: [{ mod: 'shield', color: 0xf4f8ff, rim: 'gold' }],
  k_boomer: [0, 1, 2, 3, 4, 5].map((i) => ({ at: 'shield', g: ['cone', 0.04, 0.12], c: 'steel', p: [Math.cos(i * PI / 3) * 0.33, 0, Math.sin(i * PI / 3) * 0.33], dir: [Math.cos(i * PI / 3), 0, Math.sin(i * PI / 3)] })),
  k_fortress: [{ at: 'shield', g: ['sphere', 0.075], c: 'blue', p: [0, 0.07, 0] }],
  k_retrib: [{ at: 'shield', g: ['torus', 0.2, 0.016], c: 'ember', p: [0, 0.03, 0], r: [PI / 2, 0, 0], a: 'pulse' }],
  k_unbreak: both('arm', { g: ['sphere', 0.15], c: 'steel', p: [0, 0.02, 0], s: [1, 0.7, 1], ink: true }),
  k_aegis: [{ at: 'neck', g: ['cone', 0.08, 0.36], c: 'gold', p: [0.24, 0.36, -0.04], r: [0, 0, -1.1], s: [1, 1, 0.35] }, { at: 'neck', g: ['cone', 0.08, 0.36], c: 'gold', p: [-0.24, 0.36, -0.04], r: [0, 0, 1.1], s: [1, 1, 0.35] }],
  // Knight: Crusader
  k_radiant: [{ mod: 'blade', color: 'holy' }],
  k_ring: [{ mod: 'crest', color: 'gold' }],
  k_smite: [{ at: 'neck', g: ['torus', 0.2, 0.025], c: 'gold', p: [0, 0.66, 0], r: [PI / 2, 0, 0], a: 'bob' }],
  k_holy: [{ at: 'torso', g: ['box', 0.24, 0.42, 0.02], c: 'gold', p: [0, 0.16, 0.1] }],
  k_rally: [{ at: 'torso', g: ['capsule', 0.015, 0.7], c: 'dark', p: [0.12, 0.6, -0.13] }, { at: 'torso', g: ['plane', 0.3, 0.22], c: 'red', p: [0.27, 0.85, -0.13], a: 'wave' }],
  k_avatar: [{ at: 'torso', g: ['cone', 0.3, 1.0], c: 'holy', p: [0.3, 0.55, -0.18], r: [-0.4, 0, -0.8], s: [1, 1, 0.2], a: 'pulse' }, { at: 'torso', g: ['cone', 0.3, 1.0], c: 'holy', p: [-0.3, 0.55, -0.18], r: [-0.4, 0, 0.8], s: [1, 1, 0.2], a: 'pulse' }],
  // Knight: Vanguard
  k_pierce: [{ mod: 'bladeLen', k: 1.35 }],
  k_moment: both('knee', { g: ['cone', 0.04, 0.14], c: 'gold', p: [0, -0.44, -0.13], r: [-PI / 2, 0, 0] }),
  k_cavalry: [{ at: 'neck', g: ['capsule', 0.05, 0.36], c: 'red', p: [0, 0.62, -0.1], r: [-0.35, 0, 0] }],
  k_wall: [{ mod: 'shield', scale: 1.45 }],
  k_breaker: both('hand', { g: ['box', 0.14, 0.14, 0.14], c: 'steel', ink: true }),
  k_champion: [{ at: 'neck', g: ['cyl', 0.17, 0.17, 0.12], c: 'gold', p: [0, 0.52, 0] },
    ...[0, 1, 2, 3, 4].map((i) => ({ at: 'neck', g: ['cone', 0.035, 0.1], c: 'gold', p: [Math.cos(i * 1.256) * 0.16, 0.62, Math.sin(i * 1.256) * 0.16] }))],
};

// ---------- the looks on one fighter ----------
export class Looks {
  constructor(f) {
    this.f = f; this.parts = []; this.key = '';
    // status effects shared by every fighter
    const g = (this.status = {});
    const add = (parent, mesh) => { parent.add(mesh); mesh.visible = false; return mesh; };
    g.flames = add(f.torso, new THREE.Group());
    for (let i = 0; i < 4; i++) {
      const c = new THREE.Mesh(geoOf(['cone', 0.1, 0.42]), matOf(i % 2 ? 'fire2' : 'fire'));
      c.position.set(Math.cos(i * 1.57) * 0.13, 0.2 + (i % 2) * 0.22, Math.sin(i * 1.57) * 0.13);
      g.flames.add(c);
    }
    g.stars = add(f.neck, new THREE.Group());
    g.stars.position.y = 0.62;
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(geoOf(['ico', 0.06]), matOf('yellow'));
      s.position.set(Math.cos(i * 1.57) * 0.28, 0, Math.sin(i * 1.57) * 0.28);
      g.stars.add(s);
    }
    g.mark = add(f.neck, new THREE.Mesh(geoOf(['ico', 0.12]), matOf('ember')));
    g.mark.position.y = 0.8;
    g.dome = add(f.root, new THREE.Mesh(geoOf(['sphere', 1.35]), matOf(0x9cc8ff, 0.22)));
    g.dome.position.y = 1.0;
    // Retribution: the sword hand glows red with stored damage
    g.stored = add(f.handR, new THREE.Mesh(geoOf(['sphere', 0.2]), matOf(0xff3b2f, 0.55)));
  }

  // nodes: the fighter's perk set
  set(perks) {
    const ids = perks ? [...perks].filter((id) => LOOKS[id]).sort() : [];
    const key = ids.join(',') + '|' + (this.f.cls ? this.f.cls.key : '');
    if (key === this.key) return;
    this.key = key;
    this.clear();
    const f = this.f;
    for (const id of ids) for (const spec of LOOKS[id]) {
      if (spec.mod) { this.mod(spec); continue; }
      const parent = spec.at === 'root' ? f.root : spec.at === 'shield' ? f.shieldMesh : f[spec.at];
      if (!parent) continue;
      const holder = new THREE.Group();
      const mesh = new THREE.Mesh(geoOf(spec.g), matOf(spec.c));
      if (spec.ink) {
        const o = new THREE.Mesh(geoOf(spec.g), INK);
        o.scale.setScalar(1.18);
        mesh.add(o);
      }
      if (spec.p) holder.position.set(...spec.p);
      if (spec.r) mesh.rotation.set(...spec.r);
      if (spec.dir) mesh.quaternion.setFromUnitVectors(UPV, new THREE.Vector3(...spec.dir).normalize());
      if (spec.s) mesh.scale.set(...spec.s);
      holder.add(mesh);
      holder.userData = { a: spec.a, s0: mesh.scale.clone(), seed: Math.random() * 10 };
      if (spec.at === 'root' && spec.a === 'spin') {
        // orbiting things spin as a ring around the fighter
        const ring = new THREE.Group(); ring.add(holder); ring.userData = { a: 'orbit' }; parent.add(ring);
        this.parts.push({ obj: ring, parent, mesh });
      } else { parent.add(holder); this.parts.push({ obj: holder, parent, mesh }); }
    }
  }

  // recolor or resize existing gear
  mod(spec) {
    const f = this.f;
    const col = (c) => (typeof c === 'number' ? c : LC[c]);
    if (spec.mod === 'tails') {
      for (const t of f.tails) {
        const m = t.userData.mesh, s0 = m.scale.clone(), y0 = m.position.y;
        this.mods.push(() => { m.scale.copy(s0); m.position.y = y0; });
        m.scale.set(1.3, spec.len, 1.3); m.position.y = -0.17 * spec.len;
        this.swap(m, matOf(spec.color));
      }
    } else if (spec.mod === 'band') {
      f.band.traverse((o) => { if (o.isMesh) this.swap(o, matOf(spec.color)); });
    } else if (spec.mod === 'shield' && f.shieldMesh) {
      if (spec.scale) { this.mods.push(() => f.shieldMesh.scale.setScalar(1)); f.shieldMesh.scale.setScalar(spec.scale); }
      if (spec.color) f.shieldMesh.traverse((o) => { if (o.isMesh && o.material !== INK && o.material.side !== THREE.BackSide) this.swap(o, matOf(spec.color === 0xf4f8ff ? 'white' : spec.color)); });
    } else if (spec.mod === 'blade' && f.bladeMesh) {
      this.swap(f.bladeMesh, matOf(spec.color));
    } else if (spec.mod === 'bladeLen' && f.bladeGroup) {
      this.mods.push(() => f.bladeGroup.scale.set(1, 1, 1));
      f.bladeGroup.scale.set(1, spec.k, 1);
    } else if (spec.mod === 'crest' && f.crestMesh) {
      this.swap(f.crestMesh, matOf(spec.color));
    }
  }

  swap(mesh, mat) {
    const prev = mesh.material;
    this.mods.push(() => { mesh.material = prev; });
    mesh.material = mat;
  }

  get mods() { return this._mods || (this._mods = []); }

  clear() {
    for (const p of this.parts) p.parent.remove(p.obj);
    this.parts = [];
    for (const undo of this.mods.splice(0).reverse()) undo();
  }

  // the gear was rebuilt (new class): drop references to old gear and build again
  reset() { this.parts = []; this._mods = []; this.key = ''; }

  update(dt) {
    const f = this.f, t = f.time;
    for (const p of this.parts) {
      const u = p.obj.userData, h = p.obj;
      if (u.a === 'orbit') { h.rotation.y += dt * 2.2; continue; }
      if (!u.a) continue;
      const m = p.mesh;
      if (u.a === 'flicker') { const k = 0.8 + 0.35 * Math.abs(Math.sin(t * 23 + u.seed * 7)); m.scale.set(u.s0.x * (0.9 + 0.2 * Math.sin(t * 31 + u.seed)), u.s0.y * k, u.s0.z * (0.9 + 0.2 * Math.cos(t * 27 + u.seed))); }
      else if (u.a === 'pulse') m.scale.copy(u.s0).multiplyScalar(0.85 + 0.25 * (0.5 + 0.5 * Math.sin(t * 6 + u.seed)));
      else if (u.a === 'spin') h.rotation.y += dt * 6;
      else if (u.a === 'bob') h.position.y += Math.sin(t * 3 + u.seed) * 0.0015;
      else if (u.a === 'wave') m.rotation.x = 0.18 + 0.15 * Math.sin(t * 5 + u.seed) + Math.min(0.9, Math.hypot(f.vel.x, f.vel.z) * 0.07);
      else if (u.a === 'ready') { h.visible = !f.phoenixUsed; if (h.visible) m.scale.set(u.s0.x, u.s0.y * (0.85 + 0.3 * Math.abs(Math.sin(t * 9 + u.seed))), u.s0.z); }
    }
    // status effects
    const s = this.status;
    s.flames.visible = f.burnT > 0;
    if (s.flames.visible) s.flames.children.forEach((c, i) => c.scale.set(1, 0.7 + 0.6 * Math.abs(Math.sin(t * 20 + i * 2)), 1));
    s.stars.visible = f.stunT > 0;
    if (s.stars.visible) s.stars.rotation.y += dt * 7;
    s.mark.visible = f.markT > 0;
    if (s.mark.visible) { s.mark.rotation.y += dt * 3; s.mark.position.y = 0.8 + Math.sin(t * 4) * 0.04; }
    s.dome.visible = !!f.domeOn;
    s.stored.visible = (f.stored || 0) > 0.5;
    if (s.stored.visible) s.stored.scale.setScalar(0.6 + Math.min(1.6, f.stored / 15) * (0.9 + 0.1 * Math.sin(t * 14)));
    if (s.dome.visible) s.dome.scale.setScalar(1 + 0.03 * Math.sin(t * 8));
  }
}
