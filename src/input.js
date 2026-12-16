// Touch, keyboard, mouse and gamepad, merged into one set of actions.
// Move is screen-relative: x = right, y = forward (away from the camera).

const KEYMAP = {
  Space: 'jump', KeyJ: 'attack', KeyK: 'dash', ShiftLeft: 'dash', ShiftRight: 'dash',
  KeyU: 's1', KeyI: 's2', KeyO: 'ult', Digit1: 's1', Digit2: 's2', Digit3: 'ult', Tab: 'target', KeyT: 'target',
};
const NAMES = ['jump', 'attack', 'dash', 'guard', 's1', 's2', 'ult', 'target'];
const zeros = (v) => Object.fromEntries(NAMES.map((n) => [n, v]));
const STICK_R = 56; // px the thumb can travel from the stick center

export class Input {
  constructor(stickEl, knobEl) {
    this.keys = new Set();
    this.held = zeros(0);
    this.pressed = zeros(false);
    this.stickZone = (x) => x < innerWidth * 0.45; // where a thumb starts the joystick
    this.onStickRest = null; // puts the joystick back where it rests
    this.stick = { id: null, x: 0, y: 0, ox: 0, oy: 0 };
    this.touchBtns = new Map();
    this.camPtr = null; this.camDX = 0; this.camDY = 0;
    this.mouseCam = null;
    this.padPrev = [];
    this.padHeldJump = false;
    this.stickEl = stickEl; this.knobEl = knobEl;
    this.onDevice = null;
    this.enabled = true;
    this.bind();
  }

  press(name) { if (this.enabled) this.pressed[name] = true; }

