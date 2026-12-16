// Things skill-tree perks put into the world: fireballs, light waves, shockwave rings, erupting
// lines, pillars, burning zones, sticky bombs, wind trails, and shadow clones.
//
// The fighter who made a hazard owns it. Its own game decides what it hits ("live"); on the other
// screen in an online match the same hazard is only drawn. Every hit goes through ctx.hit, which
// is the game's normal onHit (so it works online, burns, counts combos and so on).
//
// spec fields (all plain data so they can be sent online):
//   k      'proj' | 'ring' | 'line' | 'pillar' | 'zone' | 'bomb' | 'seg'
//   x,y,z  origin        dx,dz  flat direction (unit)     vy  vertical speed (proj)
//   mv     hit move name (moves.js)     ex  extra hit flags (burn, stun, ...)
//   look   visual style: fire, light, bolt, rock, smoke, wind, beam, boomer, fist, wave, bomb
//   sp range r R n gap dt life delay tick pierce ret   type-specific numbers
import * as THREE from 'three';

export const COL = {
  fire: 0xff7a1a, fire2: 0xffd23a, ember: 0xff4a12, light: 0xffe9a8, gold: 0xf2b705, holy: 0xfff4cf,
  bolt: 0xfff36a, teal: 0x4fd6c8, violet: 0x7b4dff, shadow: 0x2a1f4a, ink: 0x15171f, rock: 0x7a6a58,
  steel: 0xdfe3ea, red: 0xe0332b, beam: 0xd6ecff, smoke: 0x3a3d46,
};
const LOOK_COL = { fire: COL.fire, light: COL.holy, bolt: COL.bolt, rock: COL.rock, smoke: COL.smoke, wind: COL.teal, beam: COL.beam, gold: COL.gold, shadow: COL.violet, ink: COL.ink };

const GEO = {};
const geo = (k, f) => GEO[k] || (GEO[k] = f());
const MATS = {};
const basic = (c, op = 1) => {
  const k = `${c}_${op}`;
  return MATS[k] || (MATS[k] = new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1, side: THREE.DoubleSide }));
};
const UP = new THREE.Vector3(0, 1, 0);
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
const flatD = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);

// distance from point p to segment ab (flat)
function segDist(px, pz, ax, az, bx, bz) {
  const vx = bx - ax, vz = bz - az, l2 = vx * vx + vz * vz || 1e-6;
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / l2));
  return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
}

export class Hazards {
  // ctx: { hit(owner, target, mv, x, y, z, ex), status(owner, target, ex), foes(owner), fx, sfx, onEnd(h) }
  constructor(scene, world, ctx) {
    this.scene = scene; this.world = world; this.ctx = ctx;
    this.list = [];
  }

  spawn(owner, spec, live = true) {
    const h = { ...spec, owner, live, t: 0, hit: new Set(), done: false };
    h.dx = h.dx ?? 0; h.dz = h.dz ?? 0;
    h.px = h.x; h.py = h.y; h.pz = h.z;
    h.obj = this.build(h);
    if (h.obj) this.scene.add(h.obj);
    this.list.push(h);
    return h;
  }

  clear(owner) {
    for (const h of this.list) if (!owner || h.owner === owner) this.kill(h);
    this.list = this.list.filter((h) => !h.done);
  }

  kill(h) {
    if (h.done) return;
    h.done = true;
    if (h.obj) { this.scene.remove(h.obj); h.obj = null; }
    this.ctx.onEnd?.(h);
  }

