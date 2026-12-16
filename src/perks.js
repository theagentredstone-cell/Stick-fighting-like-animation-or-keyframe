// What skill-tree nodes DO. Each node id has behavior hooked into the fighter, its abilities and
// the game's hit rules. Hits made by perks go through the game's normal onHit, so they work in
// duels, waves and online (the fighter who owns the perk decides what it hits).
//
// Hooks called from elsewhere:
//   extras(att, target, m)          flags for a hit: burn, stun, mark, boom, bowl, kbMul, ...
//   landed(att, target, m, ex, x,y,z)   one of my hits landed
//   attack(f, name, m)               f started a basic attack
//   ev(f, name, data)                ability moments: poundLand, rageEnd, kunaiThrow, stepDone, ult, ...
//   blocked(def, att, dmg) / parried(def, att)
//   land(f, vy)                      landed from a jump or fall
//   impact(victim)                   a thrown, explosive victim hit a wall or the floor
//   update(f, dt)                    every simulated fighter, every step
import { COL } from './hazards.js';
import { ABILITIES } from './abilities.js';

export class Perks {
  // ctx: spawn(owner, spec), hit(att, target, mv, x, y, z, ex), foes(f), later(dt, fn), fx, sfx(name, v),
  //      callout(text, color), cam, colorOf(f), boomRemote(victim)
  constructor(ctx) { this.c = ctx; }
  has(f, id) { return !!(f && f.perks && f.perks.has(id)); }

  // ---------- hit flags ----------
  extras(att, target, m) {
    const ex = {};
    if (!att || !att.perks || !att.perks.size) return ex;
    if (this.has(att, 'b_burn')) ex.burn = 2;
    if (this.has(att, 'b_giant')) ex.kbMul = 1.2;
    if (m.grab) {
      if (this.has(att, 'b_boom')) ex.boom = 1;
      if (this.has(att, 'b_bowl')) { ex.bowl = 1; ex.kbMul = (ex.kbMul || 1) * 1.6; }
    }
    return ex;
  }

  // ---------- one of my hits landed ----------
  landed(att, target, m, ex, x, y, z) {
    if (!att.perks || !att.perks.size) return;
    const c = this.c;
    if (this.has(att, 'b_burn')) c.fx.puff(x, y, z, 0.45, 2, Math.random() < 0.5 ? COL.fire : COL.fire2, 0.45);
    if (ex && ex.src) return; // hits made by perks don't set off more perks
    // Piledriver: the air combo's slam turns into a grab and a dive
    if (this.has(att, 'b_pile') && m.slam && m.air && att.state === 'attack' && !att.puppetMode && target.hittable() && !target.ko) {
      att.startSkill(ABILITIES.pile, target, c.game);
    }
  }

  // ---------- f started a basic attack ----------
  attack(f, name, m) {
    if (!f.perks || !f.perks.size) return;
    const c = this.c;
    const basicGround = !m.air && name !== f.cls.moves.dash && m.lunge !== undefined && name !== 'counterPunch' && name !== 'riposte';
    // Heat Wave: every third ground attack also throws a flaming fist
    if (basicGround && this.has(f, 'b_heat')) {
      f.heatN = (f.heatN || 0) + 1;
      if (f.heatN % 3 === 0) {
        c.later(m.t[0], () => {
          if (f.ko) return;
          const d = f.dir, k = f.scale;
          c.spawn(f, { k: 'proj', look: 'fist', x: f.pos.x + d.x * 0.6 * k, y: f.pos.y + 1.3 * k, z: f.pos.z + d.z * 0.6 * k, dx: d.x, dz: d.z,
            sp: 22, range: 13, r: 0.55, mv: 'fireFist' });
          c.sfx('fire', 0.7);
        });
      }
    }
    // Flame Uppercut: the ground launcher erupts into a fire pillar
    if (basicGround && m.launch && this.has(f, 'b_pillar')) {
      c.later(m.t[0] + 0.05, () => {
        if (f.ko || f.state !== 'attack') return;
        const d = f.dir, k = f.scale, R = (m.reach || 1.2) * k + 0.2;
        c.spawn(f, { k: 'pillar', look: 'fire', x: f.pos.x + d.x * R, y: f.pos.y, z: f.pos.z + d.z * R, r: 2.4, life: 0.55, mv: 'firePillar' });
        c.cam.addTrauma(0.3);
      });
    }
  }

