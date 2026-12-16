// An opponent that plays with the same buttons you have: move, Hit, Jump, Dash, Guard.
// It only "sees" your attacks after a reaction delay, so fast jabs get through and
// slower moves can be blocked, parried or dodged depending on difficulty.

// escape: chance to Break out with a ready skill each time it gets hit.
// windup: seconds of visible glow before starting an attack (wave enemies). fire: kunai rate (throwers).
export const DIFFICULTY = {
  easy: { skill: 0.12, think: 0.42, react: 0.34, guardIdle: 0.1, block: 0.2, parry: 0, dodge: 0.05, combo: 0.45, chase: 0, tech: 0.15, aggro: 0.45, rest: [0.8, 1.6], escape: 0.08 },
  normal: { skill: 0.3, think: 0.26, react: 0.22, guardIdle: 0.22, block: 0.42, parry: 0.1, dodge: 0.15, combo: 0.75, chase: 0.4, tech: 0.4, aggro: 0.7, rest: [0.4, 1.0], escape: 0.25 },
  hard: { skill: 0.55, think: 0.15, react: 0.15, guardIdle: 0.3, block: 0.5, parry: 0.3, dodge: 0.3, combo: 0.95, chase: 0.85, tech: 0.75, aggro: 0.9, rest: [0.15, 0.55], escape: 0.5 },
};
const HURT = { hitstun: 1, blockstun: 1, launched: 1, down: 1, getup: 1, grabbed: 1 };
const KEYS = ['s1', 's2', 'ult'];

export class AI {
  // kind: 'duel' (the normal opponent) or 'ranged' (wave kunai throwers keep their distance).
  // token: in waves only a couple of enemies may press in at once; the rest circle at mid range.
  constructor(me, foe, kind = 'duel') {
    this.me = me; this.foe = foe; this.kind = kind; this.token = true;
    this.D = DIFFICULTY.normal;
    this.reset();
  }

  reset() {
    this.t = 0; this.plan = 'approach'; this.planT = 0.6; this.side = 1;
    this.guardUntil = 0; this.seen = null; this.reaction = null; this.reactAt = 0; this.repress = false;
    this.decided = null; this.cont = false; this.doChase = false; this.chasing = false;
    this.restT = 0.8; this.prevState = 'move'; this.stuckT = 0; this.kickNext = false;
    this.techRolled = false; this.techGo = false;
    this.inHurt = false; this.breakGo = false; this.breakAt = 0;
    this.pend = null; this.pendAt = 0;
  }

  // press a button now, or after a visible windup (wave enemies telegraph their attacks)
  act(out, key) {
    const w = this.D.windup || 0;
    if (w <= 0) { out[key] = true; if (key === 'dashKick') { out.dash = true; out.dashKick = false; this.kickNext = true; } return; }
    this.pend = key; this.pendAt = this.t + w;
    this.me.tellT = w + 0.05;
  }

