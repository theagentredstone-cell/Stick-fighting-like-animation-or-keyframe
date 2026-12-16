// Every attack in the game: basic combos per class, plus the hit data abilities use.
// t: [startup, active, recovery] seconds. kb: [push away, push up]. reach/h/r: hit sphere in front.
// Flags: launch (sends flying), slam (spikes down, ground bounce), air (air move), guardBreak,
// unblockable, light (projectile flinch), spin (spinning kick animation). hs: hitstop override (s).
import { P, pose } from './pose.js';

const STANCE = { lLx: -0.4, lLz: 0.12, kL: 0.45, lRx: 0.35, lRz: 0.14, kR: 0.4 };
const AIRLEGS = { lLx: -1.2, kL: 1.6, lRx: -0.4, kR: 1.2 };
const SHIELD = { aLx: -1.2, aLz: -0.1, eL: -1.6 };

export const MOVES = {
  jab: { t: [0.05, 0.07, 0.17], dmg: 4, reach: 1.05, h: 1.4, r: 0.6, kb: [2.5, 0], stun: 0.32, lunge: 7, next: 'cross', shake: 0.2,
    wind: pose({ bodyY: 0.9, pitch: 0.08, twist: -0.25, aLx: -0.9, aLz: 0.3, eL: -2.3, aRx: -0.6, aRz: 0.35, eR: -2.2,
      lLx: -0.35, lLz: 0.1, kL: 0.35, lRx: 0.3, lRz: 0.12, kR: 0.35 }),
    strike: pose({ bodyY: 0.88, pitch: 0.15, twist: -0.7, headX: -0.1, aLx: -1.6, aLz: 0.65, eL: -0.05,
      aRx: -0.7, aRz: 0.4, eR: -2.2, lLx: -0.5, lLz: 0.1, kL: 0.45, lRx: 0.4, lRz: 0.12, kR: 0.3 }) },
  cross: { t: [0.06, 0.08, 0.2], dmg: 5, reach: 1.15, h: 1.4, r: 0.6, kb: [3.5, 0], stun: 0.36, lunge: 7, next: 'kick', shake: 0.25,
    wind: pose({ bodyY: 0.88, pitch: 0.05, twist: -0.6, aLx: -1.0, aLz: 0.3, eL: -1.9, aRx: -0.5, aRz: 0.4, eR: -2.3,
      lLx: -0.4, lLz: 0.1, kL: 0.4, lRx: 0.35, lRz: 0.12, kR: 0.4 }),
    strike: pose({ bodyY: 0.86, pitch: 0.2, twist: 0.85, headX: -0.15, aLx: -1.0, aLz: 0.3, eL: -2.0,
      aRx: -1.6, aRz: 0.75, eR: -0.05, lLx: -0.55, lLz: 0.1, kL: 0.5, lRx: 0.5, lRz: 0.12, kR: 0.15 }) },
  kick: { t: [0.13, 0.1, 0.34], dmg: 9, reach: 1.35, h: 1.15, r: 0.75, kb: [5, 12.5], launch: true, lunge: 6, shake: 0.5, spin: true,
    wind: pose({ bodyY: 0.92, pitch: -0.05, aLx: -0.8, aLz: 0.6, eL: -1.8, aRx: -0.3, aRz: 0.8, eR: -1.6,
      lLx: -0.1, lLz: 0.08, kL: 0.3, lRx: -0.6, lRz: 1.0, kR: 2.0 }),
    strike: pose({ bodyY: 0.95, roll: -0.45, spin: Math.PI / 2, aLx: -0.4, aLz: 1.2, eL: -1.0, aRx: 0.3, aRz: 0.9, eR: -0.8,
      lLx: 0.05, lLz: 0.25, kL: 0.2, lRx: -0.15, lRz: 1.5, kR: 0.05, headX: 0.1 }) },
  airKick: { t: [0.05, 0.12, 0.2], dmg: 6, reach: 1.15, h: 0.8, r: 0.75, kb: [3, 7.5], air: true, bounce: 7.5, lunge: 6, shake: 0.25,
    wind: pose({ bodyY: 1.0, pitch: -0.1, lLx: -1.6, kL: 2.0, lRx: -0.3, kR: 1.2, aLx: -0.8, aLz: 0.6, eL: -1.5, aRx: -0.6, aRz: 0.6, eR: -1.5 }),
    strike: pose({ bodyY: 1.0, pitch: -0.35, headX: 0.2, lLx: -1.75, kL: 0.0, lRx: 0.2, kR: 1.6, aLx: 0.6, aLz: 0.7, eL: -0.6, aRx: 0.8, aRz: 0.6, eR: -0.4 }) },
  airSlam: { t: [0.1, 0.1, 0.25], dmg: 8, reach: 1.0, h: 0.5, r: 0.85, kb: [5, -22], air: true, launch: true, slam: true, bounce: 5, lunge: 5, shake: 0.55,
    wind: pose({ bodyY: 1.0, pitch: -0.5, lRx: -2.6, kR: 0.2, lLx: 0.2, kL: 0.8, aLx: -0.5, aLz: 1.0, aRx: -0.5, aRz: 1.0 }),
    strike: pose({ bodyY: 0.95, pitch: 0.35, lRx: -0.9, kR: 0.0, lLx: 0.4, kL: 1.0, aLx: 0.5, aLz: 0.9, eL: -0.4, aRx: 0.5, aRz: 0.9, eR: -0.4 }) },
  dashKick: { t: [0.04, 0.14, 0.3], dmg: 10, reach: 1.3, h: 1.0, r: 0.8, kb: [17, 6], launch: true, lunge: 16, shake: 0.55,
    wind: P.dash,
    strike: pose({ bodyY: 1.0, pitch: -0.45, headX: 0.35, lLx: -1.55, kL: 0.0, lRx: -0.6, kR: 2.0, aLx: 1.0, aLz: 0.5, eL: -0.3, aRx: -1.4, aRz: 0.5, eR: -1.5 }) },

  // ---------- ninja: katana ----------
  nslash1: { t: [0.05, 0.07, 0.16], dmg: 4, reach: 1.35, h: 1.25, r: 0.7, kb: [2.5, 0], stun: 0.3, lunge: 8, next: 'nslash2', shake: 0.2, blade: true,
    wind: pose({ bodyY: 0.88, pitch: 0.1, twist: -0.5, aLx: -0.9, aLz: 0.4, eL: -1.8, aRx: -1.3, aRz: 1.2, eR: -0.6, ...STANCE }),
    strike: pose({ bodyY: 0.86, pitch: 0.18, twist: 0.6, aLx: -0.6, aLz: 0.6, eL: -1.5, aRx: -1.45, aRz: -0.7, eR: -0.1, ...STANCE }) },
  nslash2: { t: [0.05, 0.07, 0.18], dmg: 4, reach: 1.35, h: 1.25, r: 0.7, kb: [3, 0], stun: 0.32, lunge: 8, next: 'nslash3', shake: 0.22, blade: true,
    wind: pose({ bodyY: 0.86, pitch: 0.12, twist: 0.6, aLx: -0.7, aLz: 0.5, eL: -1.6, aRx: -1.5, aRz: -0.9, eR: -0.5, ...STANCE }),
    strike: pose({ bodyY: 0.86, pitch: 0.18, twist: -0.6, aLx: -0.8, aLz: 0.4, eL: -1.8, aRx: -1.45, aRz: 1.1, eR: -0.05, ...STANCE }) },
  nslash3: { t: [0.1, 0.09, 0.32], dmg: 8, reach: 1.45, h: 1.2, r: 0.8, kb: [4, 12.5], launch: true, lunge: 7, shake: 0.5, blade: true,
    wind: pose({ bodyY: 0.74, pitch: 0.35, twist: -0.3, aLx: -0.5, aLz: 0.6, eL: -1.2, aRx: 0.5, aRz: 0.5, eR: -0.4,
      lLx: -0.8, lLz: 0.14, kL: 1.3, lRx: 0.4, lRz: 0.14, kR: 0.9 }),
    strike: pose({ bodyY: 1.0, pitch: -0.25, twist: 0.3, headX: -0.3, aLx: 0.4, aLz: 0.8, eL: -0.6, aRx: -2.9, aRz: 0.15, eR: -0.05,
      lLx: -0.3, lLz: 0.1, kL: 0.2, lRx: 0.3, lRz: 0.1, kR: 0.3 }) },
  nAir1: { t: [0.05, 0.11, 0.18], dmg: 5, reach: 1.3, h: 0.95, r: 0.8, kb: [3, 7.5], air: true, bounce: 7.5, lunge: 6, shake: 0.25, blade: true,
    wind: pose({ bodyY: 1.0, pitch: -0.1, twist: -0.4, aLx: -0.8, aLz: 0.6, eL: -1.5, aRx: -1.2, aRz: 1.2, eR: -0.6, ...AIRLEGS }),
    strike: pose({ bodyY: 1.0, pitch: 0.1, twist: 0.5, aLx: -0.5, aLz: 0.8, eL: -1.2, aRx: -1.3, aRz: -0.8, eR: -0.1, ...AIRLEGS }) },
  nAirSlam: { t: [0.09, 0.1, 0.25], dmg: 7, reach: 1.15, h: 0.6, r: 0.9, kb: [5, -22], air: true, launch: true, slam: true, bounce: 5, lunge: 5, shake: 0.55, blade: true,
    wind: pose({ bodyY: 1.0, pitch: -0.35, aLx: -0.6, aLz: 0.9, eL: -0.8, aRx: -3.0, aRz: 0.2, eR: -0.3, ...AIRLEGS }),
    strike: pose({ bodyY: 0.95, pitch: 0.5, aLx: 0.4, aLz: 0.9, eL: -0.4, aRx: -0.6, aRz: 0.1, eR: -0.05, lLx: -0.6, kL: 0.9, lRx: 0.2, kR: 1.2 }) },
  nDash: { t: [0.04, 0.13, 0.28], dmg: 9, reach: 1.45, h: 1.15, r: 0.85, kb: [14, 5], launch: true, lunge: 17, shake: 0.5, blade: true,
    wind: pose({ bodyY: 0.85, pitch: 0.55, headX: -0.45, aLx: 1.0, aLz: 0.4, eL: -0.2, aRx: 0.9, aRz: 0.6, eR: -0.3, lLx: -1.0, kL: 1.1, lRx: 0.9, kR: 0.5 }),
    strike: pose({ bodyY: 0.85, pitch: 0.5, headX: -0.4, twist: 0.6, aLx: 1.0, aLz: 0.5, eL: -0.2, aRx: -1.4, aRz: -0.9, eR: 0, lLx: -1.0, kL: 1.0, lRx: 0.9, kR: 0.4 }) },

  // ---------- ninja: karate (unarmed). Fast startups, kick-heavy, long chains ----------
  kar1: { t: [0.04, 0.06, 0.15], dmg: 3, reach: 1.05, h: 1.45, r: 0.6, kb: [2, 0], stun: 0.32, lunge: 8, next: 'kar2', shake: 0.16, hs: 0.05,
    wind: pose({ bodyY: 0.86, pitch: 0.05, twist: 0.2, aLx: -1.0, aLz: 0.25, eL: -2.0, aRx: -2.5, aRz: 0.9, eR: -1.9, ...STANCE }),
    strike: pose({ bodyY: 0.84, pitch: 0.2, twist: 0.6, headX: -0.1, aLx: -1.0, aLz: 0.25, eL: -2.0, aRx: -1.25, aRz: 0.55, eR: -0.12, ...STANCE }) },
  kar2: { t: [0.04, 0.06, 0.15], dmg: 3, reach: 1.1, h: 1.5, r: 0.6, kb: [2, 0], stun: 0.32, lunge: 8, next: 'kar3', shake: 0.16, hs: 0.05,
    wind: pose({ bodyY: 0.86, pitch: 0.08, twist: 0.45, aLx: -1.3, aLz: -0.45, eL: -2.4, aRx: -0.8, aRz: 0.3, eR: -2.1, ...STANCE }),
    strike: pose({ bodyY: 0.85, pitch: 0.15, twist: -0.55, aLx: -1.55, aLz: 0.95, eL: -0.08, aRx: -0.8, aRz: 0.3, eR: -2.1, ...STANCE }) },
  kar3: { t: [0.045, 0.07, 0.16], dmg: 4, reach: 1.25, h: 0.95, r: 0.66, kb: [3, 0], stun: 0.34, lunge: 8, next: 'kar4', shake: 0.2, hs: 0.055,
    wind: pose({ bodyY: 0.9, pitch: -0.05, twist: -0.2, aLx: -1.1, aLz: 0.3, eL: -1.9, aRx: -0.8, aRz: 0.35, eR: -2.0,
      lLx: 0.1, lLz: 0.1, kL: 0.3, lRx: -1.5, lRz: 0.1, kR: 2.1 }),
    strike: pose({ bodyY: 0.94, pitch: -0.25, twist: -0.1, headX: 0.1, aLx: -1.0, aLz: 0.45, eL: -1.8, aRx: -0.4, aRz: 0.55, eR: -1.5,
      lLx: 0.15, lLz: 0.1, kL: 0.3, lRx: -1.45, lRz: 0.05, kR: 0.05 }) },
  kar4: { t: [0.055, 0.08, 0.18], dmg: 4, reach: 1.3, h: 1.35, r: 0.72, kb: [3.5, 0], stun: 0.4, lunge: 8, next: 'kar5', shake: 0.24, spin: true, hs: 0.055,
    wind: pose({ bodyY: 0.9, pitch: -0.05, aLx: -0.8, aLz: 0.6, eL: -1.8, aRx: -0.3, aRz: 0.8, eR: -1.6,
      lLx: -0.1, lLz: 0.08, kL: 0.3, lRx: -0.9, lRz: 1.0, kR: 2.0 }),
    strike: pose({ bodyY: 0.98, roll: -0.55, spin: Math.PI / 2, aLx: -0.4, aLz: 1.2, eL: -1.0, aRx: 0.3, aRz: 0.9, eR: -0.8,
      lLx: 0.05, lLz: 0.25, kL: 0.2, lRx: -0.55, lRz: 1.4, kR: 0.65, headX: 0.1 }) },
  kar5: { t: [0.06, 0.09, 0.3], dmg: 5, reach: 1.4, h: 1.15, r: 0.78, kb: [5, 12.5], launch: true, lunge: 9, shake: 0.5,
    wind: pose({ bodyY: 1.02, pitch: 0.1, spin: 1.0, aLx: -1.2, aLz: 0.5, eL: -1.6, aRx: -0.9, aRz: 0.5, eR: -1.8,
      lLx: -1.3, lLz: 0.1, kL: 2.0, lRx: -0.9, lRz: 0.6, kR: 2.1 }),
    strike: pose({ bodyY: 1.15, roll: -0.45, spin: Math.PI / 2, headX: 0.1, aLx: -0.3, aLz: 1.1, eL: -0.9, aRx: 0.5, aRz: 0.8, eR: -0.6,
      lLx: -1.4, lLz: 0.15, kL: 2.0, lRx: -0.1, lRz: 1.5, kR: 0.02 }) },
  kaAir: { t: [0.035, 0.08, 0.15], dmg: 3, reach: 1.1, h: 0.85, r: 0.72, kb: [2.5, 7], air: true, bounce: 7, lunge: 6, shake: 0.2, hs: 0.05,
    wind: pose({ bodyY: 1.0, pitch: -0.1, lLx: -1.6, kL: 2.0, lRx: -0.3, kR: 1.2, aLx: -0.8, aLz: 0.6, eL: -1.5, aRx: -0.6, aRz: 0.6, eR: -1.5 }),
    strike: pose({ bodyY: 1.0, pitch: -0.3, headX: 0.2, lLx: -1.6, kL: 0.0, lRx: 0.1, kR: 1.7, aLx: 0.5, aLz: 0.7, eL: -0.6, aRx: 0.7, aRz: 0.6, eR: -0.5 }) },
  kaAxe: { t: [0.07, 0.1, 0.22], dmg: 6, reach: 1.0, h: 0.5, r: 0.85, kb: [5, -22], air: true, launch: true, slam: true, bounce: 5, lunge: 5, shake: 0.5,
    wind: pose({ bodyY: 1.0, pitch: -0.5, lRx: -2.8, kR: 0.05, lLx: 0.2, kL: 0.8, aLx: -0.5, aLz: 1.0, aRx: -0.5, aRz: 1.0 }),
    strike: pose({ bodyY: 0.95, pitch: 0.35, lRx: -0.9, kR: 0.0, lLx: 0.4, kL: 1.0, aLx: 0.5, aLz: 0.9, eL: -0.4, aRx: 0.5, aRz: 0.9, eR: -0.4 }) },
  kaDash: { t: [0.035, 0.14, 0.26], dmg: 8, reach: 1.3, h: 1.1, r: 0.8, kb: [15, 6], launch: true, lunge: 17, shake: 0.5,
    wind: P.dash,
    strike: pose({ bodyY: 1.1, pitch: -0.4, headX: 0.35, lLx: -1.55, kL: 0.0, lRx: -0.7, kR: 2.1, aLx: 1.0, aLz: 0.5, eL: -0.3, aRx: -1.4, aRz: 0.5, eR: -1.6 }) },

  // ---------- knight: sword and shield ----------
  kslash1: { t: [0.1, 0.09, 0.25], dmg: 6, reach: 1.6, h: 1.25, r: 0.78, kb: [3, 0], stun: 0.38, lunge: 6, next: 'kslash2', shake: 0.3, blade: true,
    wind: pose({ bodyY: 0.88, pitch: 0.0, twist: -0.3, ...SHIELD, aRx: -2.7, aRz: 0.6, eR: -0.7, ...STANCE }),
    strike: pose({ bodyY: 0.84, pitch: 0.3, twist: 0.4, ...SHIELD, aRx: -0.9, aRz: -0.4, eR: -0.1, ...STANCE }) },
  kslash2: { t: [0.11, 0.1, 0.27], dmg: 7, reach: 1.65, h: 1.25, r: 0.8, kb: [4, 0], stun: 0.4, lunge: 6, next: 'kslash3', shake: 0.32, blade: true,
    wind: pose({ bodyY: 0.86, pitch: 0.1, twist: 0.5, ...SHIELD, aRx: -1.4, aRz: -0.9, eR: -0.5, ...STANCE }),
    strike: pose({ bodyY: 0.86, pitch: 0.18, twist: -0.6, ...SHIELD, aRx: -1.45, aRz: 1.2, eR: -0.05, ...STANCE }) },
  kslash3: { t: [0.16, 0.11, 0.4], dmg: 11, reach: 1.7, h: 1.2, r: 0.85, kb: [5, 12], launch: true, lunge: 6, shake: 0.6, blade: true,
    wind: pose({ bodyY: 0.7, pitch: 0.4, twist: -0.35, ...SHIELD, aRx: 0.6, aRz: 0.5, eR: -0.4,
      lLx: -0.9, lLz: 0.16, kL: 1.4, lRx: 0.45, lRz: 0.16, kR: 1.0 }),
    strike: pose({ bodyY: 1.0, pitch: -0.25, twist: 0.35, headX: -0.3, ...SHIELD, aRx: -2.9, aRz: 0.15, eR: -0.05,
      lLx: -0.35, lLz: 0.12, kL: 0.2, lRx: 0.3, lRz: 0.12, kR: 0.3 }) },
  kAir1: { t: [0.07, 0.11, 0.22], dmg: 7, reach: 1.45, h: 0.9, r: 0.85, kb: [3, 7], air: true, bounce: 7, lunge: 5, shake: 0.32, blade: true,
    wind: pose({ bodyY: 1.0, pitch: -0.2, ...SHIELD, aRx: -2.8, aRz: 0.3, eR: -0.6, ...AIRLEGS }),
    strike: pose({ bodyY: 1.0, pitch: 0.3, ...SHIELD, aRx: -0.8, aRz: 0.0, eR: -0.1, ...AIRLEGS }) },
  kAirSlam: { t: [0.12, 0.1, 0.3], dmg: 10, reach: 1.25, h: 0.6, r: 0.95, kb: [5, -23], air: true, launch: true, slam: true, bounce: 5, lunge: 4, shake: 0.65, blade: true,
    wind: pose({ bodyY: 1.0, pitch: -0.4, ...SHIELD, aRx: -3.0, aRz: 0.2, eR: -0.3, ...AIRLEGS }),
    strike: pose({ bodyY: 0.95, pitch: 0.55, ...SHIELD, aRx: -0.5, aRz: 0.1, eR: -0.05, lLx: -0.6, kL: 0.9, lRx: 0.2, kR: 1.2 }) },
  kDash: { t: [0.05, 0.14, 0.34], dmg: 11, reach: 1.6, h: 1.2, r: 0.8, kb: [17, 6], launch: true, lunge: 15, shake: 0.6, blade: true,
    wind: pose({ bodyY: 0.86, pitch: 0.3, twist: -0.6, ...SHIELD, aRx: 0.4, aRz: 0.3, eR: -1.6, lLx: -1.0, kL: 1.1, lRx: 0.9, kR: 0.5 }),
    strike: pose({ bodyY: 0.86, pitch: 0.35, twist: 0.5, ...SHIELD, aRx: -1.6, aRz: 0.2, eR: 0, lLx: -1.1, kL: 0.9, lRx: 0.9, kR: 0.3 }) },

  // ---------- hit data used by abilities (abilities pose themselves) ----------
  rush: { dmg: 3, kb: [1.2, 0], stun: 0.42, shake: 0.15, r: 0.7 },
  rushEnd: { dmg: 12, kb: [3, 15], launch: true, shake: 0.7, r: 0.8 },
  pound: { dmg: 8, kb: [6, 11], launch: true, shake: 0.55, r: 2.6 },
  throw: { dmg: 10, kb: [15, 7], launch: true, unblockable: true, grab: true, shake: 0.5, r: 1 },
  kunai: { dmg: 3, kb: [1.5, 0], stun: 0.18, light: true, shake: 0.08, r: 0.35 },
  cut: { dmg: 4, kb: [0.4, 0], stun: 0.5, shake: 0.2, r: 1, blade: true },
  cutEnd: { dmg: 12, kb: [4, 14], launch: true, shake: 0.7, r: 1.2, blade: true },
  strike: { dmg: 2.5, kb: [0.6, 0], stun: 0.5, shake: 0.12, r: 1, hs: 0.03 },
  strikeEnd: { dmg: 11, kb: [7, 13], launch: true, shake: 0.7, r: 1.2 },
  bash: { dmg: 7, kb: [15, 4], launch: true, guardBreak: true, shake: 0.5, r: 0.8 },
  whirl: { dmg: 3, kb: [3, 2], stun: 0.36, shake: 0.15, r: 2.1, blade: true },
  whirlEnd: { dmg: 6, kb: [9, 6], launch: true, shake: 0.45, r: 2.2, blade: true },
  judgment: { dmg: 20, kb: [6, 15], launch: true, shake: 0.85, r: 4.5 },
  // ---------- skill tree abilities ----------
  shoulder: { dmg: 9, kb: [14, 6], launch: true, shake: 0.5, r: 0.8 },
  suplexSlam: { dmg: 12, kb: [-3, -20], launch: true, slam: true, unblockable: true, grab: true, shake: 0.7, r: 1 },
  hookPull: { dmg: 3, kb: [-13, 7], launch: true, shake: 0.25, r: 0.6 },
  lance: { dmg: 12, kb: [16, 8], launch: true, guardBreak: true, shake: 0.6, r: 0.85, blade: true },
};
// Riposte (Knight tree): a quick slash straight out of a parry
MOVES.riposte = { ...MOVES.kslash2, t: [0.03, 0.08, 0.2], dmg: 8, kb: [9, 9], launch: true, lunge: 10, shake: 0.45, next: null, stun: undefined };
// Counterpunch (Brawler tree): a snap punch straight out of a block
MOVES.counterPunch = { ...MOVES.cross, t: [0.03, 0.07, 0.2], dmg: 5, kb: [9, 7], launch: true, lunge: 9, shake: 0.4, next: null, stun: undefined };

