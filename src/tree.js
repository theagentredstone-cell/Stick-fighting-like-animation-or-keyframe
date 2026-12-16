// Skill trees: 3 branches per class, 4 tiers per branch. Pure data plus the rules for
// buying, refunding and turning a set of bought nodes into a fighter "build".
//
// Node fields
//   id, name, desc        shown on the skills screen ({v} in desc = this node's total at the current rank)
//   tier                  1..4. A tier needs (tier - 1) points spent in LOWER tiers of the same branch.
//   max                   ranks (1 = a single purchase)
//   kind                  'stat' | 'mech' | 'upg' | 'active'
//   mods                  per-rank additions to the build's mods (see BASE_MODS)
//   ability               (active nodes) the ability id this unlocks for the Skill 1 / Skill 2 slots
//
// Level power: every level above 1 adds a little damage and health, and nodes add more,
// but the CAPS keep the total advantage around 20–25% so a low level can still win.

export const MAX_LEVEL = 20;

export const BASE_MODS = {
  dmg: 0, hp: 0, def: 0, spd: 0, cdr: 0, ult: 0, // core stats (capped)
  parry: 0, dodge: 0, airDash: 0, climbs: 0, // movement and defense
  poundR: 0, grabR: 0, throwDmg: 0, stepCd: 0, kunaiN: 0, judgR: 0, // ability upgrades
  regen: 0, heavyArmor: 0, counter: 0, ambush: 0, execute: 0, momentum: 0, chargeArmor: 0, // mechanics
};
export const CAPS = { dmg: 0.25, hp: 0.25, def: 0.2, spd: 0.15, cdr: 0.3, ult: 0.5, parry: 0.08, dodge: 0.08, stepCd: 0.4 };
const LEVEL_DMG = 0.006, LEVEL_HP = 0.006; // per level above 1

const pct = (v) => `${Math.round(v * 100)}%`;

