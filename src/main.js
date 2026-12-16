import * as THREE from 'three';
import { World, buildArena } from './arena.js';
import { Fighter, MOVES } from './fighter.js';
import { CineCam, CAM_PRESETS } from './camera.js';
import { Input } from './input.js';
import { FX, Sfx, Trail } from './fx.js';
import { AI, DIFFICULTY } from './ai.js';
import { CLASSES, CLASS_IDS, loadout, weaponIds } from './classes.js';
import { ABILITIES, Projectiles } from './abilities.js';
import { Layout } from './layout.js';
import { Net, SnapBuffer, cleanCode, friendly, onlineBlockedHere, GITHUB_URL } from './net.js';
import { Progress } from './progress.js';
import { computeBuild, randomBuild, sanitize, MAX_LEVEL, nodeById } from './tree.js';
import { SkillsUI } from './skillsui.js';
import { Waves } from './waves.js';
import { Hazards, Clones, COL } from './hazards.js';
import { Perks } from './perks.js';

const $ = (id) => document.getElementById(id);
const BLUE = 0x2f5bd8, RED = 0xd23a2f, INK = 0x15171f;

// ---------- settings (remembered on this device) ----------
const settings = { cam: 'normal', shake: 'on', splatter: 'on', opp: 'fight', diff: 'normal', sound: 'on', quality: 'high', cls: 'brawler', foeCls: 'random', wpn: {}, match: 'off' };
try {
  const saved = JSON.parse(localStorage.getItem('sf-settings') || '{}');
  delete saved.dummy; // replaced by "opp" in prototype 2
  Object.assign(settings, saved);
} catch (e) { /* storage unavailable */ }
if (!settings.wpn || typeof settings.wpn !== 'object') settings.wpn = {};
const saveSettings = () => { try { localStorage.setItem('sf-settings', JSON.stringify(settings)); } catch (e) { /* ignore */ } };
// my class with my chosen weapon for it (classes without weapon choices ignore the weapon)
const myWeapon = (id = curCls()) => settings.wpn[id];
const myLoadout = () => loadout(curCls(), myWeapon());
// the training room (Try it) can borrow another class for a moment
let training = null;
const curCls = () => (training ? training.cls : settings.cls);
const randomOf = (a) => a[(Math.random() * a.length) | 0];

// ---------- levels and skill trees (saved per device) ----------
const progress = new Progress();
// my build for a class: level, bought nodes, equipped skills. Online "fair fight" ignores levels.
function myBuild(id = curCls()) {
  const e = progress.entry(id);
  if (training && id === training.cls) {
    // try a node out: owned or not, with the skill it upgrades equipped
    const lo = loadout(id, myWeapon(id));
    let eq = e.eq;
    const n = nodeById(training.node);
    const base = computeBuild(id, lo, { level: progress.level(id), nodes: e.nodes, eq });
    if (n && n.node.uses && !base.abilities.includes(n.node.uses) && base.avail.includes(n.node.uses)) eq = [base.abilities[0] === n.node.uses ? base.abilities[1] : base.abilities[0], n.node.uses];
    return computeBuild(id, lo, { level: progress.level(id), nodes: e.nodes, eq, extra: training.node });
  }
  return computeBuild(id, loadout(id, myWeapon(id)), { level: progress.level(id), nodes: e.nodes, eq: e.eq, fair: online.on && online.fair });
}
// an AI build: level 1, or my level with a random build when "Match my level" is on
function aiBuild(lo) {
  if (settings.match !== 'on') return computeBuild(lo.id, lo, { level: 1 });
  const lv = progress.level(settings.cls);
  const nodes = randomBuild(lo.id, lv);
  const b = computeBuild(lo.id, lo, { level: lv, nodes });
  const pool = b.avail.slice();
  const s1 = randomOf(pool), s2 = randomOf(pool.filter((a) => a !== s1));
  return computeBuild(lo.id, lo, { level: lv, nodes, eq: Math.random() < 0.6 ? [s1, s2] : null });
}

// ---------- online state ----------
let net = null; // the current match connection, or null when playing solo
const online = { on: false, host: false, practice: true, fair: false, seq: 0, sendAcc: 0, hitId: 0, pending: new Map() };
const snaps = new SnapBuffer();
const isOnline = () => online.on;
// can fighters lose the round right now?
const fighting = () => (waves && waves.on) || (online.on ? !online.practice : settings.opp === 'fight' && !training);

// ---------- renderer / scene ----------
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
const scene = new THREE.Scene();
const BG = 0xe7e1d3;
scene.background = new THREE.Color(BG);
scene.fog = new THREE.Fog(BG, 38, 85);
scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cfbb, 1.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.4);
sun.position.set(6, 14, 8);
scene.add(sun);
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);

const world = new World();
buildArena(scene, world);
const fx = new FX(scene, world);
const sfx = new Sfx();
const player = new Fighter(scene, { color: BLUE, accent: INK, cls: myLoadout() });
player.local = true;
const foe = new Fighter(scene, { color: RED, accent: INK, cls: loadout('brawler') });
player.onGhost = foe.onGhost = (f) => fx.ghost(f);
player.trail = new Trail(scene); foe.trail = new Trail(scene);
const shots = new Projectiles(scene, world);
// ---------- skill-tree perks: hazards, clones, timers ----------
// who a fighter can hurt: in waves the player hits every enemy, enemies hit the player
const foesOf = (f) => (waves && waves.on ? (f === player ? waves.alive() : [player]) : f === player ? [foe] : [player]);
const timers = [];
const later = (dt, fn) => timers.push({ t: dt, fn });
const hz = new Hazards(scene, world, {
  hit: (o, t, mv, x, y, z, ex) => MOVES[mv] && game.onHit(o, t, MOVES[mv], x, y, z, ex),
  status: (o, t, ex) => applyStatusTo(o, t, ex),
  foes: foesOf,
  dodge: (t, o) => game.onDodge(t, o),
  walls: (t, h) => game.walls(t, { x: h.px, y: h.py, z: h.pz }),
  onEnd: (h) => { if (h.look === 'boomer' && h.owner) h.owner.shieldOut = false; },
  fx, sfx: (n, v) => sfx.play(n, v),
});
const clones = new Clones(scene);
const perks = new Perks({
  get game() { return game; },
  spawn: (owner, spec) => spawnHazard(owner, spec),
  hit: (o, t, mv, x, y, z, ex) => MOVES[mv] && game.onHit(o, t, MOVES[mv], x, y, z, ex),
  foes: foesOf, later, fx, clones,
  get cam() { return cam; },
  sfx: (n, v) => sfx.play(n, v),
  callout: (t, c, big) => callout(t, c, big),
  colorOf: (f) => colorOf(f),
  hurt: (f, n) => bonusDamage(f, n),
  now: () => performance.now() / 1000,
  cry: (f) => game.cry(f),
  waves: () => waves.on,
  shoot: (f, x, y, z, vx, vy, vz, ex) => game.shoot(f, x, y, z, vx, vy, vz, ex),
  // a shadow clone: live (copies attacks) if its owner is simulated here; shown on my friend's screen too
  clone: (f, o, local) => {
    const k = clones.spawn(f, { ...o, live: !f.puppetMode });
    if (!local && online.on && net && f === player) net.send({ t: 'fx', k: 'clone', o: { x: o.x, y: o.y, z: o.z, life: Math.min(8, o.life || 5), side: o.side || 1, follow: !!o.follow, kind: o.kind || 'step' } });
    return k;
  },
  // Explosive Throw online: I was the one thrown, so my friend's game makes the blast
  boomRemote: (v) => { if (online.on && v === player) net.send({ t: 'fx', k: 'boom', p: [v.pos.x, v.pos.y, v.pos.z] }); },
});
// a hazard owned by f: live (it can hit) if f is simulated here; mirrored to my friend's screen online
const HZ_KEYS = ['k', 'look', 'x', 'y', 'z', 'dx', 'dz', 'vy', 'sp', 'range', 'r', 'r0', 'R', 'n', 'gap', 'dt', 'life', 'delay', 'tick', 'pierce', 'ret', 'mv', 'hy', 'x2', 'z2'];
function spawnHazard(owner, spec) {
  const h = hz.spawn(owner, spec, !owner.puppetMode);
  if (online.on && net && owner === player) {
    const out = {};
    for (const k of HZ_KEYS) if (spec[k] !== undefined) out[k] = typeof spec[k] === 'number' ? Math.round(spec[k] * 1000) / 1000 : spec[k];
    if (spec.on) out.on = spec.on === foe ? 'you' : 'me';
    net.send({ t: 'fx', k: 'hz', s: out });
  }
  return h;
}
// a status effect from a zone (no damage): local fighters take it, my friend gets told
function applyStatusTo(owner, t, ex) {
  if (t.puppetMode) { if (online.on && net && owner === player) net.send({ t: 'st', ex: netEx(ex) }); return; }
  t.applyStatus(ex, owner, !(online.on && online.practice));
}
// only plain, known hit flags go over the network
function netEx(ex) {
  const o = {};
  if (!ex) return o;
  for (const k of ['burn', 'stun', 'mark', 'blind', 'boom', 'bowl', 'kbMul', 'ln']) if (ex[k]) o[k] = +ex[k] || 0;
  if (Array.isArray(ex.kb)) o.kb = [+ex.kb[0] || 0, +ex.kb[1] || 0];
  return o;
}
function readEx(e) {
  if (!e || typeof e !== 'object') return {};
  const n = (v, hi) => Math.max(0, Math.min(hi, +v || 0));
  const o = { burn: n(e.burn, 4), stun: n(e.stun, 2), mark: n(e.mark, 10), blind: n(e.blind, 4), boom: e.boom ? 1 : 0, bowl: e.bowl ? 1 : 0, ln: e.ln ? 1 : 0 };
  if (e.kbMul) o.kbMul = Math.max(0.5, Math.min(2, +e.kbMul || 1));
  if (Array.isArray(e.kb)) o.kb = [Math.max(-25, Math.min(25, +e.kb[0] || 0)), Math.max(-25, Math.min(25, +e.kb[1] || 0))];
  return o;
}
function clearPerkFx() { hz.clear(); clones.clear(); timers.length = 0; }
const cam = new CineCam(camera, world);
const input = new Input($('stick'), $('knob'));
const ai = new AI(foe, player);
const layout = new Layout();
input.stickZone = (x, y) => layout.inStickZone(x, y);
input.onStickRest = () => layout.restStick();
let foeOnline = { c: 'brawler', w: null }; // my friend's class and weapon