// ---------- hit data for skill-tree perks (hazards and perk moves) ----------
Object.assign(MOVES, {
  // Brawler
  fireFist: { dmg: 6, kb: [6, 3], stun: 0.35, shake: 0.25, r: 0.55, hs: 0.05 },
  fireRing: { dmg: 6, kb: [7, 10], launch: true, shake: 0.4, r: 1 },
  firePillar: { dmg: 6, kb: [2, 15], launch: true, shake: 0.5, r: 1 },
  volcano: { dmg: 7, kb: [6, 14], launch: true, shake: 0.5, r: 1 },
  phoenixNova: { dmg: 14, kb: [12, 12], launch: true, unblockable: true, shake: 0.8, r: 1 },
  quakeStep: { dmg: 3, kb: [3, 0], stun: 0.6, shake: 0.3, r: 1 },
  quakeSpike: { dmg: 7, kb: [4, 13], launch: true, shake: 0.4, r: 1 },
  boomBlast: { dmg: 6, kb: [9, 10], launch: true, shake: 0.6, r: 1 },
  bowlHit: { dmg: 6, kb: [8, 8], launch: true, shake: 0.4, r: 1 },
  piledriver: { dmg: 16, kb: [2, -16], launch: true, slam: true, unblockable: true, grab: true, shake: 0.8, r: 1 },
  swingHit: { dmg: 6, kb: [10, 8], launch: true, shake: 0.4, r: 1 },
  swingThrow: { dmg: 14, kb: [20, 9], launch: true, unblockable: true, grab: true, shake: 0.7, r: 1 },
});
for (const k in MOVES) MOVES[k].name = k;