  // ---------- visuals ----------
  build(h) {
    const g = new THREE.Group();
    const col = LOOK_COL[h.look] ?? COL.fire;
    if (h.k === 'proj') {
      if (h.look === 'fist') {
        g.add(new THREE.Mesh(geo('fistCore', () => new THREE.SphereGeometry(0.24, 12, 10)), basic(COL.fire2)));
        g.add(new THREE.Mesh(geo('fistOut', () => new THREE.SphereGeometry(0.4, 12, 10)), basic(COL.fire, 0.55)));
        const knuckles = new THREE.Mesh(geo('fistK', () => new THREE.BoxGeometry(0.5, 0.18, 0.2)), basic(COL.ember, 0.8));
        knuckles.position.z = 0.25; g.add(knuckles);
      } else if (h.look === 'wave' || h.look === 'beamWave') {
        const m = new THREE.Mesh(geo('crescent', () => new THREE.TorusGeometry(0.95, 0.09, 6, 22, Math.PI)), basic(h.look === 'beamWave' ? COL.beam : COL.holy, 0.9));
        m.rotation.z = Math.PI / 2; // an upright arc, facing the way it flies
        g.add(m);
        const glow = new THREE.Mesh(geo('crescentG', () => new THREE.TorusGeometry(0.95, 0.22, 6, 22, Math.PI)), basic(COL.gold, 0.25));
        glow.rotation.z = Math.PI / 2; g.add(glow);
      } else if (h.look === 'beam') {
        const m = new THREE.Mesh(geo('beam', () => new THREE.CylinderGeometry(0.08, 0.08, 2.4, 8)), basic(0xffffff));
        m.rotation.x = Math.PI / 2; g.add(m);
        const o = new THREE.Mesh(geo('beamO', () => new THREE.CylinderGeometry(0.22, 0.22, 2.6, 10)), basic(COL.beam, 0.45));
        o.rotation.x = Math.PI / 2; g.add(o);
      } else if (h.look === 'boomer') {
        const disk = new THREE.Mesh(geo('bmr', () => new THREE.CylinderGeometry(0.34, 0.34, 0.07, 22)), basic(COL.steel));
        const rim = new THREE.Mesh(geo('bmrR', () => new THREE.TorusGeometry(0.34, 0.04, 6, 22)), basic(COL.gold));
        rim.rotation.x = Math.PI / 2;
        const spin = new THREE.Group(); spin.add(disk, rim); g.add(spin); g.userData.spin = spin;
      } else {
        g.add(new THREE.Mesh(geo('orb', () => new THREE.SphereGeometry(0.25, 10, 8)), basic(col)));
      }
      g.position.set(h.x, h.y, h.z);
      g.lookAt(tmpV.set(h.x + h.dx, h.y + (h.vy || 0) * 0.05, h.z + h.dz));
      return g;
    }
    if (h.k === 'ring') {
      const m = new THREE.Mesh(geo('hzRing', () => { const r = new THREE.RingGeometry(0.82, 1, 48); r.rotateX(-Math.PI / 2); return r; }), basic(col, 0.85));
      g.add(m);
      if (h.look === 'fire') {
        const inner = new THREE.Mesh(geo('hzRingF', () => { const r = new THREE.RingGeometry(0.62, 0.82, 48); r.rotateX(-Math.PI / 2); return r; }), basic(COL.fire2, 0.6));
        g.add(inner);
      }
      g.position.set(h.x, h.y + 0.06, h.z);
      g.scale.setScalar(0.01);
      return g;
    }
    if (h.k === 'line') {
      h.spikes = [];
      for (let i = 0; i < h.n; i++) {
        const s = new THREE.Group();
        const c = new THREE.Mesh(geo('spike', () => new THREE.ConeGeometry(0.42, 1.6, 6)), basic(col));
        c.position.y = 0.8;
        const c2 = new THREE.Mesh(geo('spike2', () => new THREE.ConeGeometry(0.26, 1.1, 5)), basic(h.look === 'rock' ? 0x9b8a74 : COL.fire2));
        c2.position.set(0.32, 0.55, 0.1); c2.rotation.z = -0.4;
        s.add(c, c2);
        s.position.set(h.x + h.dx * h.gap * (i + 1), h.y, h.z + h.dz * h.gap * (i + 1));
        s.rotation.y = Math.random() * 6.28;
        s.scale.set(1, 0.01, 1);
        s.visible = false;
        g.add(s); h.spikes.push(s);
      }
      return g;
    }
    if (h.k === 'pillar') {
      if (h.look === 'bolt') {
        // a zigzag lightning bolt from the sky
        let px = 0, pz = 0, py = 13;
        const mat = basic(COL.bolt);
        for (let i = 0; i < 7; i++) {
          const nx = (Math.random() - 0.5) * 1.2, nz = (Math.random() - 0.5) * 1.2, ny = py - 13 / 7;
          const seg = new THREE.Mesh(geo('boltSeg', () => new THREE.BoxGeometry(0.12, 1, 0.12)), mat);
          tmpV.set(nx - px, ny - py, nz - pz);
          const len = tmpV.length();
          seg.position.set((px + nx) / 2, (py + ny) / 2, (pz + nz) / 2);
          seg.quaternion.setFromUnitVectors(UP, tmpV.normalize());
          seg.scale.set(1, len, 1);
          g.add(seg);
          px = nx; pz = nz; py = ny;
        }
        const flash = new THREE.Mesh(geo('boltFlash', () => new THREE.SphereGeometry(0.9, 10, 8)), basic(COL.bolt, 0.5));
        g.add(flash);
      } else {
        const c = new THREE.Mesh(geo('pillar', () => new THREE.CylinderGeometry(0.75, 1, 9, 18, 1, true)), basic(col, 0.45));
        c.position.y = 4.5;
        const core = new THREE.Mesh(geo('pillarC', () => new THREE.CylinderGeometry(0.35, 0.55, 9, 12, 1, true)), basic(h.look === 'fire' ? COL.fire2 : 0xffffff, 0.6));
        core.position.y = 4.5;
        g.add(c, core);
      }
      g.position.set(h.x, h.y, h.z);
      g.scale.set(h.r / 1.2, 0.01, h.r / 1.2);
      g.visible = !(h.delay > 0);
      return g;
    }
    if (h.k === 'zone') {
      if (h.look === 'smoke') return null; // drawn with puffs
      const ring = new THREE.Mesh(geo('zoneR', () => { const r = new THREE.RingGeometry(0.88, 1, 48); r.rotateX(-Math.PI / 2); return r; }), basic(col, 0.9));
      const disc = new THREE.Mesh(geo('zoneD', () => { const r = new THREE.CircleGeometry(1, 40); r.rotateX(-Math.PI / 2); return r; }), basic(col, 0.22));
      g.add(ring, disc);
      g.position.set(h.x, h.y + 0.05, h.z);
      g.scale.setScalar(h.r);
      return g;
    }
    if (h.k === 'bomb') {
      const k = new THREE.Mesh(geo('bombK', () => new THREE.ConeGeometry(0.06, 0.4, 6)), basic(COL.ink));
      k.rotation.x = Math.PI / 2;
      const glow = new THREE.Mesh(geo('bombG', () => new THREE.SphereGeometry(0.16, 8, 6)), basic(COL.red, 0.85));
      glow.position.z = -0.2;
      g.add(k, glow); g.userData.glow = glow;
      return g;
    }
    if (h.k === 'seg') {
      const len = flatD(h.x, h.z, h.x2, h.z2) || 0.01;
      const m = new THREE.Mesh(geo('segP', () => new THREE.PlaneGeometry(1, 1)), basic(col, 0.6));
      m.scale.set(len, 0.9, 1);
      g.add(m);
      const m2 = new THREE.Mesh(geo('segP', () => new THREE.PlaneGeometry(1, 1)), basic(COL.ink, 0.35));
      m2.scale.set(len, 0.25, 1); m2.position.y = -0.3;
      g.add(m2);
      g.position.set((h.x + h.x2) / 2, h.y + 1, (h.z + h.z2) / 2);
      g.rotation.y = Math.atan2(-(h.z2 - h.z), h.x2 - h.x);
      return g;
    }
    return null;
  }

