import * as THREE from 'three';
import { TAU, clamp, wrap, damp, ease, I, P, mirror } from './pose.js';
import { MOVES } from './moves.js';
import { CLASSES, abilitiesOf } from './classes.js';
import { ABILITIES } from './abilities.js';
import { BASE_MODS } from './tree.js';
import { Looks } from './looks.js';

export { MOVES };

// ---------- tuning (base values; classes scale some of them) ----------
export const T = {
  maxSpeed: 8.5, accelGround: 70, accelAir: 42,
  jump: 12.5, doubleJump: 11.5, wallJumpUp: 12.5, wallJumpOut: 8,
  wallClimb: 9.5, wallSlide: 3.2,
  gravity: 34, fallMult: 1.3, maxFall: 30,
  dashSpeed: 24, dashTime: 0.16, dashCooldown: 0.42, dodgeTime: 0.15,
  guardSpeed: 3.2,
  chaseSpeed: 34, chaseWindow: 0.75,
};
const SLOTS = ['s1', 's2', 'ult'];
// states where you're being hit: a ready skill can Break out of these
const HURT = { hitstun: 1, blockstun: 1, launched: 1, down: 1, getup: 1, grabbed: 1 };
const INK_C = new THREE.Color(0x15171f), GOLD_C = new THREE.Color(0xf2b705), TELL_C = new THREE.Color(0xfff4d6);

// ---------- shared geometry ----------
const GEO = {};
const geo = (key, make) => GEO[key] || (GEO[key] = make());
const OUT = 0.03;
const INK = new THREE.MeshBasicMaterial({ color: 0x15171f, side: THREE.BackSide });
const STEEL = new THREE.MeshToonMaterial({ color: 0xdfe3ea });
const DARK = new THREE.MeshToonMaterial({ color: 0x2a2d36 });
const WRAP = new THREE.MeshToonMaterial({ color: 0xf1ece0 });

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

// a mesh plus a slightly bigger inked back-face copy, for the drawn outline look
function inked(geoKey, make, outKey, makeOut, mat) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo(outKey, makeOut), INK), new THREE.Mesh(geo(geoKey, make), mat));
  return g;
}

export class Fighter {
  constructor(scene, { color, accent, cls }) {
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.r = 0.4; this.h = 2.0;
    this.maxHp = 100; this.hp = 100; this.ko = false;
    this.grounded = true; this.coyote = 0;
    this.airJumps = 1; this.airDashes = 1; this.airAtks = 0;
    this.state = 'move'; this.st = 0;
    this.buf = { jump: 0, attack: 0, dash: 0, s1: 0, s2: 0, ult: 0 };
    this.jumpHeld = false; this.jumpCut = true; this.move = { x: 0, z: 0 };
    this.guardHeld = false; this.guardT = 9; this.blockstun = 0;
    this.dashCd = 0; this.jumpT = 9; this.iframes = 0; this.invuln = 0; this.armor = false;
    this.wallT = 0; this.wallN = [0, 0]; this.wallLock = 0; this.climbs = 1;
    this.lastWallN = null; this.sameWall = 0; this.climbT = 0; this.slideT = 0;
    this.flipT = -1; this.tumble = 0; this.tumbleV = 0; this.splatted = false; this.bounces = 0;
    this.atk = null; this.lunge = 0; this.hitstun = 0; this.parried = false;
    this.chaseT = 0; this.chaseTarget = null; this.mantle = null;
    this.skill = null; this.cd = [0, 0]; this.ult = 0; this.grab = null; this.brokeGuard = false;
    this.comboHits = 0; this.lastHitT = 9;
    this.flash = 0; this.landT = 0; this.runP = 0;
    this.ghostT = 0; this.time = Math.random() * 10;
    this.trailOn = false; this.trail = null; this.puppetMode = false;
    this.foeFace = true; this.world = null; this.foeRef = null;
    // build (level + skill tree): mods, timed effects from skills
    this.mods = { ...BASE_MODS }; this.level = 1; this.cdMax = [1, 1];
    this.hidden = 0; this.buffT = 0; this.ambushT = 0; this.counterT = 0; this.counterFoe = null;
    this.fadeA = 1; this.local = false; this.ropeTo = null; this.scale = 1;
    this.safeT = 0; this.tellT = 0; this.noBreak = false; // safeT: can't be hit (getting up, Break). tellT: attack windup glow
    // skill-tree perks and the status effects they cause
    this.perks = new Set();
    this.burnT = 0; this.stunT = 0; this.markT = 0; this.blindT = 0; this.boomT = 0; this.boomBy = null; this.bowlT = 0; this.bowlBy = null;
    this.phoenixUsed = false; this.risen = false; this.quakeCd = 0; this.counterCd = 0; this.counterMove = null;
    this.stretchK = 1; this.typeScale = 1; this.perkScale = 1; this.avatarT = 0;
    this.cur = P.guard.slice(); this.tgt = P.guard.slice();
    this.build(scene, color, accent);
    this.looks = new Looks(this);
    this.setClass(cls || CLASSES.brawler);
  }

