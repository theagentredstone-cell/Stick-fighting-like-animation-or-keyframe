// Wave mode: escalating waves of enemy stick figures, a boss every 5 waves,
// a pick of 1 of 3 power-ups between waves, score and XP.
// Enemies are pooled Fighters, each with its own AI. Everything tunable is data at the top.
import { Fighter } from './fighter.js';
import { AI, DIFFICULTY } from './ai.js';
import { loadout, CLASS_IDS, weaponIds } from './classes.js';
import { computeBuild, randomBuild } from './tree.js';
import { Trail } from './fx.js';

const INK = 0x15171f;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const rnd = (a) => a[(Math.random() * a.length) | 0];

// Enemy types. hp/spd/dmg multiply the class's own values. ai: the AI's difficulty profile
// (escape: chance to Break out of being hit; only the boss does it).
export const ENEMIES = {
  grunt: { name: 'Grunt', cls: 'brawler', scale: 0.82, hp: 0.34, spd: 1.08, dmg: 0.34, color: 0xe8735f, score: 100,
    ai: { skill: 0, think: 0.36, react: 0.36, guardIdle: 0.05, block: 0.1, parry: 0, dodge: 0.03, combo: 0.35, chase: 0, tech: 0.1, aggro: 0.7, rest: [1.2, 2.2], escape: 0 } },
  brute: { name: 'Brute', cls: 'brawler', scale: 1.32, hp: 1.3, spd: 0.76, dmg: 0.85, color: 0x8f2a22, armor: 0.85, score: 300,
    ai: { skill: 0.2, think: 0.4, react: 0.42, guardIdle: 0, block: 0, parry: 0, dodge: 0, combo: 0.6, chase: 0.1, tech: 0.2, aggro: 0.65, rest: [1.3, 2.2], escape: 0 } },
  shield: { name: 'Shield', cls: 'knight', scale: 1.0, hp: 0.7, spd: 0.88, dmg: 0.6, color: 0xc0473c, shield: 40, score: 250,
    ai: { skill: 0.12, think: 0.32, react: 0.2, guardIdle: 0.7, block: 0.8, parry: 0.03, dodge: 0, combo: 0.5, chase: 0, tech: 0.3, aggro: 0.35, rest: [0.9, 1.6], escape: 0 } },
  thrower: { name: 'Thrower', cls: 'ninja', weapon: 'karate', scale: 0.92, hp: 0.55, spd: 1.0, dmg: 0.42, color: 0xd98b7c, kind: 'ranged', score: 200,
    ai: { skill: 0, think: 0.3, react: 0.28, guardIdle: 0, block: 0.1, parry: 0, dodge: 0.2, combo: 0.45, chase: 0, tech: 0.35, aggro: 0.5, rest: [0.6, 1.1], escape: 0, fire: 1.0 } },
  boss: { name: 'Boss', cls: null, scale: 1.45, hp: 2.8, spd: 0.95, dmg: 0.95, color: 0x5b1713, boss: true, score: 2000,
    ai: { ...DIFFICULTY.normal, skill: 0.5, react: 0.18, block: 0.4, parry: 0.12, dodge: 0.2, combo: 0.85, chase: 0.6, tech: 0.5, aggro: 0.8, rest: [0.4, 0.9], escape: 0.25 } },
};

// How the game's Difficulty setting scales waves. turns(n): how many enemies may attack at once on wave n.
// windup: how long enemies glow before attacking. heal: share of health back after each wave.
export const WAVE_DIFF = {
// boss: overrides for the boss's fighting skill.
  easy: { dmg: 0.6, hp: 0.8, rest: 1.4, react: 1.3, heal: 0.5, windup: 0.45, fire: 0.6, turns: (n) => (n <= 6 ? 1 : 2),
    boss: { block: 0.2, parry: 0.03, dodge: 0.1, skill: 0.35, combo: 0.6, chase: 0.3, escape: 0.1 } },
  normal: { dmg: 1, hp: 1, rest: 1, react: 1, heal: 0.35, windup: 0.32, fire: 1, turns: (n) => (n <= 3 ? 1 : 2), boss: {} },
  hard: { dmg: 1.2, hp: 1.15, rest: 0.75, react: 0.85, heal: 0.25, windup: 0.2, fire: 1.3, turns: (n) => (n <= 2 ? 1 : n <= 6 ? 2 : 3),
    boss: { block: 0.5, parry: 0.25, dodge: 0.3, skill: 0.6, combo: 0.95, chase: 0.8, escape: 0.4 } },
};

