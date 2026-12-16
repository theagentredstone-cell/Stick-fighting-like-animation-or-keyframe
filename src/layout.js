// Where the touch controls sit, and an editor to drag and resize them.
// Positions are button centers in px from the bottom-right corner (joystick: from the bottom-left),
// saved per device and per orientation, since phones get turned.
const BTNS = [
  { id: 'bAtk', size: 94, font: 18 }, { id: 'bJump', size: 70, font: 15 }, { id: 'bDash', size: 70, font: 15 },
  { id: 'bGuard', size: 64, font: 14 }, { id: 'bS1', size: 58, font: 12 }, { id: 'bS2', size: 58, font: 12 },
  { id: 'bUlt', size: 64, font: 12 }, { id: 'bTgt', size: 50, font: 11 },
];
const NAMES = { bAtk: 'Hit', bJump: 'Jump', bDash: 'Dash', bGuard: 'Guard', bS1: 'Skill 1', bS2: 'Skill 2', bUlt: 'Ultimate', bTgt: 'Target (waves)', stick: 'Joystick' };
// [radius, degrees] around the Hit button; degrees go counterclockwise from "right"
const ARC = {
  land: { bJump: [110, 180], bGuard: [110, 135], bDash: [110, 90], bS1: [195, 170], bS2: [195, 132], bUlt: [195, 95] },
  port: { bJump: [110, 180], bGuard: [110, 135], bDash: [110, 90], bS1: [190, 150], bS2: [190, 120], bUlt: [190, 92] },
};
const KEY = 'sf-layout';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const $ = (id) => document.getElementById(id);

export class Layout {
  constructor() {
    this.saved = {};
    try { this.saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { this.saved = {}; }
    this.editing = false; this.sel = null; this.drag = null;
    this.onDone = null;
    addEventListener('resize', () => this.apply());
    this.bindEditor();
    this.apply();
  }

  orient() { return innerWidth >= innerHeight ? 'land' : 'port'; }

  defaults() {
    const o = this.orient(), H = innerHeight;
    // short landscape screens pull the arc in and shrink the buttons a little
    const k = o === 'land' ? clamp((H - 70) / 290, 0.72, 1) : 1;
    const sk = o === 'land' ? clamp(H / 390, 0.82, 1) : 1;
    const hx = 69 * sk, hy = 73 * sk;
    const out = { bAtk: { x: hx, y: hy, s: 94 * sk } };
    for (const b of BTNS) {
      if (b.id === 'bAtk' || b.id === 'bTgt') continue;
      const [r, deg] = ARC[o][b.id];
      const a = (deg * Math.PI) / 180;
      out[b.id] = { x: hx - r * k * Math.cos(a), y: hy + r * k * Math.sin(a), s: b.size * sk };
    }
    out.stick = { x: 86, y: 92, s: 116 };
    // wave mode's lock-on switch: top right, left of the settings gear
    out.bTgt = { x: 104, y: H - 32, s: 50 };
    return out;
  }

  current() { return { ...this.defaults(), ...(this.saved[this.orient()] || {}) }; }

  apply() {
    const L = (this.L = this.current());
    for (const b of BTNS) {
      const el = $(b.id), p = L[b.id];
      if (!el || !p) continue;
      el.style.width = el.style.height = `${p.s}px`;
      el.style.right = `calc(${(p.x - p.s / 2).toFixed(1)}px + env(safe-area-inset-right))`;
      el.style.bottom = `calc(${(p.y - p.s / 2).toFixed(1)}px + env(safe-area-inset-bottom))`;
      el.style.fontSize = `${Math.round(b.font * Math.min(1.3, p.s / b.size))}px`;
    }
    this.restStick();
  }

  // put the floating joystick back at its resting spot
  restStick() {
    const st = this.L.stick, el = $('stick'), knob = $('knob');
    if (!el || el.classList.contains('live')) return;
    el.style.left = `calc(${st.x.toFixed(1)}px + env(safe-area-inset-left))`;
    el.style.top = `calc(100% - ${st.y.toFixed(1)}px - env(safe-area-inset-bottom))`;
    el.style.width = el.style.height = `${st.s}px`;
    knob.style.width = knob.style.height = `${Math.round(st.s * 0.47)}px`;
  }

  // does a touch here start the joystick?
  inStickZone(x, y) {
    const st = this.L.stick, cx = st.x, cy = innerHeight - st.y;
    if (Math.hypot(x - cx, y - cy) < st.s * 1.3) return true;
    return cx < innerWidth / 2 && x < innerWidth * 0.45;
  }

  save() { try { localStorage.setItem(KEY, JSON.stringify(this.saved)); } catch (e) { /* ignore */ } }

  set(id, p) {
    const o = this.orient();
    this.saved[o] = this.saved[o] || {};
    this.saved[o][id] = p;
    this.apply();
  }

  // ---------- editor ----------
  enter() {
    this.editing = true;
    document.body.classList.add('editing');
    $('editBar').hidden = false;
    this.select('bAtk');
  }

  exit() {
    this.editing = false; this.drag = null;
    document.body.classList.remove('editing');
    $('editBar').hidden = true;
    for (const el of document.querySelectorAll('.lsel')) el.classList.remove('lsel');
    this.save();
    this.onDone?.();
  }

  baseSize(id) { return id === 'stick' ? 116 : BTNS.find((b) => b.id === id).size; }

  select(id) {
    this.sel = id;
    for (const el of document.querySelectorAll('.lsel')) el.classList.remove('lsel');
    $(id).classList.add('lsel');
    $('editName').textContent = NAMES[id];
    const def = this.defaults()[id];
    $('editSize').value = String(Math.round((this.L[id].s / def.s) * 100));
  }

  bindEditor() {
    const opts = { capture: true, passive: false };
    document.addEventListener('pointerdown', (e) => {
      if (!this.editing || e.target.closest('#editBar')) return;
      e.preventDefault(); e.stopPropagation();
      const t = e.target.closest('[data-btn], #stick');
      if (!t) return;
      this.select(t.id);
      const p = this.L[t.id];
      this.drag = { id: t.id, pid: e.pointerId, sx: e.clientX, sy: e.clientY, x0: p.x, y0: p.y };
    }, opts);
    document.addEventListener('pointermove', (e) => {
      if (!this.editing) return;
      if (!e.target.closest('#editBar')) e.stopPropagation();
      const d = this.drag;
      if (!d || e.pointerId !== d.pid) return;
      e.preventDefault();
      const p = this.L[d.id], half = p.s / 2;
      const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
      const x = d.id === 'stick' ? d.x0 + dx : d.x0 - dx;
      this.set(d.id, {
        x: clamp(x, half, innerWidth - half),
        y: clamp(d.y0 - dy, half, innerHeight - half),
        s: p.s,
      });
    }, opts);
    const up = (e) => {
      if (!this.editing) return;
      if (!e.target.closest('#editBar')) e.stopPropagation();
      if (this.drag && e.pointerId === this.drag.pid) this.drag = null;
    };
    document.addEventListener('pointerup', up, opts);
    document.addEventListener('pointercancel', up, opts);

    $('editSize').addEventListener('input', (e) => {
      if (!this.sel) return;
      const def = this.defaults()[this.sel], p = this.L[this.sel];
      this.set(this.sel, { x: p.x, y: p.y, s: def.s * (+e.target.value / 100) });
    });
    $('editReset').addEventListener('click', () => {
      delete this.saved[this.orient()];
      this.apply();
      if (this.sel) this.select(this.sel);
    });
    $('editDone').addEventListener('click', () => this.exit());
  }
}