// ---------- wave mode ----------
const waves = new Waves({
  scene, world, fx, sfx, player,
  callout: (t, c, big) => callout(t, c, big),
  mult: () => comboMult(),
  diff: () => settings.diff,
  onClear: (n) => { clones.clearTemp(); showPick(n); },
  onOver: () => showOver(),
});
let target = null, manualTargetT = 0;
// the camera's stand-in opponent when no enemy is around: far away, so the camera roams free
const camFree = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), state: 'move', grounded: true, chest(v) { return v.copy(this.pos); } };
const comboMult = () => (combo.t > 0 ? 1 + Math.min(2, combo.hits * 0.1) : 1);
const distTo = (f) => Math.hypot(f.pos.x - player.pos.x, f.pos.z - player.pos.z);
// keep a sensible lock-on target: the current one unless it's gone or far, else the nearest (favoring what's on screen)
function retarget(dt) {
  manualTargetT -= dt;
  const alive = waves.alive();
  if (!alive.length) { target = null; return; }
  if (target && alive.includes(target)) {
    if (manualTargetT > 0) return;
    const dT = distTo(target);
    const near = alive.reduce((a, f) => (distTo(f) < distTo(a) ? f : a));
    if (dT < 14 && !(distTo(near) < 3 && dT > 7)) return;
  }
  const fx_ = Math.sin(cam.yaw), fz_ = Math.cos(cam.yaw);
  let best = null, bs = Infinity;
  for (const f of alive) {
    const d = distTo(f) || 0.01;
    const front = ((f.pos.x - player.pos.x) * fx_ + (f.pos.z - player.pos.z) * fz_) / d;
    const sc = d * (front > 0.3 ? 1 : 1.6);
    if (sc < bs) { bs = sc; best = f; }
  }
  target = best;
}
function cycleTarget() {
  const alive = waves.alive().sort((a, b) => distTo(a) - distTo(b));
  if (!alive.length) return;
  target = alive[(alive.indexOf(target) + 1) % alive.length];
  manualTargetT = 3;
  sfx.play('climb');
}

// host is blue, guest is red, on both screens
function setColors(guest) {
  player.setColor(guest ? RED : BLUE);
  foe.setColor(guest ? BLUE : RED);
  for (const f of [player, foe]) {
    const set = fx.ghostSets.get(f);
    if (set) for (const g of set.list) g.mat.color.copy(f.mat.color);
  }
  document.body.classList.toggle('guest', guest);
}

// ---------- HUD ----------
const comboEl = $('combo'), hitsEl = $('hits'), dmgEl = $('dmg'), calloutEl = $('callout');
const hint = $('hint'), bJump = $('bJump'), bDash = $('bDash'), modeEl = $('mode'), foeName = $('nameF'), meName = $('nameP');
const xpToastEl = $('xpToast');
const bars = {
  p: { fill: $('hpP'), trail: $('hpPt'), wins: $('winsP'), last: -1 },
  f: { fill: $('hpF'), trail: $('hpFt'), wins: $('winsF'), last: -1 },
};
const combo = { hits: 0, dmg: 0, t: 0 };
// skill buttons (touch) and the skill bar (keyboard / controller)
const skillUI = [0, 1, 2].map((i) => ({
  btn: $(['bS1', 'bS2', 'bUlt'][i]), bar: document.querySelectorAll('#skillbar .sk')[i], k: -1, ready: null,
}));
function labelSkills() {
  player.abil.forEach((ab, i) => {
    const u = skillUI[i];
    u.btn.querySelector('.lbl').textContent = ab.label;
    u.bar.querySelector('.lbl').textContent = ab.label;
    u.btn.setAttribute('aria-label', ab.name);
    u.k = -1;
  });
}
function drawSkills() {
  for (let i = 0; i < 3; i++) {
    const u = skillUI[i];
    const k = Math.round(player.skillLeft(i) * 50) / 50;
    if (k !== u.k) {
      u.k = k;
      u.btn.style.setProperty('--k', k); u.bar.style.setProperty('--k', k);
      const ready = k <= 0;
      if (ready !== u.ready) {
        u.ready = ready;
        u.btn.classList.toggle('ready', ready); u.bar.classList.toggle('ready', ready);
      }
    }
  }
}
const round = { over: false, t: 0, n: 1, winsP: 0, winsF: 0 };

function showCombo() {
  hitsEl.textContent = combo.hits;
  dmgEl.textContent = `${Math.round(combo.dmg)} damage`;
  comboEl.classList.add('show');
  comboEl.classList.remove('pop');
  void comboEl.offsetWidth;
  comboEl.classList.add('pop');
}
let calloutT = 0;
let calloutBigAt = -9, calloutQ = null;
function callout(text, color = '#d23a2f', big = false) {
  const now = performance.now() / 1000;
  if (big && now - calloutBigAt < 0.9) { calloutQ = { text, color, at: calloutBigAt + 0.9 }; return; }
  if (big) calloutBigAt = now;
  calloutEl.textContent = text;
  calloutEl.style.color = color;
  calloutEl.classList.toggle('big', big);
  calloutEl.classList.remove('pop');
  void calloutEl.offsetWidth;
  calloutEl.classList.add('pop');
  calloutT = big ? 1.6 : 1.1;
}
const colorOf = (f) => `#${f.mat.color.getHexString()}`;

function drawBar(b, f) {
  const k = Math.max(0, f.hp / f.maxHp);
  if (Math.abs(k - b.last) < 0.001) return;
  b.last = k;
  b.fill.style.transform = `scaleX(${k})`;
  b.trail.style.transform = `scaleX(${k})`;
}
function drawWins() {
  bars.p.wins.textContent = '●'.repeat(round.winsP);
  bars.f.wins.textContent = '●'.repeat(round.winsF);
}
function drawMode() {
  modeEl.textContent = (online.practice ? 'Practice: no damage' : `Round ${round.n}`) + (online.fair ? ' · fair fight' : '');
  drawNames();
  document.body.classList.toggle('online', online.on);
  document.body.classList.toggle('fight', fighting() || online.on);
  $('soloSet').hidden = online.on || waves.on;
  document.body.classList.toggle('waves', waves.on);
  $('quitRun').hidden = !waves.on;
  $('onlineSet').hidden = !online.on;
  $('leave').hidden = !online.on;
  $('reset').hidden = online.on;
  $('hostOnly').hidden = !online.on || online.host;
  for (const b of document.querySelectorAll('[data-match]')) {
    b.setAttribute('aria-pressed', String((b.dataset.match === 'practice') === online.practice));
    b.disabled = !online.host;
  }
  for (const b of document.querySelectorAll('[data-fair]')) {
    b.setAttribute('aria-pressed', String((b.dataset.fair === 'on') === online.fair));
    b.disabled = !online.host;
  }
}
function drawNames() {
  meName.textContent = `You · Lv ${player.level}`;
  foeName.textContent = `${online.on ? 'Friend' : 'Red'} · Lv ${foe.level}`;
}
let xpToastT = 0;
function xpToast(text) {
  xpToastEl.textContent = text;
  xpToastEl.classList.remove('show'); void xpToastEl.offsetWidth; xpToastEl.classList.add('show');
  xpToastT = 2.4;
}
// XP for my current class; a "Level up!" callout follows the round's own callout
let levelUpT = 0, levelUpText = '';
function grantXP(xp, why = '') {
  if (xp <= 0) return;
  const r = progress.addXP(settings.cls, xp);
  xpToast(`+${xp} XP${why ? ` · ${why}` : ''}`);
  if (r.gained) { levelUpText = `Level up! ${myLoadout().name} ${r.after}`; levelUpT = 1.4; }
  renderClasses();
}
const roundStats = { dmg: 0 };
// XP for a finished round against the AI or a friend (not dummies, not practice)
function awardRound(won) {
  const counts = online.on ? !online.practice : settings.opp === 'fight' && !training;
  if (!counts) return;
  const mul = online.on ? 1 : ({ easy: 0.75, normal: 1, hard: 1.5 }[settings.diff] || 1);
  grantXP(Math.round((25 + (won ? 35 : 0) + roundStats.dmg * 0.4) * mul), won ? 'round won' : 'round');
}

