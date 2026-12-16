// Saved progress on this device: XP, bought skill nodes and equipped skills, per class.
// Versioned key; every read and write is wrapped because storage can be missing or full.
// v2 (prototype 7): the skill trees were redesigned. Old saves keep their XP, levels and best
// scores, but every point is refunded, with a one-time notice.
import { CLASS_IDS } from './classes.js';
import { levelOf, sanitize, MAX_LEVEL } from './tree.js';

const KEY = 'sf-progress-v2', OLD = 'sf-progress-v1';

function blank() {
  const cls = {};
  for (const id of CLASS_IDS) cls[id] = { xp: 0, nodes: {}, eq: null, best: 0 };
  return { v: 2, cls, notice: 0 };
}

export class Progress {
  constructor() {
    this.data = blank();
    this.listeners = [];
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.v === 2 && raw.cls && typeof raw.cls === 'object') this.load(raw, true);
      else {
        const old = JSON.parse(localStorage.getItem(OLD) || 'null');
        if (old && old.v === 1 && old.cls && typeof old.cls === 'object') {
          this.load(old, false);
          // tell the player once, if they had spent anything
          const had = CLASS_IDS.some((id) => old.cls[id] && old.cls[id].nodes && Object.keys(old.cls[id].nodes).length);
          this.data.notice = had ? 1 : 0;
          this.save();
        }
      }
    } catch (e) { /* no storage: start fresh */ }
  }

  load(raw, keepNodes) {
    for (const id of CLASS_IDS) {
      const c = raw.cls[id];
      if (!c || typeof c !== 'object') continue;
      const e = this.data.cls[id];
      e.xp = Math.max(0, Math.floor(+c.xp || 0));
      e.best = Math.max(0, Math.floor(+c.best || 0));
      e.nodes = keepNodes ? sanitize(id, c.nodes, this.level(id)) : {};
      e.eq = Array.isArray(c.eq) && c.eq.length === 2 ? c.eq.map(String) : null;
    }
    if (keepNodes) this.data.notice = raw.notice ? 1 : 0;
  }

  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ }
    for (const f of this.listeners) f();
  }

  // the one-time "trees were redesigned" notice
  get notice() { return !!this.data.notice; }
  seenNotice() { this.data.notice = 0; this.save(); }

  entry(id) { return this.data.cls[id] || this.data.cls[CLASS_IDS[0]]; }
  level(id) { return levelOf(this.entry(id).xp).level; }
  info(id) { return levelOf(this.entry(id).xp); }

  // add XP to a class; returns how many levels were gained
  addXP(id, amount) {
    const e = this.entry(id);
    const before = this.level(id);
    e.xp = Math.max(0, e.xp + Math.max(0, Math.round(amount)));
    const after = this.level(id);
    this.save();
    return { before, after, gained: Math.max(0, after - before), max: after >= MAX_LEVEL };
  }

  setNodes(id, nodes) { this.entry(id).nodes = sanitize(id, nodes, this.level(id)); this.save(); }
  setEquip(id, eq) { this.entry(id).eq = eq; this.save(); }
  setBest(id, score) {
    const e = this.entry(id);
    if (score > e.best) { e.best = score; this.save(); return true; }
    return false;
  }
}