export const TREES = {
  brawler: [
    { id: 'power', name: 'Power', nodes: [
      { id: 'b_heavy', name: 'Heavy Hands', tier: 1, max: 3, kind: 'stat', mods: { dmg: 0.04 }, desc: (r) => `+${pct(0.04 * r)} damage` },
      { id: 'b_quake', name: 'Shockwave', tier: 2, max: 1, kind: 'upg', mods: { poundR: 0.4 }, desc: () => 'Ground Pound blasts 40% wider' },
      { id: 'b_fuel', name: 'Rage Fuel', tier: 3, max: 3, kind: 'stat', mods: { ult: 0.12 }, desc: (r) => `Ultimate charges ${pct(0.12 * r)} faster` },
      { id: 'b_charge', name: 'Shoulder Charge', tier: 4, max: 1, kind: 'active', ability: 'charge', desc: () => 'New skill: barrel forward shoulder-first, shrugging off light hits, and launch whoever you hit' },
    ] },
    { id: 'iron', name: 'Iron', nodes: [
      { id: 'b_skin', name: 'Thick Skin', tier: 1, max: 3, kind: 'stat', mods: { hp: 0.05 }, desc: (r) => `+${pct(0.05 * r)} health` },
      { id: 'b_unstop', name: 'Unstoppable', tier: 2, max: 1, kind: 'mech', mods: { heavyArmor: 1 }, desc: () => 'Light hits can\'t interrupt your launching attacks' },
      { id: 'b_hard', name: 'Hardened', tier: 3, max: 3, kind: 'stat', mods: { def: 0.04 }, desc: (r) => `Take ${pct(0.04 * r)} less damage` },
      { id: 'b_wind', name: 'Second Wind', tier: 4, max: 1, kind: 'mech', mods: { regen: 2.5 }, desc: () => 'Slowly recover health while guarding' },
    ] },
    { id: 'grap', name: 'Grappler', nodes: [
      { id: 'b_arms', name: 'Long Arms', tier: 1, max: 3, kind: 'stat', mods: { grabR: 0.15 }, desc: (r) => `Grabs reach ${(0.15 * r).toFixed(2)} further` },
      { id: 'b_slam', name: 'Body Slam', tier: 2, max: 1, kind: 'upg', mods: { throwDmg: 0.35 }, desc: () => 'Throws do 35% more damage' },
      { id: 'b_grip', name: 'Iron Grip', tier: 3, max: 2, kind: 'stat', mods: { cdr: 0.06 }, desc: (r) => `Skills recharge ${pct(0.06 * r)} faster` },
      { id: 'b_suplex', name: 'Suplex', tier: 4, max: 1, kind: 'active', ability: 'suplex', desc: () => 'New skill: grab them (beats guard), lift and slam them down so they bounce' },
    ] },
  ],
  ninja: [
    { id: 'shadow', name: 'Shadow', nodes: [
      { id: 'n_quick', name: 'Quick Shadows', tier: 1, max: 3, kind: 'stat', mods: { stepCd: 0.1 }, desc: (r) => `Shadow Step recharges ${pct(0.1 * r)} faster` },
      { id: 'n_ghost', name: 'Ghost Dodge', tier: 2, max: 1, kind: 'mech', mods: { dodge: 0.06 }, desc: () => 'Dash dodges last longer' },
      { id: 'n_ambush', name: 'Ambush', tier: 3, max: 1, kind: 'mech', mods: { ambush: 1 }, desc: () => 'Your first hit after Shadow Step or Smoke Bomb does +40% damage' },
      { id: 'n_smoke', name: 'Smoke Bomb', tier: 4, max: 1, kind: 'active', ability: 'smoke', desc: () => 'New skill: vanish in smoke, dodge everything for a moment, and make Red lose track of you' },
    ] },
    { id: 'wind', name: 'Wind', nodes: [
      { id: 'n_feet', name: 'Swift Feet', tier: 1, max: 3, kind: 'stat', mods: { spd: 0.04 }, desc: (r) => `+${pct(0.04 * r)} run speed` },
      { id: 'n_dash3', name: 'Third Dash', tier: 2, max: 1, kind: 'mech', mods: { airDash: 1 }, desc: () => 'One more air dash per jump' },
      { id: 'n_walls', name: 'Wall Runner', tier: 3, max: 2, kind: 'stat', mods: { climbs: 1 }, desc: (r) => `+${r} wall run${r > 1 ? 's' : ''} per jump` },
      { id: 'n_hook', name: 'Grappling Hook', tier: 4, max: 1, kind: 'active', ability: 'grapple', desc: () => 'New skill: zip to a ledge or wall you face, or yank a nearby enemy to you' },
    ] },
    { id: 'strike', name: 'Strike', nodes: [
      { id: 'n_sharp', name: 'Sharp Strikes', tier: 1, max: 3, kind: 'stat', mods: { dmg: 0.04 }, desc: (r) => `+${pct(0.04 * r)} damage` },
      { id: 'n_fan', name: 'Kunai Fan', tier: 2, max: 1, kind: 'upg', mods: { kunaiN: 2 }, desc: () => 'Throw 5 kunai instead of 3' },
      { id: 'n_focus', name: 'Focus', tier: 3, max: 3, kind: 'stat', mods: { ult: 0.12 }, desc: (r) => `Ultimate charges ${pct(0.12 * r)} faster` },
      { id: 'n_exec', name: 'Execute', tier: 4, max: 1, kind: 'mech', mods: { execute: 1 }, desc: () => '+25% damage to enemies under 30% health' },
    ] },
  ],
  knight: [
    { id: 'bulwark', name: 'Bulwark', nodes: [
      { id: 'k_steady', name: 'Steady Guard', tier: 1, max: 3, kind: 'stat', mods: { parry: 0.025 }, desc: (r) => `Parry window +${Math.round(25 * r)} ms` },
      { id: 'k_riposte', name: 'Riposte', tier: 2, max: 1, kind: 'mech', mods: { counter: 1 }, desc: () => 'After a parry, strike back automatically' },
      { id: 'k_plate', name: 'Plate Armor', tier: 3, max: 3, kind: 'stat', mods: { def: 0.04 }, desc: (r) => `Take ${pct(0.04 * r)} less damage` },
      { id: 'k_cry', name: 'War Cry', tier: 4, max: 1, kind: 'active', ability: 'cry', desc: () => 'New skill: a battle shout. For 5 seconds, +25% damage and light hits can\'t interrupt you' },
    ] },
    { id: 'crusader', name: 'Crusader', nodes: [
      { id: 'k_blade', name: 'Heavy Blade', tier: 1, max: 3, kind: 'stat', mods: { dmg: 0.04 }, desc: (r) => `+${pct(0.04 * r)} damage` },
      { id: 'k_wrath', name: 'Holy Wrath', tier: 2, max: 1, kind: 'upg', mods: { judgR: 0.35 }, desc: () => 'Judgment\'s shockwave is 35% wider' },
      { id: 'k_zeal', name: 'Zeal', tier: 3, max: 3, kind: 'stat', mods: { ult: 0.12 }, desc: (r) => `Ultimate charges ${pct(0.12 * r)} faster` },
      { id: 'k_moment', name: 'Momentum', tier: 4, max: 1, kind: 'mech', mods: { momentum: 1 }, desc: () => 'Each hit in a combo does 4% more damage, up to +20%' },
    ] },
    { id: 'vanguard', name: 'Vanguard', nodes: [
      { id: 'k_march', name: 'Forced March', tier: 1, max: 3, kind: 'stat', mods: { spd: 0.04 }, desc: (r) => `+${pct(0.04 * r)} run speed` },
      { id: 'k_charger', name: 'Charger', tier: 2, max: 1, kind: 'mech', mods: { chargeArmor: 1 }, desc: () => 'Light hits can\'t interrupt your dash attack, Shield Bash or Lance Charge' },
      { id: 'k_endure', name: 'Endurance', tier: 3, max: 3, kind: 'stat', mods: { hp: 0.05 }, desc: (r) => `+${pct(0.05 * r)} health` },
      { id: 'k_lance', name: 'Lance Charge', tier: 4, max: 1, kind: 'active', ability: 'lance', desc: () => 'New skill: a long charge, sword first, that breaks guard and launches' },
    ] },
  ],
};

