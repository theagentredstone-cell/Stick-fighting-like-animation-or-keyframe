// Saved progress on this device: XP, bought skill nodes and equipped skills, per class.
// Versioned key; every read and write is wrapped because storage can be missing or full.
import { CLASS_IDS } from './classes.js';
import { levelOf, sanitize, MAX_LEVEL } from './tree.js';

const KEY = 'sf-progress-v1';

function blank() {
  const cls = {};
  for (const id of CLASS_IDS) cls[id] = { xp: 0, nodes: {}, eq: null, best: 0 };
  return { v: 1, cls };
}

export class Progress {
  constructor() {
    this.data = blank();
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.v === 1 && raw.cls && typeof raw.cls === 'object') {
        for (const id of CLASS_IDS) {
          const c = raw.cls[id];
          if (!c || typeof c !== 'object') continue;
          const e = this.data.cls[id];
          e.xp = Math.max(0, Math.floor(+c.xp || 0));
          e.best = Math.max(0, Math.floor(+c.best || 0));
          e.nodes = sanitize(id, c.nodes, this.level(id));
          e.eq = Array.isArray(c.eq) && c.eq.length === 2 ? c.eq.map(String) : null;
        }
      }
    } catch (e) { /* no storage: start fresh */ }
    this.listeners = [];
  }

  save() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ }
    for (const f of this.listeners) f();
  }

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