// Which enemies make up wave n. A slow ramp: wave 1 is three grunts, each early wave adds one new
// type, throwers only from wave 3. Every 5th wave is a boss plus a few grunts.
export function waveList(n) {
  if (n % 5 === 0) return ['boss', ...Array(Math.floor(n / 5)).fill('grunt')];
  const early = { 1: ['grunt', 'grunt', 'grunt'], 2: ['grunt', 'grunt', 'grunt', 'brute'], 3: ['grunt', 'grunt', 'grunt', 'shield', 'thrower'], 4: ['grunt', 'grunt', 'brute', 'shield', 'thrower'] };
  if (early[n]) return early[n].slice();
  const out = [];
  const add = (t, k) => { for (let i = 0; i < k; i++) out.push(t); };
  add('grunt', 3 + Math.floor((n - 5) / 2));
  add('brute', Math.floor((n + 1) / 4));
  add('shield', Math.floor(n / 4));
  add('thrower', Math.floor((n - 1) / 4));
  // mix them up, but open each wave with a couple of grunts
  const head = out.splice(0, 2);
  for (let i = out.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [out[i], out[j]] = [out[j], out[i]]; }
  return head.concat(out);
}

// Run power-ups (this run only). max: how many times it can be picked.
export const POWERUPS = [
  { id: 'power', name: 'Power', desc: '+12% damage', max: 5, apply: (r) => { r.dmg += 0.12; } },
  { id: 'vital', name: 'Vitality', desc: '+15% max health and heal 40%', max: 5, apply: (r) => { r.hp += 0.15; r.heal += 0.4; } },
  { id: 'quick', name: 'Quick Skills', desc: 'Skills recharge 15% faster', max: 3, apply: (r) => { r.cdr += 0.15; } },
  { id: 'leech', name: 'Lifesteal', desc: 'Heal 6% of the damage you deal', max: 3, apply: (r) => { r.leech += 0.06; } },
  { id: 'dash', name: 'Extra Dash', desc: '+1 air dash per jump', max: 2, apply: (r) => { r.airDash += 1; } },
  { id: 'fury', name: 'Fury', desc: 'Ultimate charges 30% faster', max: 3, apply: (r) => { r.ult += 0.3; } },
  { id: 'iron', name: 'Iron Body', desc: 'Take 10% less damage', max: 3, apply: (r) => { r.def += 0.1; } },
  { id: 'swift', name: 'Swift', desc: '+8% run speed', max: 3, apply: (r) => { r.spd += 0.08; } },
  { id: 'revive', name: 'Second Chance', desc: 'Once: get back up at 40% health instead of losing', max: 1, rare: true, apply: (r) => { r.revive = 1; } },
];

export const CAP_ALIVE = 5; // enemies on the field at once (phones)

export class Waves {
  // ctx: { scene, world, fx, sfx, player, callout(text, color, big), mult(), diff(), onClear(wave), onOver(), onBossRage() }
  constructor(ctx) {
    this.ctx = ctx;
    this.slots = [];
    this.on = false; this.state = 'off'; this.wave = 0; this.boss = null; this.run = null;
  }

  // a pooled fighter (created on first use)
  slot() {
    let s = this.slots.find((x) => !x.active);
    if (!s) {
      const f = new Fighter(this.ctx.scene, { color: 0xd23a2f, accent: INK, cls: loadout('brawler') });
      f.trail = new Trail(this.ctx.scene);
      f.onGhost = (g) => this.ctx.fx.ghost(g);
      f.setVisible(false);
      s = { f, ai: null, active: false, type: null, t: 0 };
      this.slots.push(s);
    }
    return s;
  }

  start() {
    this.on = true; this.wave = 0; this.boss = null;
    this.run = { score: 0, kills: 0, xp: 0, dmg: 0, picks: {}, mods: { dmg: 0, hp: 0, def: 0, spd: 0, cdr: 0, ult: 0, airDash: 0, leech: 0, revive: 0, heal: 0 } };
    this.hideAll();
    this.next();
  }
  stop() { this.on = false; this.state = 'off'; this.boss = null; this.hideAll(); }
  hideAll() { for (const s of this.slots) { s.active = false; s.f.setVisible(false); s.f.foesNear = null; } }

  next() {
    this.wave++;
    this.queue = waveList(this.wave);
    this.state = 'intro'; this.t = 1.6; this.spawnT = 0;
    this.ctx.callout(this.wave % 5 === 0 ? `Wave ${this.wave}: boss!` : `Wave ${this.wave}`, '#15171f', true);
  }

