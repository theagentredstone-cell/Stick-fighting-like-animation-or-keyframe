import * as THREE from 'three';
import { World, buildArena } from './arena.js';
import { Fighter } from './fighter.js';
import { CineCam, CAM_PRESETS } from './camera.js';
import { Input } from './input.js';
import { FX, Sfx } from './fx.js';
import { AI, DIFFICULTY } from './ai.js';

const $ = (id) => document.getElementById(id);
const BLUE = 0x2f5bd8, RED = 0xd23a2f, INK = 0x15171f;

// ---------- settings (remembered on this device) ----------
const settings = { cam: 'normal', shake: 'on', opp: 'fight', diff: 'normal', sound: 'on', quality: 'high' };
try {
  const saved = JSON.parse(localStorage.getItem('sf-settings') || '{}');
  delete saved.dummy; // replaced by "opp" in prototype 2
  Object.assign(settings, saved);
} catch (e) { /* storage unavailable */ }
const saveSettings = () => { try { localStorage.setItem('sf-settings', JSON.stringify(settings)); } catch (e) { /* ignore */ } };
const fighting = () => settings.opp === 'fight';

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
const player = new Fighter(scene, { color: BLUE, accent: INK });
const foe = new Fighter(scene, { color: RED, accent: INK });
player.onGhost = foe.onGhost = (f) => fx.ghost(f);
const cam = new CineCam(camera, world);
const input = new Input($('stick'), $('knob'));
const ai = new AI(foe, player);

// ---------- HUD ----------
const comboEl = $('combo'), hitsEl = $('hits'), dmgEl = $('dmg'), calloutEl = $('callout');
const hint = $('hint'), bJump = $('bJump'), bDash = $('bDash');
const bars = {
  p: { fill: $('hpP'), trail: $('hpPt'), wins: $('winsP'), last: -1 },
  f: { fill: $('hpF'), trail: $('hpFt'), wins: $('winsF'), last: -1 },
};
const combo = { hits: 0, dmg: 0, t: 0 };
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
function callout(text, color = '#d23a2f', big = false) {
  calloutEl.textContent = text;
  calloutEl.style.color = color;
  calloutEl.classList.toggle('big', big);
  calloutEl.classList.remove('pop');
  void calloutEl.offsetWidth;
  calloutEl.classList.add('pop');
  calloutT = big ? 1.6 : 1.1;
}
const colorOf = (f) => (f === player ? '#2f5bd8' : '#d23a2f');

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

function resetPositions() {
  player.reset(0, 7, Math.PI);
  foe.reset(0, 1, 0);
  ai.reset();
  ai.D = DIFFICULTY[settings.diff] || DIFFICULTY.normal;
  cam.snap(player, foe);
  fx.clearMarks();
  combo.hits = 0; combo.t = 0; comboEl.classList.remove('show');
  round.over = false;
  bars.p.last = bars.f.last = -1;
}

function startRound() {
  resetPositions();
  if (fighting()) callout(`Round ${round.n}: fight!`, '#15171f', true);
}