// node lookup: id -> { node, branch, cls }
const INDEX = {};
for (const [cls, branches] of Object.entries(TREES)) {
  for (const br of branches) for (const n of br.nodes) INDEX[n.id] = { node: n, branch: br, cls };
}
export const nodeById = (id) => INDEX[id];

// ---------- XP and levels ----------
// XP needed to go from level L to L + 1. Level 2 comes after about one won round against the AI.
export const xpNeed = (L) => 80 + 50 * (L - 1);
export function levelOf(xp) {
  let L = 1, x = Math.max(0, xp | 0);
  while (L < MAX_LEVEL && x >= xpNeed(L)) { x -= xpNeed(L); L++; }
  return { level: L, into: x, need: L < MAX_LEVEL ? xpNeed(L) : 0 };
}

// ---------- buying and refunding ----------
// nodes: { [nodeId]: rank }
export const spent = (nodes) => Object.values(nodes).reduce((a, r) => a + (r | 0), 0);
const lowerPoints = (cls, branchId, tier, nodes) => {
  const br = TREES[cls].find((b) => b.id === branchId);
  return br.nodes.filter((n) => n.tier < tier).reduce((a, n) => a + (nodes[n.id] | 0), 0);
};
export function nodeState(cls, id, nodes, level) {
  const e = INDEX[id];
  if (!e || e.cls !== cls) return { ok: false, why: 'Not part of this class' };
  const rank = nodes[id] | 0, n = e.node;
  const left = level - spent(nodes);
  const need = n.tier - 1, have = lowerPoints(cls, e.branch.id, n.tier, nodes);
  const unlocked = have >= need;
  let canBuy = unlocked && rank < n.max && left > 0;
  let why = '';
  if (rank >= n.max) why = 'Maxed';
  else if (!unlocked) why = `Needs ${need} point${need > 1 ? 's' : ''} in earlier ${e.branch.name} skills`;
  else if (left <= 0) why = 'No points left. Level up to earn more';
  // refunding must not strand a higher node of the same branch
  let canRefund = rank > 0;
  if (canRefund) {
    const after = { ...nodes, [id]: rank - 1 };
    for (const m of e.branch.nodes) {
      if ((after[m.id] | 0) > 0 && m.tier > n.tier && lowerPoints(cls, e.branch.id, m.tier, after) < m.tier - 1) { canRefund = false; break; }
    }
  }
  return { ok: true, rank, max: n.max, unlocked, canBuy, canRefund, why, left };
}
export function buy(cls, id, nodes, level) {
  const s = nodeState(cls, id, nodes, level);
  if (!s.canBuy) return nodes;
  return { ...nodes, [id]: s.rank + 1 };
}
export function refund(cls, id, nodes, level) {
  const s = nodeState(cls, id, nodes, level);
  if (!s.canRefund) return nodes;
  const out = { ...nodes, [id]: s.rank - 1 };
  if (!out[id]) delete out[id];
  return out;
}