  // ---------- simulation ----------
  update(dt) {
    if (dt <= 0) return;
    const ctx = this.ctx, w = this.world;
    for (const h of this.list) {
      if (h.done) continue;
      if (h.delay > 0) { h.delay -= dt; if (h.delay > 0) continue; if (h.obj) h.obj.visible = true; h.t = 0; this.onStart(h); }
      h.t += dt;
      const foes = h.live ? ctx.foes(h.owner) : [];
      const tryHit = (t, x, y, z, mv = h.mv, ex = h.ex) => {
        if (!t || h.hit.has(t) || !t.hittable()) return false;
        h.hit.add(t);
        ctx.hit(h.owner, t, mv, x, y, z, { ...(ex || {}), src: 'hz' });
        return true;
      };
      switch (h.k) {
        case 'proj': {
          if (h.ret && !h.back && h.t >= h.range / h.sp / 2) { h.back = true; h.hit.clear(); }
          if (h.back) {
            // boomerang: home in on the owner's chest
            const o = h.owner.pos;
            tmpV.set(o.x - h.px, o.y + 1.1 - h.py, o.z - h.pz);
            const l = tmpV.length() || 1;
            if (l < 0.9 || h.t > 3) { this.kill(h); break; }
            h.dx = tmpV.x / l; h.dz = tmpV.z / l; h.vyN = tmpV.y / l;
          }
          const sp = h.sp;
          h.px += h.dx * sp * dt; h.pz += h.dz * sp * dt; h.py += (h.back ? (h.vyN || 0) * sp : (h.vy || 0)) * dt;
          if (h.obj) {
            h.obj.position.set(h.px, h.py, h.pz);
            if (h.obj.userData.spin) h.obj.userData.spin.rotation.y += dt * 25;
            else h.obj.lookAt(tmpV2.set(h.px + h.dx, h.py, h.pz + h.dz));
            if (h.look === 'fist' && Math.random() < dt * 25) ctx.fx.puff(h.px, h.py - 0.2, h.pz, 0.35, 1, COL.fire, 0.4);
          }
          // walls and blocks stop it (boomerangs and beams fly over blocks lower than them)
          const lim = w.half - 0.1;
          let stop = Math.abs(h.px) > lim || Math.abs(h.pz) > lim || h.py < 0.05;
          if (!stop && !h.ret) for (const b of w.boxes) if (h.px > b.minX && h.px < b.maxX && h.pz > b.minZ && h.pz < b.maxZ && h.py < b.maxY) { stop = true; break; }
          if (!h.ret && h.t * sp >= h.range) stop = true;
          if (!stop) for (const t of foes) {
            if (h.hit.has(t) || !t.hittable()) continue;
            if (t.hurtDist(h.px, h.py, h.pz) >= h.r + 0.42 * t.scale) continue;
            if (t.iframes > 0) { h.hit.add(t); ctx.dodge?.(t, h.owner); continue; }
            if (ctx.walls?.(t, h)) { stop = !h.ret; h.hit.add(t); break; } // a Fortress dome stops it
            tryHit(t, h.px, h.py, h.pz);
            if (!h.pierce && !h.ret) { stop = true; break; }
          }
          if (stop) {
            if (h.look === 'fist') { ctx.fx.puff(h.px, h.py, h.pz, 0.8, 4, COL.fire, 0.6); ctx.fx.ring(h.px, h.py, h.pz, 1.2, COL.fire); }
            if (h.ret) { h.back = true; } else this.kill(h);
          }
          break;
        }
        case 'ring': {
          const k = Math.min(1, h.t / h.life);
          const r0 = h.r0 || 0, rad = r0 + (h.R - r0) * Math.sqrt(k), prev = h.prevR ?? r0;
          h.prevR = rad;
          if (h.obj) {
            h.obj.scale.setScalar(Math.max(0.01, rad));
            const op = Math.round(0.85 * (1 - k * k) * 10) / 10;
            h.obj.children[0].material = basic(LOOK_COL[h.look] ?? COL.fire, Math.max(0.1, op));
          }
          if (h.look === 'fire' && Math.random() < dt * 40) {
            const a = Math.random() * 6.28;
            ctx.fx.puff(h.x + Math.cos(a) * rad, h.y + 0.2, h.z + Math.sin(a) * rad, 0.45, 1, Math.random() < 0.5 ? COL.fire : COL.fire2, 0.5);
          }
          for (const t of foes) {
            const d = flatD(t.pos.x, t.pos.z, h.x, h.z), dy = t.pos.y - h.y;
            if (d <= rad + 0.6 && d >= prev - 0.9 && dy > -0.8 && dy < (h.hy || 1.8)) tryHit(t, t.pos.x, t.pos.y + 1, t.pos.z);
          }
          if (h.t >= h.life) this.kill(h);
          break;
        }
        case 'line': {
          const due = Math.min(h.n, Math.floor(h.t / h.dt) + 1);
          h.up = h.up || 0;
          while (h.up < due) {
            const i = h.up++;
            const x = h.x + h.dx * h.gap * (i + 1), z = h.z + h.dz * h.gap * (i + 1);
            if (Math.abs(x) > w.half - 0.5 || Math.abs(z) > w.half - 0.5) { h.up = h.n; break; }
            const gy = w.groundAt(x, z, 0.05, h.y + 0.5);
            const s = h.spikes && h.spikes[i];
            if (s) { s.position.set(x, gy, z); s.visible = true; s.userData.t0 = h.t; }
            ctx.fx.decal(x, gy, z, 0, 1, 0, 0.5 + Math.random() * 0.3, COL.ink);
            if (Math.random() < 0.6) ctx.fx.puff(x, gy + 0.3, z, 0.6, 2, h.look === 'rock' ? 0x8a7a66 : COL.fire, 0.5);
            ctx.sfx('shock', 0.4);
            for (const t of foes) {
              const d = flatD(t.pos.x, t.pos.z, x, z), dy = t.pos.y - gy;
              if (d < h.r && dy > -0.6 && dy < 2.2) tryHit(t, t.pos.x, t.pos.y + 0.8, t.pos.z);
            }
          }
          if (h.spikes) for (const s of h.spikes) {
            if (!s.visible) continue;
            const a = h.t - s.userData.t0;
            const up = a < 0.08 ? a / 0.08 : a < 0.45 ? 1 : Math.max(0.01, 1 - (a - 0.45) / 0.3);
            s.scale.set(1, Math.max(0.01, up), 1);
          }
          if (h.t > h.n * h.dt + 0.8) this.kill(h);
          break;
        }
        case 'pillar': {
          if (!h.fired) {
            h.fired = true;
            ctx.sfx(h.look === 'bolt' ? 'zap' : h.look === 'fire' ? 'fire' : 'light', 1);
            ctx.fx.ring(h.x, h.y + 0.8, h.z, 1.8, LOOK_COL[h.look] ?? COL.fire);
            if (h.look === 'fire') ctx.fx.puff(h.x, h.y + 0.5, h.z, 1.2, 5, COL.fire, 0.8);
            for (const t of foes) {
              const d = flatD(t.pos.x, t.pos.z, h.x, h.z), dy = t.pos.y - h.y;
              if (d < h.r && dy > -1 && dy < (h.hy || 5)) tryHit(t, t.pos.x, t.pos.y + 1, t.pos.z);
            }
          }
          const L = h.life || 0.5, k = h.t / L;
          if (h.obj) {
            if (h.look === 'bolt') { h.obj.visible = Math.sin(h.t * 80) > -0.3; h.obj.scale.set(1, 1, 1); }
            else {
              const up = k < 0.15 ? k / 0.15 : 1;
              const s = (h.r / 1.2) * (k > 0.6 ? Math.max(0.01, 1 - (k - 0.6) / 0.4) : 1);
              h.obj.scale.set(s, Math.max(0.01, up), s);
            }
          }
          if (h.t >= L) this.kill(h);
          break;
        }
        case 'zone': {
          if (h.look === 'smoke') {
            if (Math.random() < dt * 14) ctx.fx.puff(h.x + (Math.random() - 0.5) * h.r, h.y + 0.3, h.z + (Math.random() - 0.5) * h.r, 0.9, 1, COL.smoke, 0.9);
          } else if (h.obj) {
            const fade = h.t > h.life - 0.4 ? Math.max(0, (h.life - h.t) / 0.4) : 1;
            h.obj.scale.setScalar(h.r * (1 + 0.04 * Math.sin(h.t * 12)));
            h.obj.children[0].material = basic(LOOK_COL[h.look] ?? COL.gold, Math.round(0.9 * fade * 10) / 10);
            if (Math.random() < dt * 10) {
              const a = Math.random() * 6.28, rr = Math.random() * h.r;
              ctx.fx.puff(h.x + Math.cos(a) * rr, h.y + 0.2, h.z + Math.sin(a) * rr, 0.35, 1, h.look === 'fire' ? COL.fire : COL.holy, 0.5);
            }
          }
          h.tickT = (h.tickT ?? 0) - dt;
          if (h.tickT <= 0) {
            h.tickT = h.tick || 0.5;
            for (const t of foes) {
              const d = flatD(t.pos.x, t.pos.z, h.x, h.z), dy = t.pos.y - h.y;
              if (d > h.r || dy < -0.6 || dy > 2.2) continue;
              if (h.mv) { if (t.hittable() && t.iframes <= 0) ctx.hit(h.owner, t, h.mv, t.pos.x, t.pos.y + 0.6, t.pos.z, { ...(h.ex || {}), src: 'hz' }); }
              else ctx.status(h.owner, t, h.ex || {});
            }
          }
          if (h.t >= h.life) this.kill(h);
          break;
        }
        case 'bomb': {
          const t = h.on;
          if (t && !t.ko) { t.chest(tmpV); h.px = tmpV.x + (h.ox || 0); h.py = tmpV.y + (h.oy || 0); h.pz = tmpV.z + (h.oz || 0); }
          if (h.obj) {
            h.obj.position.set(h.px, h.py, h.pz);
            h.obj.rotation.y = h.yaw || 0;
            h.obj.userData.glow.scale.setScalar(1 + 0.5 * Math.max(0, Math.sin(h.t * (10 + h.t * 30))));
          }
          if (h.t >= h.life) {
            ctx.fx.ring(h.px, h.py, h.pz, 2, COL.fire);
            ctx.fx.ring(h.px, h.py, h.pz, 1.3, COL.ink);
            ctx.fx.puff(h.px, h.py - 0.4, h.pz, 1.1, 5, COL.fire, 0.7);
            ctx.sfx('boom', 0.8);
            for (const f of foes) {
              if (f === t || Math.hypot(f.pos.x - h.px, f.pos.y + 1 - h.py, f.pos.z - h.pz) < h.r) {
                if (f.hittable() && f.iframes <= 0) ctx.hit(h.owner, f, h.mv, h.px, h.py, h.pz, { ...(h.ex || {}), src: 'hz' });
              }
            }
            this.kill(h);
          }
          break;
        }
        case 'seg': {
          if (h.obj) for (const c of h.obj.children) c.material = basic(c.material.color.getHex(), Math.max(0, Math.round(0.6 * (1 - h.t / h.life) * 10) / 10));
          for (const t of foes) {
            const dy = t.pos.y - h.y;
            if (dy < -0.8 || dy > 2.4) continue;
            if (segDist(t.pos.x, t.pos.z, h.x, h.z, h.x2, h.z2) < h.r) tryHit(t, t.pos.x, t.pos.y + 1, t.pos.z);
          }
          if (h.t >= h.life) this.kill(h);
          break;
        }
      }
    }
    if (this.list.some((h) => h.done)) this.list = this.list.filter((h) => !h.done);
  }

