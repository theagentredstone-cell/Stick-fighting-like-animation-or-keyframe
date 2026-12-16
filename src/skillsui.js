// The Skills screen, themed per class: three branches drawn as columns of shaped nodes with
// connectors, a choice on tier 3 and a capstone on tier 5. Tap a node to read it, then Unlock
// (or "Choose this" to swap a choice), Try it, or Remove. Unlocking plays a full-screen moment.
import { TREES, nodeById, nodeState, buy, refund, spent, computeBuild, READY } from './tree.js';
import { CLASSES, CLASS_IDS } from './classes.js';
import { ABILITIES } from './abilities.js';

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// node shapes per class (60 x 60)
export const SHAPES = {
  brawler: 'M11 24 Q11 13 20 13 Q22 6 28 8 Q31 4 35 8 Q41 6 42 12 Q49 13 49 21 L50 39 Q50 54 30 54 Q11 54 10 39 Z',
  ninja: 'M30 2 L38 21 L58 30 L38 39 L30 58 L22 39 L2 30 L22 21 Z',
  knight: 'M30 4 L52 11 C52 33 45 47 30 57 C15 47 8 33 8 11 Z',
};
// branch icons, drawn inside the node shape
export const ICONS = {
  flame: { d: 'M30 15 C35 23 41 26 39 36 C38 43 34 46 30 46 C25 46 21 42 21 36 C21 30 26 28 26 21 C29 24 30 27 30 15 Z', fill: true },
  mountain: { d: 'M15 43 L26 24 L31 32 L35 26 L45 43 Z', fill: true },
  hand: { d: 'M22 40 L22 27 Q22 24 25 24 L25 33 L25 20 Q25 17 28 17 L28 31 L28 18 Q28 15 31 15 L31 31 L31 20 Q31 17 34 17 L34 33 L36 29 Q38 26 40 28 L36 40 Q34 45 28 45 Q22 45 22 40 Z', fill: true },
  moon: { d: 'M36 15 A15 15 0 1 0 36 45 A11.5 11.5 0 1 1 36 15 Z', fill: true },
  bolt: { d: 'M34 13 L21 33 L30 33 L26 47 L40 26 L31 26 Z', fill: true },
  kunai: { d: 'M30 12 L35 30 L30 35 L25 30 Z M28 35 H32 V42 H28 Z M30 43 A3 3 0 1 0 30.01 43', fill: true },
  shield: { d: 'M30 15 L42 19 C42 32 38 40 30 45 C22 40 18 32 18 19 Z', fill: true },
  sun: { d: 'M30 24 A6 6 0 1 0 30.01 24 Z M30 13 V18 M30 42 V47 M13 30 H18 M42 30 H47 M18 18 L21.5 21.5 M38.5 38.5 L42 42 M18 42 L21.5 38.5 M38.5 21.5 L42 18', fill: false },
  lance: { d: 'M16 44 L40 20 M35 17 L45 15 L43 25 Z M20 35 L25 40', fill: false },
};

export function nodeSvg(cls, iconId, extra = '') {
  const ic = ICONS[iconId] || ICONS.flame;
  return `<svg viewBox="0 0 60 60" aria-hidden="true" ${extra}><path class="sh" d="${SHAPES[cls] || SHAPES.brawler}"/><path class="ic${ic.fill ? '' : ' st'}" d="${ic.d}"/></svg>`;
}

export class SkillsUI {
  // loadoutOf(id): the class with the player's weapon. onChange(id): progress changed for class id.
  // onTry(nodeId): start the training room. canTry(): false while that isn't possible (online).
  constructor({ progress, loadoutOf, onChange, onClose, onTry, canTry, sfx }) {
    Object.assign(this, { p: progress, loadoutOf, onChange, onClose, onTry, canTry, sfx });
    this.el = $('skills'); this.card = this.el.querySelector('.card');
    this.cls = CLASS_IDS[0]; this.sel = null;
    this.el.addEventListener('click', (e) => this.click(e));
    $('skDone').addEventListener('click', () => this.close());
    $('skReset').addEventListener('click', () => {
      this.p.setNodes(this.cls, {});
      this.changed();
    });
    // the unlock moment
    this.un = $('unlock');
    this.un.addEventListener('click', (e) => {
      if (e.target.closest('#unTry')) { this.hideUnlock(); this.tryIt(this.unNode); }
      else if (e.target.closest('#unOk') || e.target === this.un) this.hideUnlock();
    });
  }

