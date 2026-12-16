import * as THREE from 'three';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const damp = (k, dt) => 1 - Math.exp(-k * dt);
const ease = (t) => t * t * (3 - 2 * t);

// ---------- tuning ----------
export const T = {
  maxSpeed: 8.5, accelGround: 70, accelAir: 42,
  jump: 12.5, doubleJump: 11.5, wallJumpUp: 12.5, wallJumpOut: 8,
  wallClimb: 9.5, wallSlide: 3.2,
  gravity: 34, fallMult: 1.3, maxFall: 30,
  dashSpeed: 24, dashTime: 0.16, dashCooldown: 0.42, dodgeTime: 0.15,
  guardSpeed: 3.2, parryWindow: 0.16,
  chaseSpeed: 34, chaseWindow: 0.75,
};

// ---------- poses ----------
// Every pose is a list of joint angles. Arms and legs use "outward" for sideways (mirrored per side).
const K = ['bodyY', 'pitch', 'roll', 'spin', 'torsoX', 'twist', 'headX',
  'aLx', 'aLz', 'eL', 'aRx', 'aRz', 'eR', 'lLx', 'lLz', 'kL', 'lRx', 'lRz', 'kR'];
const I = Object.fromEntries(K.map((k, i) => [k, i]));
const BASE = { bodyY: 0.95, pitch: 0, roll: 0, spin: 0, torsoX: 0, twist: 0, headX: 0,
  aLx: 0, aLz: 0.15, eL: -0.3, aRx: 0, aRz: 0.15, eR: -0.3,
  lLx: 0, lLz: 0.06, kL: 0.05, lRx: 0, lRz: 0.06, kR: 0.05 };
const pose = (o) => Float32Array.from(K, (k) => (k in o ? o[k] : BASE[k]));
const mirror = (p) => {
  const m = p.slice();
  const sw = (a, b) => { m[I[a]] = p[I[b]]; m[I[b]] = p[I[a]]; };
  sw('aLx', 'aRx'); sw('aLz', 'aRz'); sw('eL', 'eR'); sw('lLx', 'lRx'); sw('lLz', 'lRz'); sw('kL', 'kR');
  m[I.twist] = -p[I.twist]; m[I.roll] = -p[I.roll]; m[I.spin] = -p[I.spin];
  return m;
};

const P = {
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
  down: pose({ bodyY: 0.22, pitch: -1.5, headX: 0.3, aLx: -2.7, aLz: 0.5, eL: -0.2, aRx: -2.9, aRz: 0.7, eR: -0.4,
    lLx: -0.1, lLz: 0.2, kL: 0.2, lRx: 0.05, lRz: 0.15, kR: 0.5 }),
};

// ---------- moves ----------
// t: [startup, active, recovery] seconds. kb: [push away, push up]. reach/h/r: hit sphere.
export const MOVES = {
  jab: { t: [0.05, 0.07, 0.17], dmg: 4, reach: 1.05, h: 1.4, r: 0.6, kb: [2.5, 0], stun: 0.32, lunge: 7, next: 'cross', shake: 0.2,
    wind: pose({ bodyY: 0.9, pitch: 0.08, twist: -0.25, aLx: -0.9, aLz: 0.3, eL: -2.3, aRx: -0.6, aRz: 0.35, eR: -2.2,
      lLx: -0.35, lLz: 0.1, kL: 0.35, lRx: 0.3, lRz: 0.12, kR: 0.35 }),
    strike: pose({ bodyY: 0.88, pitch: 0.15, twist: -0.7, headX: -0.1, aLx: -1.6, aLz: 0.65, eL: -0.05,
      aRx: -0.7, aRz: 0.4, eR: -2.2, lLx: -0.5, lLz: 0.1, kL: 0.45, lRx: 0.4, lRz: 0.12, kR: 0.3 }) },
  cross: { t: [0.06, 0.08, 0.2], dmg: 5, reach: 1.15, h: 1.4, r: 0.6, kb: [3.5, 0], stun: 0.36, lunge: 7, next: 'kick', shake: 0.25,
    wind: pose({ bodyY: 0.88, pitch: 0.05, twist: -0.6, aLx: -1.0, aLz: 0.3, eL: -1.9, aRx: -0.5, aRz: 0.4, eR: -2.3,
      lLx: -0.4, lLz: 0.1, kL: 0.4, lRx: 0.35, lRz: 0.12, kR: 0.4 }),
    strike: pose({ bodyY: 0.86, pitch: 0.2, twist: 0.85, headX: -0.15, aLx: -1.0, aLz: 0.3, eL: -2.0,
      aRx: -1.6, aRz: 0.75, eR: -0.05, lLx: -0.55, lLz: 0.1, kL: 0.5, lRx: 0.5, lRz: 0.12, kR: 0.15 }) },
  kick: { t: [0.13, 0.1, 0.34], dmg: 9, reach: 1.35, h: 1.15, r: 0.75, kb: [5, 12.5], launch: true, lunge: 6, shake: 0.5, spin: true,
    wind: pose({ bodyY: 0.92, pitch: -0.05, aLx: -0.8, aLz: 0.6, eL: -1.8, aRx: -0.3, aRz: 0.8, eR: -1.6,
      lLx: -0.1, lLz: 0.08, kL: 0.3, lRx: -0.6, lRz: 1.0, kR: 2.0 }),
    strike: pose({ bodyY: 0.95, roll: -0.45, spin: Math.PI / 2, aLx: -0.4, aLz: 1.2, eL: -1.0, aRx: 0.3, aRz: 0.9, eR: -0.8,
      lLx: 0.05, lLz: 0.25, kL: 0.2, lRx: -0.15, lRz: 1.5, kR: 0.05, headX: 0.1 }) },
  airKick: { t: [0.05, 0.12, 0.2], dmg: 6, reach: 1.15, h: 0.8, r: 0.75, kb: [3, 7.5], air: true, bounce: 7.5, lunge: 6, shake: 0.25,
    wind: pose({ bodyY: 1.0, pitch: -0.1, lLx: -1.6, kL: 2.0, lRx: -0.3, kR: 1.2, aLx: -0.8, aLz: 0.6, eL: -1.5, aRx: -0.6, aRz: 0.6, eR: -1.5 }),
    strike: pose({ bodyY: 1.0, pitch: -0.35, headX: 0.2, lLx: -1.75, kL: 0.0, lRx: 0.2, kR: 1.6, aLx: 0.6, aLz: 0.7, eL: -0.6, aRx: 0.8, aRz: 0.6, eR: -0.4 }) },
  airSlam: { t: [0.1, 0.1, 0.25], dmg: 8, reach: 1.0, h: 0.5, r: 0.85, kb: [5, -22], air: true, launch: true, slam: true, bounce: 5, lunge: 5, shake: 0.55,
    wind: pose({ bodyY: 1.0, pitch: -0.5, lRx: -2.6, kR: 0.2, lLx: 0.2, kL: 0.8, aLx: -0.5, aLz: 1.0, aRx: -0.5, aRz: 1.0 }),
    strike: pose({ bodyY: 0.95, pitch: 0.35, lRx: -0.9, kR: 0.0, lLx: 0.4, kL: 1.0, aLx: 0.5, aLz: 0.9, eL: -0.4, aRx: 0.5, aRz: 0.9, eR: -0.4 }) },
  dashKick: { t: [0.04, 0.14, 0.3], dmg: 10, reach: 1.3, h: 1.0, r: 0.8, kb: [17, 6], launch: true, lunge: 16, shake: 0.55,
    wind: P.dash,
    strike: pose({ bodyY: 1.0, pitch: -0.45, headX: 0.35, lLx: -1.55, kL: 0.0, lRx: -0.6, kR: 2.0, aLx: 1.0, aLz: 0.5, eL: -0.3, aRx: -1.4, aRz: 0.5, eR: -1.5 }) },
};