// ---------- game rules / juice ----------
const game = {
  paused: true, paint: INK, hitstop: 0, slowT: 0, slowScale: 0.25, timeScale: 1,
  sfx: (n, v) => sfx.play(n, v),
  onHit(att, target, m, x, y, z) {
    let dx = target.pos.x - att.pos.x, dz = target.pos.z - att.pos.z;
    const l = Math.hypot(dx, dz);
    if (l < 0.01) { dx = Math.sin(att.yaw); dz = Math.cos(att.yaw); } else { dx /= l; dz /= l; }
    // later hits in a long combo do less damage
    const dmg = m.dmg * Math.max(0.4, 1 - 0.07 * target.comboHits);
    const res = target.receive(m, dx, dz, dmg, fighting());

    if (res === 'parry') {
      att.stagger(-dx, -dz);
      game.hitstop = 0.12; slow(0.3, 0.3);
      cam.addTrauma(0.35); cam.fovKick = -4;
      fx.ring(x, y, z, 1.9, 0xffffff);
      fx.ring(x, y, z, 1.2, INK);
      sfx.play('parry');
      callout('Parry!', colorOf(target));
      return res;
    }
    if (res === 'block') {
      game.hitstop = 0.045;
      cam.addTrauma(0.12);
      fx.ring(x, y, z, 0.8, 0x8a8f9c);
      sfx.play('block');
      return res;
    }

    const paint = (game.paint = INK); // ink, not blood
    if (att === player) {
      if (combo.t <= 0) { combo.hits = 0; combo.dmg = 0; }
      combo.hits++; combo.dmg += dmg; combo.t = 1.4;
      showCombo();
    }
    game.hitstop = m.launch ? 0.12 : 0.065;
    cam.addTrauma(m.shake * (att === player ? 1 : 1.2));
    fx.ring(x, y, z, m.launch ? 1.6 : 1);
    fx.splash(x, y, z, dx, dz, paint, m.launch ? 12 : 5, m.launch ? 1.3 : 0.9);
    sfx.play('hit', m.launch ? 1 : 0.55);
    if (target.ko) { knockout(target); return res; }
    if (m.launch) {
      slow(m.slam ? 0.12 : 0.28, 0.25);
      cam.fovKick = -6;
      const side = Math.random() < 0.5 ? -1 : 1;
      if (m.slam) cam.cinematic({ dur: 0.8, yaw: side * 0.45, pitch: 0.35, dist: 1.2, focus: target });
      else cam.cinematic({ dur: 1.05, yaw: side * 1.1, pitch: 0.05, dist: 2.4, focus: target });
    }
    return res;
  },
  onDodge(dodger, att) {
    if (dodger === player) {
      slow(0.45, 0.3);
      cam.fovKick = 5;
      callout('Dodge!', '#2f5bd8');
    }
    sfx.play('dodge');
  },
  onChase(f) {
    sfx.play('chase');
    if (f === player) cam.fovKick = 9;
  },
  onTech(f) {
    fx.ring(f.pos.x, f.pos.y + 1, f.pos.z, 1.2, f === player ? BLUE : RED);
    sfx.play('jump2');
    callout('Recover!', colorOf(f));
  },
  onWallSplat(f, n) {
    const x = f.pos.x - n[0] * f.r, y = f.pos.y + 1.1, z = f.pos.z - n[1] * f.r;
    game.hitstop = 0.09;
    cam.addTrauma(0.55);
    cam.cinematic({ dur: 0.7, dist: -1.2, focus: f });
    fx.ring(x, y, z, 2);
    fx.decal(x - n[0] * 0.38, y, z - n[1] * 0.38, n[0], 0, n[1], 0.9, game.paint);
    fx.splash(x, y, z, n[0], n[1], game.paint, 14, 1.2);
    sfx.play('splat');
    if (f === foe) { combo.dmg += 4; combo.t = 1.4; showCombo(); }
    f.hp = Math.max(fighting() ? 0 : 1, f.hp - 4);
    if (fighting() && f.hp <= 0 && !f.ko) { f.ko = true; knockout(f); return; }
    callout('Wall splat!', colorOf(f === player ? foe : player));
  },
  onBounce(f) {
    game.hitstop = 0.06;
    cam.addTrauma(0.45);
    fx.decal(f.pos.x, f.pos.y, f.pos.z, 0, 1, 0, 1.1, game.paint);
    fx.splash(f.pos.x, f.pos.y + 0.2, f.pos.z, 0, 0, game.paint, 12, 1);
    sfx.play('bounce');
    if (f === foe) { combo.dmg += 3; combo.t = 1.4; showCombo(); }
    f.hp = Math.max(fighting() ? 0 : 1, f.hp - 3);
    if (fighting() && f.hp <= 0 && !f.ko) { f.ko = true; knockout(f); return; }
    callout('Ground bounce!', colorOf(f === player ? foe : player));
  },
  onKnockdown(f, speed) {
    cam.addTrauma(Math.min(0.3, speed * 0.015));
    sfx.play('thud', Math.min(1, speed / 15));
  },
};

function slow(t, scale) { game.slowT = Math.max(game.slowT, t); game.slowScale = scale; }

