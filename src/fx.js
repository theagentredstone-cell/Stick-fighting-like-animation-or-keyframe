import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const tmp = new THREE.Vector3();

// family mode: hits make bright cartoon stars instead of ink splatter
const STAR_COLS = [0xffb700, 0xff8a00, 0x2ec5ff, 0xff5fa2, 0xffd23f];
function starGeometry() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.45 : 1, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return new THREE.ShapeGeometry(s);
}
// dark ink colours: in family mode they turn bright
const isInk = (c) => { const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255; return 0.3 * r + 0.59 * g + 0.11 * b < 80; };

// Ink droplets, splat marks, impact rings and dash afterimages.
export class FX {
  constructor(scene, world) {
    this.scene = scene; this.world = world;
    this.mats = {}; this.decalMats = {};
    const dropGeo = new THREE.IcosahedronGeometry(0.07, 1);
    this.drops = Array.from({ length: 80 }, () => {
      const m = new THREE.Mesh(dropGeo, this.ink(0x15171f));
      m.visible = false; scene.add(m);
      return { m, v: new THREE.Vector3(), life: 0, color: 0 };
    });
    const decalGeo = new THREE.CircleGeometry(1, 14);
    this.decals = Array.from({ length: 140 }, () => {
      const m = new THREE.Mesh(decalGeo, this.decalMat(0x15171f));
      m.visible = false; m.renderOrder = 1; scene.add(m);
      return m;
    });
    this.di = 0;
    const ringGeo = new THREE.RingGeometry(0.7, 0.8, 36);
    this.rings = Array.from({ length: 8 }, () => {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x15171f, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false; m.renderOrder = 3; scene.add(m);
      return { m, life: 0, dur: 0.2, s: 1 };
    });
    this.ri = 0;
    // flat shockwave rings on the ground
    const shockGeo = new THREE.RingGeometry(0.86, 1, 48);
    shockGeo.rotateX(-Math.PI / 2);
    this.shocks = Array.from({ length: 4 }, () => {
      const m = new THREE.Mesh(shockGeo, new THREE.MeshBasicMaterial({ color: 0x15171f, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false; m.renderOrder = 2; scene.add(m);
      return { m, life: 0, dur: 0.4, r: 2 };
    });
    this.si = 0;
    // soft smoke clouds (Smoke Bomb, spawn puffs)
    const puffGeo = new THREE.IcosahedronGeometry(1, 1);
    this.puffs = Array.from({ length: 14 }, () => {
      const m = new THREE.Mesh(puffGeo, new THREE.MeshBasicMaterial({ color: 0x3a3d46, transparent: true, depthWrite: false }));
      m.visible = false; m.renderOrder = 4; scene.add(m);
      return { m, life: 0, dur: 1, s: 1, v: new THREE.Vector3() };
    });
    this.pi = 0;
    this.ghostSets = new Map();
    this.budget = 1; // particle multiplier: wave mode lowers it when many enemies are around
    // family mode stars
    const starGeo = starGeometry();
    this.starPool = Array.from({ length: 48 }, () => {
      const m = new THREE.Mesh(starGeo, new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false; m.renderOrder = 5; scene.add(m);
      return { m, v: new THREE.Vector3(), life: 0, dur: 0.5, s: 0.15, spin: 0, rot: 0 };
    });
    this.sti = 0;
    this.family = false;
  }

  // family mode on: no ink droplets or marks anywhere, bright cartoon impacts instead
  setFamily(on) {
    this.family = !!on;
    if (this.family) {
      this.clearMarks();
      for (const d of this.drops) { d.life = 0; d.m.visible = false; }
    }
  }

  // a burst of bright stars flying along (dx,dz): the family-friendly hit effect
  stars(x, y, z, dx, dz, n, power = 1) {
    n = Math.max(2, Math.min(10, Math.round(n * 0.6 * this.budget)));
    for (let i = 0; i < n; i++) {
      const p = this.starPool[this.sti];
      this.sti = (this.sti + 1) % this.starPool.length;
      p.m.position.set(x, y, z);
      const sp = (1.5 + Math.random() * 4) * power;
      p.v.set(dx * sp + (Math.random() - 0.5) * 6, 1 + Math.random() * 4, dz * sp + (Math.random() - 0.5) * 6);
      p.life = p.dur = 0.35 + Math.random() * 0.25;
      p.s = (0.16 + Math.random() * 0.16) * Math.max(0.8, power);
      p.rot = Math.random() * 6.28; p.spin = (Math.random() - 0.5) * 16;
      p.m.material.color.setHex(STAR_COLS[(Math.random() * STAR_COLS.length) | 0]);
      p.m.visible = true;
    }
    if (n >= 6) this.puff(x, y, z, 0.5 * power, 3, 0xffffff, 0.4);
  }

  // a puff of smoke: n soft balls that swell and fade
  puff(x, y, z, size = 1, n = 6, color = 0x3a3d46, dur = 1.1) {
    if (this.family && isInk(color)) color = 0xffffff; // ink bursts become white cartoon puffs
    for (let i = 0; i < n; i++) {
      const p = this.puffs[this.pi];
      this.pi = (this.pi + 1) % this.puffs.length;
      const a = Math.random() * Math.PI * 2, r = Math.random() * 0.6 * size;
      p.m.position.set(x + Math.cos(a) * r, y + Math.random() * 0.8 * size, z + Math.sin(a) * r);
      p.v.set(Math.cos(a) * 0.8, 0.4 + Math.random() * 0.6, Math.sin(a) * 0.8);
      p.m.material.color.setHex(color);
      p.s = size * (0.55 + Math.random() * 0.4);
      p.life = p.dur = dur * (0.75 + Math.random() * 0.5);
      p.m.visible = true;
    }
  }

  // a ground shockwave that grows out to radius r
  shock(x, y, z, r, big = false) {
    const s = this.shocks[this.si];
    this.si = (this.si + 1) % this.shocks.length;
    s.m.position.set(x, y + 0.04, z);
    s.m.material.color.setHex(this.family ? 0xffc21a : 0x15171f);
    s.life = s.dur = big ? 0.55 : 0.38;
    s.r = r;
    s.m.visible = true;
    for (let i = 0; i < (big ? 18 : 10); i++) {
      const a = (i / (big ? 18 : 10)) * Math.PI * 2;
      this.decal(x + Math.cos(a) * r * 0.55, y, z + Math.sin(a) * r * 0.55, 0, 1, 0, 0.12 + Math.random() * 0.15, 0x15171f);
    }
    this.splash(x, y + 0.2, z, 0, 0, 0x15171f, big ? 16 : 8, big ? 1.3 : 0.9);
  }

  ink(c) { return this.mats[c] || (this.mats[c] = new THREE.MeshBasicMaterial({ color: c })); }
  decalMat(c) {
    return this.decalMats[c] || (this.decalMats[c] = new THREE.MeshBasicMaterial({
      color: c, transparent: true, opacity: 0.85, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    }));
  }

  // burst of ink droplets flying along (dx,dz)
  splash(x, y, z, dx, dz, color, n, power = 1) {
    if (this.family) { this.stars(x, y, z, dx, dz, n, power); return; }
    n = Math.max(1, Math.round(n * this.budget));
    for (let i = 0; i < n; i++) {
      const d = this.drops.find((p) => p.life <= 0) || this.drops[(Math.random() * this.drops.length) | 0];
      d.m.position.set(x, y, z);
      d.m.material = this.ink(color);
      d.color = color;
      const sp = (3 + Math.random() * 7) * power;
      d.v.set(dx * sp + (Math.random() - 0.5) * 5, 1.5 + Math.random() * 5 * power, dz * sp + (Math.random() - 0.5) * 5);
      d.life = 1.6;
      d.m.scale.setScalar(0.6 + Math.random() * 1.1);
      d.m.visible = true;
    }
  }

  decal(x, y, z, nx, ny, nz, size, color) {
    if (this.family) return; // no stains or marks in family mode
    const m = this.decals[this.di];
    this.di = (this.di + 1) % this.decals.length;
    m.material = this.decalMat(color);
    m.position.set(x + nx * 0.012, y + ny * 0.012, z + nz * 0.012);
    m.lookAt(tmp.set(x + nx, y + ny, z + nz));
    m.rotateZ(Math.random() * 6.28);
    m.scale.set(size * (0.8 + Math.random() * 0.5), size * (0.8 + Math.random() * 0.5), 1);
    m.visible = true;
  }

  ring(x, y, z, s = 1, color = 0x15171f) {
    const r = this.rings[this.ri];
    this.ri = (this.ri + 1) % this.rings.length;
    r.m.position.set(x, y, z);
    r.m.material.color.setHex(this.family && isInk(color) ? 0xffc21a : color);
    r.life = r.dur = 0.2 + 0.08 * s;
    r.s = s;
    r.m.visible = true;
  }

  // afterimage of a fighter's current pose
  ghost(f) {
    let set = this.ghostSets.get(f);
    if (!set) {
      set = { i: 0, list: [] };
      for (let k = 0; k < 7; k++) {
        const mat = new THREE.MeshBasicMaterial({ color: f.mat.color, transparent: true, opacity: 0, depthWrite: false });
        const meshes = f.meshes.map((src) => {
          const m = new THREE.Mesh(src.geometry, mat);
          m.matrixAutoUpdate = false; m.visible = false;
          this.scene.add(m);
          return m;
        });
        set.list.push({ mat, meshes, life: 0 });
      }
      this.ghostSets.set(f, set);
    }
    const g = set.list[set.i];
    set.i = (set.i + 1) % set.list.length;
    f.meshes.forEach((src, i) => {
      g.meshes[i].matrix.copy(src.matrixWorld);
      g.meshes[i].matrixWorldNeedsUpdate = true;
      g.meshes[i].visible = true;
    });
    g.life = 0.22;
    g.mat.opacity = 0.4;
  }

  update(dt, realDt, camera) {
    const w = this.world;
    if (dt > 0) {
      for (const d of this.drops) {
        if (d.life <= 0) continue;
        d.life -= dt;
        d.v.y -= 30 * dt;
        const p = d.m.position;
        p.addScaledVector(d.v, dt);
        const gy = w.groundAt(p.x, p.z, 0.01, p.y + 0.3);
        const lim = w.half - 0.02;
        if (p.y <= gy) {
          this.decal(p.x, gy, p.z, 0, 1, 0, 0.06 + Math.random() * 0.12 * d.m.scale.x, d.color);
          d.life = 0;
        } else if (Math.abs(p.x) > lim || Math.abs(p.z) > lim) {
          const nx = Math.abs(p.x) > lim ? -Math.sign(p.x) : 0, nz = nx ? 0 : -Math.sign(p.z);
          this.decal(Math.max(-lim, Math.min(lim, p.x)), p.y, Math.max(-lim, Math.min(lim, p.z)), nx, 0, nz, 0.1 + Math.random() * 0.12, d.color);
          d.life = 0;
        }
        if (d.life <= 0) d.m.visible = false;
      }
      for (const set of this.ghostSets.values()) {
        for (const g of set.list) {
          if (g.life <= 0) continue;
          g.life -= dt;
          g.mat.opacity = Math.max(0, g.life / 0.22) * 0.4;
          if (g.life <= 0) g.meshes.forEach((m) => (m.visible = false));
        }
      }
    }
    for (const s of this.shocks) {
      if (s.life <= 0) continue;
      s.life -= realDt;
      const k = 1 - Math.max(0, s.life) / s.dur;
      s.m.scale.setScalar(0.2 + s.r * Math.sqrt(k));
      s.m.material.opacity = (1 - k) * 0.85;
      if (s.life <= 0) s.m.visible = false;
    }
    for (const p of this.puffs) {
      if (p.life <= 0) continue;
      p.life -= realDt;
      const k = 1 - Math.max(0, p.life) / p.dur;
      p.m.position.addScaledVector(p.v, realDt);
      p.m.scale.setScalar(p.s * (0.4 + 0.9 * Math.sqrt(k)));
      p.m.material.opacity = (1 - k) * 0.55;
      if (p.life <= 0) p.m.visible = false;
    }
    for (const p of this.starPool) {
      if (p.life <= 0) continue;
      p.life -= realDt;
      const k = 1 - Math.max(0, p.life) / p.dur;
      p.v.y -= 9 * realDt;
      p.v.multiplyScalar(Math.exp(-3 * realDt));
      p.m.position.addScaledVector(p.v, realDt);
      p.rot += p.spin * realDt;
      p.m.quaternion.copy(camera.quaternion);
      p.m.rotateZ(p.rot);
      p.m.scale.setScalar(p.s * (k < 0.2 ? 0.5 + k * 2.5 : 1 - (k - 0.2) * 0.6));
      p.m.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4;
      if (p.life <= 0) p.m.visible = false;
    }
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= realDt;
      const k = 1 - Math.max(0, r.life) / r.dur;
      r.m.quaternion.copy(camera.quaternion);
      r.m.scale.setScalar(r.s * (0.3 + 1.05 * Math.sqrt(k)));
      r.m.material.opacity = (1 - k) * 0.75;
      if (r.life <= 0) r.m.visible = false;
    }
  }

  clearMarks() {
    for (const m of this.decals) m.visible = false;
  }
}

// Small synthesized sound effects (no audio files needed).
export class Sfx {
  constructor() { this.ctx = null; this.on = true; }

  unlock() {
    try {
      if (!this.ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return;
        this.ctx = new C();
        this.out = this.ctx.createGain();
        this.out.gain.value = 0.7;
        this.out.connect(this.ctx.destination);
        const len = this.ctx.sampleRate;
        this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const ch = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { this.ctx = null; }
  }

  tone(f0, f1, dur, gain, type = 'sine', delay = 0) {
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.out);
    o.start(t); o.stop(t + dur + 0.02);
  }

  hiss(f0, f1, dur, gain, q = 1, type = 'bandpass') {
    const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.out);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }

  play(name, v = 1) {
    if (!this.on || !this.ctx || this.ctx.state !== 'running') return;
    const r = 0.92 + Math.random() * 0.16;
    switch (name) {
      case 'hit':
        this.tone(170 * r, 50, 0.14 + 0.1 * v, 0.35 + 0.35 * v);
        this.hiss(2600 * r, 1200, 0.06, 0.25 + 0.2 * v, 0.9);
        if (v > 0.8) this.tone(95, 32, 0.3, 0.45);
        break;
      case 'swing': this.hiss(700 * r, 2300, 0.12, 0.05 * v + 0.02, 1.4); break;
      case 'dash': this.hiss(500 * r, 3200, 0.18, 0.1, 1.2); break;
      case 'jump': this.tone(240 * r, 380, 0.08, 0.05, 'triangle'); break;
      case 'jump2': this.tone(380 * r, 640, 0.1, 0.05, 'triangle'); this.hiss(900, 2600, 0.14, 0.05, 1.2); break;
      case 'land': this.tone(110 * r, 45, 0.1, 0.04 + 0.12 * v); break;
      case 'splat': this.tone(120, 30, 0.35, 0.65); this.hiss(900, 200, 0.25, 0.35, 0.7, 'lowpass'); break;
      case 'bounce': this.tone(150 * r, 40, 0.25, 0.5); this.hiss(600, 150, 0.18, 0.25, 0.7, 'lowpass'); break;
      case 'thud': this.tone(90 * r, 35, 0.2, 0.25 * v + 0.05); break;
      case 'break': this.hiss(5200, 1400, 0.2, 0.22, 1.6); this.tone(620 * r, 1240, 0.16, 0.08, 'triangle'); this.tone(160, 60, 0.18, 0.25); break;
      case 'block': this.hiss(3200, 1800, 0.05, 0.2, 2); this.tone(420 * r, 300, 0.07, 0.1, 'square'); break;
      case 'parry':
        this.tone(880, 1320, 0.18, 0.16, 'triangle'); this.tone(1320, 1760, 0.3, 0.09, 'sine', 0.05);
        this.hiss(4200, 2000, 0.08, 0.2, 1.5);
        break;
      case 'dodge': this.hiss(1200, 4200, 0.25, 0.12, 1.5); this.tone(600, 900, 0.2, 0.04); break;
      case 'chase': this.hiss(400, 5200, 0.24, 0.16, 1.2); this.tone(220, 660, 0.2, 0.06, 'triangle'); break;
      case 'climb': this.tone(300 * r, 430, 0.06, 0.05, 'triangle'); break;
      case 'ko': this.tone(140, 30, 0.9, 0.7); this.hiss(800, 100, 0.6, 0.4, 0.7, 'lowpass'); break;
      case 'ult': this.tone(220, 880, 0.35, 0.12, 'sawtooth'); this.tone(440, 1320, 0.45, 0.08, 'triangle', 0.08); this.hiss(300, 6000, 0.5, 0.12, 0.8); break;
      case 'shock': this.tone(90 * r, 28, 0.45, 0.6); this.hiss(1200, 120, 0.4, 0.35, 0.7, 'lowpass'); break;
      case 'blink': this.hiss(6000, 800, 0.18, 0.12, 2); this.tone(900, 300, 0.15, 0.05, 'triangle'); break;
      case 'grab': this.tone(200 * r, 140, 0.1, 0.25, 'square'); break;
      case 'kunai': this.hiss(2500 * r, 6000, 0.1, 0.08, 3); break;
      case 'fire': this.hiss(900 * r, 300, 0.35, 0.22 * v + 0.05, 0.6, 'lowpass'); this.tone(160 * r, 70, 0.25, 0.12 * v); break;
      case 'boom': this.tone(110 * r, 28, 0.5, 0.6 * v + 0.1); this.hiss(1500, 90, 0.45, 0.4 * v + 0.1, 0.6, 'lowpass'); break;
      case 'zap': this.hiss(7000, 2500, 0.12, 0.25, 4); this.tone(1400 * r, 300, 0.14, 0.08, 'sawtooth'); break;
      case 'light': this.tone(660 * r, 990, 0.3, 0.08, 'triangle'); this.tone(990, 1320, 0.4, 0.05, 'sine', 0.06); this.hiss(4000, 7000, 0.25, 0.08, 2); break;
      case 'unlock':
        [523, 659, 784, 1047].forEach((f0, i) => this.tone(f0, f0 * 1.01, 0.32, 0.09, 'triangle', i * 0.08));
        this.tone(130, 65, 0.6, 0.35); this.hiss(300, 6000, 0.6, 0.12, 0.8);
        break;
    }
  }
}

// A short brush-stroke ribbon that follows a blade (base to tip) and fades fast.
export class Trail {
  constructor(scene, color = 0x15171f, n = 14) {
    this.n = n; this.pts = []; this.life = 0.18;
    this.p = new Float32Array(n * 6);
    this.c = new Float32Array(n * 8);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.c, 4));
    const idx = [];
    for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setIndex(idx);
    g.setDrawRange(0, 0);
    this.geo = g;
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 4;
    scene.add(this.mesh);
    this.col = new THREE.Color(color);
  }

  push(base, tip) {
    const last = this.pts[0];
    if (last && last.t.distanceToSquared(tip) < 0.0004) return;
    const pt = this.pts.length >= this.n ? this.pts.pop() : { b: new THREE.Vector3(), t: new THREE.Vector3(), age: 0 };
    pt.b.copy(base); pt.t.copy(tip); pt.age = 0;
    this.pts.unshift(pt);
  }

  cut() { this.cutting = true; }

  update(dt) {
    const pts = this.pts;
    for (const q of pts) q.age += dt;
    while (pts.length && pts[pts.length - 1].age > this.life) pts.pop();
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const q = pts[i], a = Math.max(0, 1 - q.age / this.life) * (1 - i / this.n) * 0.95;
      this.p.set([q.b.x, q.b.y, q.b.z, q.t.x, q.t.y, q.t.z], i * 6);
      this.c.set([this.col.r, this.col.g, this.col.b, a * 0.45, this.col.r, this.col.g, this.col.b, a], i * 8);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
    this.geo.setDrawRange(0, n >= 2 ? (n - 1) * 6 : 0);
  }
}
