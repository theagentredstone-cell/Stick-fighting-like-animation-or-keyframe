// Skill trees, prototype 7: every node changes HOW something works, and shows on your fighter.
// Each class: 3 branches x 5 tiers. Tier 3 is a choice between two nodes (own one; swap any time).
// Tier 5 is the capstone. Every node costs 1 point; a node needs one owned node on every lower
// tier of its branch. Respec is free.
//
// Node fields
//   id, name        shown everywhere
//   tier            1..5      choice: true on the two tier-3 options
//   what            one line: what changes (the unlock moment, the node card)
//   desc            the full story, shown on the skills screen
//   uses            (optional) an equippable skill the node upgrades; the UI offers to equip it
//   mods            (optional) small side stats that come with the node (still capped)
// The behavior lives in perks.js (keyed by node id); the look on the fighter in looks.js.

export const MAX_LEVEL = 20;

export const BASE_MODS = {
  dmg: 0, hp: 0, def: 0, spd: 0, cdr: 0, ult: 0, // core stats (capped)
  parry: 0, dodge: 0, airDash: 0, climbs: 0, // movement and defense
  poundR: 0, grabR: 0, throwDmg: 0, stepCd: 0, kunaiN: 0, judgR: 0, // skill tweaks
  regen: 0, heavyArmor: 0, counter: 0, ambush: 0, execute: 0, momentum: 0, chargeArmor: 0, // older mechanics, kept for saves and enemies
};
export const CAPS = { dmg: 0.25, hp: 0.25, def: 0.2, spd: 0.15, cdr: 0.3, ult: 0.5, parry: 0.08, dodge: 0.08, stepCd: 0.4 };
const LEVEL_DMG = 0.006, LEVEL_HP = 0.006; // per level above 1

// Classes whose new tree is finished. The others show their tree but can't buy yet.
export const READY = new Set(['brawler', 'ninja', 'knight']);

// Skills every class can put in Skill 1 / Skill 2 from the start: its two defaults plus two more.
export const EXTRA_ACTIVES = { brawler: ['charge', 'suplex'], ninja: ['smoke', 'grapple'], knight: ['cry', 'lance'] };