  // ---------- rig ----------
  build(scene, color, accent) {
    const mat = new THREE.MeshToonMaterial({ color });
    const band = new THREE.MeshToonMaterial({ color: accent });
    this.mat = mat;
    this.inkMat = INK.clone(); // this fighter's own outline, so War Cry and attack windups can light it up
    this.meshes = [];

    const limb = (parent, len, rad, up = false) => {
      const g = geo(`c${len}_${rad}`, () => new THREE.CapsuleGeometry(rad, len, 4, 10));
      const go = geo(`o${len}_${rad}`, () => new THREE.CapsuleGeometry(rad + OUT, len, 4, 10));
      const m = new THREE.Mesh(g, mat), o = new THREE.Mesh(go, this.inkMat);
      m.position.y = o.position.y = up ? len / 2 : -len / 2;
      parent.add(o, m);
      this.meshes.push(m);
      return m;
    };
    const joint = (parent, x, y, z = 0) => { const j = new THREE.Group(); j.position.set(x, y, z); parent.add(j); return j; };
    this.joint = joint;

    const root = (this.root = new THREE.Group());
    const body = (this.body = joint(root, 0, 0.95));
    body.rotation.order = 'YXZ';
    const torso = (this.torso = joint(body, 0, 0));
    limb(torso, 0.5, 0.085, true);
    const neck = (this.neck = joint(torso, 0, 0.58));
    const hg = geo('head', () => new THREE.SphereGeometry(0.22, 18, 14));
    const hgo = geo('headO', () => new THREE.SphereGeometry(0.22 + OUT, 18, 14));
    const head = new THREE.Mesh(hg, mat); head.position.y = 0.24;
    const headO = new THREE.Mesh(hgo, this.inkMat); headO.position.y = 0.24;
    neck.add(headO, head);
    this.meshes.push(head);
    // headband with two trailing tails: shows which way the fighter faces
    this.band = new THREE.Group();
    neck.add(this.band);
    const ring = new THREE.Mesh(geo('band', () => new THREE.TorusGeometry(0.215, 0.035, 6, 20)), band);
    ring.position.y = 0.29; ring.rotation.x = Math.PI / 2 - 0.12;
    this.band.add(ring);
    this.tails = [];
    for (const s of [-1, 1]) {
      const t = joint(this.band, s * 0.05, 0.3, -0.2);
      const tm = new THREE.Mesh(geo('tail', () => new THREE.CapsuleGeometry(0.03, 0.34, 2, 6)), band);
      tm.position.y = -0.17;
      t.add(tm);
      t.userData.side = s; t.userData.mesh = tm;
      this.tails.push(t);
    }
    // arms (character's left is +X when facing +Z)
    this.armL = joint(torso, 0.17, 0.5); limb(this.armL, 0.36, 0.07);
    this.elbL = joint(this.armL, 0, -0.36); limb(this.elbL, 0.34, 0.065);
    this.armR = joint(torso, -0.17, 0.5); limb(this.armR, 0.36, 0.07);
    this.elbR = joint(this.armR, 0, -0.36); limb(this.elbR, 0.34, 0.065);
    this.handL = joint(this.elbL, 0, -0.36);
    this.handR = joint(this.elbR, 0, -0.36);
    // legs
    this.legL = joint(body, 0.11, 0); limb(this.legL, 0.44, 0.08);
    this.kneeL = joint(this.legL, 0, -0.44); limb(this.kneeL, 0.44, 0.075);
    this.legR = joint(body, -0.11, 0); limb(this.legR, 0.44, 0.08);
    this.kneeR = joint(this.legR, 0, -0.44); limb(this.kneeR, 0.44, 0.075);

    this.gear = new THREE.Group(); // everything class-specific hangs off joints and is listed here
    this.gearParts = [];
    scene.add(root);

    SHADOW_TEX = SHADOW_TEX || radialTexture();
    this.shadow = new THREE.Mesh(
      geo('shadow', () => new THREE.PlaneGeometry(1.5, 1.5)),
      new THREE.MeshBasicMaterial({ map: SHADOW_TEX, transparent: true, depthWrite: false, opacity: 0.4 })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.renderOrder = 1;
    scene.add(this.shadow);
    // grappling hook line, drawn from the right hand to ropeTo
    this.rope = new THREE.Mesh(geo('rope', () => new THREE.CylinderGeometry(0.025, 0.025, 1, 5)), new THREE.MeshBasicMaterial({ color: 0x15171f }));
    this.rope.visible = false;
    scene.add(this.rope);
  }

  // see-through while hidden by a Smoke Bomb (body material is per fighter; gear gets its own copy once)
  setFade(a) {
    this.fadeA = a;
    this.root.traverse((o) => {
      if (!o.isMesh) return;
      if (o.material !== this.mat && o.material !== this.inkMat && !o.userData.own) {
        if (a >= 1) return;
        o.material = o.material.clone(); o.userData.own = true;
      }
      const m = o.material;
      if (m.transparent !== a < 1) { m.transparent = a < 1; m.needsUpdate = true; }
      m.opacity = a; m.depthWrite = a >= 1;
    });
    this.shadow.visible = a >= 0.3;
  }

  // pooled wave enemies are hidden when not in use
  setVisible(v) {
    this.root.visible = v;
    this.shadow.visible = v;
    if (!v) { this.rope.visible = false; this.ropeTo = null; if (this.trail) this.trail.cut(); }
  }

  // bigger or smaller fighters (wave enemies)
  setScale(k) { this.typeScale = k; this.applyScale(); }
  // overall size: the wave enemy type, Giant (tree) and Avatar (a timed transformation)
  applyScale() {
    const k = this.typeScale * this.perkScale * (this.avatarT > 0 ? 1.45 : 1);
    this.scale = k;
    this.root.scale.setScalar(k);
    this.r = 0.4 * k; this.h = 2 * k;
  }

  // weapons, shield, helm, fist wraps
  buildGear(kind) {
    if (this.looks) { this.looks.clear(); this.looks.reset(); }
    for (const p of this.gearParts) p.parent && p.parent.remove(p);
    this.gearParts = [];
    this.bladeBase = this.bladeTip = null;
    this.shieldMesh = this.bladeMesh = this.bladeGroup = this.crestMesh = null;
    const add = (parent, obj) => { parent.add(obj); this.gearParts.push(obj); return obj; };
    const hand = (r, m) => {
      for (const h of [this.handL, this.handR]) {
        const g = inked(`hand${r}`, () => new THREE.SphereGeometry(r, 12, 10), `handO${r}`, () => new THREE.SphereGeometry(r + OUT, 12, 10), m);
        add(h, g);
      }
    };
    const blade = (len, wid, guardW, tilt) => {
      const g = new THREE.Group();
      g.rotation.x = tilt;
      const handle = inked(`hdl${len}`, () => new THREE.CapsuleGeometry(0.028, 0.18, 2, 6), `hdlO${len}`, () => new THREE.CapsuleGeometry(0.028 + OUT, 0.18, 2, 6), DARK);
      handle.position.y = 0.0;
      const cross = inked(`crs${guardW}`, () => new THREE.BoxGeometry(guardW, 0.04, 0.07), `crsO${guardW}`, () => new THREE.BoxGeometry(guardW + 0.05, 0.09, 0.12), DARK);
      cross.position.y = -0.12;
      const bl = inked(`bld${len}_${wid}`, () => new THREE.BoxGeometry(0.03, len, wid), `bldO${len}_${wid}`, () => new THREE.BoxGeometry(0.075, len + 0.05, wid + 0.05), STEEL);
      bl.position.y = -0.14 - len / 2;
      g.add(handle, cross, bl);
      this.bladeGroup = g; this.bladeMesh = bl.children[1];
      this.bladeBase = new THREE.Object3D(); this.bladeBase.position.y = -0.2; g.add(this.bladeBase);
      this.bladeTip = new THREE.Object3D(); this.bladeTip.position.y = -0.14 - len; g.add(this.bladeTip);
      add(this.handR, g);
    };
    this.band.visible = true;
    this.fadeA = -1; // new gear: re-apply any see-through next frame
    for (const t of this.tails) { t.userData.mesh.scale.set(1, 1, 1); t.userData.mesh.position.y = -0.17; }
    if (kind === 'fists') hand(0.105, WRAP);
    if (kind === 'katana') {
      hand(0.07, this.mat);
      blade(0.88, 0.07, 0.14, -0.35);
      for (const t of this.tails) { t.userData.mesh.scale.set(1, 1.9, 1); t.userData.mesh.position.y = -0.17 * 1.9; }
    }
    if (kind === 'karate') {
      // unarmed: bare hands, long headband tails and a black belt with two short ends
      hand(0.075, this.mat);
      for (const t of this.tails) { t.userData.mesh.scale.set(1, 1.9, 1); t.userData.mesh.position.y = -0.17 * 1.9; }
      const belt = inked('belt', () => new THREE.TorusGeometry(0.1, 0.032, 6, 18), 'beltO', () => new THREE.TorusGeometry(0.1, 0.032 + OUT, 6, 18), DARK);
      belt.rotation.x = Math.PI / 2; belt.position.y = 0.05;
      add(this.torso, belt);
      for (const sx of [-1, 1]) {
        const end = new THREE.Mesh(geo('beltEnd', () => new THREE.CapsuleGeometry(0.022, 0.16, 2, 6)), DARK);
        end.position.set(sx * 0.045, -0.04, 0.12); end.rotation.z = sx * 0.25;
        add(this.torso, end);
      }
    }
    if (kind === 'sword') {
      hand(0.075, this.mat);
      blade(1.0, 0.11, 0.3, -0.3);
      // shield on the left forearm, facing out
      const sh = inked('shield', () => new THREE.CylinderGeometry(0.3, 0.3, 0.05, 22), 'shieldO', () => new THREE.CylinderGeometry(0.33, 0.33, 0.1, 22), STEEL);
      sh.rotation.x = Math.PI / 2; sh.position.set(0, -0.18, -0.09);
      const boss = new THREE.Mesh(geo('boss', () => new THREE.SphereGeometry(0.08, 10, 8)), this.mat);
      boss.position.y = 0.04; sh.add(boss);
      add(this.elbL, sh);
      this.shieldMesh = sh;
      // helm with a visor slit instead of the headband
      this.band.visible = false;
      const helm = inked('helm', () => new THREE.SphereGeometry(0.245, 18, 10, 0, TAU, 0, Math.PI * 0.56),
        'helmO', () => new THREE.SphereGeometry(0.245 + OUT, 18, 10, 0, TAU, 0, Math.PI * 0.56), STEEL);
      helm.position.y = 0.22;
      const slit = new THREE.Mesh(geo('slit', () => new THREE.BoxGeometry(0.3, 0.035, 0.08)), DARK);
      slit.position.set(0, 0.25, 0.2);
      const crest = inked('crest', () => new THREE.BoxGeometry(0.04, 0.12, 0.3), 'crestO', () => new THREE.BoxGeometry(0.09, 0.17, 0.35), this.mat);
      crest.position.set(0, 0.47, -0.02);
      add(this.neck, helm); add(this.neck, slit); add(this.neck, crest);
      this.crestMesh = crest.children[1];
    }
  }

  // cls: a class loadout. build: from tree.computeBuild (level, mods, equipped skills); optional.
  setClass(cls, build) {
    const changed = !this.cls || this.cls.key !== cls.key;
    this.cls = cls;
    this.build = build || null;
    this.mods = build ? build.mods : { ...BASE_MODS };
    this.level = build ? build.level : 1;
    this.abil = build ? build.abilities.map((id) => ABILITIES[id]) : abilitiesOf(cls);
    const ratio = this.maxHp ? this.hp / this.maxHp : 1;
    this.maxHp = Math.round(cls.hp * (1 + this.mods.hp) * (this.hpMul || 1));
    this.hp = Math.max(1, Math.round(this.maxHp * ratio));
    this.spdMax = T.maxSpeed * cls.speed * (1 + this.mods.spd) * (this.spdMul || 1);
    this.jmp = cls.jump;
    this.idle = P[cls.idle] || P.guard;
    if (changed) { this.cd = [0, 0]; this.ult = 0; }
    if (this.state === 'skill') this.setState('move');
    if (changed) this.buildGear(cls.gear);
    this.perks = build && build.perks ? build.perks : new Set();
    this.perkScale = this.perks.has('b_giant') ? 1.2 : 1;
    this.applyScale();
    this.looks.set(this.perks);
  }

  // damage multiplier for my hit on target (level, tree, buffs)
  dmgOut(target, m) {
    let k = 1 + this.mods.dmg;
    if (m.grab) k += this.mods.throwDmg;
    if (this.buffT > 0) k += 0.25;
    if (this.ambushT > 0) { k += 0.4; this.ambushT = 0; }
    if (this.mods.execute && target && target.hp < target.maxHp * 0.3) k += 0.25;
    if (this.mods.momentum && target) k += Math.min(0.2, 0.04 * target.comboHits);
    if (target && target.markT > 0) k += 0.3;
    if (this.avatarT > 0) k += 0.3; // Avatar (tree)
    // Assassin (tree): hits on their back or side, and the first hit after Shadow Step
    if (target && this.perks.has('n_assassin')) {
      const fx = Math.sin(target.yaw), fz = Math.cos(target.yaw);
      const dx = this.pos.x - target.pos.x, dz = this.pos.z - target.pos.z, l = Math.hypot(dx, dz) || 1;
      if (this.assassinT > 0 || (fx * dx + fz * dz) / l < 0.1) { k += 0.6; this.assassinT = 0; this.backstab = true; }
    }
    return k * (this.dmgMul || 1);
  }

  // ---------- input ----------
  feed(c) {
    if (c.jump) this.buf.jump = 0.14;
    if (c.attack) this.buf.attack = 0.2;
    if (c.dash) this.buf.dash = 0.14;
    if (c.s1) this.buf.s1 = 0.2;
    if (c.s2) this.buf.s2 = 0.2;
    if (c.ult) this.buf.ult = 0.2;
    this.jumpHeld = !!c.jumpHeld;
    const g = !!c.guard;
    if (g && !this.guardHeld) this.guardT = 0;
    this.guardHeld = g;
    this.move.x = c.mx || 0; this.move.z = c.mz || 0;
  }

  hittable() { return !this.ko && this.invuln <= 0 && this.safeT <= 0 && this.state !== 'down' && this.state !== 'getup'; }
  get dir() { return { x: Math.sin(this.yaw), z: Math.cos(this.yaw) }; }
  chest(v) { return v.set(this.pos.x, this.pos.y + 1.2 * this.scale, this.pos.z); }
  // true while a chase (Dash or Jump after a launch) is possible
  canChase(foe) { return this.chaseT > 0 && foe && foe.state === 'launched' && !foe.ko && (this.state === 'attack' || this.state === 'move'); }
  // seconds left on a skill's cooldown, 0..1 of the full time (ult: 1 - charge)
  skillLeft(i) {
    if (i === 2) return 1 - this.ult / 100;
    return this.abil[i] ? clamp(this.cd[i] / (this.cdMax[i] || this.abil[i].cd), 0, 1) : 0;
  }
  gainUlt(v) { if (this.state !== 'skill' || !this.skill || !this.skill.ab.ult) this.ult = Math.min(100, this.ult + v * (1 + this.mods.ult)); }

  // turn toward the foe if it's within range; returns the flat distance
  face(foe, range) {
    if (!foe || foe.ko) return Infinity;
    const dx = foe.pos.x - this.pos.x, dz = foe.pos.z - this.pos.z, d = Math.hypot(dx, dz);
    if (d < range && d > 0.01) this.yaw = Math.atan2(dx, dz);
    return d;
  }

  // ---------- simulation ----------
  update(dt, world, foe, game) {
    this.world = world; this.foeRef = foe;
    this.time += dt;
    for (const k in this.buf) this.buf[k] -= dt;
    this.dashCd -= dt; this.wallT -= dt; this.coyote -= dt; this.flash -= dt; this.landT -= dt;
    this.wallLock -= dt; this.st += dt; this.jumpT += dt; this.iframes -= dt; this.guardT += dt;
    this.chaseT -= dt; this.lastHitT += dt; this.climbT -= dt; this.slideT -= dt;
    if (this.state !== 'skill') this.invuln -= dt;
    this.assassinT -= dt; this.quakeCd -= dt; this.counterCd -= dt; this.stunT -= dt; this.markT -= dt; this.blindT -= dt; this.boomT -= dt; this.bowlT -= dt;
    if (this.burnT > 0) {
      this.burnT -= dt;
      if (this.burnHurts && !this.ko) this.hp = Math.max(1, this.hp - 3 * dt);
    }
    if (this.avatarT > 0 && (this.avatarT -= dt) <= 0) this.applyScale();
    this.cd[0] = Math.max(0, this.cd[0] - dt); this.cd[1] = Math.max(0, this.cd[1] - dt);
    this.hidden -= dt; this.buffT -= dt; this.ambushT -= dt; this.safeT -= dt; this.tellT -= dt;
    if (this.shieldMax && this.shield < this.shieldMax && (this.shieldRegenT -= dt) <= 0) this.shield = Math.min(this.shieldMax, this.shield + this.shieldMax * 0.5 * dt);
    // Second Wind: heal slowly while guarding
    if (this.mods.regen && this.state === 'guard' && !this.ko) this.hp = Math.min(this.maxHp, this.hp + this.mods.regen * dt);
    // Riposte: strike back right after a parry
    if (this.counterT > 0 && (this.counterT -= dt) <= 0 && this.counterFoe) {
      const cf = this.counterFoe;
      this.counterFoe = null;
      if ((this.state === 'guard' || this.state === 'blockstun' || this.state === 'move') && cf.hittable()) this.startAttack(this.counterMove || 'riposte', cf, game);
      this.counterMove = null;
    }

    // Break: a ready skill gets you out of being hit (on a double cooldown)
    const broke = HURT[this.state] && !this.ko && !this.noBreak && this.tryBreak(foe, game);
    if (!broke) switch (this.state) {
      case 'move': this.sMove(dt, foe, game); break;
      case 'guard': this.sGuard(dt, foe, game); break;
      case 'blockstun':
        this.friction(dt, 9);
        if ((this.blockstun -= dt) <= 0) this.setState(this.guardHeld ? 'guard' : 'move');
        break;
      case 'dash': this.sDash(dt, foe, game); break;
      case 'chase': this.sChase(dt, foe, game); break;
      case 'attack': this.sAttack(dt, foe, game); break;
      case 'skill': this.sSkill(dt, foe, game); break;
      case 'mantle': this.sMantle(dt, game); break;
      case 'grabbed': this.sGrabbed(dt); break;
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
        if (!this.ko && this.st > 0.75 && this.stunT <= 0) this.setState('getup');
        break;
      case 'getup':
        if (this.st > 0.35) { this.setState('move'); this.safeT = Math.max(this.safeT, 0.6); }
        break;
    }
    if (this.state !== 'mantle' && this.state !== 'grabbed' && !(this.state === 'skill' && this.skill && this.skill.noPhys)) this.physics(dt, world, game);
    if (this.perks.size || this.bowlT > 0) game.perks?.update(this, dt);
    this.animate(dt);
  }

  setState(s) {
    this.cur[I.spin] = wrap(this.cur[I.spin]);
    this.cur[I.pitch] = wrap(this.cur[I.pitch]);
    if (this.state === 'skill' && s !== 'skill' && this.skill) {
      const sk = this.skill;
      this.skill = null;
      sk.ab.end?.(this, sk);
      this.armor = false;
    }
    if ((s === 'move' || s === 'guard') && this.state !== 'attack' && this.state !== 'dash' && this.state !== 'skill') this.comboHits = 0;
    this.state = s; this.st = 0;
    if (s !== 'attack') this.atk = null;
    if (s !== 'hitstun') this.parried = false;
    if (s !== 'grabbed') this.grab = null;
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
    if (this.grounded) this.steer(dt, this.spdMax, T.accelGround);
    else if (this.wallLock <= 0 && mag > 0.1) {
      // in the air: steer, but don't kill speed you already have (dash jumps, wall jumps)
      const sp = Math.hypot(this.vel.x, this.vel.z);
      this.steer(dt, Math.max(this.spdMax, sp), T.accelAir);
    }
    if (mag > 0.1) {
      this.turnTo(Math.atan2(mx, mz), this.grounded ? 18 : 10, dt);
    } else if (this.foeFace && foe && this.grounded) {
      const dx = foe.pos.x - this.pos.x, dz = foe.pos.z - this.pos.z;
      if (dx * dx + dz * dz < 81) this.turnTo(Math.atan2(dx, dz), 6, dt);
    }
    // walls: run up a wall (twice for the ninja), then slide down it slowly
    if (!this.grounded && this.wallT > 0) {
      const [nx, nz] = this.wallN;
      const into = -(mx * nx + mz * nz);
      if (into > 0.35) {
        if (this.climbs > 0 && this.vel.y > -4 && this.climbT <= 0) {
          this.vel.y = Math.max(this.vel.y, T.wallClimb);
          this.climbs--; this.climbT = 0.3; this.flipT = -1;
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
    if (this.trySkill(foe, game)) return;
    if (this.tryAttack(foe, game)) return;
    if (this.tryDash(game)) return;
    this.tryJump(game);
  }

  sGuard(dt, foe, game) {
    if (!this.guardHeld || !this.grounded) { this.setState('move'); return; }
    this.steer(dt, T.guardSpeed, 40);
    if (foe) this.turnTo(Math.atan2(foe.pos.x - this.pos.x, foe.pos.z - this.pos.z), 20, dt);
    if (this.tryDash(game)) return;
    if (this.trySkill(foe, game)) return;
    if (this.tryAttack(foe, game)) return;
    this.tryJump(game);
  }

  turnTo(target, rate, dt) { this.yaw += wrap(target - this.yaw) * damp(rate, dt); }

  canWallJump() {
    if (!this.lastWallN) return true;
    const same = this.wallN[0] * this.lastWallN[0] + this.wallN[1] * this.lastWallN[1] > 0.9;
    return !(same && this.sameWall >= 1);
  }

  resetAir() {
    this.airJumps = this.perks && this.perks.has('n_sky') ? 2 : 1; this.airDashes = this.cls.airDashes + this.mods.airDash; this.airAtks = 0;
    this.lastWallN = null; this.sameWall = 0; this.climbs = this.cls.wallClimbs + this.mods.climbs;
  }

  tryJump(game) {
    if (this.buf.jump <= 0) return false;
    if (this.grounded || this.coyote > 0) {
      this.vel.y = T.jump * this.jmp; this.grounded = false; this.coyote = 0; this.jumpCut = false; this.jumpT = 0;
      game.sfx('jump');
    } else if (this.wallT > 0 && this.canWallJump()) {
      const [nx, nz] = this.wallN;
      const along = this.move.x * -nz + this.move.z * nx; // input along the wall
      this.vel.x = nx * T.wallJumpOut - nz * along * 4;
      this.vel.z = nz * T.wallJumpOut + nx * along * 4;
      this.vel.y = T.wallJumpUp * this.jmp;
      this.yaw = Math.atan2(this.vel.x, this.vel.z);
      const same = this.lastWallN && nx * this.lastWallN[0] + nz * this.lastWallN[1] > 0.9;
      this.sameWall = same ? this.sameWall + 1 : 0;
      this.lastWallN = [nx, nz];
      this.wallT = 0; this.wallLock = 0.12; this.jumpCut = true; this.flipT = 0;
      this.airJumps = 1; this.airDashes = this.cls.airDashes + this.mods.airDash; this.climbs = this.cls.wallClimbs + this.mods.climbs;
      game.sfx('jump2'); game.onWallJump?.(this);
    } else if (this.airJumps > 0) {
      this.airJumps--;
      this.vel.y = T.doubleJump * this.jmp; this.jumpCut = true; this.flipT = 0;
      const { x: mx, z: mz } = this.move;
      if (Math.hypot(mx, mz) > 0.2) {
        const sp = Math.max(this.spdMax, Math.hypot(this.vel.x, this.vel.z) * 0.8);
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
    const sp = T.dashSpeed * (0.9 + 0.1 * this.cls.speed);
    this.vel.set(d.x * sp, 0, d.z * sp);
    this.buf.dash = 0; this.dashCd = T.dashCooldown; this.flipT = -1;
    this.iframes = T.dodgeTime + this.mods.dodge; // the start of a dash dodges attacks
    this.setState('dash');
    game.sfx('dash');
    if (this.perks.size) game.perks?.dash(this);
    return true;
  }

  sDash(dt, foe, game) {
    if (this.buf.attack > 0) { this.startAttack(this.cls.moves.dash, foe, game); return; }
    if (this.trySkill(foe, game)) return;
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
    // Endless Chain (tree): pressing Hit after a launch chases them too (and the Hit carries on into the air)
    const viaHit = this.buf.attack > 0 && this.perks.has('n_endless') && this.state === 'attack' && this.atk && this.atk.m.launch;
    if (this.buf.dash > 0 || viaHit) {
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
      this.airJumps = 1; this.airDashes = this.cls.airDashes;
      this.setState('move');
      game.onChase?.(this, 'jump');
      return true;
    }
    return false;
  }

  sChase(dt, foe, game) {
    if (this.trySkill(foe, game)) return;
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
      this.resetAir();
      this.landT = 0.06;
      this.setState('move');
    }
  }

  // ---------- abilities ----------
  skillReady(i) { return !!this.abil[i] && (i === 2 ? this.ult >= 100 : this.cd[i] <= 0); }
  // pay for skill i: its cooldown (times mult) or the full Ultimate meter
  spendSkill(i, mult = 1) {
    const ab = this.abil[i];
    if (i < 2) {
      const cut = Math.min(0.5, this.mods.cdr + (ab.cdMod ? this.mods[ab.cdMod] || 0 : 0));
      this.cd[i] = this.cdMax[i] = ab.cd * (1 - cut) * mult;
    } else this.ult = 0;
  }

  trySkill(foe, game) {
    for (let i = 0; i < 3; i++) {
      const key = SLOTS[i];
      if (this.buf[key] <= 0 || !this.skillReady(i)) continue;
      this.buf[key] = 0;
      this.spendSkill(i);
      this.startSkill(this.abil[i], foe, game);
      return true;
    }
    return false;
  }

  // Being hit, juggled, knocked down or grabbed: a ready skill breaks you out right away.
  // Costs double cooldown (the Ultimate costs its full meter as usual).
  tryBreak(foe, game) {
    for (let i = 0; i < 3; i++) {
      const key = SLOTS[i];
      if (this.buf[key] <= 0 || !this.skillReady(i)) continue;
      this.buf[key] = 0;
      this.spendSkill(i, 2);
      const was = this.state;
      this.setState('move');
      this.hitstun = 0; this.blockstun = 0; this.comboHits = 0; this.chaseT = 0; this.flipT = -1;
      this.safeT = 0.45; this.flash = 0.12;
      this.vel.x *= 0.2; this.vel.z *= 0.2;
      if (!this.grounded) this.vel.y = Math.max(this.vel.y, 3);
      game.onBreak?.(this, was);
      this.startSkill(this.abil[i], foe, game);
      return true;
    }
    return false;
  }

  startSkill(ab, foe, game) {
    this.flipT = -1;
    if (ab.id !== 'smoke') this.hidden = Math.min(this.hidden, 0);
    this.setState('skill');
    this.skill = { ab, t: 0, grav: 1, foe }; // a skill keeps the target it started on
    ab.start(this, foe, game, this.skill);
    game.onSkill?.(this, ab);
  }

  sSkill(dt, foe, game) {
    const s = this.skill;
    if (!s) { this.setState('move'); return; }
    s.t += dt;
    if (s.ab.update(this, s.foe || foe, game, s, dt) && this.state === 'skill' && this.skill === s) this.setState('move');
  }

  // hit test with a sphere in front of the fighter, using a move's hit data
  strikeSphere(foe, game, name, reach, h, r, ex) {
    const m = MOVES[name], d = this.dir;
    if (!foe || !foe.hittable()) return null;
    const k = this.scale;
    const hx = this.pos.x + d.x * reach * k, hy = this.pos.y + h * k, hz = this.pos.z + d.z * reach * k;
    if (foe.hurtDist(hx, hy, hz) >= (r ?? m.r) * Math.sqrt(k) + 0.42 * foe.scale) return null;
    if (foe.iframes > 0) { game.onDodge?.(foe, this); return 'dodge'; }
    return game.onHit(this, foe, m, hx, hy, hz, ex);
  }

  // a hit that already connected by the ability's own rule (area blasts, flurries, throws)
  hitDirect(foe, game, name, force = false, ex) {
    const m = MOVES[name];
    if (!foe || (!force && !foe.hittable())) return null;
    if (!force && foe.iframes > 0) { game.onDodge?.(foe, this); return 'dodge'; }
    return game.onHit(this, foe, m, foe.pos.x, foe.pos.y + 1.1 * foe.scale, foe.pos.z, ex);
  }

  // ---------- grabs ----------
  grabbedAt(x, y, z, yaw, dur = 0.9) {
    this.setState('grabbed');
    this.grab = { x, y, z, t: dur };
    this.yaw = yaw + Math.PI / 2;
    this.vel.set(0, 0, 0);
    this.grounded = false; this.flipT = -1;
  }
  holdAt(x, y, z, yaw) {
    if (this.puppetMode) { this.onRemoteHold?.(x, y, z, yaw); return; }
    if (!this.grab) return;
    this.grab.x = x; this.grab.y = y; this.grab.z = z;
    this.grab.t = Math.max(this.grab.t, 0.35); // still being held: long holds (Giant Swing, Piledriver) don't slip
    this.yaw = yaw + Math.PI / 2;
  }
  sGrabbed(dt) {
    const g = this.grab;
    if (!g) { this.setState('move'); return; }
    const k = damp(25, dt);
    this.pos.x += (g.x - this.pos.x) * k; this.pos.y += (g.y - this.pos.y) * k; this.pos.z += (g.z - this.pos.z) * k;
    this.shadow.position.set(this.pos.x, 0.015, this.pos.z);
    if ((g.t -= dt) <= 0) { this.setState('move'); this.vel.set(0, -2, 0); }
  }

  // ---------- basic attacks ----------
  tryAttack(foe, game) {
    if (this.buf.attack <= 0) return false;
    const mv = this.cls.moves;
    let name;
    if (this.state === 'dash') name = mv.dash;
    else if (!this.grounded) name = mv.air[Math.min(this.airAtks, mv.air.length - 1)];
    else if (this.state === 'attack' && this.atk) name = this.atk.m.next;
    else name = mv.ground;
    if (!name) return false;
    this.startAttack(name, foe, game);
    return true;
  }

  startAttack(name, foe, game) {
    const m = MOVES[name];
    this.hidden = Math.min(this.hidden, 0); // attacking gives you away
    if (m.air) this.airAtks++;
    this.buf.attack = 0;
    this.flipT = -1;
    const prev = this.state === 'attack' ? this.atk : null;
    this.setState('attack');
    this.atk = { m, name, t: 0, ph: 0, hit: false, dodged: false, mirror: m.air && !m.slam && !m.blade && this.airAtks % 2 === 0 };
    // aim assist: turn toward the foe and lunge to striking distance
    const isDash = name === this.cls.moves.dash;
    let lunge = isDash ? m.lunge * 0.8 : m.lunge * 0.35;
    if (foe && foe.hittable()) {
      const dx = foe.pos.x - this.pos.x, dz = foe.pos.z - this.pos.z, dy = foe.pos.y - this.pos.y;
      const d = Math.hypot(dx, dz);
      const range = isDash ? 7 : 4.5;
      if (d < range && Math.abs(dy) < 3.2) {
        this.yaw = Math.atan2(dx, dz);
        lunge = clamp((d - m.reach * this.scale + 0.1) / (m.t[0] + m.t[1]), 0, m.lunge);
        if (m.air && !m.slam) this.vel.y = clamp(dy * 4, -3, 6);
      }
    }
    this.lunge = lunge;
    if (m.air && !this.grounded) {
      if (m.slam) this.vel.y = 2;
      else if (!prev) this.vel.y = Math.max(this.vel.y, 1.5);
    }
    // Unstoppable / Piercing Charge (tree): the dash attack plows on through everyone in its way
    if (isDash && this.perks.has('b_unstop')) { this.atk.pierce = true; this.lunge = Math.max(this.lunge, m.lunge * 0.8) * 1.25; this.atk.ex = { kb: [20, 4], ln: 1 }; }
    if (isDash && this.perks.has('k_pierce')) { this.atk.pierce = true; this.lunge = Math.max(this.lunge, m.lunge * 0.8) * 1.4; }
    if (isDash && this.perks.has('k_cavalry')) this.atk.steer = true;
    // Momentum (tree): a charged attack always launches
    if (this.charged && !m.air) {
      this.charged = false; this.runT = 0;
      this.atk.ex = { ...(this.atk.ex || {}), kb: [6, 12.5], ln: 1, mul: 1.2 };
      game.callout?.('Momentum!', this);
    }
    game.sfx('swing', m.launch ? 1 : 0.6);
    game.perks?.attack(this, name, m);
  }

  sAttack(dt, foe, game) {
    const a = this.atk, m = a.m;
    a.t += dt;
    const [s, act, rec] = m.t;
    const ph = a.t < s ? 0 : a.t < s + act ? 1 : a.t < s + act + rec ? 2 : 3;
    a.ph = ph;
    const d = this.dir;
    const pierce = a.pierce && ph === 2 && a.t < s + act + rec * 0.45;
    if (a.steer && ph <= 1 && Math.hypot(this.move.x, this.move.z) > 0.2) this.turnTo(Math.atan2(this.move.x, this.move.z), 6, dt);
    if (ph <= 1 || pierce) {
      this.vel.x = d.x * this.lunge; this.vel.z = d.z * this.lunge;
    } else this.friction(dt, this.grounded ? 14 : 3);

    if (ph === 1 || pierce) {
      // every opponent in reach can be hit once per swing (one foe in a duel, several in waves)
      const k = this.scale;
      const hx = this.pos.x + d.x * m.reach * k, hy = this.pos.y + m.h * k, hz = this.pos.z + d.z * m.reach * k;
      const targets = this.foesNear ? this.foesNear() : (foe ? [foe] : []);
      for (const t of targets) {
        if (!t || !t.hittable() || (a.hits && a.hits.has(t))) continue;
        if (t.hurtDist(hx, hy, hz) >= m.r * Math.sqrt(k) + 0.42 * t.scale) continue;
        if (t.iframes > 0) {
          if (!a.dodged) { a.dodged = true; game.onDodge?.(t, this); }
          continue;
        }
        (a.hits || (a.hits = new Set())).add(t);
        a.hit = true;
        const res = game.onHit(this, t, m, hx, hy, hz, a.ex);
        if (res === 'hit') {
          if (m.air && !m.slam && this.perks.has('n_endless') && (this.loops = (this.loops || 0) + 1) <= 8) this.airAtks = Math.max(0, this.airAtks - 1);
          if (m.bounce) this.vel.y = m.bounce;
          if (m.launch || m.kb[0] >= 10) this.chaseT = T.chaseWindow;
        } else if (res === 'parry') return;
      }
    }
    if (ph >= 1) {
      if (a.hit && (this.tryChase(foe, game) || this.trySkill(foe, game) || this.tryJump(game) || this.tryDash(game))) return;
      if (this.trySkill(foe, game)) return; // skills cancel your own attacks after the startup
      if ((ph === 2 || a.hit) && this.buf.attack > 0) {
        const air = this.cls.moves.air;
        const name = this.grounded ? m.next : (this.airAtks < air.length ? air[this.airAtks] : null);
        if (name) { this.startAttack(name, foe, game); return; }
      }
    }
    if (ph === 3) this.setState('move');
  }

  hurtDist(x, y, z) {
    const lo = this.pos.y + 0.3 * this.scale, hi = this.pos.y + 1.7 * this.scale;
    const cy = clamp(y, lo, hi);
    return Math.hypot(x - this.pos.x, y - cy, z - this.pos.z);
  }

  // light hits can't interrupt: Whirlwind, War Cry, and tree perks for heavy attacks and charges
  armored() {
    if (this.armor || this.buffT > 0 || this.avatarT > 0) return true;
    if (this.perks.has('b_iron') && this.state !== 'launched' && this.state !== 'grabbed' && this.state !== 'down') return true;
    if (this.alwaysArmor && this.state !== 'launched' && this.state !== 'grabbed') return true;
    if (this.mods.heavyArmor && this.state === 'attack' && this.atk && this.atk.m && this.atk.m.launch) return true;
    if (this.mods.chargeArmor) {
      if (this.state === 'attack' && this.atk && this.atk.name === this.cls.moves.dash) return true;
      if (this.state === 'skill' && this.skill && (this.skill.ab.id === 'bash' || this.skill.ab.id === 'lance')) return true;
    }
    return false;
  }

  // Decide what an incoming hit does: 'parry', 'block' or 'hit'. dmg is already scaled.
  // ex: extra hit flags from the attacker's perks (knockback changes; statuses are applied by applyStatus).
  receive(m, dx, dz, dmg, canKO, ex) {
    this.brokeGuard = false;
    if (ex) {
      if (ex.kb) m = { ...m, kb: ex.kb, launch: m.launch || !!ex.ln };
      if (ex.kbMul && ex.kbMul !== 1) m = { ...m, kb: [m.kb[0] * ex.kbMul, m.kb[1] > 0 ? m.kb[1] * (1 + (ex.kbMul - 1) * 0.5) : m.kb[1]] };
    }
    dmg *= 1 - this.mods.def;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw);
    // Fortress (tree): the dome blocks from every side. Unbreakable (tree): guard breaks bounce off.
    const facing = fx * -dx + fz * -dz > 0.15 || this.domeOn;
    const unbreak = this.perks.has('k_unbreak');
    if ((this.state === 'guard' || this.state === 'blockstun') && facing && (!m.unblockable || (unbreak && !m.grab))) {
      if (this.guardT < this.cls.parry + this.mods.parry) return 'parry';
      // wave Shield enemies: blocking wears the shield down until it breaks
      const shieldHolds = !this.shieldMax || (this.shield -= dmg * 1.2) > 0;
      if (!shieldHolds) { this.shield = 0; this.shieldRegenT = 3; }
      if ((!m.guardBreak || unbreak) && shieldHolds) {
        this.setState('blockstun');
        this.blockstun = m.launch ? 0.32 : 0.2;
        const push = m.launch ? 7 : 3.5;
        this.vel.x = dx * push; this.vel.z = dz * push;
        this.hp = Math.max(1, this.hp - dmg * 0.12 * this.cls.chip);
        this.gainUlt(dmg * 0.25);
        return 'block';
      }
      this.brokeGuard = true;
    }
    if (this.brokeGuard && this.shieldMax) {
      // shield broken: knocked off balance for a moment
      this.shield = 0; this.shieldRegenT = 3;
      this.lose(dmg, canKO); this.lastHitT = 0; this.comboHits++;
      if (!this.ko) { this.stagger(dx, dz); this.hitstun = 1.0; return 'hit'; }
    }
    // armor (Whirlwind, Iron Skin, Avatar): light hits hurt less and don't interrupt
    if (this.armored() && !m.launch && !m.grab) {
      const k = this.armor ? 0.5 : this.perks.has('b_iron') && !this.buffT ? 0.85 : (this.armorDmg ?? 0.5);
      this.lose(dmg * k, canKO);
      this.flash = 0.06;
      if (this.ko) { this.setState('move'); this.takeHit({ ...m, launch: true, kb: [10, 9] }, dx, dz); }
      return 'hit';
    }
    this.lose(dmg, canKO);
    this.gainUlt(dmg * 0.6);
    this.comboHits++;
    this.lastHitT = 0;
    this.takeHit(this.ko ? { ...m, launch: true, slam: false, kb: [Math.max(m.kb[0], 10), Math.max(m.kb[1], 9)] } : m, dx, dz);
    return 'hit';
  }

  // lose health; a K.O. only counts when canKO (otherwise stop at 1). Phoenix (tree) can cheat it once.
  lose(dmg, canKO) {
    this.hp -= dmg;
    if (this.hp > 0) return;
    if (canKO && this.perks.has('b_phoenix') && !this.phoenixUsed) {
      this.phoenixUsed = true; this.risen = true;
      this.hp = Math.max(1, Math.round(this.maxHp * 0.3));
      this.safeT = 1.4; this.flash = 0.2;
      return;
    }
    if (canKO) { this.hp = 0; this.ko = true; } else this.hp = 1;
  }

  // Retribution (tree): blocked damage stored in the sword, released by the next hit
  spendStored() {
    const v = this.stored || 0;
    this.stored = 0;
    return v;
  }

  // status effects from a hit that landed (burn, stun, mark, blind, explosive or bowling throws)
  applyStatus(ex, by, hurts = true) {
    if (!ex) return;
    if (ex.burn > 0 && hurts) { this.burnT = Math.max(this.burnT, Math.min(4, ex.burn)); this.burnHurts = true; }
    if (ex.stun > 0) {
      this.stunT = Math.max(this.stunT, Math.min(2, ex.stun));
      if (this.state === 'hitstun') this.hitstun = Math.max(this.hitstun, this.stunT);
    }
    if (ex.mark > 0) this.markT = Math.max(this.markT, Math.min(10, ex.mark));
    if (ex.blind > 0) this.blindT = Math.max(this.blindT, Math.min(4, ex.blind));
    if (ex.boom) { this.boomT = 1.6; this.boomBy = by; }
    if (ex.bowl) { this.bowlT = 1.6; this.bowlBy = by; this.bowled = null; }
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
    const air = !this.grounded || this.state === 'launched' || this.state === 'grabbed';
    this.vel.x = dx * m.kb[0]; this.vel.z = dz * m.kb[0];
    this.flash = 0.1; this.flipT = -1; this.chaseT = 0;
    if (m.launch || (air && !m.light)) {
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
      if (air) this.vel.y = Math.max(this.vel.y, 1.5);
    }
  }

  physics(dt, world, game) {
    let g = T.gravity;
    if (this.state === 'dash' || this.state === 'chase') g = 0;
    else if (this.state === 'skill') g *= this.skill ? this.skill.grav : 1;
    else if (this.state === 'attack' && !this.grounded) g *= this.atk && this.atk.ph <= 1 ? 0.2 : 0.55;
    else if (this.state === 'launched' || this.state === 'hitstun') g *= 0.8 + Math.min(0.6, 0.035 * this.comboHits);
    else if (this.vel.y < 0) g *= T.fallMult;
    // releasing Jump early gives a lower jump, but even a quick tap gets a useful hop
    if (this.state === 'move' && !this.jumpHeld && !this.jumpCut && this.jumpT > 0.12 && this.vel.y > 3) {
      this.vel.y *= 0.62; this.jumpCut = true;
    }
    if (!this.grounded) this.vel.y = Math.max(this.vel.y - g * dt, -T.maxFall - (this.state === 'skill' ? 10 : 0));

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
          if (this.boomT > 0) game.perks?.impact(this);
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
    this.shadow.scale.setScalar(s * this.scale);
    this.shadow.material.opacity = 0.42 * s;
  }

  land(game) {
    const vy = this.vel.y;
    if (this.state === 'skill' && this.skill) {
      this.grounded = true; this.vel.y = 0;
      this.resetAir();
      if (this.flipT >= 0) { this.flipT = -1; this.cur[I.pitch] = wrap(this.cur[I.pitch]); }
      this.skill.ab.land?.(this, game, this.skill);
      return;
    }
    if (this.state === 'launched') {
      if (this.boomT > 0) game.perks?.impact(this);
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
      if (this.perks.size && this.state === 'move') game.perks?.land(this, vy);
    }
    if (this.flipT >= 0) { this.flipT = -1; this.cur[I.pitch] = wrap(this.cur[I.pitch]); }
    this.resetAir();
    this.loops = 0;
  }

  // ---------- animation ----------
  animate(dt) {
    const tgt = this.tgt, cur = this.cur;
    let rate = 14, drivePitch = null, driveSpin = null;
    const st = this.state;
    this.trailOn = false;

    if (st === 'move') {
      if (this.grounded) {
        const sp = Math.hypot(this.vel.x, this.vel.z);
        const s = clamp(sp / this.spdMax, 0, 1);
        if (s > 0.06) {
          this.runP += dt * (4 + sp * 1.25);
          this.runPose(this.runP, s, tgt);
        } else {
          tgt.set(this.idle);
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
      else { tgt.set(this.grounded ? this.idle : P.fall); rate = 11; }
      if (a.mirror) tgt.set(mirror(tgt));
      if (m.spin && a.ph <= 1) {
        const k = clamp(a.t / (s + act * 0.5), 0, 1);
        driveSpin = ease(k) * (Math.PI / 2 - TAU);
      }
      this.trailOn = !!m.blade && (a.ph === 1 || (a.ph === 0 && a.t > s * 0.5) || (a.ph === 2 && a.t < s + act + 0.04));
    } else if (st === 'skill' && this.skill) {
      const r = this.skill.ab.pose(this, this.skill);
      tgt.set(r.p); rate = r.rate || 20;
      if (r.pitch !== undefined) drivePitch = r.pitch;
      if (r.spin !== undefined) driveSpin = r.spin;
      this.trailOn = !!this.skill.trail && !!this.bladeTip;
    } else if (st === 'grabbed') { tgt.set(P.held); rate = 18; }
    else if (st === 'hitstun') { tgt.set(this.parried ? P.stagger : P.hit); rate = 35; }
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
    out.set(this.idle);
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
    // Stretch Grab: stick arms stretch out to reach
    this.armL.scale.y = this.armR.scale.y = this.stretchK;
    this.stretchK = 1 + (this.stretchK - 1) * 0.8;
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
    if (f <= 0 && this.safeT > 0) { // can't be hit (getting up, Break): a quick flicker
      const g = Math.sin(this.time * 45) > 0 ? 0.45 : 0.05;
      this.mat.emissive.setRGB(g, g, g);
    } else if (f <= 0 && this.tellT > 0) { // about to attack: a bright windup glow
      const g = 0.22 + 0.18 * Math.sin(this.time * 30);
      this.mat.emissive.setRGB(g, g, g * 0.7);
    } else if (f <= 0 && this.burnT > 0) { // on fire: an orange flicker
      const g = 0.25 + 0.2 * Math.abs(Math.sin(this.time * 17));
      this.mat.emissive.setRGB(g * 1.6, g * 0.6, 0);
    } else if (f <= 0 && this.avatarT > 0) { // Avatar: glowing gold
      const g = 0.3 + 0.1 * Math.sin(this.time * 6);
      this.mat.emissive.setRGB(g, g * 0.8, g * 0.3);
    } else if (f <= 0 && this.enraged) { // wave boss below half health: a red pulse
      const g = 0.15 + 0.15 * (0.5 + 0.5 * Math.sin(this.time * 7));
      this.mat.emissive.setRGB(g, 0, 0);
    }
    else this.mat.emissive.setRGB(f, f, f);
    // outline: gold pulse for War Cry, bright for an attack windup, ink otherwise
    if (this.tellT > 0) this.inkMat.color.copy(TELL_C);
    else if (this.charged) this.inkMat.color.copy(INK_C).lerp(GOLD_C, 0.8 + 0.2 * Math.sin(this.time * 20));
    else if (this.buffT > 0) this.inkMat.color.copy(INK_C).lerp(GOLD_C, 0.65 + 0.35 * Math.sin(this.time * 9));
    else this.inkMat.color.copy(INK_C);
    this.looks.update(dt);
    if (this.shieldMesh) this.shieldMesh.visible = !this.shieldOut;
    const fade = this.hidden > 0 ? (this.local ? 0.35 : 0.08) : 1;
    if (fade !== this.fadeA) this.setFade(fade);
    if (this.ropeTo) {
      this.root.updateMatrixWorld(true);
      const h = this.handR.getWorldPosition(_a);
      _b.subVectors(this.ropeTo, h);
      const len = _b.length() || 0.001;
      this.rope.position.copy(h).addScaledVector(_b, 0.5);
      this.rope.quaternion.setFromUnitVectors(UPV, _b.divideScalar(len));
      this.rope.scale.set(1, len, 1);
      this.rope.visible = true;
    } else this.rope.visible = false;
    const ghosting = this.state === 'dash' || this.state === 'chase' || (this.state === 'skill' && this.skill && this.skill.ghost) || this.ghostNet;
    if (ghosting && (this.ghostT -= dt) <= 0) {
      this.ghostT = this.state === 'dash' ? 0.035 : 0.025;
      this.root.updateMatrixWorld(true);
      this.onGhost?.(this);
    }
    if (this.trail && this.bladeTip) {
      if (this.trailOn) {
        this.root.updateMatrixWorld(true);
        this.trail.push(this.bladeBase.getWorldPosition(_a), this.bladeTip.getWorldPosition(_b));
      } else this.trail.cut();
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
      iv: this.invuln > 0 ? 1 : 0, tr: this.trailOn ? 1 : 0,
      gh: this.state === 'skill' && this.skill && this.skill.ghost ? 1 : 0,
      at: this.state === 'attack' && this.atk ? this.atk.ph : -1,
      hd: this.hidden > 0 ? 1 : 0, bf: this.buffT > 0 ? 1 : 0, sf: this.safeT > 0 ? 1 : 0, tl: this.tellT > 0 ? 1 : 0,
      rp: this.ropeTo ? [r(this.ropeTo.x), r(this.ropeTo.y), r(this.ropeTo.z)] : 0,
      bn: this.burnT > 0 ? 1 : 0, sn: this.stunT > 0 ? 1 : 0, mk: this.markT > 0 ? 1 : 0, av: this.avatarT > 0 ? 1 : 0,
      pu: this.phoenixUsed ? 1 : 0, dm: this.domeOn ? 1 : 0, sk: r(this.stretchK),
      so: this.shieldOut ? 1 : 0, sd: Math.round(this.stored || 0), cg: this.charged ? 1 : 0,
    };
  }

  // Drive this fighter from the other player's snapshots instead of simulating it.
  puppet(sm, dt, world) {
    this.puppetMode = true;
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
      this.invuln = s.iv ? 1 : 0; this.trailOn = !!s.tr; this.ghostNet = !!s.gh;
      this.hidden = s.hd ? 1 : 0; this.buffT = s.bf ? 1 : 0; this.safeT = s.sf ? 1 : 0; this.tellT = s.tl ? 1 : 0;
      this.burnT = s.bn ? 1 : 0; this.stunT = s.sn ? 1 : 0; this.markT = s.mk ? 1 : 0; this.phoenixUsed = !!s.pu; this.domeOn = !!s.dm;
      this.stretchK = Math.min(3, Math.max(1, +s.sk || 1));
      this.shieldOut = !!s.so; this.stored = Math.min(30, Math.max(0, +s.sd || 0)); this.charged = !!s.cg;
      if (!!s.av !== this.avatarT > 0) { this.avatarT = s.av ? 99 : 0; this.applyScale(); }
      if (Array.isArray(s.rp) && s.rp.length === 3) this.ropeTo = (this._rp || (this._rp = new THREE.Vector3())).set(+s.rp[0] || 0, +s.rp[1] || 0, +s.rp[2] || 0);
      else this.ropeTo = null;
      // a minimal attack record, so "is this attack active?" checks (grab, AI) still work
      this.atk = s.st === 'attack' && s.at >= 0 ? { ph: s.at, puppet: true } : null;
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
    const on = this.trailOn;
    this.applyPose(dt);
    this.trailOn = on;
  }

  setColor(hex) {
    this.mat.color.setHex(hex);
  }

  reset(x, z, yaw) {
    this.pos.set(x, 0, z); this.vel.set(0, 0, 0); this.yaw = yaw;
    this.grounded = true; this.setState('move');
    this.hp = this.maxHp; this.ko = false; this.comboHits = 0;
    this.chaseT = 0; this.iframes = 0; this.invuln = 0; this.armor = false; this.mantle = null; this.flipT = -1;
    this.cd = [0, 0];
    this.hidden = 0; this.buffT = 0; this.ambushT = 0; this.counterT = 0; this.counterFoe = null; this.ropeTo = null;
    this.safeT = 0; this.tellT = 0;
    this.burnT = this.stunT = this.markT = this.blindT = this.boomT = this.bowlT = 0; this.boomBy = this.bowlBy = null;
    this.phoenixUsed = false; this.risen = false; this.counterMove = null; this.stretchK = 1; this.domeOn = false;
    this.stored = 0; this.charged = false; this.runT = 0; this.lance2 = false; this.shieldOut = false;
    if (this.avatarT > 0) { this.avatarT = 0; this.applyScale(); }
    this.resetAir();
    for (const k in this.buf) this.buf[k] = 0;
    this.cur.set(this.idle);
    if (this.trail) this.trail.cut();
  }
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), UPV = new THREE.Vector3(0, 1, 0);