  update(dt) {
    const me = this.me, foe = this.foe, D = this.D;
    const out = { mx: 0, mz: 0, jumpHeld: true, guard: false, jump: false, attack: false, dash: false, s1: false, s2: false, ult: false };
    this.t += dt; this.planT -= dt; this.restT -= dt;
    if (me.ko || foe.ko) { this.pend = null; return out; }

    // being hit: maybe Break out with a ready skill (rolled once per time it gets hit)
    if (HURT[me.state]) {
      this.pend = null; me.tellT = 0;
      if (!this.inHurt) {
        this.inHurt = true;
        this.breakGo = Math.random() < (D.escape || 0);
        this.breakAt = this.t + 0.12 + Math.random() * 0.3;
      }
      if (this.breakGo && this.t >= this.breakAt) {
        let i = me.skillReady(0) ? 0 : me.skillReady(1) ? 1 : me.skillReady(2) && Math.random() < 0.5 ? 2 : -1;
        if (i >= 0) { out[KEYS[i]] = true; this.breakGo = false; return out; }
      }
    } else this.inHurt = false;

    // a telegraphed attack: glow for a moment, then go
    if (this.pend) {
      if (me.state !== 'move' && me.state !== 'guard') { this.pend = null; me.tellT = 0; }
      else if (this.t >= this.pendAt) {
        const k = this.pend; this.pend = null;
        if (k === 'dashKick') { out.dash = true; this.kickNext = true; } else out[k] = true;
        const ddx = foe.pos.x - me.pos.x, ddz = foe.pos.z - me.pos.z, l = Math.hypot(ddx, ddz) || 1;
        out.mx = (ddx / l) * 0.3; out.mz = (ddz / l) * 0.3;
        return out;
      } else {
        const ddx = foe.pos.x - me.pos.x, ddz = foe.pos.z - me.pos.z, l = Math.hypot(ddx, ddz) || 1;
        out.mx = (ddx / l) * 0.05; out.mz = (ddz / l) * 0.05; // face them, hold still
        return out;
      }
    }

    // the player vanished in smoke: wander around where they were last seen
    if ((foe.hidden > 0 || me.blindT > 0) && me.state !== 'launched') {
      if (!this.lost) { this.lost = true; this.seenAt = { x: foe.pos.x, z: foe.pos.z }; this.reaction = null; this.guardUntil = 0; }
      if (me.state === 'move' || me.state === 'guard') {
        const tx = this.seenAt.x + Math.cos(this.t * 1.7) * 3, tz = this.seenAt.z + Math.sin(this.t * 1.3) * 3;
        const ddx = tx - me.pos.x, ddz = tz - me.pos.z, l = Math.hypot(ddx, ddz) || 1;
        if (l > 0.6) { out.mx = (ddx / l) * 0.5; out.mz = (ddz / l) * 0.5; }
      }
      return out;
    }
    this.lost = false;

    const dx = foe.pos.x - me.pos.x, dz = foe.pos.z - me.pos.z;
    const d = Math.hypot(dx, dz) || 0.001, dy = foe.pos.y - me.pos.y;
    const ux = dx / d, uz = dz / d;
    const toward = (k = 1) => { out.mx = ux * k; out.mz = uz * k; };

    // finished a combo of my own: give the player a breather
    if (this.prevState === 'attack' && me.state !== 'attack' && me.state !== 'chase') {
      const [a, b] = D.rest;
      this.restT = a + Math.random() * (b - a);
      this.planT = 0;
    }
    this.prevState = me.state;

    // being juggled: maybe recover in the air
    if (me.state === 'launched') {
      if (!this.techRolled && me.st > 0.35 && me.lastHitT > 0.3) { this.techRolled = true; this.techGo = Math.random() < D.tech; }
      if (this.techGo) out.jump = true;
      return out;
    }
    this.techRolled = false; this.techGo = false;

    // react to the player's attacks after a delay
    const fa = foe.state === 'attack' ? foe.atk : foe.state === 'skill' ? foe.skill : null;
    if (fa && fa !== this.seen && d < 3.6) {
      this.seen = fa;
      const r = Math.random();
      this.reaction = r < D.parry ? 'parry' : r < D.parry + D.block ? 'block' : r < D.parry + D.block + D.dodge ? 'dodge' : null;
      this.reactAt = this.t + D.react * (0.75 + Math.random() * 0.5);
    }
    if (this.reaction && this.t >= this.reactAt && (me.state === 'move' || me.state === 'guard')) {
      if (this.reaction === 'dodge') {
        out.dash = true; out.mx = -uz * this.side; out.mz = ux * this.side;
      } else {
        if (this.reaction === 'parry') this.repress = true;
        this.guardUntil = this.t + 0.5;
      }
      this.reaction = null;
    }
    if (this.t < this.guardUntil) out.guard = true;
    if (this.repress) { out.guard = false; this.repress = false; }

    // a dash kick is two presses: dash now, Hit on the next frame
    if (me.state === 'dash' && this.kickNext) { out.attack = true; this.kickNext = false; return out; }

    // my own combo: keep going if the hit landed, chase after launches
    if (me.state === 'attack' && me.atk) {
      const a = me.atk;
      if (a.hit && this.decided !== a) {
        this.decided = a;
        this.cont = Math.random() < D.combo;
        this.doChase = me.chaseT > 0 && Math.random() < D.chase;
      }
      if (a.hit) {
        if (this.doChase && me.canChase(foe)) { out.dash = true; this.doChase = false; this.chasing = true; }
        else if (this.cont && a.ph >= 1) out.attack = true;
      }
      return out;
    }
    if (me.state === 'chase') { if (Math.hypot(d, dy) < 2.6) out.attack = true; return out; }
    if (me.state === 'skill') { toward(1); return out; } // steers a Whirlwind; other skills ignore it
    if (!me.grounded && this.chasing && foe.state === 'launched' && Math.hypot(d, dy) < 3) {
      toward(0.6);
      out.attack = Math.random() < D.combo;
      return out;
    }
    if (me.grounded) this.chasing = false;
    if (me.state !== 'move' && me.state !== 'guard') return out;

    // wave thrower: stay at range and throw kunai
    if (this.kind === 'ranged') {
      const want = 9;
      if (d < 3 && me.grounded && me.dashCd <= 0 && Math.random() < dt * 4) { out.dash = true; out.mx = -ux; out.mz = -uz; }
      else if (d < want - 2.5) { out.mx = -ux * 0.9; out.mz = -uz * 0.9; }
      else if (d > want + 3) toward(0.9);
      else { out.mx = -uz * this.side * 0.7; out.mz = ux * this.side * 0.7; if (Math.random() < dt * 0.5) this.side = -this.side; }
      if (this.token && me.cd[0] <= 0 && d > 3.5 && d < 16 && Math.abs(dy) < 4 && Math.random() < dt * (D.fire || 2.5)) this.act(out, 's1');
      this.unstick(dt, out, me);
      return out;
    }
    // waiting for a turn to attack (waves): circle at mid range, still guard and react
    if (!this.token && this.restT <= 0) {
      if (d < 3.4) { out.mx = -ux * 0.7; out.mz = -uz * 0.7; }
      else if (d > 6.5) toward(0.8);
      else { out.mx = -uz * this.side * 0.6 + ux * 0.1; out.mz = ux * this.side * 0.6 + uz * 0.1; if (Math.random() < dt * 0.4) this.side = -this.side; }
      if (this.t < this.guardUntil) out.guard = true;
      this.unstick(dt, out, me);
      return out;
    }

    // pick a plan every so often
    if (this.planT <= 0) {
      this.planT = D.think * (0.8 + Math.random() * 0.8);
      // class abilities: Ultimate first, when it makes sense
      if (this.restT <= 0 && foe.state !== 'down' && foe.state !== 'getup') {
        for (let i = 2; i >= 0; i--) {
          const ab = me.abil && me.abil[i];
          if (!ab) continue;
          const ready = i === 2 ? me.ult >= 100 : me.cd[i] <= 0;
          if (ready && ab.aiWhen(me, foe, d, dy) && Math.random() < D.skill * (i === 2 ? 1.6 : 1)) {
            this.act(out, KEYS[i]);
            toward(0.3);
            return out;
          }
        }
      }
      const r = Math.random();
      if (foe.state === 'down' || foe.state === 'getup') this.plan = r < 0.5 ? 'approach' : 'strafe';
      else if (this.restT > 0) this.plan = r < 0.55 ? 'strafe' : r < 0.85 ? 'backoff' : 'guard';
      else if (d > 7) this.plan = r < 0.3 * D.aggro && d < 11 ? 'dashIn' : 'approach';
      else if (d > 2.3) this.plan = r < D.aggro * 0.65 ? 'approach' : r < D.aggro * 0.65 + 0.15 ? 'dashKick' : 'strafe';
      else this.plan = r < D.aggro ? 'attack' : r < D.aggro + D.guardIdle ? 'guard' : 'backoff';
      if (Math.random() < 0.3) this.side = -this.side;
    }

    switch (this.plan) {
      case 'approach': toward(1); break;
      case 'dashIn': toward(1); if (d > 5) out.dash = true; this.plan = 'approach'; break;
      case 'dashKick':
        toward(1);
        if (d < 6.5 && d > 2.4 && Math.abs(dy) < 1) this.act(out, 'dashKick');
        this.plan = 'approach';
        break;
      case 'strafe': out.mx = -uz * this.side * 0.75 + ux * 0.2; out.mz = ux * this.side * 0.75 + uz * 0.2; break;
      case 'backoff': out.mx = -ux * 0.8; out.mz = -uz * 0.8; break;
      case 'guard': out.guard = true; break;
      case 'attack':
        if (d < 2.2 && Math.abs(dy) < 1.5) { this.act(out, 'attack'); this.plan = 'wait'; } else toward(1);
        break;
      default: break;
    }

    // platforming: follow the player up onto things
    if (me.grounded && dy > 1.2 && d < 6 && (this.plan === 'approach' || this.plan === 'attack')) { toward(1); out.jump = true; }
    if (!me.grounded && dy > 0.6 && me.vel.y < 2 && me.airJumps > 0 && d < 6) { toward(1); out.jump = true; }
    // in the air next to the player: kick
    if (!me.grounded && Math.hypot(d, dy) < 2.2 && Math.random() < D.aggro * 0.5) out.attack = true;
    // anti-air: jump at a player who is hovering just above
    if (me.grounded && foe.grounded === false && dy > 0.8 && dy < 3 && d < 2.5 && Math.random() < D.aggro * dt * 3) out.jump = true;

    this.unstick(dt, out, me);

    if (out.guard && !out.dash && !out.attack && !out.jump) { out.mx *= 0.5; out.mz *= 0.5; }
    return out;
  }

  // stuck against something: hop
  unstick(dt, out, me) {
    const pushing = Math.hypot(out.mx, out.mz) > 0.5;
    if (me.grounded && pushing && Math.hypot(me.vel.x, me.vel.z) < 1) this.stuckT += dt; else this.stuckT = 0;
    if (this.stuckT > 0.3) { out.jump = true; this.stuckT = 0; }
  }
}