  open(id, sel = null) {
    this.cls = CLASSES[id] ? id : CLASS_IDS[0];
    this.sel = sel && nodeById(sel) && nodeById(sel).cls === this.cls ? sel : null;
    this.render();
    this.el.hidden = false;
    if (this.sel) requestAnimationFrame(() => this.el.querySelector(`[data-node="${this.sel}"]`)?.scrollIntoView({ block: 'center' }));
  }
  close() { this.el.hidden = true; this.onClose?.(); }
  changed() { this.render(); this.onChange?.(this.cls); }

  click(e) {
    const c = e.target.closest('[data-skc]');
    if (c) { this.cls = c.dataset.skc; this.sel = null; this.render(); return; }
    const n = e.target.closest('[data-node]');
    if (n) { this.sel = this.sel === n.dataset.node ? null : n.dataset.node; this.render(); return; }
    const eqb = e.target.closest('[data-eq]');
    if (eqb) { this.equip(+eqb.dataset.eq, eqb.dataset.ab); return; }
    if (e.target.closest('#skAdd') && this.sel) {
      const before = this.p.entry(this.cls).nodes;
      const after = buy(this.cls, this.sel, before, this.p.level(this.cls));
      if (after !== before) {
        this.p.setNodes(this.cls, after);
        this.changed();
        this.showUnlock(this.sel);
      }
      return;
    }
    if (e.target.closest('#skDel') && this.sel) {
      this.p.setNodes(this.cls, refund(this.cls, this.sel, this.p.entry(this.cls).nodes, this.p.level(this.cls)));
      this.changed();
      return;
    }
    if (e.target.closest('#skTry') && this.sel) { this.tryIt(this.sel); return; }
    const use = e.target.closest('[data-use]');
    if (use) { this.equipFor(use.dataset.use); return; }
    if (e.target === this.el) this.close();
  }

  tryIt(id) {
    if (!id || (this.canTry && !this.canTry())) return;
    this.el.hidden = true;
    this.onTry?.(id);
  }

  build(id = this.cls) {
    const e = this.p.entry(id);
    return computeBuild(id, this.loadoutOf(id), { level: this.p.level(id), nodes: e.nodes, eq: e.eq });
  }

  equip(slot, ab) {
    const b = this.build();
    if (!b.avail.includes(ab)) return;
    const eq = b.abilities.slice(0, 2);
    const other = 1 - slot;
    if (eq[other] === ab) eq[other] = eq[slot]; // picking the other slot's skill swaps them
    eq[slot] = ab;
    this.p.setEquip(this.cls, eq);
    this.changed();
  }

  // put a node's skill in a slot (the slot that doesn't hold the other skill the tree upgrades)
  equipFor(ab) {
    const b = this.build();
    if (b.abilities.slice(0, 2).includes(ab) || !b.avail.includes(ab)) return;
    this.equip(1, ab);
  }