function resetPositions() {
  player.setClass(myLoadout(), myBuild()); labelSkills();
  if (online.on) {
    foe.setClass(loadout(foeOnline.c, foeOnline.w), foeOnlineBuild());
  } else {
    // Red's class (and, for classes with a choice, a random weapon). Training: a plain dummy.
    const want = training ? 'brawler' : settings.foeCls === 'random' ? randomOf(CLASS_IDS) : settings.foeCls;
    const ws = weaponIds(want);
    const fl = loadout(want, ws.length ? randomOf(ws) : null);
    foe.setClass(fl, training ? computeBuild(fl.id, fl, { level: 1 }) : aiBuild(fl));
  }
  roundStats.dmg = 0;
  if (online.on) {
    // symmetrical spawns facing each other: host at +z, guest at -z
    const z = online.host ? 4 : -4;
    player.reset(0, z, online.host ? Math.PI : 0);
    foe.reset(0, -z, online.host ? 0 : Math.PI);
    snaps.clear();
  } else {
    player.reset(0, 7, Math.PI);
    foe.reset(0, 1, 0);
  }
  ai.reset();
  ai.D = DIFFICULTY[settings.diff] || DIFFICULTY.normal;
  shots.clear();
  clearPerkFx();
  cam.snap(player, foe);
  fx.clearMarks();
  combo.hits = 0; combo.t = 0; comboEl.classList.remove('show');
  round.over = false;
  bars.p.last = bars.f.last = -1;
}

function startRound() {
  resetPositions();
  drawMode();
  if (online.on && online.practice) callout('Practice: no damage', '#15171f', true);
  else if (fighting()) callout(`Round ${round.n}: fight!`, '#15171f', true);
}

// ---------- effects shared by solo and online ----------
function fxHit(target, m, x, y, z, dx, dz, mine) {
  game.hitstop = m.hs ?? (m.launch ? 0.12 : 0.065);
  cam.addTrauma(m.shake * (mine ? 1 : 1.2));
  fx.ring(x, y, z, m.launch ? 1.6 : 1);
  fx.splash(x, y, z, dx, dz, INK, m.launch ? 12 : 5, m.launch ? 1.3 : 0.9);
  sfx.play('hit', m.launch ? 1 : 0.55);
  if (m.launch && !target.ko && (!waves.on || mine)) {
    slow(m.slam ? 0.12 : 0.28, 0.25);
    cam.fovKick = -6;
    const side = Math.random() < 0.5 ? -1 : 1;
    if (m.slam) cam.cinematic({ dur: 0.8, yaw: side * 0.45, pitch: 0.35, dist: 1.2, focus: target });
    else cam.cinematic({ dur: 1.05, yaw: side * 1.1, pitch: 0.05, dist: 2.4, focus: target });
  }
}
function fxBlock(x, y, z) {
  game.hitstop = 0.045;
  cam.addTrauma(0.12);
  fx.ring(x, y, z, 0.8, 0x8a8f9c);
  sfx.play('block');
}
function fxParry(defender, x, y, z) {
  game.hitstop = 0.12; slow(0.3, 0.3);
  cam.addTrauma(0.35); cam.fovKick = -4;
  fx.ring(x, y, z, 1.9, 0xffffff);
  fx.ring(x, y, z, 1.2, INK);
  sfx.play('parry');
  callout('Parry!', colorOf(defender));
}
function fxSplat(f, n) {
  const x = f.pos.x - n[0] * f.r, y = f.pos.y + 1.1, z = f.pos.z - n[1] * f.r;
  game.hitstop = 0.09;
  cam.addTrauma(0.55);
  cam.cinematic({ dur: 0.7, dist: -1.2, focus: f });
  fx.ring(x, y, z, 2);
  fx.decal(x - n[0] * 0.38, y, z - n[1] * 0.38, n[0], 0, n[1], 0.9, INK);
  fx.splash(x, y, z, n[0], n[1], INK, 14, 1.2);
  sfx.play('splat');
  if (f === foe) { combo.dmg += 4; combo.t = 1.4; showCombo(); }
  callout(settings.splatter === 'off' ? 'Wall bounce!' : 'Wall splat!', colorOf(f === player ? foe : player));
}
function fxBounce(f) {
  game.hitstop = 0.06;
  cam.addTrauma(0.45);
  fx.decal(f.pos.x, f.pos.y, f.pos.z, 0, 1, 0, 1.1, INK);
  fx.splash(f.pos.x, f.pos.y + 0.2, f.pos.z, 0, 0, INK, 12, 1);
  sfx.play('bounce');
  if (f === foe) { combo.dmg += 3; combo.t = 1.4; showCombo(); }
  callout('Ground bounce!', colorOf(f === player ? foe : player));
}
function fxBreak(f) {
  const y = f.pos.y + 1 * f.scale;
  fx.puff(f.pos.x, y, f.pos.z, 1.4 * f.scale, 8, INK, 0.9);
  fx.ring(f.pos.x, y, f.pos.z, 2.2 * f.scale, 0xffffff);
  fx.ring(f.pos.x, y, f.pos.z, 1.4 * f.scale, INK);
  cam.addTrauma(f === player ? 0.3 : 0.2);
  sfx.play('break');
  callout('Break!', colorOf(f));
}
function fxTech(f) {
  fx.ring(f.pos.x, f.pos.y + 1, f.pos.z, 1.2, f.mat.color.getHex());
  sfx.play('jump2');
  callout('Recover!', colorOf(f));
}
function countCombo(dmg) {
  if (combo.t <= 0) { combo.hits = 0; combo.dmg = 0; }
  combo.hits++; combo.dmg += dmg; combo.t = 1.4;
  showCombo();
}
// wall splats (wall bounces in family mode) and ground bounces hurt a little too
function bonusDamage(f, n) {
  if (online.on && online.practice) return;
  if (f.puppetMode || f.ko) return; // my friend's screen handles their own health
  f.lose(n, fighting());
  if (f.risen) { f.risen = false; perks.phoenix(f); }
  if (f.ko) knockout(f);
}

// ---------- game rules ----------
const game = {
  paused: true, paint: INK, hitstop: 0, slowT: 0, slowScale: 0.25, timeScale: 1,
  sfx: (n, v) => sfx.play(n, v),
  onHit(att, target, m, x, y, z, ex0) {
    let dx = target.pos.x - att.pos.x, dz = target.pos.z - att.pos.z;
    const l = Math.hypot(dx, dz);
    if (l < 0.01) { dx = Math.sin(att.yaw); dz = Math.cos(att.yaw); } else { dx /= l; dz /= l; }
    // skill-tree perks add flags to the hit (burn, stun, explosive throws...)
    const ex = { ...perks.extras(att, target, m), ...(ex0 || {}) };
    // later hits in a long combo do less damage; levels, tree perks and buffs scale it
    // Retribution (tree): stored, blocked damage comes out with the next hit
    const stored = ex.src ? 0 : att.spendStored();
    if (stored > 10) { ex.kb = ex.kb || [7, 11]; ex.ln = 1; }
    if (stored > 4) { fx.ring(x, y, z, 2.2, 0xff3b2f); callout('Retribution!', colorOf(att)); }
    const dmg = m.dmg * Math.max(0.4, 1 - 0.07 * target.comboHits) * att.dmgOut(target, m) * (ex.mul || 1) + (ex.bonus || 0) + stored;

    if (online.on) {
      // My hit on my friend: I decide it landed, they decide hit / block / parry on their side.
      const facing = Math.sin(target.yaw) * -dx + Math.cos(target.yaw) * -dz > 0.15;
      const guarding = (target.state === 'guard' || target.state === 'blockstun') && facing;
      const guess = guarding && !m.guardBreak && !m.unblockable ? 'block' : 'hit';
      const id = ++online.hitId;
      online.pending.set(id, { dx, dz, x, y, z, guess });
      net.send({ t: 'hit', id, mv: m.name, dx, dz, dmg, x, y, z, ex: netEx(ex) });
      att.gainUlt(guess === 'block' ? dmg * 0.3 : dmg);
      if (guess === 'block') fxBlock(x, y, z);
      else { countCombo(dmg); roundStats.dmg += dmg; fxHit(target, m, x, y, z, dx, dz, true); perks.landed(att, target, m, ex, x, y, z); }
      return guess;
    }

    const res = target.receive(m, dx, dz, dmg, fighting(), ex);
    if (target.risen) { target.risen = false; perks.phoenix(target); }
    if (res === 'parry') {
      att.stagger(-dx, -dz); fxParry(target, x, y, z);
      if (target.mods.counter) { target.counterT = 0.12; target.counterFoe = att; }
      perks.parried(target, att);
      return res;
    }
    if (res === 'block') { att.gainUlt(dmg * 0.3); fxBlock(x, y, z); perks.blocked(target, att, dmg); return res; }
    att.gainUlt(dmg);
    target.applyStatus(ex, att, true);
    if (att === player) { countCombo(dmg); roundStats.dmg += dmg; }
    if (waves.on && att === player) {
      waves.addHit(dmg);
      const ls = waves.run.mods.leech;
      if (ls) player.hp = Math.min(player.maxHp, player.hp + dmg * ls);
    }
    fxHit(target, m, x, y, z, dx, dz, att === player);
    if (target.brokeGuard) callout('Guard break!', colorOf(att));
    perks.landed(att, target, m, ex, x, y, z);
    if (target.ko) knockout(target);
    return res;
  },
  callout(text, f, big) { callout(text, typeof f === 'string' ? f : colorOf(f), big); },
  // Fortress (tree): a guarding knight's dome stops projectiles from any side
  walls(t, p) {
    if (!t.domeOn) return false;
    fxBlock(p.x, p.y, p.z);
    return true;
  },
  get cam() { return cam; },
  onDodge(dodger) {
    if (online.on) { sfx.play('dodge'); net.send({ t: 'fx', k: 'dodge' }); return; }
    if (dodger === player) {
      slow(0.45, 0.3);
      cam.fovKick = 5;
      callout('Dodge!', colorOf(player));
    }
    sfx.play('dodge');
  },
  onChase(f) {
    sfx.play('chase');
    if (f === player) cam.fovKick = 9;
    if (online.on && f === player) net.send({ t: 'fx', k: 'chase' });
  },
  // Break: a skill used to escape being hit
  onBreak(f) {
    fxBreak(f);
    if (online.on && f === player) net.send({ t: 'fx', k: 'break' });
  },
  onTech(f) {
    fxTech(f);
    if (online.on && f === player) net.send({ t: 'fx', k: 'tech' });
  },
  onWallSplat(f, n) {
    fxSplat(f, n);
    if (online.on && f === player) net.send({ t: 'fx', k: 'splat', n });
    bonusDamage(f, f.bowlT > 0 ? 12 : 4); // Bowling (tree): thrown into a wall hurts three times as much
  },
  onBounce(f) {
    fxBounce(f);
    if (online.on && f === player) net.send({ t: 'fx', k: 'bounce' });
    bonusDamage(f, 3);
  },
  onKnockdown(f, speed) {
    cam.addTrauma(Math.min(0.3, speed * 0.015));
    sfx.play('thud', Math.min(1, speed / 15));
    if (online.on && f === player) net.send({ t: 'fx', k: 'down', v: speed });
  },
  // ---------- abilities ----------
  onUlt(f, ab) {
    fxUlt(f, ab);
    perks.ev(f, 'ult', { foe: f.skill ? f.skill.foe : null });
    if (online.on && f === player) net.send({ t: 'fx', k: 'ult', id: ab.id });
  },
  shoot(f, x, y, z, vx, vy, vz, ex) {
    const target = f === player ? foe : player;
    shots.spawn(f, target, x, y, z, vx, vy, vz, !online.on || f === player, ex);
    sfx.play('kunai');
    if (online.on && f === player) net.send({ t: 'fx', k: 'kunai', p: [x, y, z], v: [vx, vy, vz] });
  },
  shock(f, x, y, z, r, big) {
    fxShock(x, y, z, r, big);
    if (online.on && f === player) net.send({ t: 'fx', k: 'shock', p: [x, y, z], r, big: !!big });
  },
  smoke(f) {
    fxSmoke(f);
    if (online.on && f === player) net.send({ t: 'fx', k: 'smoke' });
  },
  cry(f) {
    fxCry(f);
    if (online.on && f === player) net.send({ t: 'fx', k: 'cry' });
  },
  blink(f, from) {
    fx.ghost(f);
    fxBlink(from, f.pos);
    if (online.on && f === player) net.send({ t: 'fx', k: 'blink', p: [from.x, from.y, from.z] });
  },
  // Grab: solo, hold the other fighter right away. Online, tell their screen to be held.
  grab(att, victim) {
    const d = att.dir;
    const hx = att.pos.x + d.x * 0.45, hy = att.pos.y + 1.75, hz = att.pos.z + d.z * 0.45;
    sfx.play('grab');
    if (online.on) {
      if (att !== player) return false;
      net.send({ t: 'grab', p: [hx, hy, hz], y: att.yaw });
      return true;
    }
    victim.grabbedAt(hx, hy, hz, att.yaw);
    return true;
  },
};