  alive() { const out = []; for (const s of this.slots) if (s.active && !s.f.ko) out.push(s.f); return out; }
  activeSlots() { return this.slots.filter((s) => s.active); }
  left() { return this.queue.length + this.alive().length; }
  typeOf(f) { const s = this.slots.find((x) => x.f === f); return s ? ENEMIES[s.type] : null; }
  dw() { return WAVE_DIFF[this.ctx.diff ? this.ctx.diff() : 'normal'] || WAVE_DIFF.normal; }

  spawnPoint() {
    const P = this.ctx.player.pos, w = this.ctx.world;
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * TAU, r = 14 + Math.random() * 4;
      const x = clamp(Math.cos(a) * r, -18.5, 18.5), z = clamp(Math.sin(a) * r, -18.5, 18.5);
      if (w.boxes.some((b) => x > b.minX - 0.8 && x < b.maxX + 0.8 && z > b.minZ - 0.8 && z < b.maxZ + 0.8)) continue;
      if (Math.hypot(x - P.x, z - P.z) < 9) continue;
      return { x, z };
    }
    return { x: -P.x * 0.5, z: P.z > 0 ? -15 : 15 };
  }

  spawn(type) {
    const T = ENEMIES[type], s = this.slot(), f = s.f, n = this.wave, P = this.ctx.player;
    const clsId = T.cls || rnd(CLASS_IDS);
    const ws = weaponIds(clsId);
    const lo = loadout(clsId, T.weapon || (ws.length ? rnd(ws) : null));
    const W = this.dw();
    // gentle early on, ramping up with each wave
    const hpW = (1 + 0.06 * (n - 1)) * W.hp, dmgW = Math.min(1.5, 0.72 + 0.055 * (n - 1)) * W.dmg;
    f.hpMul = T.hp * hpW * (T.boss ? 1 + 0.25 * (Math.floor(n / 5) - 1) : 1);
    f.spdMul = T.spd; f.dmgMul = T.dmg * dmgW;
    f.alwaysArmor = !!T.armor; f.armorDmg = T.armor || 0.5;
    f.shieldMax = T.shield || 0; f.shield = f.shieldMax; f.shieldRegenT = 0;
    f.enraged = false; f.boss = !!T.boss; f.rageT = 0;
    f.noBreak = !T.boss; // only bosses can Break out of combos
    f.setScale(T.scale);
    const lv = Math.min(20, 2 + n);
    const build = T.boss ? computeBuild(lo.id, lo, { level: lv, nodes: randomBuild(lo.id, lv) }) : computeBuild(lo.id, lo, { level: 1 });
    f.maxHp = 0; // fresh health, not a share of whatever this slot had before
    f.setClass(lo, build);
    f.setColor(T.color);
    const set = this.ctx.fx.ghostSets.get(f);
    if (set) for (const g of set.list) g.mat.color.copy(f.mat.color);
    const p = this.spawnPoint();
    f.reset(p.x, p.z, Math.atan2(P.pos.x - p.x, P.pos.z - p.z));
    f.ult = T.boss ? 50 : 0;
    f.foesNear = () => [this.ctx.player];
    f.setVisible(true);
    s.ai = new AI(f, P, T.kind || 'duel');
    const r = T.ai.rest;
    s.ai.D = { ...T.ai, ...(T.boss ? W.boss : {}), rest: [r[0] * W.rest, r[1] * W.rest], react: T.ai.react * W.react, windup: T.boss ? W.windup * 0.6 : W.windup, fire: (T.ai.fire || 2.5) * W.fire * Math.min(2, 1 + 0.1 * (n - 3)) };
    s.active = true; s.type = type; s.t = 0;
    this.ctx.fx.puff(p.x, 0.2, p.z, 1.3 * T.scale, 6, INK, 0.8);
    this.ctx.fx.ring(p.x, 1, p.z, 1.6 * T.scale, T.color);
    this.ctx.sfx.play('blink');
    if (T.boss) { this.boss = f; this.ctx.callout(`${lo.name} boss!`, '#5b1713', true); }
  }

  // once per frame, before the fighters update
  tick(dt) {
    const P = this.ctx.player, fx = this.ctx.fx, run = this.run;
    for (const s of this.slots) {
      if (!s.active) continue;
      s.t += dt;
      // knocked out: leave once they've hit the floor
      if (s.f.ko && ((s.f.state === 'down' && s.f.st > 1.0) || s.t > 40 || s.f.pos.y < -5)) {
        fx.puff(s.f.pos.x, s.f.pos.y + 0.3, s.f.pos.z, 1.2 * s.f.scale, 5, INK, 0.7);
        s.active = false; s.f.setVisible(false); s.f.foesNear = null;
        if (s.f === this.boss) this.boss = null;
      }
    }
    if (this.state === 'intro') {
      if ((this.t -= dt) <= 0) this.state = 'fight';
    } else if (this.state === 'fight') {
      this.spawnT -= dt;
      const alive = this.alive();
      if (this.queue.length && alive.length < CAP_ALIVE && this.spawnT <= 0) { this.spawn(this.queue.shift()); this.spawnT = 0.7; }
      if (!this.queue.length && !alive.length) {
        this.state = 'clear'; this.t = 1.5;
        run.xp += 30 + 10 * this.wave;
        P.hp = Math.min(P.maxHp, P.hp + P.maxHp * this.dw().heal);
        this.ctx.callout('Wave clear!', '#2f5bd8', true);
        this.ctx.sfx.play('ult');
      }
    } else if (this.state === 'clear') {
      if ((this.t -= dt) <= 0) { this.state = 'pick'; this.ctx.onClear(this.wave); }
    } else if (this.state === 'over') {
      if ((this.t -= dt) <= 0) { this.state = 'done'; this.ctx.onOver(); }
    }

    // only the nearest melee enemy (two later on) may press in; the rest circle.
    // While you're down, launched or grabbed, nobody new joins in and throwers hold fire.
    const melee = this.slots.filter((s) => s.active && !s.f.ko && s.ai && s.ai.kind !== 'ranged');
    melee.sort((a, b) => Math.hypot(a.f.pos.x - P.pos.x, a.f.pos.z - P.pos.z) - Math.hypot(b.f.pos.x - P.pos.x, b.f.pos.z - P.pos.z));
    const down = P.state === 'launched' || P.state === 'down' || P.state === 'getup' || P.state === 'grabbed' || P.safeT > 0;
    const turns = this.dw().turns(this.wave);
    const bossIn = this.boss && !this.boss.ko;
    melee.forEach((s, i) => { s.ai.token = !down && (s.f.boss || i < (bossIn ? Math.max(0, turns - 1) : turns)); });
    for (const s of this.slots) if (s.active && s.ai && s.ai.kind === 'ranged') s.ai.token = !down;

    // boss below half health: enraged
    const b = this.boss;
    if (b && !b.ko && !b.enraged && b.hp < b.maxHp * 0.5) {
      b.enraged = true;
      b.spdMul *= 1.2; b.dmgMul *= 1.25;
      b.rageT = 1.6; // its Ultimate charges a moment later, so the two callouts don't collide
      b.spdMax *= 1.2;
      const s = this.slots.find((x) => x.f === b);
      if (s) s.ai.D = { ...s.ai.D, think: 0.1, react: 0.12, aggro: 1, rest: [0.1, 0.3] };
      this.ctx.callout('Boss enraged!', '#5b1713', true);
      this.ctx.onBossRage?.(b);
    }

    if (b && b.enraged && b.rageT > 0 && (b.rageT -= dt) <= 0) b.ult = 100;

    // controls for every enemy
    const stop = this.state === 'over' || this.state === 'done' || P.ko;
    for (const s of this.slots) if (s.active) s.f.feed(s.f.ko || stop ? {} : s.ai.update(dt));
  }

  // an enemy or the player was knocked out
  ko(f) {
    const run = this.run;
    if (f === this.ctx.player) {
      if (run.mods.revive) {
        run.mods.revive = 0;
        f.ko = false; f.hp = Math.max(1, f.maxHp * 0.4); f.iframes = 1.5;
        this.ctx.callout('Second chance!', '#2f5bd8', true);
        return false;
      }
      this.state = 'over'; this.t = 2.4;
      run.xp += Math.round(run.dmg * 0.2);
      return true;
    }
    const T = this.typeOf(f);
    run.kills++;
    run.score += Math.round((T ? T.score : 100) * this.ctx.mult());
    if (f === this.boss) this.ctx.callout('Boss down!', '#2f5bd8', true);
    return false;
  }

  addHit(dmg) { this.run.dmg += dmg; this.run.score += Math.round(dmg * 10 * this.ctx.mult()); }

  // three different power-ups that can still be taken
  choices() {
    const r = this.run;
    const pool = POWERUPS.filter((p) => (r.picks[p.id] || 0) < p.max && !(p.rare && Math.random() < 0.6));
    const out = [];
    while (out.length < 3 && pool.length) out.push(pool.splice((Math.random() * pool.length) | 0, 1)[0]);
    return out;
  }
  pick(id) {
    const p = POWERUPS.find((x) => x.id === id);
    if (!p) return;
    const r = this.run;
    r.picks[id] = (r.picks[id] || 0) + 1;
    p.apply(r.mods);
  }
}