  onStart(h) {
    if (h.k === 'pillar' && h.obj) h.obj.visible = true;
  }

}

// ---------- shadow clones ----------
// A clone is drawn by copying its owner's current pose to another spot, so it always moves the
// way its owner moves. Live clones (on the owner's own screen) also copy the owner's attacks.
const CLONE_MAT = new THREE.MeshBasicMaterial({ color: 0x3b2a6e, transparent: true, opacity: 0.6, depthWrite: false });
// kinds: 'army' (Shadow Army, permanent, at most one per side), 'step' (Shadow Clone, only one at a time),
// 'dance' (Shadow Dance, lasts for the Ultimate only). Hard cap per fighter so nothing can stack up.
const MAX_CLONES = 5;

export class Clones {
  constructor(scene) { this.scene = scene; this.list = []; this.m = new THREE.Matrix4(); this.m2 = new THREE.Matrix4(); }

  // opts: x, z, y, yaw, life, uses, power, follow (stays with the owner), side (-1 / 1), live, tgt, kind
  spawn(owner, opts) {
    const kind = opts.kind || 'step';
    const mine = () => this.list.filter((c) => c.owner === owner && !c.dead);
    // an army clone on this side already exists: keep it
    if (kind === 'army') { const same = mine().find((c) => c.kind === 'army' && c.side === (opts.side || 1)); if (same) return same; }
    // a new Shadow Step clone replaces the previous one; a new Dance replaces the last Dance
    if (kind === 'step' || kind === 'dance') for (const c of mine()) if (c.kind === kind && (kind === 'step' || c.side === (opts.side || 1))) this.remove(c);
    // hard cap: drop the oldest non-army clones first
    let have = mine();
    while (have.length >= MAX_CLONES) {
      const old = have.find((c) => c.kind !== 'army') || have[0];
      this.remove(old);
      have = mine();
    }
    const meshes = owner.meshes.map((src) => {
      const mm = new THREE.Mesh(src.geometry, CLONE_MAT);
      mm.matrixAutoUpdate = false; mm.frustumCulled = false;
      this.scene.add(mm);
      return mm;
    });
    const c = {
      owner, meshes, pos: new THREE.Vector3(opts.x, opts.y ?? owner.pos.y, opts.z), yaw: opts.yaw ?? owner.yaw,
      life: opts.life ?? 5, uses: opts.uses ?? 3, power: opts.power ?? 0.5, follow: !!opts.follow, side: opts.side || 1,
      live: opts.live !== false, tgt: opts.tgt || null, t: 0, lunge: 0, alpha: 0, kind,
    };
    this.list.push(c);
    return c;
  }