game.perks = perks;
// my grab holds my friend's fighter: tell their screen where to hang (20 times a second)
let holdSentAt = 0;
foe.onRemoteHold = (x, y, z, yaw) => {
  const now = performance.now();
  if (!online.on || !net || now - holdSentAt < 50) return;
  holdSentAt = now;
  net.send({ t: 'hold', p: [x, y, z], y: yaw });
};

function fxUlt(f, ab) {
  callout(`${ab.name}!`, colorOf(f), true);
  sfx.play('ult');
  cam.cinematic({ dur: 1.3, yaw: (Math.random() < 0.5 ? -1 : 1) * 0.9, pitch: 0.15, dist: 1.4, focus: f });
  cam.fovKick = -8;
  cam.addTrauma(0.25);
  fx.ring(f.pos.x, f.pos.y + 1.1, f.pos.z, 2.2, f.mat.color.getHex());
  slow(0.3, 0.35);
}
function fxShock(x, y, z, r, big) {
  fx.shock(x, y, z, r, big);
  fx.ring(x, y + 0.6, z, big ? 3 : 1.8);
  cam.addTrauma(big ? 0.75 : 0.4);
  sfx.play('shock');
}
function fxSmoke(f) {
  fx.puff(f.pos.x, f.pos.y + 0.3, f.pos.z, 1.6, 9);
  fx.ring(f.pos.x, f.pos.y + 1, f.pos.z, 1.4, 0x3a3d46);
  sfx.play('blink');
}
function fxCry(f) {
  fx.ring(f.pos.x, f.pos.y + 1.2, f.pos.z, 2.4, 0xf2b705);
  fx.shock(f.pos.x, f.pos.y, f.pos.z, 3, false);
  cam.addTrauma(0.25);
  sfx.play('ult');
  callout('War Cry!', colorOf(f));
}
function fxBlink(from, to) {
  fx.ring(from.x, from.y + 1, from.z, 1.3);
  fx.ring(to.x, to.y + 1, to.z, 1.3);
  sfx.play('blink');
}

// slow motion only in solo: online, each player runs their own clock
function slow(t, scale) {
  if (online.on) return;
  game.slowT = Math.max(game.slowT, t); game.slowScale = scale;
}

function knockout(f) {
  if (waves.on && f !== player) perks.ko(f, player);
  if (waves.on) {
    if (waves.ko(f)) { // the run is over
      slow(0.9, 0.2); game.hitstop = 0.15; cam.addTrauma(0.7);
      cam.cinematic({ dur: 2.2, yaw: 1.2, pitch: 0.1, dist: 2.5, focus: player });
      sfx.play('ko');
      callout('K.O.!', '#d23a2f', true);
    } else if (f !== player) sfx.play('thud', 1);
    return;
  }
  if (round.over) return;
  round.over = true; round.t = 3.2;
  if (f === foe) round.winsP++; else round.winsF++;
  drawWins();
  slow(0.9, 0.2);
  game.hitstop = 0.15;
  cam.addTrauma(0.7);
  cam.cinematic({ dur: 2.2, yaw: (Math.random() < 0.5 ? -1 : 1) * 1.3, pitch: 0.1, dist: 2.5, focus: f });
  sfx.play('ko');
  callout(f === foe ? 'K.O.! You win' : 'K.O.!', f === foe ? colorOf(player) : colorOf(foe), true);
  if (online.on && f === player) net.send({ t: 'ko' });
  awardRound(f !== player);
}

