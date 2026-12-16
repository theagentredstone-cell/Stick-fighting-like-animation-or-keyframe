// The playable classes. Everything a class changes lives here, so swapping a move or an
// ability is a one-line edit.
//   speed / jump: multipliers on the base movement. airDashes / wallClimbs: per jump.
//   chip: share of damage taken through guard. parry: parry window in seconds.
//   moves: the basic attack set (ground combo starter, air chain, dash attack).
//   abilities: [Skill 1, Skill 2, Ultimate] ids from abilities.js.
//   gear: what the fighter holds and wears. idle: the stance pose.
//   stats: 0..1 bars shown on the class picker.
// A class can offer several weapons. Each weapon overrides any of the fields above
// (moves, abilities, gear, idle, stats, blurb). `weapon` is the default one.
// level: the level a weapon unlocks at (everything is level 1 for now; leveling comes later).
import { ABILITIES } from './abilities.js';

export const CLASSES = {
  brawler: {
    id: 'brawler', name: 'Brawler', blurb: 'Fists, kicks and throws. Tough and straightforward.',
    hp: 110, speed: 1, jump: 1, airDashes: 1, wallClimbs: 1, chip: 1, parry: 0.16,
    moves: { ground: 'jab', air: ['airKick', 'airKick', 'airSlam'], dash: 'dashKick' },
    abilities: ['pound', 'grab', 'rage'],
    gear: 'fists', idle: 'guard',
    stats: { Health: 0.75, Speed: 0.65, Power: 0.7, Range: 0.4 },
  },
  ninja: {
    id: 'ninja', name: 'Ninja', blurb: 'Fast and fragile, with kunai and teleports.',
    hp: 85, speed: 1.15, jump: 1.05, airDashes: 2, wallClimbs: 2, chip: 1, parry: 0.16,
    weapon: 'karate',
    weapons: {
      karate: {
        name: 'Karate', level: 1,
        blurb: 'Quick chops and kicks in long 5-hit chains, kunai and teleports. Fragile.',
        moves: { ground: 'kar1', air: ['kaAir', 'kaAir', 'kaAir', 'kaAxe'], dash: 'kaDash' },
        abilities: ['kunai', 'step', 'strikes'],
        gear: 'karate', idle: 'karate',
        stats: { Health: 0.45, Speed: 1, Power: 0.5, Range: 0.45 },
      },
      katana: {
        name: 'Katana', level: 1,
        blurb: 'Fast katana combos with extra reach, kunai and teleports. Fragile.',
        moves: { ground: 'nslash1', air: ['nAir1', 'nAir1', 'nAirSlam'], dash: 'nDash' },
        abilities: ['kunai', 'step', 'cuts'],
        gear: 'katana', idle: 'blade',
        stats: { Health: 0.45, Speed: 1, Power: 0.55, Range: 0.75 },
      },
    },
  },
  knight: {
    id: 'knight', name: 'Knight', blurb: 'Sword and shield. Slow, heavy hits and the best guard.',
    hp: 125, speed: 0.9, jump: 0.9, airDashes: 1, wallClimbs: 1, chip: 0, parry: 0.22,
    moves: { ground: 'kslash1', air: ['kAir1', 'kAir1', 'kAirSlam'], dash: 'kDash' },
    abilities: ['bash', 'whirl', 'judgment'],
    gear: 'sword', idle: 'knight',
    stats: { Health: 1, Speed: 0.45, Power: 1, Range: 0.85 },
  },
};
export const CLASS_IDS = Object.keys(CLASSES);
export const weaponIds = (id) => Object.keys((CLASSES[id] && CLASSES[id].weapons) || {});

// A class with one of its weapons applied. key identifies the exact combination ("ninja:karate").
export function loadout(id, weapon) {
  const c = CLASSES[id] || CLASSES.brawler;
  if (!c.weapons) return { ...c, weapon: null, weaponName: null, key: c.id };
  const w = c.weapons[weapon] ? weapon : c.weapon;
  const wd = c.weapons[w];
  return { ...c, ...wd, id: c.id, name: c.name, weapon: w, weaponName: wd.name, key: `${c.id}:${w}` };
}
export const classOf = (id, weapon) => loadout(id, weapon);
export const abilitiesOf = (cls) => cls.abilities.map((id) => ABILITIES[id]);
