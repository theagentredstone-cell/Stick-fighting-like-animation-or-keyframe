// Shared math helpers and the pose system every fighter, move and ability uses.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const wrap = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
export const damp = (k, dt) => 1 - Math.exp(-k * dt);
export const ease = (t) => t * t * (3 - 2 * t);

// ---------- poses ----------
// Every pose is a list of joint angles. Arms and legs use "outward" for sideways (mirrored per side).
export const K = ['bodyY', 'pitch', 'roll', 'spin', 'torsoX', 'twist', 'headX',
  'aLx', 'aLz', 'eL', 'aRx', 'aRz', 'eR', 'lLx', 'lLz', 'kL', 'lRx', 'lRz', 'kR'];
export const I = Object.fromEntries(K.map((k, i) => [k, i]));
export const BASE = { bodyY: 0.95, pitch: 0, roll: 0, spin: 0, torsoX: 0, twist: 0, headX: 0,
  aLx: 0, aLz: 0.15, eL: -0.3, aRx: 0, aRz: 0.15, eR: -0.3,
  lLx: 0, lLz: 0.06, kL: 0.05, lRx: 0, lRz: 0.06, kR: 0.05 };
export const pose = (o) => Float32Array.from(K, (k) => (k in o ? o[k] : BASE[k]));
export const mirror = (p) => {
  const m = p.slice();
  const sw = (a, b) => { m[I[a]] = p[I[b]]; m[I[b]] = p[I[a]]; };
  sw('aLx', 'aRx'); sw('aLz', 'aRz'); sw('eL', 'eR'); sw('lLx', 'lRx'); sw('lLz', 'lRz'); sw('kL', 'kR');
  m[I.twist] = -p[I.twist]; m[I.roll] = -p[I.roll]; m[I.spin] = -p[I.spin];
  return m;
};