// ---------- online: messages from my friend ----------
function onNetMsg(m) {
  if (!m || typeof m !== 'object') return;
  switch (m.t) {
    case 'cls': // my friend's class, weapon, level and build
      setFoeOnline(m.c, m.w, m.lv, m.nd, m.eq);
      break;
    case 'grab': { // my friend grabbed me: get held where they say, unless I'm dodging
      const p = Array.isArray(m.p) ? m.p.map((v) => +v || 0) : null;
      const wall = player.perks.has('k_unbreak') && (player.state === 'guard' || player.state === 'blockstun');
      if (p && wall) { fxBlock(p[0], p[1], p[2]); net.send({ t: 'fx', k: 'break' }); } // Unbreakable (tree): grabs bounce off the guard
      else if (p && player.hittable() && player.iframes <= 0 && !round.over) player.grabbedAt(p[0], p[1], p[2], +m.y || 0, 0.9);
      break;
    }
    case 'hello': // guest says hi; host sends the match setup
      if (typeof m.c === 'string' && CLASSES[m.c]) setFoeOnline(m.c, m.w, m.lv, m.nd, m.eq);
      if (online.host) {
        net.send({ t: 'round', n: round.n, practice: online.practice, fair: online.fair, wins: [0, 0] });
        startRound();
      }
      break;
    case 'round': // host starts a round (or switches practice / real rounds)
      if (!online.host) {
        online.practice = !!m.practice;
        online.fair = !!m.fair;
        round.n = m.n | 0 || 1;
        const w = Array.isArray(m.wins) ? m.wins : [0, 0];
        round.winsP = w[1] | 0; round.winsF = w[0] | 0;
        drawWins();
        startRound();
      }
      break;
    case 'hit': { // my friend hit me: I decide the result
      const mv = MOVES[m.mv];
      if (!mv) break;
      const num = (v) => (Number.isFinite(+v) ? +v : 0);
      const dx = num(m.dx), dz = num(m.dz), x = num(m.x), y = num(m.y), z = num(m.z);
      const len = Math.hypot(dx, dz) || 1;
      let res = 'miss';
      const grabbedOk = !mv.grab || player.state === 'grabbed';
      if (grabbedOk && (player.hittable() || player.state === 'grabbed') && !round.over) {
        const dmg = online.practice ? 0 : Math.min(40, Math.max(0, num(m.dmg)));
        const ex = readEx(m.ex);
        res = player.receive(mv, dx / len, dz / len, dmg, !online.practice, ex);
        if (player.risen) { player.risen = false; perks.phoenix(player); }
        if (res === 'parry') {
          fxParry(player, x, y, z);
          if (player.mods.counter) { player.counterT = 0.12; player.counterFoe = foe; }
          perks.parried(player, foe);
        }
        else if (res === 'block') { fxBlock(x, y, z); perks.blocked(player, foe, dmg); }
        else {
          player.applyStatus(ex, foe, !online.practice);
          fxHit(player, mv, x, y, z, dx / len, dz / len, false);
          if (player.brokeGuard) { callout('Guard break!', colorOf(foe)); net.send({ t: 'fx', k: 'gbreak' }); }
          if (player.ko) knockout(player);
        }
      }
      net.send({ t: 'hitres', id: m.id, res });
      break;
    }
    case 'hold': { // my friend is carrying me around in a grab
      const p = Array.isArray(m.p) ? m.p.map((v) => +v || 0) : null;
      if (p && player.state === 'grabbed' && player.grab) { player.grab.x = p[0]; player.grab.y = p[1]; player.grab.z = p[2]; player.grab.t = Math.max(player.grab.t, 0.35); player.yaw = (+m.y || 0) + Math.PI / 2; }
      break;
    }
    case 'st': // a status from my friend's smoke or zone
      player.applyStatus(readEx(m.ex), foe, !online.practice);
      break;
    case 'hitres': { // what my hit actually did
      const p = online.pending.get(m.id);
      online.pending.delete(m.id);
      if (p && m.res === 'parry') { player.stagger(-p.dx, -p.dz); fxParry(foe, p.x, p.y, p.z); }
      break;
    }
    case 'fx': // something that happened to my friend's fighter
      if (m.k === 'splat' && Array.isArray(m.n)) fxSplat(foe, [+m.n[0] || 0, +m.n[1] || 0]);
      else if (m.k === 'bounce') fxBounce(foe);
      else if (m.k === 'tech') fxTech(foe);
      else if (m.k === 'break') {
        fxBreak(foe);
        if (player.state === 'skill' && player.skill) player.skill.broken = true; // a grab I had on them fails
      }
      else if (m.k === 'chase') sfx.play('chase');
      else if (m.k === 'down') { sfx.play('thud', Math.min(1, (+m.v || 5) / 15)); cam.addTrauma(0.1); }
      else if (m.k === 'dodge') { sfx.play('dodge'); callout('Dodge!', colorOf(player)); }
      else if (m.k === 'ult' && ABILITIES[m.id]) fxUlt(foe, ABILITIES[m.id]);
      else if (m.k === 'kunai' && Array.isArray(m.p) && Array.isArray(m.v)) {
        const [x, y, z] = m.p.map((v) => +v || 0), [vx, vy, vz] = m.v.map((v) => +v || 0);
        shots.spawn(foe, player, x, y, z, vx, vy, vz, false);
        sfx.play('kunai');
      } else if (m.k === 'shock' && Array.isArray(m.p)) {
        const [x, y, z] = m.p.map((v) => +v || 0);
        fxShock(x, y, z, Math.min(6, +m.r || 2), !!m.big);
      } else if (m.k === 'blink' && Array.isArray(m.p)) {
        const [x, y, z] = m.p.map((v) => +v || 0);
        fxBlink({ x, y, z }, foe.pos);
      } else if (m.k === 'gbreak') callout('Guard break!', colorOf(player));
      else if (m.k === 'smoke') fxSmoke(foe);
      else if (m.k === 'hz' && m.s && typeof m.s === 'object' && typeof m.s.k === 'string') {
        // a perk effect my friend made: draw it here (their game decides what it hits)
        const spec = {};
        for (const k of HZ_KEYS) {
          const v = m.s[k];
          if (typeof v === 'number' && Number.isFinite(v)) spec[k] = Math.max(-60, Math.min(60, v));
          else if (typeof v === 'string' && v.length < 24) spec[k] = v;
          else if (typeof v === 'boolean') spec[k] = v;
        }
        if (m.s.on === 'you') spec.on = player; else if (m.s.on === 'me') spec.on = foe;
        hz.spawn(foe, spec, false);
      } else if (m.k === 'clone' && m.o && typeof m.o === 'object') {
        const n = (v) => (Number.isFinite(+v) ? Math.max(-60, Math.min(60, +v)) : 0);
        const kind = m.o.kind === 'dance' ? 'dance' : 'step'; // army clones are drawn locally, never sent
        clones.spawn(foe, { kind, x: n(m.o.x), y: n(m.o.y), z: n(m.o.z), life: Math.min(8, Math.max(0.2, n(m.o.life))), side: m.o.side < 0 ? -1 : 1, follow: !!m.o.follow, uses: 1e9, live: false, tgt: player });
      } else if (m.k === 'boom' && Array.isArray(m.p)) {
        // I threw my friend and they exploded on landing: the blast is mine to run
        const [x, y, z] = m.p.map((v) => +v || 0);
        spawnHazard(player, { k: 'ring', look: 'fire', x, y, z, r0: 0.3, R: 3, life: 0.25, mv: 'boomBlast' });
        fx.puff(x, y + 0.4, z, 1.3, 6, COL.fire, 0.7); sfx.play('boom', 1);
      }
      else if (m.k === 'cry') fxCry(foe);
      break;
    case 'ko': // my friend got knocked out
      foe.ko = true;
      knockout(foe);
      break;
    case 'bye':
      endOnline('Your friend left the match.');
      break;
    default: break;
  }
}

function hostSetPractice(on) {
  if (!online.on || !online.host || online.practice === on) return;
  online.practice = on;
  round.n = 1; round.winsP = round.winsF = 0; drawWins();
  net.send({ t: 'round', n: 1, practice: on, fair: online.fair, wins: [0, 0] });
  startRound();
}
function hostSetFair(on) {
  if (!online.on || !online.host || online.fair === on) return;
  online.fair = on;
  round.n = 1; round.winsP = round.winsF = 0; drawWins();
  net.send({ t: 'round', n: 1, practice: online.practice, fair: on, wins: [0, 0] });
  startRound();
}

// ---------- the training dummy's wander brain ----------
const brain = { tx: 0, tz: 0, has: false, wait: 1 };
function wanderCtrl(dt) {
  if (foe.state !== 'move') return { mx: 0, mz: 0 };
  brain.wait -= dt;
  if (!brain.has) {
    if (brain.wait > 0) return { mx: 0, mz: 0 };
    brain.tx = (Math.random() - 0.5) * 28; brain.tz = (Math.random() - 0.5) * 28; brain.has = true;
  }
  const dx = brain.tx - foe.pos.x, dz = brain.tz - foe.pos.z, d = Math.hypot(dx, dz);
  if (d < 0.8 || brain.wait < -6) { brain.has = false; brain.wait = 0.8 + Math.random() * 1.6; return { mx: 0, mz: 0 }; }
  return { mx: (dx / d) * 0.55, mz: (dz / d) * 0.55, jump: Math.random() < dt * 0.35, jumpHeld: true };
}
function foeCtrl(dt) {
  if (training) return {}; // a training dummy stands still
  if (settings.opp === 'fight') return round.over ? {} : ai.update(dt);
  if (settings.opp === 'wander') return wanderCtrl(dt);
  return {};
}

// fighters can't stand inside each other (online, only my own fighter gets pushed)
function separate(a, b, onlyA) {
  if (a.state === 'down' || b.state === 'down' || a.state === 'chase' || b.state === 'chase') return;
  if ((a.state === 'dash' && a.perks.has('n_lightning')) || (b.state === 'dash' && b.perks.has('n_lightning'))) return; // Lightning Step dashes through
  if (Math.abs(a.pos.y - b.pos.y) > 1.7) return;
  let dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z;
  const d = Math.hypot(dx, dz);
  const min = 0.78;
  if (d >= min) return;
  if (d < 1e-4) { dx = -Math.sin(a.yaw); dz = -Math.cos(a.yaw); } else { dx /= d; dz /= d; }
  const push = min - d;
  const wa = onlyA ? 1 : b.state === 'launched' ? 0.2 : a.state === 'launched' ? 0.8 : 0.5;
  a.pos.x += dx * push * wa; a.pos.z += dz * push * wa;
  world.resolveXZ(a.pos, a.r, a.h);
  if (onlyA) return;
  b.pos.x -= dx * push * (1 - wa); b.pos.z -= dz * push * (1 - wa);
  world.resolveXZ(b.pos, b.r, b.h);
}

// ---------- layout ----------
function applyQuality() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, settings.quality === 'high' ? 2 : 1));
}
function fit() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  cam.setAspect(w / h);
  camera.updateProjectionMatrix();
}
addEventListener('resize', fit);
applyQuality();
fit();

let lastOpp = settings.opp, lastDiff = settings.diff, lastFoeCls = settings.foeCls, lastMatch = settings.match;
function applySettings() {
  cam.preset = CAM_PRESETS[settings.cam] || CAM_PRESETS.normal;
  cam.shakeOn = settings.shake === 'on';
  fx.setFamily(settings.splatter === 'off'); // family mode: visual only, my screen only
  sfx.on = settings.sound === 'on';
  ai.D = DIFFICULTY[settings.diff] || DIFFICULTY.normal;
  applyQuality();
  for (const b of document.querySelectorAll('[data-set]')) {
    b.setAttribute('aria-pressed', String(settings[b.dataset.set] === b.dataset.val));
  }
  drawMode();
}

// ---------- UI ----------
const startEl = $('start'), menuEl = $('menu'), goBtn = $('go'), netEl = $('net');
let device = matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys';
function setDevice(kind) { document.body.classList.toggle('touch', kind === 'touch'); }
input.onDevice = (kind) => { if (kind !== device) { device = kind; setDevice(kind); } };
setDevice(device);