function knockout(f) {
  if (round.over) return;
  round.over = true; round.t = 3.2;
  if (f === foe) round.winsP++; else round.winsF++;
  drawWins();
  slow(0.9, 0.2);
  game.hitstop = 0.15;
  cam.addTrauma(0.7);
  cam.cinematic({ dur: 2.2, yaw: (Math.random() < 0.5 ? -1 : 1) * 1.3, pitch: 0.1, dist: 2.5, focus: f });
  sfx.play('ko');
  callout(f === foe ? 'K.O.! You win' : 'K.O.!', f === foe ? '#2f5bd8' : '#d23a2f', true);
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
  if (settings.opp === 'fight') return round.over ? {} : ai.update(dt);
  if (settings.opp === 'wander') return wanderCtrl(dt);
  return {};
}

// fighters can't stand inside each other
function separate(a, b) {
  if (a.state === 'down' || b.state === 'down' || a.state === 'chase' || b.state === 'chase') return;
  if (Math.abs(a.pos.y - b.pos.y) > 1.7) return;
  let dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z;
  const d = Math.hypot(dx, dz);
  const min = 0.78;
  if (d >= min) return;
  if (d < 1e-4) { dx = -Math.sin(a.yaw); dz = -Math.cos(a.yaw); } else { dx /= d; dz /= d; }
  const push = min - d, wa = b.state === 'launched' ? 0.2 : a.state === 'launched' ? 0.8 : 0.5;
  a.pos.x += dx * push * wa; a.pos.z += dz * push * wa;
  b.pos.x -= dx * push * (1 - wa); b.pos.z -= dz * push * (1 - wa);
  world.resolveXZ(a.pos, a.r, a.h);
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

let lastOpp = settings.opp, lastDiff = settings.diff;
function applySettings() {
  cam.preset = CAM_PRESETS[settings.cam] || CAM_PRESETS.normal;
  cam.shakeOn = settings.shake === 'on';
  sfx.on = settings.sound === 'on';
  ai.D = DIFFICULTY[settings.diff] || DIFFICULTY.normal;
  document.body.classList.toggle('fight', fighting());
  applyQuality();
  for (const b of document.querySelectorAll('[data-set]')) {
    b.setAttribute('aria-pressed', String(settings[b.dataset.set] === b.dataset.val));
  }
}

// ---------- UI ----------
const startEl = $('start'), menuEl = $('menu'), goBtn = $('go');
let device = matchMedia('(pointer: coarse)').matches ? 'touch' : 'keys';
function setDevice(kind) { document.body.classList.toggle('touch', kind === 'touch'); }
input.onDevice = (kind) => { if (kind !== device) { device = kind; setDevice(kind); } };
setDevice(device);

function openMenu() {
  game.paused = true; input.enabled = false; input.releaseAll();
  menuEl.hidden = false;
}
function closeMenu() {
  menuEl.hidden = true;
  game.paused = false; input.enabled = true;
  if (settings.opp !== lastOpp || settings.diff !== lastDiff) {
    lastOpp = settings.opp; lastDiff = settings.diff;
    round.winsP = round.winsF = 0; round.n = 1; drawWins();
    startRound();
  }
}
goBtn.addEventListener('click', () => {
  sfx.unlock();
  startEl.hidden = true;
  game.paused = false; input.enabled = true;
  startRound();
});
$('gear').addEventListener('click', () => { sfx.unlock(); openMenu(); });
$('resume').addEventListener('click', closeMenu);
$('reset').addEventListener('click', () => {
  round.winsP = round.winsF = 0; round.n = 1; drawWins();
  lastOpp = settings.opp; lastDiff = settings.diff;
  menuEl.hidden = true; game.paused = false; input.enabled = true;
  startRound();
});
menuEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-set]');
  if (b) { settings[b.dataset.set] = b.dataset.val; saveSettings(); applySettings(); }
  if (e.target === menuEl) closeMenu();
});
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (!startEl.hidden) return;
    if (menuEl.hidden) openMenu(); else closeMenu();
  }
});
input.enabled = false;
applySettings();
resetPositions();
drawWins();
goBtn.disabled = false;
goBtn.textContent = 'Start';