  render() {
    const id = this.cls, e = this.p.entry(id), info = this.p.info(id);
    const level = info.level, nodes = e.nodes, left = level - spent(nodes);
    this.card.dataset.cls = id;
    $('skCls').innerHTML = CLASS_IDS.map((c) =>
      `<button data-skc="${c}" aria-pressed="${c === id}">${esc(CLASSES[c].name)} · ${this.p.level(c)}</button>`).join('');
    $('skLv').textContent = `${CLASSES[id].name} level ${level}`;
    $('skPts').textContent = `${left} point${left === 1 ? '' : 's'} to spend`;
    $('skXp').style.width = info.need ? `${Math.round((info.into / info.need) * 100)}%` : '100%';
    $('skXpT').textContent = info.need ? `${info.into} / ${info.need} XP to level ${level + 1}` : 'Max level';

    // Skill 1 / Skill 2: the class's four skills
    const b = this.build();
    for (const slot of [0, 1]) {
      $(`eq${slot}`).innerHTML = b.avail.map((a) =>
        `<button data-eq="${slot}" data-ab="${esc(a)}" aria-pressed="${b.abilities[slot] === a}">${esc(ABILITIES[a].label)}</button>`).join('');
    }
    $('skUlt').textContent = ABILITIES[b.abilities[2]].name;
    $('skSoon').hidden = READY.has(id);

    const nodeBtn = (n, br) => {
      const s = nodeState(id, n.id, nodes, level);
      const cls = ['nd', s.owned ? 'own' : s.canBuy ? 'avail' : 'locked', this.sel === n.id ? 'sel' : '', n.tier === 5 ? 'cap' : '', n.choice ? 'ch' : ''].join(' ');
      const state = s.owned ? 'unlocked' : s.canBuy ? 'can unlock' : 'locked';
      return `<button class="${cls}" data-node="${n.id}" aria-pressed="${this.sel === n.id}" aria-label="${esc(n.name)}, ${state}">${nodeSvg(id, br.icon)}<span>${esc(n.name)}</span></button>`;
    };
    $('tree').innerHTML = TREES[id].map((br) => {
      let rows = '';
      for (let t = 1; t <= 5; t++) {
        const ns = br.nodes.filter((n) => n.tier === t);
        const lit = ns.some((n) => nodes[n.id]);
        rows += `<div class="tier t${t}${lit ? ' lit' : ''}${ns.length > 1 ? ' fork' : ''}">${ns.map((n) => nodeBtn(n, br)).join('<i class="or">or</i>')}</div>`;
      }
      return `<section class="branch"><header>${nodeSvg(id, br.icon, 'class="bic"')}<h3>${esc(br.name)}</h3><p>${esc(br.blurb)}</p></header>${rows}</section>`;
    }).join('');

    // the footer: what the selected node does, and what you can do with it
    const box = $('nodeInfo'), add = $('skAdd'), del = $('skDel'), tryB = $('skTry'), done = $('skDone');
    const sel = this.sel && nodeById(this.sel) ? nodeById(this.sel).node : null;
    add.hidden = del.hidden = tryB.hidden = !sel;
    done.className = sel ? 'ghost' : 'primary';
    if (!sel) {
      box.innerHTML = `<p>Tap a skill to see what it does. Every one changes how a move works and shows on your fighter. Tier 3 is a choice; swap any time. Reset is free.</p>`;
      return;
    }
    const st = nodeState(id, sel.id, nodes, level);
    let use = '';
    if (sel.uses && ABILITIES[sel.uses] && !b.abilities.includes(sel.uses)) {
      use = ` <span class="use">Upgrades ${esc(ABILITIES[sel.uses].name)}, which isn't equipped. <button class="ghost sm" data-use="${esc(sel.uses)}">Equip it</button></span>`;
    }
    const why = !st.owned && !st.canBuy && st.why ? ` <span class="why">${esc(st.why)}.</span>` : '';
    box.innerHTML = `<p><b class="nm">${esc(sel.name)}</b>${sel.tier === 5 ? ' <em>capstone</em>' : sel.choice ? ' <em>choice</em>' : ''}<br><strong>${esc(sel.what)}</strong> ${esc(sel.desc)}${use}${why}</p>`;
    add.textContent = st.owned ? 'Unlocked' : st.canSwap ? 'Choose this' : 'Unlock';
    add.disabled = st.owned || !st.canBuy;
    del.disabled = !st.canRefund;
    tryB.disabled = !!(this.canTry && !this.canTry()) || !READY.has(id);
  }

  // ---------- the unlock moment ----------
  showUnlock(nodeId) {
    const e = nodeById(nodeId);
    if (!e) return;
    this.unNode = nodeId;
    const card = this.un.querySelector('.ucard');
    this.un.dataset.cls = e.cls;
    $('unIcon').innerHTML = nodeSvg(e.cls, e.branch.icon);
    $('unName').textContent = e.node.name;
    $('unWhat').textContent = e.node.what;
    $('unBranch').textContent = `${CLASSES[e.cls].name} · ${e.branch.name}${e.node.tier === 5 ? ' capstone' : ''}`;
    $('unTry').disabled = !!(this.canTry && !this.canTry());
    // ink / ember sparks flying out
    $('unSparks').innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="--a:${(i / 18) * 360}deg;--d:${0.5 + Math.random() * 0.6}s;--r:${120 + Math.random() * 160}px"></i>`).join('');
    card.classList.remove('go'); void card.offsetWidth; card.classList.add('go');
    this.un.hidden = false;
    this.sfx?.play('unlock');
    $('unOk').focus({ preventScroll: true });
  }
  hideUnlock() { this.un.hidden = true; }
}