function openMenu() {
  if (!online.on) game.paused = true; // online, the match keeps going
  input.enabled = false; input.releaseAll();
  menuEl.hidden = false;
}
function closeMenu() {
  menuEl.hidden = true;
  game.paused = false; input.enabled = true;
  if (!online.on && (settings.opp !== lastOpp || settings.diff !== lastDiff || settings.foeCls !== lastFoeCls || settings.match !== lastMatch)) {
    lastOpp = settings.opp; lastDiff = settings.diff; lastFoeCls = settings.foeCls; lastMatch = settings.match;
    round.winsP = round.winsF = 0; round.n = 1; drawWins();
    startRound();
  }
}
goBtn.addEventListener('click', () => {
  sfx.unlock();
  startEl.hidden = true;
  stopWaves();
  game.paused = false; input.enabled = true;
  startRound();
});
$('wavesBtn').addEventListener('click', () => { sfx.unlock(); startEl.hidden = true; startWaves(); });

// ---------- wave mode: start, power-up picks, game over ----------
const pickEl = $('pick'), overEl = $('over');
function applyRunBuild() {
  const b = myBuild(), r = waves.run.mods, m = { ...b.mods };
  m.dmg += r.dmg; m.hp += r.hp; m.def = Math.min(0.5, m.def + r.def); m.spd += r.spd;
  m.cdr = Math.min(0.6, m.cdr + r.cdr); m.ult += r.ult; m.airDash += r.airDash;
  player.setClass(myLoadout(), { ...b, mods: m });
  labelSkills();
}
function startWaves() {
  foe.setVisible(false);
  ai.reset();
  shots.clear(); fx.clearMarks();
  clearPerkFx();
  round.over = false;
  waves.start();
  player.foesNear = () => waves.alive();
  player.maxHp = 0;
  applyRunBuild();
  player.reset(0, 0, Math.PI);
  target = null;
  cam.snap(player, camFree);
  roundStats.dmg = 0;
  combo.hits = 0; combo.t = 0; comboEl.classList.remove('show');
  bars.p.last = bars.f.last = -1;
  pickEl.hidden = true; overEl.hidden = true;
  game.paused = false; game.slowT = 0; input.enabled = true;
  drawMode();
}
function stopWaves() {
  if (!waves.on) return;
  waves.stop();
  clearPerkFx();
  player.foesNear = null;
  target = null;
  foe.setVisible(true);
  pickEl.hidden = true; overEl.hidden = true;
  drawMode();
}
function showPick(n) {
  game.paused = true; input.enabled = false; input.releaseAll();
  $('pickTitle').textContent = `Wave ${n} clear!`;
  $('pickList').innerHTML = waves.choices().map((p) =>
    `<button class="pickBtn" data-pick="${p.id}"><strong>${p.name}</strong><span>${p.desc}</span>${waves.run.picks[p.id] ? `<small>Have ×${waves.run.picks[p.id]}</small>` : ''}</button>`).join('');
  $('pickStats').textContent = `Score ${waves.run.score.toLocaleString()} · ${waves.run.kills} knocked out · health ${Math.round(player.hp)}/${player.maxHp}`;
  pickEl.hidden = false;
}
pickEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pick]');
  if (!b || !waves.on || waves.state !== 'pick') return;
  waves.pick(b.dataset.pick);
  const heal = waves.run.mods.heal; waves.run.mods.heal = 0;
  applyRunBuild();
  if (heal) player.hp = Math.min(player.maxHp, player.hp + player.maxHp * heal);
  pickEl.hidden = true;
  game.paused = false; input.enabled = true;
  waves.next();
});
// end of a run: hand out XP, keep a high score per class
function finishRun() {
  const r = waves.run, cls = settings.cls;
  const xp = r.xp;
  r.xp = 0;
  const best = progress.entry(cls).best || 0;
  const isBest = progress.setBest(cls, r.score);
  if (xp > 0) grantXP(xp, `${waves.wave - (waves.state === 'over' || waves.state === 'done' ? 1 : 0)} waves`);
  return { xp, best: Math.max(best, r.score), isBest };
}
function showOver() {
  game.paused = true; input.enabled = false; input.releaseAll();
  const r = waves.run, res = finishRun();
  $('ovWave').textContent = waves.wave;
  $('ovScore').textContent = r.score.toLocaleString();
  $('ovXp').textContent = `+${res.xp}`;
  $('ovXpCls').textContent = `XP for ${myLoadout().name}`;
  $('ovBest').textContent = res.isBest && r.score > 0 ? 'New best score for this class!' : `Best: ${res.best.toLocaleString()}`;
  overEl.hidden = false;
}
$('ovAgain').addEventListener('click', () => { overEl.hidden = true; startWaves(); });
$('ovMenu').addEventListener('click', () => {
  overEl.hidden = true;
  stopWaves();
  player.reset(0, 7, Math.PI);
  startEl.hidden = false;
});
$('quitRun').addEventListener('click', () => {
  menuEl.hidden = true;
  if (waves.on) {
    waves.run.xp += Math.round(waves.run.dmg * 0.2);
    finishRun();
  }
  stopWaves();
  game.paused = true; input.enabled = false;
  startRound();
  startEl.hidden = false;
});
$('gear').addEventListener('click', () => { sfx.unlock(); openMenu(); });
$('resume').addEventListener('click', closeMenu);
$('reset').addEventListener('click', () => {
  if (waves.on) { menuEl.hidden = true; startWaves(); return; }
  round.winsP = round.winsF = 0; round.n = 1; drawWins();
  lastOpp = settings.opp; lastDiff = settings.diff;
  menuEl.hidden = true; game.paused = false; input.enabled = true;
  startRound();
});
$('leave').addEventListener('click', () => { menuEl.hidden = true; endOnline(''); });
menuEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-set]');
  if (b) {
    settings[b.dataset.set] = b.dataset.val; saveSettings(); applySettings();
    if (b.dataset.set === 'cls') pickClass(b.dataset.val);
  }
  const wb = e.target.closest('[data-wpn]');
  if (wb) pickWeapon(wb.dataset.wpn, wb.dataset.val);
  if (e.target.closest('#editLayout')) {
    menuEl.hidden = true;
    layout.enter();
  }
  const mb = e.target.closest('[data-match]');
  if (mb && !mb.disabled) hostSetPractice(mb.dataset.match === 'practice');
  const fb = e.target.closest('[data-fair]');
  if (fb && !fb.disabled) hostSetFair(fb.dataset.fair === 'on');
  if (e.target.closest('#menuSkills')) { menuEl.hidden = true; skillsFrom = 'menu'; skillsUI.open(settings.cls); }
  if (e.target === menuEl) closeMenu();
});
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (training && menuEl.hidden) { endTraining(); return; }
    if (!startEl.hidden || !netEl.hidden) return;
    if (menuEl.hidden) openMenu(); else closeMenu();
  }
});

// ---------- online panel ----------
const netMsg = $('netMsg'), netErr = $('netErr'), codeBox = $('codeBox'), codeEl = $('code');
const hostBtn = $('hostBtn'), joinBtn = $('joinBtn'), codeIn = $('codeIn'), startMsg = $('startMsg');
let joinTimer = 0;
function netError(text) {
  netErr.textContent = text;
  netErr.hidden = !text;
}
function resetNetPanel() {
  netError('');
  codeBox.hidden = true; hostBtn.hidden = false;
  hostBtn.disabled = joinBtn.disabled = codeIn.disabled = false;
  joinBtn.textContent = 'Join';
  hostBtn.textContent = 'Host a match';
}
function showBlocked() {
  $('netBody').hidden = true;
  $('netBlocked').hidden = false;
}
$('online').addEventListener('click', () => {
  sfx.unlock();
  startMsg.hidden = true;
  resetNetPanel();
  if (onlineBlockedHere()) showBlocked();
  startEl.hidden = true;
  netEl.hidden = false;
});
$('netBack').addEventListener('click', () => {
  if (net && !online.on) { net.close(); net = null; }
  clearTimeout(joinTimer);
  netEl.hidden = true;
  startEl.hidden = false;
});
function newNet() {
  if (net) net.close();
  net = new Net();
  net.on.msg = onNetMsg;
  net.on.snap = (s) => { if (s && typeof s === 'object' && Array.isArray(s.p) && Array.isArray(s.c)) snaps.push(s); };
  net.on.ready = (role) => beginOnline(role === 'host');
  net.on.close = (wasReady) => endOnline(wasReady ? 'Your friend disconnected.' : '');
  net.on.error = (e) => {
    clearTimeout(joinTimer);
    resetNetPanel();
    const t = e && e.type;
    if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'browser-incompatible') {
      if (!/github\.io$/.test(location.hostname)) { showBlocked(); return; }
    }
    netError(friendly(e));
  };
  return net;
}
hostBtn.addEventListener('click', () => {
  resetNetPanel();
  hostBtn.disabled = true; hostBtn.textContent = 'Getting a code…';
  const n = newNet();
  n.on.code = (code) => {
    codeEl.textContent = code;
    codeBox.hidden = false; hostBtn.hidden = true;
    codeBox.scrollIntoView({ block: 'nearest' });
  };
  n.host();
});
codeIn.addEventListener('input', () => { codeIn.value = cleanCode(codeIn.value); });
codeIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') joinBtn.click(); });
joinBtn.addEventListener('click', () => {
  const code = cleanCode(codeIn.value);
  if (code.length !== 4) { netError('Codes are 4 letters.'); return; }
  resetNetPanel();
  joinBtn.disabled = hostBtn.disabled = codeIn.disabled = true;
  joinBtn.textContent = 'Joining…';
  newNet().join(code);
  clearTimeout(joinTimer);
  joinTimer = setTimeout(() => {
    if (net && !net.ready) {
      net.close(); net = null;
      resetNetPanel();
      netError("Couldn't connect. Check the code, or try again. Some networks block direct connections.");
    }
  }, 15000);
});