  // ---------- ability moments ----------
  ev(f, name, data = {}) {
    if (!f.perks || !f.perks.size) return;
    const c = this.c;
    if (name === 'poundLand') {
      if (this.has(f, 'b_ring')) {
        c.spawn(f, { k: 'ring', look: 'fire', x: data.x, y: data.y, z: data.z, r0: data.R, R: 7.5, life: 0.65, mv: 'fireRing' });
        c.sfx('fire', 1);
      }
      if (this.has(f, 'b_earth')) {
        const d = f.dir;
        c.spawn(f, { k: 'line', look: 'rock', x: data.x, y: data.y, z: data.z, dx: d.x, dz: d.z, n: 9, gap: 1.45, dt: 0.055, r: 1.35, mv: 'quakeSpike' });
        c.cam.addTrauma(0.4);
      }
    } else if (name === 'rageEnd' && this.has(f, 'b_volcano')) {
      for (let i = 0; i < 5; i++) {
        const a = f.yaw + (i / 5) * Math.PI * 2;
        c.spawn(f, { k: 'pillar', look: 'fire', x: f.pos.x + Math.sin(a) * 2.8, y: f.pos.y, z: f.pos.z + Math.cos(a) * 2.8, r: 1.9, life: 0.6, delay: 0.05 + i * 0.07, mv: 'volcano' });
      }
      c.cam.addTrauma(0.5);
      c.callout('Volcano!', '#ff7a1a');
    } else if (name === 'quake') {
      c.spawn(f, { k: 'ring', look: 'rock', x: f.pos.x, y: f.pos.y, z: f.pos.z, r0: 0.4, R: 3.2, life: 0.22, mv: 'quakeStep', hy: 1.2 });
      c.fx.shock(f.pos.x, f.pos.y, f.pos.z, 3, false);
      c.cam.addTrauma(0.3);
      c.sfx('shock', 0.6);
    }
  }

  // ---------- defense ----------
  blocked(def, att, dmg) {
    if (!def.perks || !def.perks.size) return;
    // Counterpunch: blocking punches right back
    if (this.has(def, 'b_counter') && def.counterCd <= 0 && att && !att.ko) {
      def.counterCd = 0.7; def.counterT = 0.05; def.counterFoe = att; def.counterMove = 'counterPunch';
    }
  }
  parried() {}

  // ---------- movement ----------
  land(f, vy) {
    if (this.has(f, 'b_quake') && -vy > 9 && f.quakeCd <= 0) { f.quakeCd = 0.6; this.ev(f, 'quake'); }
  }

  // Explosive Throw: a thrown victim hit a wall or the floor
  impact(v) {
    const c = this.c, by = v.boomBy;
    v.boomT = 0;
    c.fx.ring(v.pos.x, v.pos.y + 0.8, v.pos.z, 2.6, COL.fire);
    c.fx.ring(v.pos.x, v.pos.y + 0.8, v.pos.z, 1.6, COL.ink);
    c.fx.puff(v.pos.x, v.pos.y + 0.4, v.pos.z, 1.3, 6, COL.fire, 0.7);
    c.sfx('boom', 1);
    c.cam.addTrauma(0.45);
    c.hurt(v, 6);
    if (by && !by.puppetMode) {
      c.spawn(by, { k: 'ring', look: 'fire', x: v.pos.x, y: v.pos.y, z: v.pos.z, r0: 0.3, R: 3, life: 0.25, mv: 'boomBlast' });
    } else c.boomRemote?.(v);
  }

  // Bowling: a thrown victim knocks down whoever it crashes into
  bowl(v) {
    const c = this.c, by = v.bowlBy;
    if (!by) return;
    v.bowled = v.bowled || new Set();
    for (const o of c.foes(by)) {
      if (o === v || v.bowled.has(o) || !o.hittable()) continue;
      if (Math.hypot(o.pos.x - v.pos.x, o.pos.z - v.pos.z) < 1.3 * Math.max(1, o.scale) && Math.abs(o.pos.y - v.pos.y) < 1.6) {
        v.bowled.add(o);
        c.hit(by, o, 'bowlHit', o.pos.x, o.pos.y + 1, o.pos.z, { src: 'perk' });
      }
    }
  }

  // ---------- every step, for fighters simulated here ----------
  update(f, dt) {
    if (f.bowlT > 0 && f.state === 'launched') this.bowl(f);
  }

  // Phoenix: rose from a K.O.
  phoenix(f) {
    const c = this.c;
    c.spawn(f, { k: 'ring', look: 'fire', x: f.pos.x, y: f.pos.y, z: f.pos.z, r0: 0.3, R: 5.5, life: 0.4, mv: 'phoenixNova' });
    for (let i = 0; i < 3; i++) c.fx.puff(f.pos.x, f.pos.y + 0.6 + i * 0.5, f.pos.z, 1.6, 5, i % 2 ? COL.fire2 : COL.fire, 1);
    c.fx.ring(f.pos.x, f.pos.y + 1.2, f.pos.z, 3.2, COL.fire);
    c.cam.addTrauma(0.7); c.cam.fovKick = -8;
    c.sfx('fire', 1); c.sfx('ult', 1);
    c.callout('Phoenix!', '#ff7a1a', true);
  }
}