  remove(c) {
    for (const mm of c.meshes) this.scene.remove(mm);
    c.dead = true;
  }

  clear(owner) {
    for (const c of this.list) if (!owner || c.owner === owner) this.remove(c);
    this.list = this.list.filter((c) => !c.dead);
  }

  count(owner, follow) { return this.list.filter((c) => c.owner === owner && !c.dead && (follow === undefined || c.follow === follow)).length; }
  countKind(owner, kind) { return this.list.filter((c) => c.owner === owner && !c.dead && c.kind === kind).length; }
  // remove every clone of an owner except its permanent army (wave cleared, Ultimate over and so on)
  clearTemp(owner) {
    for (const c of this.list) if ((!owner || c.owner === owner) && c.kind !== 'army') this.remove(c);
    this.list = this.list.filter((c) => !c.dead);
  }

  // the owner started an attack: live clones copy it on whatever is nearest to them
  copy(owner, m, foes, hit, later) {
    for (const c of this.list) {
      if (c.dead || c.owner !== owner || !c.live || c.uses <= 0) continue;
      if (c.kind !== 'army') c.uses--;
      const tgt = nearest(c.pos, foes, 3.2);
      if (!tgt) continue;
      c.tgt = tgt; c.lunge = 0.18;
      const delay = (m.t ? m.t[0] : 0.05) + 0.03;
      later(delay, () => {
        if (c.dead || !tgt.hittable() || tgt.iframes > 0) return;
        if (Math.hypot(tgt.pos.x - c.pos.x, tgt.pos.z - c.pos.z) > 2.6 || Math.abs(tgt.pos.y - c.pos.y) > 2) return;
        hit(owner, tgt, m.name, tgt.pos.x, tgt.pos.y + 1.1, tgt.pos.z, { mul: c.power, src: 'clone' });
      });
    }
  }