export const P = {
  guard: pose({ bodyY: 0.9, pitch: 0.08, twist: -0.35, torsoX: 0.06, headX: -0.06,
    aLx: -1.0, aLz: 0.3, eL: -1.9, aRx: -0.6, aRz: 0.35, eR: -2.2,
    lLx: -0.35, lLz: 0.1, kL: 0.35, lRx: 0.3, lRz: 0.12, kR: 0.35 }),
  rise: pose({ bodyY: 0.98, pitch: 0.05, aLx: -2.3, aLz: 0.5, eL: -0.5, aRx: -1.7, aRz: 0.6, eR: -0.8,
    lLx: -1.1, kL: 1.6, lRx: -0.2, kR: 0.9 }),
  fall: pose({ bodyY: 0.95, pitch: 0.1, aLx: -0.4, aLz: 1.2, eL: -0.6, aRx: -0.2, aRz: 1.1, eR: -0.5,
    lLx: -0.5, kL: 0.6, lRx: 0.3, kR: 0.8 }),
  tuck: pose({ bodyY: 1.05, torsoX: 0.3, aLx: -1.3, aLz: 0.3, eL: -1.4, aRx: -1.3, aRz: 0.3, eR: -1.4,
    lLx: -1.9, kL: 2.3, lRx: -1.8, kR: 2.3 }),
  wall: pose({ bodyY: 0.95, pitch: -0.15, aLx: -2.0, aLz: 0.9, eL: -0.6, aRx: -0.6, aRz: 1.0, eR: -0.9,
    lLx: -0.9, kL: 1.3, lRx: 0.1, kR: 0.4, headX: -0.2 }),
  dash: pose({ bodyY: 0.85, pitch: 0.6, headX: -0.45, aLx: 1.2, aLz: 0.35, eL: -0.2, aRx: 1.1, aRz: 0.35, eR: -0.2,
    lLx: -1.0, kL: 1.1, lRx: 0.9, kR: 0.5 }),
  land: pose({ bodyY: 0.62, pitch: 0.3, aLx: -0.5, aLz: 0.5, eL: -1.2, aRx: -0.4, aRz: 0.5, eR: -1.2,
    lLx: -0.9, lLz: 0.2, kL: 1.6, lRx: -0.5, lRz: 0.2, kR: 1.4 }),
  hit: pose({ bodyY: 0.9, pitch: -0.35, torsoX: -0.25, headX: -0.5, aLx: 0.5, aLz: 0.8, eL: -0.6,
    aRx: 0.3, aRz: 0.9, eR: -0.4, lLx: -0.3, kL: 0.4, lRx: 0.35, kR: 0.3 }),
  launched: pose({ bodyY: 0.95, headX: -0.5, aLx: -2.6, aLz: 1.0, eL: -0.3, aRx: -2.2, aRz: 1.2, eR: -0.6,
    lLx: -0.6, lLz: 0.4, kL: 0.8, lRx: 0.3, lRz: 0.4, kR: 1.0 }),
  block: pose({ bodyY: 0.84, pitch: 0.14, twist: -0.2, torsoX: 0.1, headX: 0.08,
    aLx: -1.5, aLz: -0.35, eL: -2.1, aRx: -1.35, aRz: -0.25, eR: -2.2,
    lLx: -0.45, lLz: 0.14, kL: 0.6, lRx: 0.35, lRz: 0.16, kR: 0.55 }),
  mantle: pose({ bodyY: 0.72, pitch: 0.55, headX: -0.4, aLx: -0.9, aLz: 0.3, eL: -0.3, aRx: -0.9, aRz: 0.3, eR: -0.3,
    lLx: -1.4, kL: 2.0, lRx: -0.4, kR: 1.5 }),
  stagger: pose({ bodyY: 0.88, pitch: -0.55, torsoX: -0.3, headX: -0.6, aLx: 0.9, aLz: 1.1, eL: -0.4,
    aRx: 0.6, aRz: 1.2, eR: -0.3, lLx: -0.5, kL: 0.5, lRx: 0.4, kR: 0.4 }),
  // class stances
  blade: pose({ bodyY: 0.88, pitch: 0.1, twist: -0.3, torsoX: 0.06, headX: -0.06,
    aLx: -0.9, aLz: 0.35, eL: -1.9, aRx: -1.0, aRz: 0.35, eR: -0.9,
    lLx: -0.45, lLz: 0.14, kL: 0.45, lRx: 0.35, lRz: 0.14, kR: 0.4 }),
  // karate: front hand out like a blade, rear hand at the chest, low stance
  karate: pose({ bodyY: 0.84, pitch: 0.1, twist: -0.45, torsoX: 0.06, headX: -0.06,
    aLx: -1.25, aLz: 0.3, eL: -0.9, aRx: -0.7, aRz: 0.3, eR: -2.1,
    lLx: -0.55, lLz: 0.14, kL: 0.6, lRx: 0.45, lRz: 0.14, kR: 0.5 }),
  knight: pose({ bodyY: 0.88, pitch: 0.1, twist: -0.25, torsoX: 0.06, headX: -0.04,
    aLx: -1.2, aLz: -0.1, eL: -1.6, aRx: -0.7, aRz: 0.45, eR: -1.0,
    lLx: -0.4, lLz: 0.14, kL: 0.4, lRx: 0.35, lRz: 0.14, kR: 0.35 }),
  // held overhead by a grab
  held: pose({ bodyY: 0.95, pitch: -1.45, headX: -0.4, aLx: -2.4, aLz: 0.9, eL: -0.4, aRx: -2.6, aRz: 0.8, eR: -0.6,
    lLx: -0.4, lLz: 0.3, kL: 0.9, lRx: 0.2, lRz: 0.3, kR: 1.1 }),
  down: pose({ bodyY: 0.22, pitch: -1.5, headX: 0.3, aLx: -2.7, aLz: 0.5, eL: -0.2, aRx: -2.9, aRz: 0.7, eR: -0.4,
    lLx: -0.1, lLz: 0.2, kL: 0.2, lRx: 0.05, lRz: 0.15, kR: 0.5 }),
};
