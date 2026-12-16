import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const tmp = new THREE.Vector3();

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
    this.ghostSets = new Map();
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
    r.m.material.color.setHex(color);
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
      case 'block': this.hiss(3200, 1800, 0.05, 0.2, 2); this.tone(420 * r, 300, 0.07, 0.1, 'square'); break;
      case 'parry':
        this.tone(880, 1320, 0.18, 0.16, 'triangle'); this.tone(1320, 1760, 0.3, 0.09, 'sine', 0.05);
        this.hiss(4200, 2000, 0.08, 0.2, 1.5);
        break;
      case 'dodge': this.hiss(1200, 4200, 0.25, 0.12, 1.5); this.tone(600, 900, 0.2, 0.04); break;
      case 'chase': this.hiss(400, 5200, 0.24, 0.16, 1.2); this.tone(220, 660, 0.2, 0.06, 'triangle'); break;
      case 'climb': this.tone(300 * r, 430, 0.06, 0.05, 'triangle'); break;
      case 'ko': this.tone(140, 30, 0.9, 0.7); this.hiss(800, 100, 0.6, 0.4, 0.7, 'lowpass'); break;
    }
  }
}