  update(dt, foes) {
    for (const c of this.list) {
      if (c.dead) continue;
      const o = c.owner;
      c.t += dt;
      c.life -= dt; // every clone runs out (the army's life is effectively endless)
      const spent = c.kind === 'step' && c.uses <= 0 && c.lunge <= 0 && c.t > 0.4;
      if (c.life <= 0 || spent || o.ko || !o.root.visible) { this.remove(c); continue; }
      // where to stand
      let tx, tz, ty = o.pos.y, face = o.yaw;
      const fs = foes ? foes(o) : [];
      const tgt = c.tgt && !c.tgt.ko && fs.includes(c.tgt) ? c.tgt : nearest(c.pos, fs, 9);
      if (c.follow && (!tgt || Math.hypot(tgt.pos.x - o.pos.x, tgt.pos.z - o.pos.z) > 6)) {
        // trail behind the owner, one on each side
        const d = o.dir;
        tx = o.pos.x - d.x * 1.3 + d.z * c.side * 1.1; tz = o.pos.z - d.z * 1.3 - d.x * c.side * 1.1;
      } else if (tgt) {
        // flank the target from the side opposite the owner (or each side for an army)
        const ax = tgt.pos.x - o.pos.x, az = tgt.pos.z - o.pos.z, l = Math.hypot(ax, az) || 1;
        const px = -az / l, pz = ax / l;
        const k = c.follow ? c.side : 1;
        tx = tgt.pos.x + px * 1.4 * k + (ax / l) * 0.3; tz = tgt.pos.z + pz * 1.4 * k + (az / l) * 0.3;
        ty = tgt.pos.y;
        face = Math.atan2(tgt.pos.x - c.pos.x, tgt.pos.z - c.pos.z);
      } else { tx = c.pos.x; tz = c.pos.z; }
      const rate = c.lunge > 0 ? 20 : 7;
      c.lunge -= dt;
      const k = 1 - Math.exp(-rate * dt);
      c.pos.x += (tx - c.pos.x) * k; c.pos.z += (tz - c.pos.z) * k; c.pos.y += (ty - c.pos.y) * k;
      c.yaw = face;
      c.alpha = Math.min(1, c.alpha + dt * 4);
      // draw: owner's pose, moved to the clone's spot and turned to its facing
      this.m.makeTranslation(-o.pos.x, -o.pos.y, -o.pos.z);
      this.m2.makeRotationY(c.yaw - o.yaw).multiply(this.m);
      this.m.makeTranslation(c.pos.x, c.pos.y, c.pos.z).multiply(this.m2);
      o.root.updateMatrixWorld(true);
      o.meshes.forEach((src, i) => {
        const mm = c.meshes[i];
        mm.matrix.multiplyMatrices(this.m, src.matrixWorld);
        mm.matrixWorldNeedsUpdate = true;
        mm.visible = o.root.visible;
      });
    }
    if (this.list.some((c) => c.dead)) this.list = this.list.filter((c) => !c.dead);
  }
}

function nearest(pos, list, max) {
  let best = null, bd = max;
  for (const t of list || []) {
    if (!t || t.ko) continue;
    const d = Math.hypot(t.pos.x - pos.x, t.pos.z - pos.z);
    if (d < bd) { bd = d; best = t; }
  }
  return best;
}