  bind() {
    addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('.ui')) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      this.onDevice?.('keys');
      if (!e.repeat && KEYMAP[e.code]) this.press(KEYMAP[e.code]);
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.releaseAll(); });

    const opts = { passive: false };
    document.addEventListener('pointerdown', (e) => this.down(e), opts);
    document.addEventListener('pointermove', (e) => this.moveP(e), opts);
    document.addEventListener('pointerup', (e) => this.up(e), opts);
    document.addEventListener('pointercancel', (e) => this.up(e), opts);
    document.addEventListener('contextmenu', (e) => { if (!e.target.closest('.ui')) e.preventDefault(); });
    // stop iOS from scrolling, zooming or selecting while playing
    document.addEventListener('touchstart', (e) => { if (!e.target.closest('.ui')) e.preventDefault(); }, opts);
    document.addEventListener('touchmove', (e) => { if (!e.target.closest('.ui')) e.preventDefault(); }, opts);
    document.addEventListener('gesturestart', (e) => e.preventDefault(), opts);
  }

  down(e) {
    if (e.target.closest('.ui')) return;
    if (e.pointerType === 'mouse') {
      if (e.button === 0) this.press('attack');
      if (e.button === 2) this.mouseCam = { x: e.clientX, y: e.clientY };
      this.onDevice?.('keys');
      return;
    }
    this.onDevice?.('touch');
    e.preventDefault();
    const b = e.target.closest('[data-btn]');
    if (b) {
      const name = b.dataset.btn;
      this.touchBtns.set(e.pointerId, b);
      this.held[name]++;
      this.press(name);
      b.classList.add('on');
      return;
    }
    if (this.stick.id === null && this.stickZone(e.clientX, e.clientY)) {
      const s = this.stick;
      s.id = e.pointerId; s.ox = e.clientX; s.oy = e.clientY; s.x = s.y = 0;
      this.stickEl.style.left = `${e.clientX}px`;
      this.stickEl.style.top = `${e.clientY}px`;
      this.stickEl.classList.add('live');
      this.knobEl.style.transform = 'translate(-50%,-50%)';
    } else if (this.camPtr === null) {
      this.camPtr = { id: e.pointerId, x: e.clientX, y: e.clientY };
    }
  }

  moveP(e) {
    if (e.pointerType === 'mouse') {
      if (this.mouseCam) {
        this.camDX += (e.clientX - this.mouseCam.x) * 0.005;
        this.camDY += (e.clientY - this.mouseCam.y) * 0.004;
        this.mouseCam = { x: e.clientX, y: e.clientY };
      }
      return;
    }
    const s = this.stick;
    if (e.pointerId === s.id) {
      let dx = e.clientX - s.ox, dy = e.clientY - s.oy;
      const l = Math.hypot(dx, dy);
      if (l > STICK_R) {
        // drag the stick base along so the thumb never loses it
        const k = (l - STICK_R) / l;
        s.ox += dx * k; s.oy += dy * k;
        dx = e.clientX - s.ox; dy = e.clientY - s.oy;
        this.stickEl.style.left = `${s.ox}px`;
        this.stickEl.style.top = `${s.oy}px`;
      }
      s.x = dx / STICK_R; s.y = dy / STICK_R;
      this.knobEl.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    } else if (this.camPtr && e.pointerId === this.camPtr.id) {
      this.camDX += (e.clientX - this.camPtr.x) * 0.0065;
      this.camDY += (e.clientY - this.camPtr.y) * 0.004;
      this.camPtr.x = e.clientX; this.camPtr.y = e.clientY;
    }
  }

  up(e) {
    if (e.pointerType === 'mouse') { if (e.button === 2) this.mouseCam = null; return; }
    const b = this.touchBtns.get(e.pointerId);
    if (b) {
      this.touchBtns.delete(e.pointerId);
      const name = b.dataset.btn;
      this.held[name] = Math.max(0, this.held[name] - 1);
      if (!this.held[name]) b.classList.remove('on');
    }
    if (e.pointerId === this.stick.id) this.releaseStick();
    if (this.camPtr && e.pointerId === this.camPtr.id) this.camPtr = null;
  }

  releaseStick() {
    const s = this.stick;
    s.id = null; s.x = s.y = 0;
    this.stickEl.classList.remove('live');
    this.stickEl.style.left = this.stickEl.style.top = '';
    this.knobEl.style.transform = 'translate(-50%,-50%)';
    this.onStickRest?.();
  }

  releaseAll() {
    this.releaseStick();
    this.camPtr = null; this.mouseCam = null;
    for (const b of this.touchBtns.values()) b.classList.remove('on');
    this.touchBtns.clear();
    this.held = zeros(0);
  }

  // Call once per frame. Returns this frame's actions and clears one-shot presses.
  poll(dt) {
    const k = this.keys;
    let mx = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let my = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    const kl = Math.hypot(mx, my);
    if (kl > 1) { mx /= kl; my /= kl; }
    let jumpHeld = k.has('Space') || this.held.jump > 0;
    let guard = k.has('KeyL') || this.held.guard > 0;
    this.camDX += ((k.has('KeyE') ? 1 : 0) - (k.has('KeyQ') ? 1 : 0)) * 2.2 * dt;

    // touch stick: small dead zone, full speed well before the edge
    const s = this.stick;
    if (s.id !== null) {
      const l = Math.hypot(s.x, s.y);
      if (l > 0.12) {
        const m = Math.min(1, (l - 0.12) / 0.6);
        mx = (s.x / l) * m; my = (-s.y / l) * m;
      }
    }

    // gamepad (standard layout): A jump, X hit, B dash, LB/LT guard, Y skill 1, RB skill 2, RT ultimate
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) {
      if (!p || !p.connected) continue;
      const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v);
      const lx = dz(p.axes[0] || 0), ly = dz(p.axes[1] || 0);
      const rx = dz(p.axes[2] || 0), ry = dz(p.axes[3] || 0);
      const btn = (i) => !!(p.buttons[i] && p.buttons[i].pressed);
      const edge = (i) => btn(i) && !this.padPrev[i];
      const any = lx || ly || rx || ry || p.buttons.some((b) => b.pressed);
      if (any) this.onDevice?.('pad');
      if (lx || ly) { mx = lx; my = -ly; }
      this.camDX += rx * 2.6 * dt; this.camDY += ry * 1.3 * dt;
      if (edge(0)) this.press('jump');
      if (edge(2)) this.press('attack');
      if (edge(1)) this.press('dash');
      if (edge(3)) this.press('s1');
      if (edge(5)) this.press('s2');
      if (edge(7)) this.press('ult');
      if (edge(11)) this.press('target');
      if (btn(0)) jumpHeld = true;
      if (btn(4) || btn(6)) guard = true;
      this.padPrev = p.buttons.map((b) => b.pressed);
      break;
    }

    const out = {
      mx, my, jumpHeld, guard,
      jump: this.pressed.jump, attack: this.pressed.attack, dash: this.pressed.dash,
      s1: this.pressed.s1, s2: this.pressed.s2, ult: this.pressed.ult, target: this.pressed.target,
      camDX: this.camDX, camDY: this.camDY,
    };
    for (const n of NAMES) this.pressed[n] = false;
    this.camDX = this.camDY = 0;
    if (!this.enabled) { out.mx = out.my = 0; out.jumpHeld = out.guard = false; out.camDX = out.camDY = 0; }
    return out;
  }
}
