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
    // Pressure Points: every fifth hit of a combo stuns, with extra damage
    if (this.has(att, 'n_pressure') && target && (target.comboHits + 1) % 5 === 0) { ex.stun = 1.2; ex.bonus = 4; ex.pp = 1; }
    // Death Mark: hits mark them
    if (this.has(att, 'n_mark')) ex.mark = 8;
    return ex;
  }

  // is the attacker behind the target? (Assassin)
  behind(att, target) {
    const fx = Math.sin(target.yaw), fz = Math.cos(target.yaw);
    const dx = att.pos.x - target.pos.x, dz = att.pos.z - target.pos.z, l = Math.hypot(dx, dz) || 1;
    return (fx * dx + fz * dz) / l < -0.2;
  }

  // ---------- one of my hits landed ----------
  landed(att, target, m, ex, x, y, z) {
    if (!att.perks || !att.perks.size) return;
    const c = this.c;
    if (this.has(att, 'b_burn')) c.fx.puff(x, y, z, 0.45, 2, Math.random() < 0.5 ? COL.fire : COL.fire2, 0.45);
    if (ex && ex.pp) { c.fx.ring(x, y + 0.4, z, 1.4, COL.bolt); c.callout('Pressure point!', c.colorOf(att)); }
    if (att.backstab) {
      att.backstab = false;
      c.fx.ring(x, y, z, 1.6, COL.red); c.fx.ring(x, y, z, 1.0, COL.ink);
      if ((att.backstabT || 0) < c.now()) { att.backstabT = c.now() + 1.2; c.callout('Backstab!', '#e0332b'); }
    }
    // Exploding Kunai: kunai stick in and blow up a second later
    if (m.name === 'kunai' && this.has(att, 'n_bomb') && !(ex && (ex.rain || ex.bounce !== undefined))) {
      c.spawn(att, { k: 'bomb', on: target, life: 1.0, r: 2.3, mv: 'kunaiBoom', ox: (Math.random() - 0.5) * 0.3, oy: (Math.random() - 0.3) * 0.4, oz: (Math.random() - 0.5) * 0.3 });
    }
    // Ricochet Kunai: bounce on to the next target (or back into this one from a new angle)
    if (m.name === 'kunai' && this.has(att, 'n_ricochet')) {
      const left = ex && ex.bounce !== undefined ? ex.bounce : 2;
      if (left > 0) c.later(0.06, () => this.ricochet(att, target, x, y, z, left - 1));
    }
    if (ex && ex.src) return; // hits made by perks don't set off more perks
    // Radiant Blade: every fourth hit sends a wave of light
    if (this.has(att, 'k_radiant') && !att.puppetMode && (att.radN = (att.radN || 0) + 1) % 4 === 0) this.wave(att);
    // Burning Light: the air slam leaves a ring of holy fire
    if (this.has(att, 'k_ring') && m.slam && m.air && !att.puppetMode) {
      c.spawn(att, { k: 'zone', look: 'light', x: target.pos.x, y: Math.max(0, target.pos.y - 1), z: target.pos.z, r: 2.3, life: 3, tick: 0.5, mv: 'lightBurn', delay: 0.15 });
    }
    // Champion (duel): a launch refreshes your skills, once every 3 seconds
    if (this.has(att, 'k_champion') && m.launch && !att.puppetMode && (att.champT || 0) < c.now() && !c.waves()) {
      att.champT = c.now() + 3;
      this.refresh(att);
    }
    // Sky Step: air hits give your jumps and air dashes back
    if (this.has(att, 'n_sky') && !att.grounded && !att.puppetMode) {
      att.airJumps = Math.max(att.airJumps, 2);
      att.airDashes = Math.max(att.airDashes, att.cls.airDashes + att.mods.airDash);
    }
    // Storm God: air hits call down lightning
    if (this.has(att, 'n_storm') && !att.grounded && !att.puppetMode) {
      c.spawn(att, { k: 'pillar', look: 'bolt', x: target.pos.x, y: target.pos.y, z: target.pos.z, r: 1.6, life: 0.3, delay: 0.05, mv: 'stormBolt', hy: 3 });
    }
    // Cyclone Kick: air hits strike again and drag others into the wind
    if (this.has(att, 'n_cyclone') && m.air && !att.puppetMode) {
      c.fx.ring(x, y, z, 1.8, COL.teal);
      c.later(0.12, () => {
        if (!target.ko) c.hit(att, target, 'cycloneEcho', target.pos.x, target.pos.y + 1, target.pos.z, { src: 'perk' });
        c.fx.ring(target.pos.x, target.pos.y + 1, target.pos.z, 2.4, COL.teal);
        c.fx.puff(target.pos.x, target.pos.y + 0.8, target.pos.z, 1.2, 4, COL.teal, 0.6);
        for (const o of c.foes(att)) {
          if (o === target || !o.hittable()) continue;
          if (Math.hypot(o.pos.x - target.pos.x, o.pos.z - target.pos.z) < 4.5) c.hit(att, o, 'cyclonePull', o.pos.x, o.pos.y + 1, o.pos.z, { src: 'perk' });
        }
      });
    }
    // Piledriver: the air combo's slam turns into a grab and a dive
    if (this.has(att, 'b_pile') && m.slam && m.air && att.state === 'attack' && !att.puppetMode && target.hittable() && !target.ko) {
      att.startSkill(ABILITIES.pile, target, c.game);
    }
  }

  // ---------- f started a basic attack ----------
  attack(f, name, m) {
    if (!f.perks || !f.perks.size) return;
    const c = this.c;
    // shadow clones copy every basic attack
    if (c.clones.count(f)) c.clones.copy(f, m, c.foes(f), c.hit, c.later);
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
    // Smite: the ground launcher calls down a pillar of light
    if (basicGround && m.launch && this.has(f, 'k_smite')) {
      c.later(m.t[0] + 0.05, () => {
        if (f.ko || f.state !== 'attack') return;
        const d = f.dir, k = f.scale, R = (m.reach || 1.4) * k + 0.2;
        c.spawn(f, { k: 'pillar', look: 'light', x: f.pos.x + d.x * R, y: f.pos.y, z: f.pos.z + d.z * R, r: 2.4, life: 0.6, mv: 'smite' });
        c.cam.addTrauma(0.3);
      });
    }
    // Ground Breaker: the dash attack splits the ground ahead
    if (name === f.cls.moves.dash && this.has(f, 'k_breaker')) {
      c.later(m.t[0], () => {
        if (f.ko) return;
        const d = f.dir;
        c.spawn(f, { k: 'line', look: 'rock', x: f.pos.x + d.x * 0.6, y: f.pos.y, z: f.pos.z + d.z * 0.6, dx: d.x, dz: d.z, n: 6, gap: 1.5, dt: 0.06, r: 1.3, mv: 'breakSpike' });
        c.cam.addTrauma(0.3);
      });
    }
    // Avatar: every other swing sends a wave of light
    if (f.avatarT > 0 && this.has(f, 'k_avatar') && (f.avN = (f.avN || 0) + 1) % 2 === 0) c.later(m.t[0], () => { if (!f.ko) this.wave(f); });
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
    } else if (name === 'stepDone') {
      // Shadow Clone: a clone stays where you left and slides in to copy your next 3 attacks
      if (this.has(f, 'n_clone')) {
        c.clone(f, { kind: 'step', x: data.from.x, y: data.from.y, z: data.from.z, yaw: f.yaw, life: 6, uses: 3, power: 0.5, tgt: data.foe });
        c.fx.puff(data.from.x, data.from.y + 0.8, data.from.z, 1, 3, COL.violet, 0.6);
      }
      if (this.has(f, 'n_vanish')) { f.hidden = Math.max(f.hidden, 2); f.ambushT = 2.2; }
      if (this.has(f, 'n_assassin')) f.assassinT = 1.5;
    } else if (name === 'smoke' && this.has(f, 'n_vanish')) {
      f.hidden = Math.max(f.hidden, 2); f.ambushT = 2.2;
    } else if (name === 'ult') {
      if (this.has(f, 'n_dance')) this.dance(f, data.foe);
      // Rallying Cry: the Ultimate shouts a free War Cry
      if (this.has(f, 'k_rally')) { f.buffT = Math.max(f.buffT, 5); c.cry(f); this.rally(f); }
      // Avatar: a giant knight of light for 8 seconds (after the Ultimate's own moment)
      if (this.has(f, 'k_avatar')) { f.avatarT = 9.5; f.applyScale(); c.callout('Avatar!', '#f2b705', true); }
    } else if (name === 'kunaiThrow' && this.has(f, 'n_rain') && data.foe && !data.foe.ko) {
      // Blade Rain: eight more kunai fall from the sky around the target
      const t = data.foe;
      for (let i = 0; i < 8; i++) {
        c.later(0.15 + i * 0.07, () => {
          const a = Math.random() * 6.28, r = Math.random() * 1.6;
          const tx = t.pos.x + Math.cos(a) * r, tz = t.pos.z + Math.sin(a) * r, ty = t.pos.y + 1;
          const sx = tx + (Math.random() - 0.5) * 1.5, sz = tz + (Math.random() - 0.5) * 1.5, sy = t.pos.y + 9;
          const vx = tx - sx, vy = ty - sy, vz = tz - sz, l = Math.hypot(vx, vy, vz) || 1;
          c.shoot(f, sx, sy, sz, (vx / l) * 28, (vy / l) * 28, (vz / l) * 28, { rain: 1 });
        });
      }
      c.callout('Blade rain!', c.colorOf(f));
    } else if (name === 'grappleLand' && this.has(f, 'n_hook')) {
      c.spawn(f, { k: 'ring', look: 'wind', x: f.pos.x, y: f.pos.y, z: f.pos.z, r0: 0.3, R: 3.4, life: 0.3, mv: 'grapShock' });
      c.cam.addTrauma(0.3);
    } else if (name === 'judgLand' && this.has(f, 'k_ring')) {
      c.spawn(f, { k: 'zone', look: 'light', x: data.x, y: data.y, z: data.z, r: Math.min(5, data.R * 0.85), life: 4, tick: 0.5, mv: 'lightBurn' });
    } else if (name === 'cry' && this.has(f, 'k_rally')) {
      this.rally(f);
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
    // Retribution: blocked damage goes into the sword
    if (this.has(def, 'k_retrib')) def.stored = Math.min(30, (def.stored || 0) + dmg);
    // Counterpunch: blocking punches right back
    if (this.has(def, 'b_counter') && def.counterCd <= 0 && att && !att.ko) {
      def.counterCd = 0.7; def.counterT = 0.05; def.counterFoe = att; def.counterMove = 'counterPunch';
    }
  }
  parried(def, att) {
    if (!def.perks || !def.perks.size || def.puppetMode) return;
    const c = this.c;
    // Mirror Shield: a beam of light straight back at them
    if (this.has(def, 'k_mirror') && att) {
      const dx = att.pos.x - def.pos.x, dz = att.pos.z - def.pos.z, l = Math.hypot(dx, dz) || 1;
      c.spawn(def, { k: 'proj', look: 'beam', x: def.pos.x + (dx / l) * 0.6, y: def.pos.y + 1.3 * def.scale, z: def.pos.z + (dz / l) * 0.6, dx: dx / l, dz: dz / l, vy: (att.pos.y - def.pos.y) * 1.5, sp: 28, range: 15, r: 0.7, pierce: true, mv: 'mirrorBeam' });
      c.sfx('light', 1);
    }
    // Aegis: a launching shockwave and fresh skills
    if (this.has(def, 'k_aegis')) {
      c.spawn(def, { k: 'ring', look: 'gold', x: def.pos.x, y: def.pos.y, z: def.pos.z, r0: 0.3, R: 4.6, life: 0.3, mv: 'aegisWave' });
      this.refresh(def);
      c.callout('Aegis!', '#f2b705');
    }
  }

  // Champion and Aegis: Skill 1 and Skill 2 ready again
  refresh(f) {
    const c = this.c;
    f.cd[0] = f.cd[1] = 0;
    f.ult = Math.min(100, f.ult + 10);
    c.fx.ring(f.pos.x, f.pos.y + 1.2 * f.scale, f.pos.z, 1.8, COL.gold);
    c.sfx('light', 0.6);
  }

  // a flying wave of light along f's facing (Radiant Blade, Avatar)
  wave(f) {
    const d = f.dir, k = f.scale;
    this.c.spawn(f, { k: 'proj', look: 'wave', x: f.pos.x + d.x * 0.8 * k, y: f.pos.y + 1.1 * k, z: f.pos.z + d.z * 0.8 * k, dx: d.x, dz: d.z, sp: 24, range: 12, r: 0.95, pierce: true, mv: 'lightWave' });
    this.c.sfx('light', 0.5);
  }

  // Rallying Cry: heal and blast everyone near away
  rally(f) {
    const c = this.c;
    f.hp = Math.min(f.maxHp, f.hp + f.maxHp * 0.15);
    c.spawn(f, { k: 'ring', look: 'gold', x: f.pos.x, y: f.pos.y, z: f.pos.z, r0: 0.3, R: 4.2, life: 0.28, mv: 'rallyBlast' });
    c.fx.puff(f.pos.x, f.pos.y + 1, f.pos.z, 1.2, 4, COL.gold, 0.7);
  }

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

  // a dash started (f is simulated here)
  dash(f) {
    if (!f.perks || !f.perks.size) return;
    const c = this.c;
    if (this.has(f, 'n_wind')) f.dashFrom = { x: f.pos.x, y: f.pos.y, z: f.pos.z };
    if (this.has(f, 'n_lightning')) f.zapped = new Set();
    // Blinding Smoke: a cloud where you dashed from
    if (this.has(f, 'n_blind')) {
      c.spawn(f, { k: 'zone', look: 'smoke', x: f.pos.x, y: f.pos.y, z: f.pos.z, r: 2.3, life: 1.3, tick: 0.15, ex: { blind: 2 } });
      c.fx.puff(f.pos.x, f.pos.y + 0.4, f.pos.z, 1.3, 5, COL.smoke, 1.1);
    }
  }

  // ---------- every step, for fighters simulated here ----------
  update(f, dt) {
    const c = this.c;
    if (f.bowlT > 0 && f.state === 'launched') this.bowl(f);
    if (!f.perks.size) return;
    // Fortress: a dome while guarding
    f.domeOn = this.has(f, 'k_fortress') && (f.state === 'guard' || f.state === 'blockstun');
    // Momentum: a second of full-speed running charges the next attack
    if (this.has(f, 'k_moment')) {
      const sp = Math.hypot(f.vel.x, f.vel.z);
      if (f.grounded && f.state === 'move' && sp > f.spdMax * 0.85) f.runT = (f.runT || 0) + dt;
      else if (f.state !== 'attack') f.runT = 0;
      if (f.runT >= 1 && !f.charged) { f.charged = true; c.sfx('light', 0.4); c.fx.ring(f.pos.x, f.pos.y + 1, f.pos.z, 1.4, COL.gold); }
      if (f.charged && f.state === 'move' && sp < 2) f.chargedIdle = (f.chargedIdle || 0) + dt; else f.chargedIdle = 0;
      if (f.chargedIdle > 3) f.charged = false;
    }
    // Wind Dash: when the dash ends, leave a cutting wind trail along its path
    if (f.dashFrom && f.state !== 'dash') {
      const a = f.dashFrom;
      f.dashFrom = null;
      if (Math.hypot(f.pos.x - a.x, f.pos.z - a.z) > 1) {
        c.spawn(f, { k: 'seg', look: 'wind', x: a.x, y: Math.min(a.y, f.pos.y), z: a.z, x2: f.pos.x, z2: f.pos.z, r: 0.75, life: 0.55, mv: 'windCut' });
      }
    }
    // Lightning Step: everyone you dash through gets struck
    if (f.state === 'dash' && f.zapped && this.has(f, 'n_lightning')) {
      for (const t of c.foes(f)) {
        if (f.zapped.has(t) || !t.hittable()) continue;
        if (Math.hypot(t.pos.x - f.pos.x, t.pos.z - f.pos.z) < 1.25 * Math.max(1, t.scale) && Math.abs(t.pos.y - f.pos.y) < 1.8) {
          f.zapped.add(t);
          c.hit(f, t, 'boltStep', t.pos.x, t.pos.y + 1, t.pos.z, { src: 'perk' });
          c.spawn(f, { k: 'pillar', look: 'bolt', x: t.pos.x, y: t.pos.y, z: t.pos.z, r: 0.01, life: 0.25 });
        }
      }
    }
    // Shadow Army: two clones always at your side
    if (this.has(f, 'n_army') && c.clones.countKind(f, 'army') < 2 && !f.ko && f.root.visible) {
      for (const side of [-1, 1]) {
        if (c.clones.list.some((k) => k.owner === f && k.kind === 'army' && k.side === side && !k.dead)) continue;
        c.clone(f, { kind: 'army', x: f.pos.x - side * 1.1, y: f.pos.y, z: f.pos.z, yaw: f.yaw, follow: true, side, power: 0.35, uses: 1e9, life: 1e9 }, true);
      }
    }
  }

  // my friend's fighter online: only show what it wears (its own game runs its perks)
  puppet(f) {
    if (this.has(f, 'n_army') && this.c.clones.countKind(f, 'army') < 2 && !f.ko && f.root.visible) {
      for (const side of [-1, 1]) {
        if (this.c.clones.list.some((k) => k.owner === f && k.kind === 'army' && k.side === side && !k.dead)) continue;
        this.c.clone(f, { kind: 'army', x: f.pos.x - side * 1.1, y: f.pos.y, z: f.pos.z, yaw: f.yaw, follow: true, side, power: 0, uses: 1e9, life: 1e9 }, true);
      }
    }
  }

  ricochet(att, from, x, y, z, left) {
    const c = this.c;
    if (att.ko) return;
    const others = c.foes(att).filter((t) => t !== from && !t.ko && Math.hypot(t.pos.x - x, t.pos.z - z) < 12);
    let tx, ty, tz, sx = x, sy = y, sz = z;
    if (others.length) {
      const t = others.reduce((a, b) => (Math.hypot(a.pos.x - x, a.pos.z - z) < Math.hypot(b.pos.x - x, b.pos.z - z) ? a : b));
      tx = t.pos.x; ty = t.pos.y + 1.1 * t.scale; tz = t.pos.z;
    } else if (!from.ko) {
      // nobody else: swing round and come back into them from another side
      const a = Math.random() * 6.28;
      sx = from.pos.x + Math.cos(a) * 3.2; sz = from.pos.z + Math.sin(a) * 3.2; sy = from.pos.y + 1.6;
      tx = from.pos.x; ty = from.pos.y + 1.1 * from.scale; tz = from.pos.z;
      c.fx.ring(x, y, z, 0.8, COL.steel);
    } else return;
    const vx = tx - sx, vy = ty - sy, vz = tz - sz, l = Math.hypot(vx, vy, vz) || 1;
    c.shoot(att, sx, sy, sz, (vx / l) * 30, (vy / l) * 30, (vz / l) * 30, { bounce: left, mul: 0.6 });
  }

  // Shadow Dance: two clones strike alongside your Ultimate
  dance(f, foe) {
    const c = this.c;
    if (!foe || foe.ko) return;
    for (const side of [-1, 1]) {
      const a = f.yaw + side * 1.9;
      const k = c.clone(f, { kind: 'dance', x: foe.pos.x + Math.sin(a) * 1.6, y: foe.pos.y, z: foe.pos.z + Math.cos(a) * 1.6, yaw: f.yaw, life: 1.9, uses: 0, power: 0.4, tgt: foe, follow: true, side });
      if (!k || f.puppetMode) continue;
      for (let i = 0; i < 4; i++) c.later(0.25 + i * 0.22 + (side > 0 ? 0.1 : 0), () => { if (!foe.ko && !k.dead) { k.lunge = 0.15; c.hit(f, foe, 'cloneStrike', foe.pos.x, foe.pos.y + 1, foe.pos.z, { src: 'clone' }); } });
      c.later(1.35 + (side > 0 ? 0.12 : 0), () => { if (!foe.ko && !k.dead) { k.lunge = 0.2; c.hit(f, foe, 'cloneFinisher', foe.pos.x, foe.pos.y + 1, foe.pos.z, { src: 'clone' }); } });
    }
    c.callout('Shadow dance!', c.colorOf(f));
  }

  // a K.O. happened (waves): Death Mark jumps on
  ko(victim, killer) {
    const c = this.c;
    if (killer && this.has(killer, 'k_champion')) { this.refresh(killer); c.callout('Champion!', '#f2b705'); }
    if (!killer || !this.has(killer, 'n_mark') || victim.markT <= 0) return;
    let best = null, bd = 14;
    for (const t of c.foes(killer)) {
      if (t === victim || t.ko) continue;
      const d = Math.hypot(t.pos.x - victim.pos.x, t.pos.z - victim.pos.z);
      if (d < bd) { bd = d; best = t; }
    }
    if (!best) return;
    best.applyStatus({ mark: 8 }, killer);
    c.fx.ring(best.pos.x, best.pos.y + 2.2, best.pos.z, 1.4, COL.red);
    c.callout('The mark spreads!', '#e0332b');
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