export const TREES = {
  brawler: [
    { id: 'inferno', name: 'Inferno', icon: 'flame', blurb: 'Set everything on fire.', nodes: [
      { id: 'b_burn', name: 'Burning Fists', tier: 1, what: 'Every hit you land sets them on fire.',
        desc: 'Your punches, kicks, throws and skills all burn: 3 damage a second for 2 seconds after each hit. Your fists are on fire.' },
      { id: 'b_ring', name: 'Fire Ring', tier: 2, what: 'Ground Pound sends a ring of fire rolling outward.',
        desc: 'When Ground Pound lands, a ring of fire rolls out about 7 meters and launches everyone it passes.' },
      { id: 'b_pillar', name: 'Flame Uppercut', tier: 3, choice: true, what: 'Your combo finisher erupts into a pillar of fire.',
        desc: 'The launcher at the end of your ground combo bursts into a fire pillar that launches everyone around the target.' },
      { id: 'b_heat', name: 'Heat Wave', tier: 3, choice: true, what: 'Every 3rd punch throws a flaming fist.',
        desc: 'Every third ground attack you throw also fires a flaming fist that flies forward and burns whoever it hits.' },
      { id: 'b_volcano', name: 'Volcano', tier: 4, what: 'Rage Rush ends in a volcanic eruption.',
        desc: 'Rage Rush finishes with five fire pillars erupting in a ring around you. Your Ultimate also charges 20% faster.', mods: { ult: 0.2 } },
      { id: 'b_phoenix', name: 'Phoenix', tier: 5, what: 'Once a round, rise from a K.O. in an explosion of fire.',
        desc: 'The first time you would be knocked out each round (or each wave run), you explode instead, launching everyone nearby, and come back with 30% health. Fire wings show it is ready.' },
    ] },
    { id: 'titan', name: 'Titan', icon: 'mountain', blurb: 'Big, heavy and impossible to stop.', nodes: [
      { id: 'b_iron', name: 'Iron Skin', tier: 1, what: 'Light hits can\'t make you flinch.',
        desc: 'Jabs, kunai and other light hits no longer interrupt you (you still take 85% of the damage). Your arms are plated in iron.' },
      { id: 'b_quake', name: 'Quake Step', tier: 2, what: 'Landing from a jump staggers everyone near you.',
        desc: 'Land from a jump or a fall and the ground shakes: enemies within 3 meters are staggered for a moment.' },
      { id: 'b_unstop', name: 'Unstoppable', tier: 3, choice: true, uses: 'charge', what: 'Your dash attack and Shoulder Charge plow through enemies.',
        desc: 'Your dash attack and Shoulder Charge keep going through everyone they hit and carry them along, straight into walls.' },
      { id: 'b_counter', name: 'Counterpunch', tier: 3, choice: true, what: 'Blocking a hit punches back automatically.',
        desc: 'Every time you block a hit, you instantly counter with a punch that knocks them back.' },
      { id: 'b_giant', name: 'Giant', tier: 4, what: 'You grow 20% bigger, with more reach and heavier hits.',
        desc: 'You are 20% bigger: longer reach, 12% more damage and harder knockback. (A bigger target, too.)', mods: { dmg: 0.12 } },
      { id: 'b_earth', name: 'Earthshaker', tier: 5, what: 'Ground Pound splits the floor in an erupting line.',
        desc: 'Ground Pound also cracks the floor in a line ahead of you that erupts spike by spike, launching everything on it. Your gauntlets turn to stone.' },
    ] },
    { id: 'wrestler', name: 'Wrestler', icon: 'hand', blurb: 'Grab them, throw them, never let go.', nodes: [
      { id: 'b_stretch', name: 'Stretch Grab', tier: 1, uses: 'grab', what: 'Your arms stretch to grab from 3 meters away.',
        desc: 'Grab and Suplex reach out with stretchy stick arms, grabbing from about 3 meters away and yanking them in.', mods: { grabR: 1.8 } },
      { id: 'b_boom', name: 'Explosive Throw', tier: 2, what: 'Thrown enemies explode when they land.',
        desc: 'Anyone you throw, suplex or piledrive explodes when they hit a wall or the floor, hurting everyone around them.' },
      { id: 'b_chain', name: 'Chain Grab', tier: 3, choice: true, what: 'After a throw or suplex, you grab them again.',
        desc: 'When a Grab or Suplex finishes, you snatch them again for a second throw if they are still in reach.' },
      { id: 'b_bowl', name: 'Bowling', tier: 3, choice: true, what: 'Throws fling them 60% farther, knocking over what they hit.',
        desc: 'Throws send enemies much farther. They knock over anyone they crash into, and throws that slam them into walls hurt three times as much.' },
      { id: 'b_pile', name: 'Piledriver', tier: 4, what: 'Your air slam grabs them and piledrives them into the floor.',
        desc: 'When the slam at the end of your air combo connects, you grab them and drive them into the floor with a shockwave.' },
      { id: 'b_swing', name: 'Giant Swing', tier: 5, uses: 'grab', what: 'Grab spins your victim around, smashing everyone nearby.',
        desc: 'Grab becomes a giant swing: you spin them around three times, hitting everyone nearby with their body, then hurl them away. You get a champion\'s cape.' },
    ] },
  ],
  ninja: [
    { id: 'shadow', name: 'Shadow', icon: 'moon', blurb: 'Clones, smoke and hits from nowhere.', nodes: [
      { id: 'n_clone', name: 'Shadow Clone', tier: 1, uses: 'step', what: 'Shadow Step leaves a clone that copies your next 3 attacks.',
        desc: 'Shadow Step leaves a shadow clone behind. It slides in next to your target and copies your next 3 attacks at half power.' },
      { id: 'n_blind', name: 'Blinding Smoke', tier: 2, what: 'Every dash leaves smoke that blinds enemies.',
        desc: 'Your dashes leave a cloud of smoke. Enemies caught in it lose track of you for 2 seconds.' },
      { id: 'n_assassin', name: 'Assassin', tier: 3, choice: true, what: 'Hits from behind do 60% more damage.',
        desc: 'Any hit that lands on an enemy\'s back does 60% more damage with a red flash. Shadow Step puts you right there.' },
      { id: 'n_vanish', name: 'Vanish', tier: 3, choice: true, what: 'Shadow Step turns you invisible for 2 seconds.',
        desc: 'After Shadow Step or Smoke Bomb you are invisible for 2 seconds, and your first hit out of it does 40% more damage.' },
      { id: 'n_dance', name: 'Shadow Dance', tier: 4, what: 'Your Ultimate summons two clones that fight beside you.',
        desc: 'When you use your Ultimate, two shadow clones appear around your target and strike with you, finishing with a launch.' },
      { id: 'n_army', name: 'Shadow Army', tier: 5, what: 'Two shadow clones follow you and copy every attack.',
        desc: 'Two shadow clones follow you everywhere and copy every attack you make at reduced power, on whatever is nearest to them.' },
    ] },
    { id: 'storm', name: 'Storm', icon: 'bolt', blurb: 'Wind and lightning in the air.', nodes: [
      { id: 'n_wind', name: 'Wind Dash', tier: 1, what: 'Your dash leaves a slicing wind trail.',
        desc: 'Every dash leaves a trail of ink-wind for half a second that cuts anyone who touches it. Your scarf grows long.' },
      { id: 'n_sky', name: 'Sky Step', tier: 2, what: 'Triple jump, and air hits refresh your jumps and dashes.',
        desc: 'You get a third jump, and every hit you land in the air gives your jumps and air dashes back.' },
      { id: 'n_lightning', name: 'Lightning Step', tier: 3, choice: true, what: 'Dash straight through enemies to strike them with lightning.',
        desc: 'Your dash passes through enemies, and each one you pass is struck by lightning and stunned for a moment.' },
      { id: 'n_cyclone', name: 'Cyclone Kick', tier: 3, choice: true, what: 'Air attacks whip up a tornado that hits twice.',
        desc: 'Every air attack that lands strikes a second time a moment later and drags nearby enemies into the wind.' },
      { id: 'n_hook', name: 'Grapple Slam', tier: 4, uses: 'grapple', what: 'Grappling Hook yanks enemies in and kicks them sky-high.',
        desc: 'Grappling Hook pulls an enemy all the way to you and you finish with a launching kick. Zipping onto a ledge sends out a shockwave.' },
      { id: 'n_storm', name: 'Storm God', tier: 5, what: 'While in the air, every hit calls down lightning.',
        desc: 'Every hit you land while airborne calls a lightning bolt down on your target. Sparks crackle around you.' },
    ] },
    { id: 'strike', name: 'Strike', icon: 'kunai', blurb: 'Kunai, combos and the killing mark.', nodes: [
      { id: 'n_bomb', name: 'Exploding Kunai', tier: 1, uses: 'kunai', what: 'Kunai stick in and explode a second later.',
        desc: 'Kunai that hit stick into the enemy and explode a second later, hurting everyone close by.' },
      { id: 'n_endless', name: 'Endless Chain', tier: 2, what: 'After your launcher, keep pressing Hit to chase and keep juggling.',
        desc: 'After your launcher lands, pressing Hit chases them automatically, and air attacks that connect don\'t use up your air chain.' },
      { id: 'n_pressure', name: 'Pressure Points', tier: 3, choice: true, what: 'Every 5th hit in a combo stuns them.',
        desc: 'Every fifth hit of a combo strikes a pressure point: extra damage and a stun with stars over their head.' },
      { id: 'n_ricochet', name: 'Ricochet Kunai', tier: 3, choice: true, uses: 'kunai', what: 'Kunai bounce off one target into the next.',
        desc: 'Every kunai that hits bounces up to two more times, to another enemy or back into the same one from a new angle.' },
      { id: 'n_rain', name: 'Blade Rain', tier: 4, uses: 'kunai', what: 'Kunai also rain down from the sky on your target.',
        desc: 'When you throw kunai, eight more rain down from the sky around your target.' },
      { id: 'n_mark', name: 'Death Mark', tier: 5, what: 'Marked enemies take 30% more damage, and the mark jumps on a K.O.',
        desc: 'Your hits mark enemies for 8 seconds: marked enemies take 30% more damage, and when one is knocked out the mark jumps to the next.' },
    ] },
  ],
  knight: [
    { id: 'bulwark', name: 'Bulwark', icon: 'shield', blurb: 'The shield is a weapon.', nodes: [
      { id: 'k_mirror', name: 'Mirror Shield', tier: 1, what: 'A perfect parry fires a sword beam back at them.',
        desc: 'Every parry fires a beam of light straight back at the attacker. Your shield turns to polished silver.' },
      { id: 'k_boomer', name: 'Shield Boomerang', tier: 2, uses: 'bash', what: 'Shield Bash throws your shield like a boomerang.',
        desc: 'Shield Bash throws your shield instead: it flies out and back, breaking guards on the way out and again on the way back.' },
      { id: 'k_fortress', name: 'Fortress', tier: 3, choice: true, what: 'Holding guard raises a dome that blocks from every side.',
        desc: 'While you guard, a dome of light surrounds you: you block hits and projectiles from every direction.' },
      { id: 'k_retrib', name: 'Retribution', tier: 3, choice: true, what: 'Damage you block powers up your next hit.',
        desc: 'Everything you block is stored in your sword (it glows red). Your next hit releases all of it as bonus damage.' },
      { id: 'k_unbreak', name: 'Unbreakable', tier: 4, what: 'Nothing can break your guard, and parries come easier.',
        desc: 'Guard breaks and grabs bounce off your guard, and your parry window is 60 ms longer.', mods: { parry: 0.06 } },
      { id: 'k_aegis', name: 'Aegis', tier: 5, what: 'Parries blast out a launching shockwave and refresh your skills.',
        desc: 'Every parry releases a shockwave that launches everyone around you and instantly refreshes Skill 1 and Skill 2. Winged helm included.' },
    ] },
    { id: 'crusader', name: 'Crusader', icon: 'sun', blurb: 'Holy light and burning judgment.', nodes: [
      { id: 'k_radiant', name: 'Radiant Blade', tier: 1, what: 'Every 4th hit sends a slash of light flying.',
        desc: 'Every fourth hit you land sends a wave of light flying forward that cuts through everything. Your sword glows.' },
      { id: 'k_ring', name: 'Burning Light', tier: 2, what: 'Judgment and your air slam leave burning rings of light.',
        desc: 'Judgment and the slam at the end of your air combo leave a ring of holy fire on the ground that burns enemies standing in it.' },
      { id: 'k_smite', name: 'Smite', tier: 3, choice: true, what: 'Your combo finisher calls down a pillar of light.',
        desc: 'The launcher at the end of your ground combo calls a pillar of light down on the target, launching everyone around it higher.' },
      { id: 'k_holy', name: 'Holy Whirlwind', tier: 3, choice: true, uses: 'whirl', what: 'Whirlwind drags enemies in and hits everyone around.',
        desc: 'Whirlwind becomes a tornado of light: it pulls enemies within 5 meters in and hits everyone around you.' },
      { id: 'k_rally', name: 'Rallying Cry', tier: 4, uses: 'cry', what: 'War Cry heals and blasts enemies away; your Ultimate shouts one free.',
        desc: 'War Cry also heals you 15% and blasts nearby enemies away. Using your Ultimate triggers a free War Cry.' },
      { id: 'k_avatar', name: 'Avatar', tier: 5, what: 'Your Ultimate turns you into a giant knight of light for 8 seconds.',
        desc: 'After your Ultimate you become a giant glowing knight for 8 seconds: 45% bigger, 30% more damage, light hits can\'t stop you, and every other swing sends a wave of light.' },
    ] },
    { id: 'vanguard', name: 'Vanguard', icon: 'lance', blurb: 'Charge in and never stop.', nodes: [
      { id: 'k_pierce', name: 'Piercing Charge', tier: 1, what: 'Your dash attack and Lance Charge go through everyone.',
        desc: 'Your dash attack and Lance Charge travel 40% farther and pierce through every enemy in their path.' },
      { id: 'k_moment', name: 'Momentum', tier: 2, what: 'Sprint for 1 second to make your next attack a guaranteed launch.',
        desc: 'Run at full speed for a second and you glow gold: your next attack launches whatever it hits, with 20% more damage.' },
      { id: 'k_cavalry', name: 'Cavalry', tier: 3, choice: true, uses: 'lance', what: 'Steer your dash attack and Lance Charge; Lance Charge works twice.',
        desc: 'You can steer your dash attack and Lance Charge with the stick, and Lance Charge can be used twice before it needs to recharge.' },
      { id: 'k_wall', name: 'Shield Wall', tier: 3, choice: true, uses: 'bash', what: 'Shield Bash drags enemies with you into walls.',
        desc: 'Shield Bash travels farther and pins whoever it hits to your shield, driving them along until they slam into a wall.' },
      { id: 'k_breaker', name: 'Ground Breaker', tier: 4, what: 'Your dash attack cracks the ground in an erupting line.',
        desc: 'Your dash attack splits the ground ahead of you; it erupts spike by spike and launches everyone on the line.' },
      { id: 'k_champion', name: 'Champion', tier: 5, what: 'K.O.s and launches reset your skill cooldowns.',
        desc: 'Every enemy you knock out in waves, or every launch you land in a duel (once every 3 seconds), instantly refreshes Skill 1 and Skill 2. You wear a crown.' },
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

// ---------- buying, refunding, choosing ----------
// nodes: { [nodeId]: 1 }
export const spent = (nodes) => Object.values(nodes || {}).reduce((a, r) => a + (r ? 1 : 0), 0);
const branchOf = (cls, branchId) => TREES[cls].find((b) => b.id === branchId);
const ownedAt = (br, tier, nodes) => br.nodes.filter((n) => n.tier === tier && nodes[n.id]);
const lowerOk = (br, tier, nodes) => {
  for (let t = 1; t < tier; t++) if (!ownedAt(br, t, nodes).length) return false;
  return true;
};
// the other option on a choice tier, if this node is one
export function rival(id) {
  const e = INDEX[id];
  if (!e || !e.node.choice) return null;
  return e.branch.nodes.find((n) => n.choice && n.tier === e.node.tier && n.id !== id) || null;
}

// What can be done with node `id` right now.
export function nodeState(cls, id, nodes, level) {
  const e = INDEX[id];
  if (!e || e.cls !== cls) return { ok: false, why: 'Not part of this class' };
  const n = e.node, owned = !!nodes[id];
  const left = level - spent(nodes);
  const other = rival(id), otherOwned = !!(other && nodes[other.id]);
  const unlocked = lowerOk(e.branch, n.tier, nodes);
  const ready = READY.has(cls);
  // swapping a choice costs nothing (same number of points)
  const canSwap = !owned && otherOwned && ready;
  const canBuy = !owned && unlocked && ready && (canSwap || left > 0);
  let why = '';
  if (owned) why = 'You have it';
  else if (!ready) why = 'This tree arrives in the next update';
  else if (!unlocked) why = `Unlock the ${e.branch.name} skill${n.tier > 2 ? 's' : ''} above it first`;
  else if (!canSwap && left <= 0) why = 'No points left. Level up to earn more';
  // refunding must not strand a higher node of the same branch
  let canRefund = owned;
  if (owned) {
    const after = { ...nodes };
    delete after[id];
    for (const m of e.branch.nodes) if (after[m.id] && m.tier > n.tier && !lowerOk(e.branch, m.tier, after)) { canRefund = false; break; }
  }
  return { ok: true, owned, unlocked, canBuy, canSwap, canRefund, why, left, rival: other };
}
export function buy(cls, id, nodes, level) {
  const s = nodeState(cls, id, nodes, level);
  if (!s.canBuy) return nodes;
  const out = { ...nodes, [id]: 1 };
  if (s.canSwap && s.rival) delete out[s.rival.id];
  return out;
}
export function refund(cls, id, nodes, level) {
  const s = nodeState(cls, id, nodes, level);
  if (!s.canRefund) return nodes;
  const out = { ...nodes };
  delete out[id];
  return out;
}

// Keep only nodes that exist for this class, follow the tier rules, one choice per tier, and the
// point budget. Used for saved data and for builds received from another player.
export function sanitize(cls, nodes, level) {
  const out = {};
  if (!TREES[cls] || !nodes || typeof nodes !== 'object') return out;
  const want = [];
  for (const br of TREES[cls]) for (const n of br.nodes) if (nodes[n.id]) want.push(n);
  want.sort((a, b) => a.tier - b.tier);
  for (const n of want) {
    const s = nodeState(cls, n.id, out, level);
    if (s.canBuy && !s.canSwap) out[n.id] = 1;
  }
  return out;
}

// Skills this class can put in Skill 1 / Skill 2: its defaults plus its two extra skills.
export function activesFor(defaults, cls) {
  const list = [defaults[0], defaults[1]];
  for (const a of EXTRA_ACTIVES[cls] || []) if (!list.includes(a)) list.push(a);
  return list;
}

// Turn level + nodes + equipped skills into what the fighter uses.
// fair: ignore levels and the tree (online "fair fight"); equipped skills still work.
// extra: a node to try out in the training room, owned or not.
export function computeBuild(cls, loadout, { level = 1, nodes = {}, eq = null, fair = false, extra = null } = {}) {
  const mods = { ...BASE_MODS };
  const lv = Math.min(MAX_LEVEL, Math.max(1, level | 0));
  const clean = sanitize(cls, nodes, lv);
  const perks = new Set();
  if (!fair) {
    mods.dmg += LEVEL_DMG * (lv - 1);
    mods.hp += LEVEL_HP * (lv - 1);
    for (const id of Object.keys(clean)) perks.add(id);
    if (extra && INDEX[extra] && INDEX[extra].cls === cls && READY.has(cls)) {
      perks.add(extra);
      const r = rival(extra);
      if (r) perks.delete(r.id);
    }
    for (const id of perks) {
      const n = INDEX[id].node;
      if (n.mods) for (const [k, v] of Object.entries(n.mods)) mods[k] += v;
    }
    for (const [k, c] of Object.entries(CAPS)) mods[k] = Math.min(c, mods[k]);
  }
  const defaults = loadout.abilities.slice(0, 2);
  const avail = activesFor(defaults, cls);
  let s1 = defaults[0], s2 = defaults[1];
  if (Array.isArray(eq) && eq.length === 2 && avail.includes(eq[0]) && avail.includes(eq[1]) && eq[0] !== eq[1]) [s1, s2] = eq;
  return { level: lv, nodes: clean, perks, mods, abilities: [s1, s2, loadout.abilities[2]], avail, fair: !!fair };
}

// A coherent random build for an AI opponent at a given level: fill one branch top to bottom
// (picking a side at the choice), then the next.
export function randomBuild(cls, level) {
  let nodes = {};
  if (!READY.has(cls)) return nodes;
  const order = TREES[cls].map((b) => b.id).sort(() => Math.random() - 0.5);
  for (const bid of order) {
    const br = branchOf(cls, bid);
    for (let t = 1; t <= 5; t++) {
      if (spent(nodes) >= level) return nodes;
      const opts = br.nodes.filter((n) => n.tier === t);
      const n = opts[(Math.random() * opts.length) | 0];
      const s = nodeState(cls, n.id, nodes, level);
      if (!s.canBuy) break;
      nodes = buy(cls, n.id, nodes, level);
    }
  }
  return nodes;
}

// all node ids of a class, top to bottom per branch
export const nodesOf = (cls) => (TREES[cls] || []).flatMap((b) => b.nodes.map((n) => n.id));