// ---------- shared geometry ----------
const GEO = {};
const geo = (key, make) => GEO[key] || (GEO[key] = make());
const OUT = 0.03;

function radialTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(20,22,30,1)');
  gr.addColorStop(0.6, 'rgba(20,22,30,0.55)');
  gr.addColorStop(1, 'rgba(20,22,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
let SHADOW_TEX = null;

export class Fighter {
  constructor(scene, { color, accent }) {
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.r = 0.4; this.h = 2.0;
    this.maxHp = 100; this.hp = 100; this.ko = false;
    this.grounded = true; this.coyote = 0;
    this.airJumps = 1; this.airDashes = 1; this.airAtks = 0;
    this.state = 'move'; this.st = 0;
    this.buf = { jump: 0, attack: 0, dash: 0 };
    this.jumpHeld = false; this.jumpCut = true; this.move = { x: 0, z: 0 };
    this.guardHeld = false; this.guardT = 9; this.blockstun = 0;
    this.dashCd = 0; this.jumpT = 9; this.iframes = 0;
    this.wallT = 0; this.wallN = [0, 0]; this.wallLock = 0; this.wallClimbUsed = false;
    this.lastWallN = null; this.sameWall = 0; this.climbT = 0; this.slideT = 0;
    this.flipT = -1; this.tumble = 0; this.tumbleV = 0; this.splatted = false; this.bounces = 0;
    this.atk = null; this.lunge = 0; this.hitstun = 0; this.parried = false;
    this.chaseT = 0; this.chaseTarget = null; this.mantle = null;
    this.comboHits = 0; this.lastHitT = 9;
    this.flash = 0; this.landT = 0; this.runP = 0;
    this.ghostT = 0; this.time = Math.random() * 10;
    this.foeFace = true;
    this.cur = P.guard.slice(); this.tgt = P.guard.slice();
    this.build(scene, color, accent);
  }

  // ---------- rig ----------
  build(scene, color, accent) {
    const mat = new THREE.MeshToonMaterial({ color });
    const ink = new THREE.MeshBasicMaterial({ color: 0x15171f, side: THREE.BackSide });
    const band = new THREE.MeshToonMaterial({ color: accent });
    this.mat = mat;
    this.meshes = [];

    const limb = (parent, len, rad, up = false) => {
      const g = geo(`c${len}_${rad}`, () => new THREE.CapsuleGeometry(rad, len, 4, 10));
      const go = geo(`o${len}_${rad}`, () => new THREE.CapsuleGeometry(rad + OUT, len, 4, 10));
      const m = new THREE.Mesh(g, mat), o = new THREE.Mesh(go, ink);
      m.position.y = o.position.y = up ? len / 2 : -len / 2;
      parent.add(o, m);
      this.meshes.push(m);
      return m;
    };
    const joint = (parent, x, y, z = 0) => { const j = new THREE.Group(); j.position.set(x, y, z); parent.add(j); return j; };

    const root = (this.root = new THREE.Group());
    const body = (this.body = joint(root, 0, 0.95));
    body.rotation.order = 'YXZ';
    const torso = (this.torso = joint(body, 0, 0));
    limb(torso, 0.5, 0.085, true);
    const neck = (this.neck = joint(torso, 0, 0.58));
    const hg = geo('head', () => new THREE.SphereGeometry(0.22, 18, 14));
    const hgo = geo('headO', () => new THREE.SphereGeometry(0.22 + OUT, 18, 14));
    const head = new THREE.Mesh(hg, mat); head.position.y = 0.24;
    const headO = new THREE.Mesh(hgo, ink); headO.position.y = 0.24;
    neck.add(headO, head);
    this.meshes.push(head);
    // headband with two trailing tails: shows which way the fighter faces
    const ring = new THREE.Mesh(geo('band', () => new THREE.TorusGeometry(0.215, 0.035, 6, 20)), band);
    ring.position.y = 0.29; ring.rotation.x = Math.PI / 2 - 0.12;
    neck.add(ring);
    this.tails = [];
    for (const s of [-1, 1]) {
      const t = joint(neck, s * 0.05, 0.3, -0.2);
      const tm = new THREE.Mesh(geo('tail', () => new THREE.CapsuleGeometry(0.03, 0.34, 2, 6)), band);
      tm.position.y = -0.17;
      t.add(tm);
      t.userData.side = s;
      this.tails.push(t);
    }
    // arms (character's left is +X when facing +Z)
    this.armL = joint(torso, 0.17, 0.5); limb(this.armL, 0.36, 0.07);
    this.elbL = joint(this.armL, 0, -0.36); limb(this.elbL, 0.34, 0.065);
    this.armR = joint(torso, -0.17, 0.5); limb(this.armR, 0.36, 0.07);
    this.elbR = joint(this.armR, 0, -0.36); limb(this.elbR, 0.34, 0.065);
    // legs
    this.legL = joint(body, 0.11, 0); limb(this.legL, 0.44, 0.08);
    this.kneeL = joint(this.legL, 0, -0.44); limb(this.kneeL, 0.44, 0.075);
    this.legR = joint(body, -0.11, 0); limb(this.legR, 0.44, 0.08);
    this.kneeR = joint(this.legR, 0, -0.44); limb(this.kneeR, 0.44, 0.075);

    scene.add(root);

    SHADOW_TEX = SHADOW_TEX || radialTexture();
    this.shadow = new THREE.Mesh(
      geo('shadow', () => new THREE.PlaneGeometry(1.5, 1.5)),
      new THREE.MeshBasicMaterial({ map: SHADOW_TEX, transparent: true, depthWrite: false, opacity: 0.4 })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.renderOrder = 1;
    scene.add(this.shadow);
  }

  // ---------- input ----------
  feed(c) {
    if (c.jump) this.buf.jump = 0.14;
    if (c.attack) this.buf.attack = 0.2;
    if (c.dash) this.buf.dash = 0.14;
    this.jumpHeld = !!c.jumpHeld;
    const g = !!c.guard;
    if (g && !this.guardHeld) this.guardT = 0;
    this.guardHeld = g;
    this.move.x = c.mx || 0; this.move.z = c.mz || 0;
  }

  hittable() { return !this.ko && this.state !== 'down' && this.state !== 'getup'; }
  get dir() { return { x: Math.sin(this.yaw), z: Math.cos(this.yaw) }; }
  chest(v) { return v.set(this.pos.x, this.pos.y + 1.2, this.pos.z); }
  // true while a chase (Dash or Jump after a launch) is possible
  canChase(foe) { return this.chaseT > 0 && foe && foe.state === 'launched' && !foe.ko && (this.state === 'attack' || this.state === 'move'); }

  // ---------- simulation ----------
  update(dt, world, foe, game) {
    this.time += dt;
    for (const k in this.buf) this.buf[k] -= dt;
    this.dashCd -= dt; this.wallT -= dt; this.coyote -= dt; this.flash -= dt; this.landT -= dt;
    this.wallLock -= dt; this.st += dt; this.jumpT += dt; this.iframes -= dt; this.guardT += dt;
    this.chaseT -= dt; this.lastHitT += dt; this.climbT -= dt; this.slideT -= dt;

    switch (this.state) {
      case 'move': this.sMove(dt, foe, game); break;
      case 'guard': this.sGuard(dt, foe, game); break;
      case 'blockstun':
        this.friction(dt, 9);
        if ((this.blockstun -= dt) <= 0) this.setState(this.guardHeld ? 'guard' : 'move');
        break;
      case 'dash': this.sDash(dt, foe, game); break;
      case 'chase': this.sChase(dt, foe, game); break;
      case 'attack': this.sAttack(dt, foe, game); break;
      case 'mantle': this.sMantle(dt, game); break;
      case 'hitstun':
        if (this.grounded) this.friction(dt, 10);
        if ((this.hitstun -= dt) <= 0) this.setState('move');
        break;
      case 'launched':
        this.tumble += this.tumbleV * dt;
        // air recovery: press Jump once the hits stop coming
        if (!this.ko && this.st > 0.35 && this.lastHitT > 0.3 && this.buf.jump > 0) {
          this.buf.jump = 0;
          this.setState('move');
          this.vel.x *= 0.3; this.vel.z *= 0.3; this.vel.y = 7.5;
          this.flipT = 0; this.airJumps = 0; this.airDashes = 1; this.iframes = 0.3; this.jumpCut = true;
          game.onTech?.(this);
        }
        break;
      case 'down':
        this.friction(dt, 6);
        if (!this.ko && this.st > 0.75) this.setState('getup');
        break;
      case 'getup':
        if (this.st > 0.35) this.setState('move');
        break;
    }
    if (this.state !== 'mantle') this.physics(dt, world, game);
    this.animate(dt);
  }

  setState(s) {
    this.cur[I.spin] = wrap(this.cur[I.spin]);
    this.cur[I.pitch] = wrap(this.cur[I.pitch]);
    if ((s === 'move' || s === 'guard') && this.state !== 'attack' && this.state !== 'dash') this.comboHits = 0;
    this.state = s; this.st = 0;
    if (s !== 'attack') this.atk = null;
    if (s !== 'hitstun') this.parried = false;
  }

  friction(dt, k) { const f = Math.exp(-k * dt); this.vel.x *= f; this.vel.z *= f; }

  steer(dt, speed, acc) {
    const tx = this.move.x * speed, tz = this.move.z * speed;
    const dx = tx - this.vel.x, dz = tz - this.vel.z;
    const dl = Math.hypot(dx, dz), step = acc * dt;
    if (dl <= step) { this.vel.x = tx; this.vel.z = tz; }
    else if (dl > 0) { this.vel.x += (dx / dl) * step; this.vel.z += (dz / dl) * step; }
  }

  sMove(dt, foe, game) {
    const { x: mx, z: mz } = this.move;
    const mag = Math.min(1, Math.hypot(mx, mz));
    if (this.guardHeld && this.grounded) { this.setState('guard'); return; }
    if (this.grounded) this.steer(dt, T.maxSpeed, T.accelGround);
    else if (this.wallLock <= 0 && mag > 0.1) {
      // in the air: steer, but don't kill speed you already have (dash jumps, wall jumps)
      const sp = Math.hypot(this.vel.x, this.vel.z);
      this.steer(dt, Math.max(T.maxSpeed, sp), T.accelAir);
    }
    if (mag > 0.1) {
      this.turnTo(Math.atan2(mx, mz), this.grounded ? 18 : 10, dt);
    } else if (this.foeFace && foe && this.grounded) {
      const dx = foe.pos.x - this.pos.x, dz = foe.pos.z - this.pos.z;
      if (dx * dx + dz * dz < 81) this.turnTo(Math.atan2(dx, dz), 6, dt);
    }
    // walls: run up a wall once, then slide down it slowly
    if (!this.grounded && this.wallT > 0) {
      const [nx, nz] = this.wallN;
      const into = -(mx * nx + mz * nz);
      if (into > 0.35) {
        if (!this.wallClimbUsed && this.vel.y > -4) {
          this.vel.y = Math.max(this.vel.y, T.wallClimb);
          this.wallClimbUsed = true; this.climbT = 0.3; this.flipT = -1;
          this.yaw = Math.atan2(-nx, -nz);
          game.sfx('climb');
        } else if (this.vel.y < 0) {
          this.vel.y = Math.max(this.vel.y, -T.wallSlide);
          this.slideT = 0.08;
          this.yaw = Math.atan2(-nx, -nz);
        }
      }
    }
    if (this.tryChase(foe, game)) return;
    if (this.tryAttack(foe, game)) return;
    if (this.tryDash(game)) return;
    this.tryJump(game);
  }

  sGuard(dt, foe, game) {
    if (!this.guardHeld || !this.grounded) { this.setState('move'); return; }
    this.steer(dt, T.guardSpeed, 40);
    if (foe) this.turnTo(Math.atan2(foe.pos.x - this.pos.x, foe.pos.z - this.pos.z), 20, dt);
    if (this.tryDash(game)) return;
    if (this.tryAttack(foe, game)) return;
    this.tryJump(game);
  }

  turnTo(target, rate, dt) { this.yaw += wrap(target - this.yaw) * damp(rate, dt); }

  canWallJump() {
    if (!this.lastWallN) return true;
    const same = this.wallN[0] * this.lastWallN[0] + this.wallN[1] * this.lastWallN[1] > 0.9;
    return !(same && this.sameWall >= 1);
  }

  tryJump(game) {
    if (this.buf.jump <= 0) return false;
    if (this.grounded || this.coyote > 0) {
      this.vel.y = T.jump; this.grounded = false; this.coyote = 0; this.jumpCut = false; this.jumpT = 0;
      game.sfx('jump');
    } else if (this.wallT > 0 && this.canWallJump()) {
      const [nx, nz] = this.wallN;
      const along = this.move.x * -nz + this.move.z * nx; // input along the wall
      this.vel.x = nx * T.wallJumpOut - nz * along * 4;
      this.vel.z = nz * T.wallJumpOut + nx * along * 4;
      this.vel.y = T.wallJumpUp;
      this.yaw = Math.atan2(this.vel.x, this.vel.z);
      const same = this.lastWallN && nx * this.lastWallN[0] + nz * this.lastWallN[1] > 0.9;
      this.sameWall = same ? this.sameWall + 1 : 0;
      this.lastWallN = [nx, nz];
      this.wallT = 0; this.wallLock = 0.12; this.jumpCut = true; this.flipT = 0;
      this.airJumps = 1; this.airDashes = 1; this.wallClimbUsed = false;
      game.sfx('jump2'); game.onWallJump?.(this);
    } else if (this.airJumps > 0) {
      this.airJumps--;
      this.vel.y = T.doubleJump; this.jumpCut = true; this.flipT = 0;
      const { x: mx, z: mz } = this.move;
      if (Math.hypot(mx, mz) > 0.2) {
        const sp = Math.max(T.maxSpeed, Math.hypot(this.vel.x, this.vel.z) * 0.8);
        const l = Math.hypot(mx, mz);
        this.vel.x = (mx / l) * sp * Math.min(1, l); this.vel.z = (mz / l) * sp * Math.min(1, l);
      }
      game.sfx('jump2');
    } else return false;
    this.buf.jump = 0;
    if (this.state !== 'move') this.setState('move');
    return true;
  }

  tryDash(game) {
    if (this.buf.dash <= 0 || this.dashCd > 0) return false;
    if (!this.grounded && this.airDashes <= 0) return false;
    if (!this.grounded) this.airDashes--;
    const { x: mx, z: mz } = this.move;
    if (Math.hypot(mx, mz) > 0.2) this.yaw = Math.atan2(mx, mz);
    const d = this.dir;
    this.vel.set(d.x * T.dashSpeed, 0, d.z * T.dashSpeed);
    this.buf.dash = 0; this.dashCd = T.dashCooldown; this.flipT = -1;
    this.iframes = T.dodgeTime; // the start of a dash dodges attacks
    this.setState('dash');
    game.sfx('dash');
    return true;
  }

  sDash(dt, foe, game) {
    if (this.buf.attack > 0) { this.startAttack('dashKick', foe, game); return; }
    if (this.grounded && this.buf.jump > 0) {
      // dash-jump keeps extra momentum
      this.vel.x *= 0.62; this.vel.z *= 0.62;
      this.setState('move');
      this.tryJump(game);
      return;
    }
    if (this.st >= T.dashTime) {
      this.vel.x *= 0.5; this.vel.z *= 0.5;
      this.setState('move');
    }
  }

  // After a launch: Dash zips you to the enemy, Jump super-jumps up to them.
  tryChase(foe, game) {
    if (!this.canChase(foe)) return false;
    if (this.buf.dash > 0) {
      this.buf.dash = 0; this.chaseT = 0; this.chaseTarget = foe;
      this.dashCd = 0.25; this.iframes = 0.25; this.flipT = -1;
      if (foe.pos.y - this.pos.y > 0.2) { this.grounded = false; this.pos.y += 0.02; }
      this.setState('chase');
      game.onChase?.(this, 'dash');
      return true;
    }
    if (this.buf.jump > 0) {
      this.buf.jump = 0; this.chaseT = 0;
      const dx = foe.pos.x - this.pos.x, dz = foe.pos.z - this.pos.z;
      const dh = Math.hypot(dx, dz) || 1;
      const rise = Math.max(0.5, foe.pos.y - this.pos.y + 0.8);
      const vy = clamp(Math.sqrt(2 * T.gravity * rise), 11, 21);
      const sp = Math.min(16, Math.max(0, dh - 1.1) / (vy / T.gravity));
      this.vel.set((dx / dh) * sp, vy, (dz / dh) * sp);
      this.yaw = Math.atan2(dx, dz);
      this.grounded = false; this.pos.y += 0.02; this.jumpCut = true; this.flipT = 0;
      this.airJumps = 1; this.airDashes = 1;
      this.setState('move');
      game.onChase?.(this, 'jump');
      return true;
    }
    return false;
  }

  sChase(dt, foe, game) {
    const f = this.chaseTarget;
    const dx = f.pos.x - this.pos.x, dy = f.pos.y + 0.1 - this.pos.y, dz = f.pos.z - this.pos.z;
    const d3 = Math.hypot(dx, dy, dz) || 1;
    this.yaw = Math.atan2(dx, dz);
    const done = d3 < 1.35 || this.st > 0.45 || f.state !== 'launched';
    if (done || (this.buf.attack > 0 && d3 < 2.8)) {
      // arrive moving with them, so air hits connect
      this.vel.set(f.vel.x * 0.8, 0, f.vel.z * 0.8);
      if (f.pos.y > 0.3) { this.grounded = false; this.vel.y = Math.max(2.5, f.vel.y * 0.9); }
      this.airJumps = Math.max(this.airJumps, 1);
      this.setState('move');
      if (this.buf.attack > 0) this.tryAttack(foe, game);
      return;
    }
    const sp = T.chaseSpeed;
    this.vel.set((dx / d3) * sp, (dy / d3) * sp, (dz / d3) * sp);
  }

  startMantle(b, n, game) {
    const tx = this.pos.x - n[0] * (this.r + 0.32), tz = this.pos.z - n[1] * (this.r + 0.32);
    const dh = b.maxY - this.pos.y;
    this.mantle = { x0: this.pos.x, y0: this.pos.y, z0: this.pos.z, x1: tx, y1: b.maxY, z1: tz, t: 0, dur: 0.15 + dh * 0.07, n };
    this.vel.set(0, 0, 0);
    this.yaw = Math.atan2(-n[0], -n[1]);
    this.flipT = -1;
    this.setState('mantle');
    game.sfx('climb');
  }

  sMantle(dt, game) {
    const m = this.mantle;
    m.t += dt;
    const k = clamp(m.t / m.dur, 0, 1);
    const ky = ease(Math.min(1, k * 1.6)), kx = ease(clamp((k - 0.35) / 0.65, 0, 1));
    this.pos.set(m.x0 + (m.x1 - m.x0) * kx, m.y0 + (m.y1 - m.y0) * ky, m.z0 + (m.z1 - m.z0) * kx);
    this.shadow.position.set(this.pos.x, m.y1 + 0.015, this.pos.z);
    if (k >= 1) {
      this.grounded = true;
      this.vel.set(-m.n[0] * 4, 0, -m.n[1] * 4);
      this.airJumps = 1; this.airDashes = 1; this.airAtks = 0;
      this.lastWallN = null; this.sameWall = 0; this.wallClimbUsed = false;
      this.landT = 0.06;
      this.setState('move');
    }
  }

  tryAttack(foe, game) {
    if (this.buf.attack <= 0) return false;
    let name;
    if (this.state === 'dash') name = 'dashKick';
    else if (!this.grounded) name = this.airAtks < 2 ? 'airKick' : 'airSlam';
    else if (this.state === 'attack' && this.atk) name = this.atk.m.next;
    else name = 'jab';
    if (!name) return false;
    this.startAttack(name, foe, game);
    return true;
  }

  startAttack(name, foe, game) {
    const m = MOVES[name];
    if (m.air) this.airAtks++;
    this.buf.attack = 0;
    this.flipT = -1;
    const prev = this.state === 'attack' ? this.atk : null;
    this.setState('attack');
    this.atk = { m, name, t: 0, ph: 0, hit: false, dodged: false, mirror: name === 'airKick' && this.airAtks % 2 === 0 };
    // aim assist: turn toward the foe and lunge to striking distance
    let lunge = name === 'dashKick' ? m.lunge * 0.8 : m.lunge * 0.35;
    if (foe && foe.hittable()) {
      const dx = foe.pos.x - this.pos.x, dz = foe.pos.z - this.pos.z, dy = foe.pos.y - this.pos.y;
      const d = Math.hypot(dx, dz);
      const range = name === 'dashKick' ? 7 : 4.5;
      if (d < range && Math.abs(dy) < 3.2) {
        this.yaw = Math.atan2(dx, dz);
        lunge = clamp((d - 1.1) / (m.t[0] + m.t[1]), 0, m.lunge);
        if (m.air && !m.slam) this.vel.y = clamp(dy * 4, -3, 6);
      }
    }
    this.lunge = lunge;
    if (m.air && !this.grounded) {
      if (m.slam) this.vel.y = 2;
      else if (!prev) this.vel.y = Math.max(this.vel.y, 1.5);
    }
    game.sfx('swing', m.launch ? 1 : 0.6);
  }

  sAttack(dt, foe, game) {
    const a = this.atk, m = a.m;
    a.t += dt;
    const [s, act, rec] = m.t;
    const ph = a.t < s ? 0 : a.t < s + act ? 1 : a.t < s + act + rec ? 2 : 3;
    a.ph = ph;
    const d = this.dir;
    if (ph <= 1) {
      this.vel.x = d.x * this.lunge; this.vel.z = d.z * this.lunge;
    } else this.friction(dt, this.grounded ? 14 : 3);

    if (ph === 1 && !a.hit && foe && foe.hittable()) {
      const hx = this.pos.x + d.x * m.reach, hy = this.pos.y + m.h, hz = this.pos.z + d.z * m.reach;
      if (foe.hurtDist(hx, hy, hz) < m.r + 0.42) {
        if (foe.iframes > 0) {
          if (!a.dodged) { a.dodged = true; game.onDodge?.(foe, this); }
        } else {
          a.hit = true;
          const res = game.onHit(this, foe, m, hx, hy, hz);
          if (res === 'hit') {
            if (m.bounce) this.vel.y = m.bounce;
            if (m.launch || m.kb[0] >= 10) this.chaseT = T.chaseWindow;
          } else if (res === 'parry') return;
        }
      }
    }
    if (ph >= 1) {
      if (a.hit && (this.tryChase(foe, game) || this.tryJump(game) || this.tryDash(game))) return;
      if ((ph === 2 || a.hit) && this.buf.attack > 0) {
        const name = this.grounded ? m.next : (this.airAtks < 2 ? 'airKick' : this.airAtks < 3 ? 'airSlam' : null);
        if (name) { this.startAttack(name, foe, game); return; }
      }
    }
    if (ph === 3) this.setState('move');
  }

  hurtDist(x, y, z) {
    const lo = this.pos.y + 0.3, hi = this.pos.y + 1.7;
    const cy = clamp(y, lo, hi);
    return Math.hypot(x - this.pos.x, y - cy, z - this.pos.z);
  }

  // Decide what an incoming hit does: 'parry', 'block' or 'hit'. dmg is already scaled.
  receive(m, dx, dz, dmg, canKO) {
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    const facing = fx * -dx + fz * -dz > 0.15;
    if ((this.state === 'guard' || this.state === 'blockstun') && facing) {
      if (this.guardT < T.parryWindow) return 'parry';
      this.setState('blockstun');
      this.blockstun = m.launch ? 0.32 : 0.2;
      const push = m.launch ? 7 : 3.5;
      this.vel.x = dx * push; this.vel.z = dz * push;
      this.hp = Math.max(1, this.hp - dmg * 0.12);
      return 'block';
    }
    this.hp -= dmg;
    if (this.hp <= 0) {
      if (canKO) { this.hp = 0; this.ko = true; } else this.hp = 1;
    }
    this.comboHits++;
    this.lastHitT = 0;
    this.takeHit(this.ko ? { ...m, launch: true, slam: false, kb: [Math.max(m.kb[0], 10), Math.max(m.kb[1], 9)] } : m, dx, dz);
    return 'hit';
  }

  // got parried: wide open for a moment
  stagger(dx, dz) {
    this.setState('hitstun');
    this.hitstun = 0.7; this.parried = true;
    this.vel.x = dx * 4; this.vel.z = dz * 4;
    this.flash = 0.12; this.flipT = -1;
  }

  takeHit(m, dx, dz) {
    this.yaw = Math.atan2(-dx, -dz);
    const air = !this.grounded || this.state === 'launched';
    this.vel.x = dx * m.kb[0]; this.vel.z = dz * m.kb[0];
    this.flash = 0.1; this.flipT = -1; this.chaseT = 0;
    if (m.launch || air) {
      // long juggles get weaker so they end on their own
      const decay = Math.max(0.55, 1 - 0.035 * Math.max(0, this.comboHits - 3));
      const up = m.kb[1] !== 0 ? m.kb[1] : Math.max(this.vel.y, 4.5);
      this.vel.y = up > 0 ? up * decay : up;
      if (this.state !== 'launched') { this.tumble = 0; this.bounces = 0; }
      this.setState('launched');
      this.tumbleV = m.slam ? 6 : m.launch ? -9 : -3;
      this.splatted = false;
      if (this.grounded) { this.grounded = false; this.pos.y += 0.02; }
      this.slammed = !!m.slam;
    } else {
      this.setState('hitstun');
      this.hitstun = m.stun || 0.3;
    }
  }

  physics(dt, world, game) {
    let g = T.gravity;
    if (this.state === 'dash' || this.state === 'chase') g = 0;
    else if (this.state === 'attack' && !this.grounded) g *= this.atk && this.atk.ph <= 1 ? 0.2 : 0.55;
    else if (this.state === 'launched' || this.state === 'hitstun') g *= 0.8 + Math.min(0.6, 0.035 * this.comboHits);
    else if (this.vel.y < 0) g *= T.fallMult;
    // releasing Jump early gives a lower jump, but even a quick tap gets a useful hop
    if (this.state === 'move' && !this.jumpHeld && !this.jumpCut && this.jumpT > 0.12 && this.vel.y > 3) {
      this.vel.y *= 0.62; this.jumpCut = true;
    }
    if (!this.grounded) this.vel.y = Math.max(this.vel.y - g * dt, -T.maxFall);

    const prevY = this.pos.y;
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    const n = world.resolveXZ(this.pos, this.r, this.h);
    if (n) {
      const box = world.hitBox;
      // grab ledges you almost made it onto
      if (box && !this.grounded && this.state === 'move' && this.vel.y < 7) {
        const dh = box.maxY - this.pos.y;
        const into = -(this.move.x * n[0] + this.move.z * n[1]);
        if (dh > 0.05 && dh < 1.5 && into > 0.3) { this.startMantle(box, n, game); return; }
      }
      const vn = this.vel.x * n[0] + this.vel.z * n[1];
      if (vn < 0) {
        if (this.state === 'launched' && -vn > 7 && !this.splatted) {
          this.vel.x -= 1.35 * vn * n[0]; this.vel.z -= 1.35 * vn * n[1];
          this.vel.y = Math.max(this.vel.y, 4); this.splatted = true;
          this.tumbleV *= -0.6;
          game.onWallSplat(this, n, -vn);
        } else { this.vel.x -= vn * n[0]; this.vel.z -= vn * n[1]; }
      }
      if (!this.grounded) { this.wallT = 0.15; this.wallN = n; }
    }

    if (!this.grounded) {
      this.pos.y += this.vel.y * dt;
      if (this.vel.y <= 0) {
        const top = world.landing(this.pos.x, this.pos.z, this.r * 0.6, prevY, this.pos.y);
        if (top >= 0) { this.pos.y = top; this.land(game); }
      }
    } else {
      const gy = world.groundAt(this.pos.x, this.pos.z, this.r * 0.6, this.pos.y);
      if (this.pos.y - gy > 0.05) {
        this.grounded = false;
        this.coyote = this.state === 'move' ? 0.1 : 0;
        this.vel.y = Math.min(this.vel.y, 0);
      } else this.pos.y = gy;
    }

    // shadow on whatever is below
    const gy = world.groundAt(this.pos.x, this.pos.z, 0.05, this.pos.y + 0.01);
    const s = clamp(1 - (this.pos.y - gy) / 8, 0.35, 1);
    this.shadow.position.set(this.pos.x, gy + 0.015, this.pos.z);
    this.shadow.scale.setScalar(s);
    this.shadow.material.opacity = 0.42 * s;
  }

  land(game) {
    const vy = this.vel.y;
    if (this.state === 'launched') {
      if (this.slammed && vy < -12 && this.bounces < 1) {
        this.bounces++; this.vel.y = 8; this.tumbleV = 7;
        this.vel.x *= 0.5; this.vel.z *= 0.5;
        game.onBounce(this, -vy);
        return;
      }
      this.grounded = true; this.vel.y = 0;
      this.vel.x *= 0.35; this.vel.z *= 0.35;
      this.setState('down');
      game.onKnockdown?.(this, -vy);
    } else {
      this.grounded = true; this.vel.y = 0;
      if (this.state === 'attack' && this.atk && this.atk.m.air) this.setState('move');
      if (this.state === 'hitstun') this.hitstun = Math.min(this.hitstun, 0.15);
      this.landT = vy < -12 ? 0.13 : 0.08;
      game.sfx('land', Math.min(1, -vy / 25));
    }
    if (this.flipT >= 0) { this.flipT = -1; this.cur[I.pitch] = wrap(this.cur[I.pitch]); }
    this.airJumps = 1; this.airDashes = 1; this.airAtks = 0;
    this.lastWallN = null; this.sameWall = 0; this.wallClimbUsed = false;
  }

  // ---------- animation ----------
  animate(dt) {
    const tgt = this.tgt, cur = this.cur;
    let rate = 14, drivePitch = null, driveSpin = null;
    const st = this.state;

    if (st === 'move') {
      if (this.grounded) {
        const sp = Math.hypot(this.vel.x, this.vel.z);
        const s = clamp(sp / T.maxSpeed, 0, 1);
        if (s > 0.06) {
          this.runP += dt * (4 + sp * 1.25);
          this.runPose(this.runP, s, tgt);
        } else {
          tgt.set(P.guard);
          const b = Math.sin(this.time * 2.4);
          tgt[I.bodyY] += b * 0.012; tgt[I.torsoX] += b * 0.02;
        }
        if (this.landT > 0) { tgt.set(P.land); rate = 30; }
      } else if (this.climbT > 0) {
        // running up a wall
        this.runP += dt * 16;
        this.runPose(this.runP, 1, tgt);
        tgt[I.pitch] = -0.3; tgt[I.lLx] -= 0.6; tgt[I.lRx] -= 0.6;
        rate = 24;
      } else if (this.flipT >= 0) {
        this.flipT += dt;
        const k = clamp(this.flipT / 0.42, 0, 1);
        tgt.set(P.tuck);
        drivePitch = ease(k) * TAU;
        rate = 22;
        if (k >= 1) { this.flipT = -1; cur[I.pitch] = 0; drivePitch = null; }
      } else if (this.slideT > 0 || (this.wallT > 0.05 && this.vel.y < 4)) {
        tgt.set(P.wall); rate = 16;
      } else {
        tgt.set(this.vel.y > 1 ? P.rise : P.fall);
        rate = 10;
      }
    } else if (st === 'guard') { tgt.set(P.block); rate = 24; }
    else if (st === 'blockstun') { tgt.set(P.block); tgt[I.pitch] -= 0.2; tgt[I.bodyY] -= 0.05; rate = 30; }
    else if (st === 'dash') { tgt.set(P.dash); rate = 30; }
    else if (st === 'chase') {
      tgt.set(P.dash);
      tgt[I.pitch] = 0.55 - Math.atan2(this.vel.y, Math.hypot(this.vel.x, this.vel.z)) * 0.9;
      rate = 30;
    } else if (st === 'mantle') { tgt.set(P.mantle); rate = 26; }
    else if (st === 'attack') {
      const a = this.atk, m = a.m;
      const [s, act, rec] = m.t;
      if (a.ph === 0) { tgt.set(m.wind); rate = 30; }
      else if (a.ph === 1 || a.t < s + act + rec * 0.35) { tgt.set(m.strike); rate = 48; }
      else { tgt.set(this.grounded ? P.guard : P.fall); rate = 11; }
      if (a.mirror) tgt.set(mirror(tgt));
      if (m.spin && a.ph <= 1) {
        const k = clamp(a.t / (s + act * 0.5), 0, 1);
        driveSpin = ease(k) * (Math.PI / 2 - TAU);
      }
    } else if (st === 'hitstun') { tgt.set(this.parried ? P.stagger : P.hit); rate = 35; }
    else if (st === 'launched') { tgt.set(P.launched); drivePitch = this.tumble; rate = 14; }
    else if (st === 'down') { tgt.set(P.down); rate = this.st < 0.1 ? 20 : 10; }
    else if (st === 'getup') { tgt.set(P.land); rate = 12; }

    if (drivePitch === null) cur[I.pitch] = wrap(cur[I.pitch]);
    if (driveSpin === null) cur[I.spin] = wrap(cur[I.spin]);
    const k = damp(rate, dt);
    for (let i = 0; i < cur.length; i++) cur[i] += (tgt[i] - cur[i]) * k;
    if (drivePitch !== null) cur[I.pitch] = drivePitch;
    if (driveSpin !== null) cur[I.spin] = driveSpin;
    this.applyPose(dt);
  }

  runPose(p, s, out) {
    out.set(P.guard);
    const sinp = Math.sin(p), cosp = Math.cos(p);
    const mix = (key, v) => { out[I[key]] += (v - out[I[key]]) * Math.min(1, s * 1.6); };
    mix('bodyY', 0.93 - 0.08 * s + 0.08 * s * Math.abs(sinp));
    mix('pitch', 0.3 * s);
    mix('twist', 0.25 * sinp * s);
    mix('torsoX', 0.05);
    mix('headX', -0.2 * s);
    mix('lLx', -sinp * 0.95 * s); mix('kL', 0.25 + 1.4 * Math.max(0, cosp) * s); mix('lLz', 0.05);
    mix('lRx', sinp * 0.95 * s); mix('kR', 0.25 + 1.4 * Math.max(0, -cosp) * s); mix('lRz', 0.05);
    mix('aLx', sinp * 0.85 * s - 0.2); mix('aLz', 0.15); mix('eL', -1.5);
    mix('aRx', -sinp * 0.85 * s - 0.2); mix('aRz', 0.15); mix('eR', -1.5);
  }

  applyPose(dt) {
    const c = this.cur;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
    this.body.position.y = c[I.bodyY];
    this.body.rotation.set(c[I.pitch], c[I.spin], c[I.roll]);
    this.torso.rotation.set(c[I.torsoX], c[I.twist], 0);
    this.neck.rotation.x = c[I.headX];
    this.armL.rotation.set(c[I.aLx], 0, c[I.aLz]); this.elbL.rotation.x = c[I.eL];
    this.armR.rotation.set(c[I.aRx], 0, -c[I.aRz]); this.elbR.rotation.x = c[I.eR];
    this.legL.rotation.set(c[I.lLx], 0, c[I.lLz]); this.kneeL.rotation.x = c[I.kL];
    this.legR.rotation.set(c[I.lRx], 0, -c[I.lRz]); this.kneeR.rotation.x = c[I.kR];
    // headband tails trail behind with speed
    const sp = Math.hypot(this.vel.x, this.vel.z) + Math.abs(this.vel.y) * 0.5;
    for (const t of this.tails) {
      const wave = Math.sin(this.time * (8 + sp) + t.userData.side) * (0.08 + sp * 0.012);
      t.rotation.x = 0.5 + clamp(sp * 0.09, 0, 1.0) + wave;
      t.rotation.z = t.userData.side * 0.25;
    }
    const f = this.flash > 0 ? 0.6 : 0;
    this.mat.emissive.setRGB(f, f, f);
    if ((this.state === 'dash' || this.state === 'chase') && (this.ghostT -= dt) <= 0) {
      this.ghostT = this.state === 'chase' ? 0.025 : 0.035;
      this.root.updateMatrixWorld(true);
      this.onGhost?.(this);
    }
  }

  // ---------- online ----------
  snapshot(seq) {
    const r = (v) => Math.round(v * 1000) / 1000;
    return {
      s: seq, t: performance.now(),
      p: [r(this.pos.x), r(this.pos.y), r(this.pos.z)], v: [r(this.vel.x), r(this.vel.y), r(this.vel.z)],
      y: r(this.yaw), st: this.state, g: this.grounded ? 1 : 0, c: Array.from(this.cur, r),
      hp: r(this.hp), ko: this.ko ? 1 : 0, i: this.iframes > 0 ? 1 : 0, f: this.flash > 0 ? 1 : 0, ch: this.comboHits,
    };
  }

  // Drive this fighter from the other player's snapshots instead of simulating it.
  puppet(sm, dt, world) {
    this.time += dt;
    if (sm) {
      const { a, b, k, ex } = sm;
      const L = (x, y) => x + (y - x) * k;
      this.pos.set(L(a.p[0], b.p[0]) + b.v[0] * ex, L(a.p[1], b.p[1]) + b.v[1] * ex, L(a.p[2], b.p[2]) + b.v[2] * ex);
      this.vel.set(L(a.v[0], b.v[0]), L(a.v[1], b.v[1]), L(a.v[2], b.v[2]));
      this.yaw = a.y + wrap(b.y - a.y) * k;
      const s = k < 0.5 ? a : b;
      if (s.st !== this.state) { this.state = s.st; this.st = 0; } else this.st += dt;
      this.grounded = !!s.g; this.hp = b.hp; this.ko = !!b.ko;
      this.iframes = s.i ? 1 : 0; this.flash = s.f ? 0.05 : 0; this.comboHits = s.ch || 0;
      for (let i = 0; i < this.cur.length; i++) {
        this.cur[i] = i === I.pitch || i === I.spin ? a.c[i] + wrap(b.c[i] - a.c[i]) * k : L(a.c[i], b.c[i]);
      }
      if (ex > 0) world.resolveXZ(this.pos, this.r, this.h);
    }
    const gy = world.groundAt(this.pos.x, this.pos.z, 0.05, this.pos.y + 0.01);
    if (this.pos.y < gy) this.pos.y = gy;
    const sc = clamp(1 - (this.pos.y - gy) / 8, 0.35, 1);
    this.shadow.position.set(this.pos.x, gy + 0.015, this.pos.z);
    this.shadow.scale.setScalar(sc);
    this.shadow.material.opacity = 0.42 * sc;
    this.applyPose(dt);
  }

  setColor(hex) {
    this.mat.color.setHex(hex);
  }

  reset(x, z, yaw) {
    this.pos.set(x, 0, z); this.vel.set(0, 0, 0); this.yaw = yaw;
    this.grounded = true; this.setState('move');
    this.hp = this.maxHp; this.ko = false; this.comboHits = 0;
    this.chaseT = 0; this.iframes = 0; this.mantle = null; this.flipT = -1;
    this.lastWallN = null; this.sameWall = 0; this.wallClimbUsed = false;
    this.buf.jump = this.buf.attack = this.buf.dash = 0;
    this.cur.set(P.guard);
  }
}