// ---------- off-screen pointer to the opponent ----------
const arrowEl = $('arrow');
const pv = new THREE.Vector3();
function updateArrow() {
  foe.chest(pv).project(camera);
  const behind = pv.z > 1;
  let x = pv.x, y = pv.y;
  if (behind) { x = -x; y = -y; }
  const off = behind || Math.abs(x) > 0.95 || Math.abs(y) > 0.95;
  arrowEl.classList.toggle('show', off);
  if (!off) return;
  const a = Math.atan2(y, x);
  const W = innerWidth / 2, H = innerHeight / 2;
  const k = Math.min((W - 46) / Math.abs(Math.cos(a) || 1e-6), (H - 46) / Math.abs(Math.sin(a) || 1e-6));
  arrowEl.style.transform = `translate(${W + Math.cos(a) * k}px, ${H - Math.sin(a) * k}px) translate(-50%,-50%) rotate(${-a}rad)`;
}

// ---------- loop ----------
const fpsEl = $('fps');
let last = performance.now(), fpsAcc = 0, fpsN = 0, cue = false;
function frame(now) {
  requestAnimationFrame(frame);
  const rdt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;

  const inp = input.poll(rdt);
  const yaw = cam.yaw;
  const wx = -Math.cos(yaw) * inp.mx + Math.sin(yaw) * inp.my;
  const wz = Math.sin(yaw) * inp.mx + Math.cos(yaw) * inp.my;
  if (!game.paused && !(round.over && player.ko)) {
    player.feed({ mx: wx, mz: wz, jump: inp.jump, jumpHeld: inp.jumpHeld, attack: inp.attack, dash: inp.dash, guard: inp.guard });
  }

  let sdt = 0;
  if (game.paused) sdt = 0;
  else if (game.hitstop > 0) game.hitstop -= rdt;
  else {
    if (game.slowT > 0) { game.slowT -= rdt; game.timeScale = game.slowScale; }
    else game.timeScale += (1 - game.timeScale) * (1 - Math.exp(-5 * rdt));
    sdt = rdt * game.timeScale;
  }
  if (sdt > 0) {
    foe.feed(foeCtrl(sdt));
    const n = Math.ceil(sdt / (1 / 60));
    const h = sdt / n;
    for (let i = 0; i < n; i++) {
      player.update(h, world, foe, game);
      foe.update(h, world, player, game);
      separate(player, foe);
    }
    if (combo.t > 0 && foe.state !== 'launched' && foe.state !== 'hitstun') combo.t -= sdt;
    if (combo.t <= 0 && comboEl.classList.contains('show')) comboEl.classList.remove('show');
    // training dummy heals between combos
    if (!fighting() && foe.state === 'move' && combo.t <= 0) foe.hp = foe.maxHp;
  }
  if (round.over && !game.paused) {
    round.t -= rdt;
    if (round.t <= 0) { round.n++; startRound(); }
  }
  if (calloutT > 0 && (calloutT -= rdt) <= 0) calloutEl.classList.remove('pop');

  // glow Jump and Dash while a chase is possible
  const c = !game.paused && player.canChase(foe);
  if (c !== cue) {
    cue = c;
    bJump.classList.toggle('cue', c); bDash.classList.toggle('cue', c);
    hint.classList.toggle('show', c);
  }

  drawBar(bars.p, player);
  drawBar(bars.f, foe);
  fx.update(sdt, rdt, camera);
  cam.update(game.paused ? 0 : rdt, player, foe, game.paused ? { camDX: 0, camDY: 0 } : inp);
  updateArrow();
  renderer.render(scene, camera);

  fpsAcc += rdt; fpsN++;
  if (fpsAcc > 0.5) { fpsEl.textContent = `${Math.round(fpsN / fpsAcc)} fps`; fpsAcc = 0; fpsN = 0; }
}
requestAnimationFrame(frame);
window.__sf = { player, foe, dummy: foe, cam, game, input, ai, round, settings };