function beginOnline(asHost) {
  clearTimeout(joinTimer);
  online.on = true; online.host = asHost; online.practice = true; online.fair = false;
  online.seq = 0; online.pending.clear();
  round.n = 1; round.winsP = round.winsF = 0; round.over = false;
  drawWins();
  setColors(!asHost);
  netEl.hidden = true; startEl.hidden = true; menuEl.hidden = true;
  game.paused = false; game.slowT = 0; game.timeScale = 1;
  input.enabled = true;
  resetPositions();
  drawMode();
  net.send(clsMsg('cls'));
  if (!asHost) net.send({ ...clsMsg('hello'), v: 5 });
  callout('Connected!', '#15171f', true);
}

function endOnline(message) {
  clearTimeout(joinTimer);
  const was = online.on;
  if (net) { const n = net; net = null; n.close(); }
  online.on = false; online.fair = false; online.pending.clear();
  snaps.clear(); shots.clear(); clearPerkFx();
  foe.puppetMode = false; foe.ghostNet = false; foe.atk = null;
  if (!was && !message) return;
  setColors(false);
  round.n = 1; round.winsP = round.winsF = 0; round.over = false;
  drawWins();
  game.paused = true; input.enabled = false; input.releaseAll();
  menuEl.hidden = true; netEl.hidden = true;
  startMsg.textContent = message;
  startMsg.hidden = !message;
  startEl.hidden = false;
  resetPositions();
  drawMode();
}
addEventListener('pagehide', () => { if (net) net.close(); });

// ---------- class picker ----------
// Each class is a card; classes with a weapon choice get a small toggle under the card.
const classesEl = $('classes');
function renderClasses() {
  classesEl.innerHTML = CLASS_IDS.map((id) => {
    const c = loadout(id, myWeapon(id));
    const bars = Object.entries(c.stats).map(([k, v]) => `<span class="stat"><small>${k}</small><i><b style="width:${Math.round(v * 100)}%"></b></i></span>`).join('');
    const ws = weaponIds(id);
    const toggle = ws.length ? `<div class="seg wpn" role="group" aria-label="${c.name} weapon">${ws.map((w) =>
      `<button data-wpn="${id}" data-val="${w}" aria-pressed="${w === c.weapon}">${CLASSES[id].weapons[w].name}</button>`).join('')}</div>` : '';
    return `<div class="clsWrap"><button class="clsCard" data-cls="${id}" aria-pressed="${id === settings.cls}"><strong>${c.name} <small class="lvl">Lv ${progress.level(id)}</small></strong><span class="blurb">${c.blurb}</span><span class="stats">${bars}</span></button>${toggle}</div>`;
  }).join('');
}
// the same weapon choices in settings, one row per class that has them
const wpnRows = $('wpnRows');
wpnRows.innerHTML = CLASS_IDS.filter((id) => weaponIds(id).length).map((id) =>
  `<div class="setting"><span>${CLASSES[id].name} weapon</span><div class="seg">${weaponIds(id).map((w) =>
    `<button data-wpn="${id}" data-val="${w}">${CLASSES[id].weapons[w].name}</button>`).join('')}</div></div>`).join('');
function drawWeaponButtons() {
  for (const b of wpnRows.querySelectorAll('[data-wpn]')) {
    b.setAttribute('aria-pressed', String(loadout(b.dataset.wpn, myWeapon(b.dataset.wpn)).weapon === b.dataset.val));
  }
}
// put my current class + weapon on my fighter (mid-match too: health keeps its share)
function applyMine() {
  player.setClass(myLoadout(), myBuild()); labelSkills(); drawNames();
  document.body.dataset.pc = settings.cls;
  if (online.on && net) net.send(clsMsg('cls'));
}
// my class, weapon, level and build, for my friend's screen
function clsMsg(t) {
  const e = progress.entry(settings.cls);
  return { t, c: settings.cls, w: myWeapon() || null, lv: progress.level(settings.cls), nd: e.nodes, eq: myBuild().abilities.slice(0, 2) };
}
function pickClass(id) {
  if (!CLASSES[id]) return;
  settings.cls = id; saveSettings();
  for (const b of classesEl.querySelectorAll('[data-cls]')) b.setAttribute('aria-pressed', String(b.dataset.cls === id));
  for (const b of document.querySelectorAll('[data-set="cls"]')) b.setAttribute('aria-pressed', String(b.dataset.val === id));
  applyMine();
}
function pickWeapon(id, w) {
  if (!CLASSES[id] || !weaponIds(id).includes(w)) return;
  settings.wpn = { ...settings.wpn, [id]: w }; saveSettings();
  renderClasses();
  drawWeaponButtons();
  if (id === settings.cls) applyMine();
}
function setFoeOnline(c, w, lv, nd, eq) {
  const id = CLASSES[c] ? c : 'brawler';
  const level = Math.min(MAX_LEVEL, Math.max(1, Math.floor(+lv || 1)));
  foeOnline = { c: id, w: typeof w === 'string' ? w : null, lv: level,
    nd: sanitize(id, nd, level), eq: Array.isArray(eq) && eq.length === 2 ? eq.map(String) : null };
  foe.setClass(loadout(foeOnline.c, foeOnline.w), foeOnlineBuild());
  drawNames();
}
function foeOnlineBuild() {
  const fo = foeOnline;
  return computeBuild(fo.c, loadout(fo.c, fo.w), { level: fo.lv || 1, nodes: fo.nd || {}, eq: fo.eq, fair: online.fair });
}
classesEl.addEventListener('click', (e) => {
  const w = e.target.closest('[data-wpn]');
  if (w) { pickWeapon(w.dataset.wpn, w.dataset.val); return; }
  const b = e.target.closest('[data-cls]');
  if (b) pickClass(b.dataset.cls);
});
renderClasses();
drawWeaponButtons();
pickClass(settings.cls);
labelSkills();

// ---------- skills screen ----------
let skillsFrom = 'start';
const skillsUI = new SkillsUI({
  progress, sfx,
  loadoutOf: (id) => loadout(id, myWeapon(id)),
  onChange: (id) => { renderClasses(); if (id === settings.cls) applyMine(); },
  onClose: () => { if (skillsFrom === 'menu') menuEl.hidden = false; else startEl.hidden = false; },
  onTry: (id) => startTraining(id),
  canTry: () => !online.on,
});

// ---------- the training room: try one skill-tree node on a dummy ----------
function startTraining(nodeId) {
  const e = nodeById(nodeId);
  if (!e || online.on) return;
  stopWaves();
  training = { node: nodeId, cls: e.cls, from: skillsFrom };
  menuEl.hidden = true; startEl.hidden = true; skillsUI.el.hidden = true; $('unlock').hidden = true;
  $('trainName').textContent = e.node.name;
  $('trainBar').hidden = false;
  document.body.classList.add('training');
  document.body.dataset.pc = e.cls;
  round.n = 1; round.winsP = round.winsF = 0; drawWins();
  resetPositions();
  drawMode();
  player.ult = 100;
  game.paused = false; game.slowT = 0; input.enabled = true;
  callout(e.node.name, colorOf(player), true);
}
function endTraining() {
  if (!training) return;
  const t = training;
  training = null;
  $('trainBar').hidden = true;
  document.body.classList.remove('training');
  document.body.dataset.pc = settings.cls;
  game.paused = true; input.enabled = false; input.releaseAll();
  resetPositions();
  drawMode();
  skillsFrom = t.from || 'start';
  skillsUI.open(t.cls, t.node);
}
$('trainBack').addEventListener('click', endTraining);
// one-time notice: the trees were redesigned
if (progress.notice) {
  $('notice').hidden = false;
  $('noticeOk').addEventListener('click', () => { $('notice').hidden = true; progress.seenNotice(); });
  $('noticeGo').addEventListener('click', () => {
    $('notice').hidden = true; progress.seenNotice();
    sfx.unlock(); startEl.hidden = true; skillsFrom = 'start'; skillsUI.open(settings.cls);
  });
}
$('skillsBtn').addEventListener('click', () => { sfx.unlock(); startEl.hidden = true; skillsFrom = 'start'; skillsUI.open(settings.cls); });
layout.onDone = () => { menuEl.hidden = false; };

$('ghLink').href = GITHUB_URL;
input.enabled = false;
applySettings();
resetPositions();
drawWins();
goBtn.disabled = false;
goBtn.textContent = 'Versus AI';