// Keep only nodes that exist for this class, respect max ranks, tier rules and the point budget.
// Used for saved data and for builds received from another player.
export function sanitize(cls, nodes, level) {
  const out = {};
  if (!TREES[cls] || !nodes || typeof nodes !== 'object') return out;
  const want = [];
  for (const br of TREES[cls]) for (const n of br.nodes) {
    const r = Math.min(n.max, Math.max(0, Math.floor(+nodes[n.id] || 0)));
    for (let i = 0; i < r; i++) want.push(n);
  }
  want.sort((a, b) => a.tier - b.tier);
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i < want.length; i++) {
      const n = want[i];
      if (!n) continue;
      const s = nodeState(cls, n.id, out, level);
      if (s.canBuy) { out[n.id] = (out[n.id] | 0) + 1; want[i] = null; changed = true; }
    }
  }
  return out;
}

// active abilities this class can put in Skill 1 / Skill 2: the class defaults plus unlocked ones
export function activesFor(defaults, cls, nodes) {
  const list = [defaults[0], defaults[1]];
  for (const br of TREES[cls] || []) for (const n of br.nodes) if (n.kind === 'active' && (nodes[n.id] | 0) > 0) list.push(n.ability);
  return list;
}

// Turn level + nodes + equipped skills into what the fighter uses.
// fair: ignore levels and passives (online "fair fight"); equipped skills still work.
export function computeBuild(cls, loadout, { level = 1, nodes = {}, eq = null, fair = false } = {}) {
  const mods = { ...BASE_MODS };
  const lv = Math.min(MAX_LEVEL, Math.max(1, level | 0));
  const clean = sanitize(cls, nodes, lv);
  if (!fair) {
    mods.dmg += LEVEL_DMG * (lv - 1);
    mods.hp += LEVEL_HP * (lv - 1);
    for (const [id, r] of Object.entries(clean)) {
      const n = INDEX[id].node;
      if (n.mods) for (const [k, v] of Object.entries(n.mods)) mods[k] += v * r;
    }
    for (const [k, c] of Object.entries(CAPS)) mods[k] = Math.min(c, mods[k]);
  }
  const defaults = loadout.abilities.slice(0, 2);
  const avail = activesFor(defaults, cls, clean);
  let s1 = defaults[0], s2 = defaults[1];
  if (Array.isArray(eq) && eq.length === 2 && avail.includes(eq[0]) && avail.includes(eq[1]) && eq[0] !== eq[1]) [s1, s2] = eq;
  return { level: lv, nodes: clean, mods, abilities: [s1, s2, loadout.abilities[2]], avail, fair: !!fair };
}

// A sensible random build for an AI opponent at a given level.
export function randomBuild(cls, level) {
  let nodes = {};
  const all = TREES[cls].flatMap((b) => b.nodes);
  // lean into one or two branches so the build has a theme
  const favor = TREES[cls][(Math.random() * 3) | 0].id;
  for (let guard = 0; guard < 200 && spent(nodes) < level; guard++) {
    const opts = all.filter((n) => nodeState(cls, n.id, nodes, level).canBuy);
    if (!opts.length) break;
    const pref = opts.filter((n) => INDEX[n.id].branch.id === favor);
    const pool = pref.length && Math.random() < 0.65 ? pref : opts;
    nodes = buy(cls, pool[(Math.random() * pool.length) | 0].id, nodes, level);
  }
  return nodes;
}