// ---------- off-screen pointers to opponents (the nearest few in waves) ----------
const arrows = [$('arrow')];
for (let i = 0; i < 2; i++) { const a = arrows[0].cloneNode(); a.removeAttribute('id'); a.classList.add('arrow2'); document.body.appendChild(a); arrows.push(a); }
const pv = new THREE.Vector3();
function pointAt(el, f) {
  f.chest(pv).project(camera);
  const behind = pv.z > 1;
  let x = pv.x, y = pv.y;
  if (behind) { x = -x; y = -y; }
  const off = behind || Math.abs(x) > 0.95 || Math.abs(y) > 0.95;
  el.classList.toggle('show', off);
  if (!off) return;
  const a = Math.atan2(y, x);
  const W = innerWidth / 2, H = innerHeight / 2;
  const k = Math.min((W - 46) / Math.abs(Math.cos(a) || 1e-6), (H - 46) / Math.abs(Math.sin(a) || 1e-6));
  el.style.transform = `translate(${W + Math.cos(a) * k}px, ${H - Math.sin(a) * k}px) translate(-50%,-50%) rotate(${-a}rad)`;
}
function updateArrow() {
  const list = waves.on ? waves.alive().sort((a, b) => distTo(a) - distTo(b)).slice(0, 3) : [foe];
  arrows.forEach((el, i) => { if (list[i]) pointAt(el, list[i]); else el.classList.remove('show'); });
}
// a little marker over the locked-on enemy in waves
const marker = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.34, 3), new THREE.MeshBasicMaterial({ color: 0xf2b705 }));
marker.rotation.x = Math.PI;
marker.visible = false;
scene.add(marker);
// wave HUD
const wv = { n: $('wvN'), left: $('wvLeft'), score: $('wvScore'), mul: $('wvMul'), last: '' };
function drawWaveHud() {
  const r = waves.run, m = comboMult();
  const key = `${waves.wave}|${waves.left()}|${r.score}|${m.toFixed(1)}|${waves.boss ? 1 : 0}`;
  if (key === wv.last) return;
  wv.last = key;
  wv.n.textContent = `Wave ${waves.wave}`;
  wv.left.textContent = `${waves.left()} left`;
  wv.score.textContent = r.score.toLocaleString();
  wv.mul.textContent = m > 1.001 ? `×${m.toFixed(1)}` : '';
  document.body.classList.toggle('boss', !!waves.boss);
  if (waves.boss) foeName.textContent = 'Boss';
}

// ---------- loop ----------
const fpsEl = $('fps');
let last = performance.now(), fpsAcc = 0, fpsN = 0, cue = false;
// one simulation step (the test bot can run several per frame with game.warp)
function stepSim(rdt, inp) {
  if (online.on) game.hitstop = Math.min(game.hitstop, 0.06);
  let sdt = 0;
  if (game.paused) sdt = 0;
  else if (game.hitstop > 0) game.hitstop -= rdt;
  else {
    if (game.slowT > 0) { game.slowT -= rdt; game.timeScale = game.slowScale; }
    else game.timeScale += (1 - game.timeScale) * (1 - Math.exp(-5 * rdt));
    sdt = rdt * game.timeScale;
  }
  if (online.on) {
    // my friend's fighter follows their snapshots; mine is simulated here
    foe.puppet(snaps.sample(), rdt, world);
    if (foe.perks.size) perks.puppet(foe);
    if (sdt > 0) {
      const n = Math.ceil(sdt / (1 / 60));
      const h = sdt / n;
      for (let i = 0; i < n; i++) {
        player.update(h, world, foe, game);
        separate(player, foe, true);
      }
    }
    online.sendAcc += rdt;
    if (net && online.sendAcc >= 1 / 60) {
      online.sendAcc = 0;
      net.sendSnap(player.snapshot(++online.seq));
    }
    if (net && performance.now() - net.lastRecv > 6000) endOnline('Your friend disconnected.');
  } else if (waves.on) {
    retarget(rdt);
    if (inp.target) cycleTarget();
    if (sdt > 0) {
      waves.tick(sdt);
      const list = waves.activeSlots().map((s) => s.f);
      fx.budget = Math.max(0.4, 1 - 0.12 * Math.max(0, list.length - 1));
      const n = Math.ceil(sdt / (1 / 60));
      const h = sdt / n;
      for (let i = 0; i < n; i++) {
        player.update(h, world, target, game);
        for (const f of list) f.update(h, world, player, game);
        for (const f of list) separate(player, f, false);
        for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) separate(list[a], list[b], false);
      }
    }
  } else if (sdt > 0) {
    fx.budget = 1;
    foe.feed(foeCtrl(sdt));
    const n = Math.ceil(sdt / (1 / 60));
    const h = sdt / n;
    for (let i = 0; i < n; i++) {
      player.update(h, world, foe, game);
      foe.update(h, world, player, game);
      separate(player, foe, false);
    }
  }
  if (training && sdt > 0 && player.state !== 'skill') {
    // the training room keeps your skills ready
    player.cd[0] = Math.min(player.cd[0], 0.6); player.cd[1] = Math.min(player.cd[1], 0.6);
    if (player.ult < 100) player.ult = Math.min(100, player.ult + 70 * sdt);
  }
  if (sdt > 0) {
    const busy = waves.on ? waves.alive().some((f) => f.state === 'launched' || f.state === 'hitstun') : foe.state === 'launched' || foe.state === 'hitstun';
    if (combo.t > 0 && !busy) combo.t -= sdt;
    if (combo.t <= 0 && comboEl.classList.contains('show')) comboEl.classList.remove('show');
    // training dummy heals between combos
    if (!online.on && !waves.on && !fighting() && foe.state === 'move' && combo.t <= 0) foe.hp = foe.maxHp;
  }
  shots.update(sdt, game);
  // perk timers, hazards and clones run on game time (they freeze in hitstop and slow down in slow motion)
  if (sdt > 0) {
    for (let i = timers.length - 1; i >= 0; i--) {
      const tm = timers[i];
      if ((tm.t -= sdt) <= 0) { timers.splice(i, 1); try { tm.fn(); } catch (e) { console.error(e); } }
    }
  }
  hz.update(sdt);
  if (sdt > 0) clones.update(sdt, foesOf);
  return sdt;
}

function frame(now) {
  requestAnimationFrame(frame);
  const rdt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;

  const inp = input.poll(rdt);
  const yaw = cam.yaw;
  const wx = -Math.cos(yaw) * inp.mx + Math.sin(yaw) * inp.my;
  const wz = Math.sin(yaw) * inp.mx + Math.cos(yaw) * inp.my;
  if (!game.paused && !(round.over && player.ko)) {
    player.feed({ mx: wx, mz: wz, jump: inp.jump, jumpHeld: inp.jumpHeld, attack: inp.attack, dash: inp.dash, guard: inp.guard, s1: inp.s1, s2: inp.s2, ult: inp.ult });
  }

  let sdt = 0;
  const warp = !online.on && game.warp > 1 ? game.warp | 0 : 1;
  for (let w = 0; w < warp; w++) {
    if (game.bot && !game.paused) player.feed(game.bot(rdt));
    sdt = stepSim(rdt, w === 0 ? inp : {});
  }
  if (round.over && !game.paused) {
    round.t -= rdt;
    if (round.t <= 0) {
      if (!online.on) { round.n++; startRound(); }
      else if (online.host) {
        round.n++;
        net.send({ t: 'round', n: round.n, practice: online.practice, fair: online.fair, wins: [round.winsP, round.winsF] });
        startRound();
      } else round.t = 0.5; // guest waits for the host
    }
  }
  if (calloutT > 0 && (calloutT -= rdt) <= 0) calloutEl.classList.remove('pop');
  if (calloutQ && now / 1000 >= calloutQ.at) { const q = calloutQ; calloutQ = null; callout(q.text, q.color, true); }
  if (levelUpT > 0 && (levelUpT -= rdt) <= 0) { callout(levelUpText, '#f2b705', true); sfx.play('ult'); }
  if (xpToastT > 0 && (xpToastT -= rdt) <= 0) xpToastEl.classList.remove('show');

  // glow Jump and Dash while a chase is possible
  const opp = waves.on ? target : foe;
  const c = !game.paused && !!opp && player.canChase(opp);
  if (c !== cue) {
    cue = c;
    bJump.classList.toggle('cue', c); bDash.classList.toggle('cue', c);
    hint.classList.toggle('show', c);
  }

  player.trail.update(rdt); foe.trail.update(rdt);
  if (waves.on) for (const s of waves.activeSlots()) s.f.trail.update(rdt);
  drawSkills();
  drawBar(bars.p, player);
  drawBar(bars.f, waves.on ? waves.boss || foe : foe);
  fx.update(sdt > 0 ? sdt : online.on ? rdt : 0, rdt, camera);
  let camFoe = foe;
  if (waves.on) {
    drawWaveHud();
    if (target) camFoe = target;
    else { camFree.pos.set(player.pos.x + Math.sin(cam.yaw) * 40, player.pos.y, player.pos.z + Math.cos(cam.yaw) * 40); camFoe = camFree; }
    marker.visible = !!target;
    if (target) marker.position.set(target.pos.x, target.pos.y + 2.45 * target.scale + Math.sin(now / 160) * 0.08, target.pos.z);
  } else marker.visible = false;
  cam.update(game.paused ? 0 : rdt, player, camFoe, game.paused ? { camDX: 0, camDY: 0 } : inp);
  updateArrow();
  renderer.render(scene, camera);

  fpsAcc += rdt; fpsN++;
  if (fpsAcc > 0.5) { fpsEl.textContent = `${Math.round(fpsN / fpsAcc)} fps`; fpsAcc = 0; fpsN = 0; }
}
requestAnimationFrame(frame);
window.__sf = { fx, startTraining, endTraining, get training() { return training; }, hz, clones, perks, timers, later, spawnHazard, MOVES, player, foe, dummy: foe, cam, game, input, ai, round, settings, online, layout, shots, CLASSES, pickWeapon, pickClass, progress, skillsUI, applyMine, resetPositions, startRound, waves, startWaves, stopWaves, cycleTarget, get target() { return target; }, get net() { return net; } };
