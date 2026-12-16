// The Skills screen: level, XP, points, Skill 1 / Skill 2 slots and the class's three branches.
// Tap a node to see it, then Add point / Remove point. Respec is free (Reset points).
import { TREES, nodeById, nodeState, buy, refund, spent, activesFor, computeBuild } from './tree.js';
import { CLASSES, CLASS_IDS } from './classes.js';
import { ABILITIES } from './abilities.js';

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KIND = { stat: 'Stat', mech: 'Passive', upg: 'Skill upgrade', active: 'New skill' };

export class SkillsUI {
  // loadoutOf(id): the class with the player's chosen weapon. onChange(id): progress changed for class id.
  constructor({ progress, loadoutOf, onChange, onClose }) {
    this.p = progress; this.loadoutOf = loadoutOf; this.onChange = onChange; this.onClose = onClose;
    this.el = $('skills'); this.cls = CLASS_IDS[0]; this.sel = null;
    this.el.addEventListener('click', (e) => this.click(e));
    $('skDone').addEventListener('click', () => this.close());
    $('skReset').addEventListener('click', () => {
      this.p.setNodes(this.cls, {});
      this.p.setEquip(this.cls, null);
      this.changed();
    });
  }

  open(id) {
    this.cls = CLASSES[id] ? id : CLASS_IDS[0];
    this.sel = null;
    this.render();
    this.el.hidden = false;
  }
  close() { this.el.hidden = true; this.onClose?.(); }

  changed() { this.render(); this.onChange?.(this.cls); }

  click(e) {
    const c = e.target.closest('[data-skc]');
    if (c) { this.cls = c.dataset.skc; this.sel = null; this.render(); return; }
    const n = e.target.closest('[data-node]');
    if (n) { this.sel = n.dataset.node; this.render(); return; }
    const eqb = e.target.closest('[data-eq]');
    if (eqb) { this.equip(+eqb.dataset.eq, eqb.dataset.ab); return; }
    if (e.target.closest('#skAdd') && this.sel) {
      this.p.setNodes(this.cls, buy(this.cls, this.sel, this.p.entry(this.cls).nodes, this.p.level(this.cls)));
      this.changed();
    }
    if (e.target.closest('#skDel') && this.sel) {
      this.p.setNodes(this.cls, refund(this.cls, this.sel, this.p.entry(this.cls).nodes, this.p.level(this.cls)));
      this.changed();
    }
    if (e.target === this.el) this.close();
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

  render() {
    const id = this.cls, e = this.p.entry(id), info = this.p.info(id);
    const level = info.level, nodes = e.nodes, left = level - spent(nodes);
    $('skCls').innerHTML = CLASS_IDS.map((c) =>
      `<button data-skc="${c}" aria-pressed="${c === id}">${esc(CLASSES[c].name)} · ${this.p.level(c)}</button>`).join('');
    $('skLv').textContent = `${CLASSES[id].name} level ${level}`;
    $('skPts').textContent = `${left} point${left === 1 ? '' : 's'} to spend`;
    $('skXp').style.width = info.need ? `${Math.round((info.into / info.need) * 100)}%` : '100%';
    $('skXpT').textContent = info.need ? `${info.into} / ${info.need} XP to level ${level + 1}` : 'Max level';

    // Skill 1 / Skill 2: the defaults plus any skill unlocked in the tree
    const b = this.build();
    for (const slot of [0, 1]) {
      $(`eq${slot}`).innerHTML = b.avail.map((a) =>
        `<button data-eq="${slot}" data-ab="${esc(a)}" aria-pressed="${b.abilities[slot] === a}">${esc(ABILITIES[a].label)}</button>`).join('');
    }
    $('skUlt').textContent = ABILITIES[b.abilities[2]].name;

    $('tree').innerHTML = TREES[id].map((br) => `<div class="branch"><h3>${esc(br.name)}</h3>${br.nodes.map((n) => {
      const s = nodeState(id, n.id, nodes, level);
      const pips = n.max > 1 ? `<span class="pips">${'●'.repeat(s.rank)}${'○'.repeat(n.max - s.rank)}</span>` : '';
      const cls = ['node', s.rank > 0 ? 'own' : '', s.rank >= n.max ? 'full' : '', s.unlocked ? '' : 'locked', n.kind === 'active' ? 'active' : '', this.sel === n.id ? 'sel' : ''].join(' ');
      return `<button class="${cls}" data-node="${n.id}" aria-pressed="${this.sel === n.id}"><span>${esc(n.name)}</span><small>${KIND[n.kind]}</small>${pips}</button>`;
    }).join('')}</div>`).join('');

    const box = $('nodeInfo'), add = $('skAdd'), del = $('skDel'), done = $('skDone');
    const sel = this.sel && nodeById(this.sel) ? nodeById(this.sel).node : null;
    add.hidden = del.hidden = !sel;
    done.className = sel ? 'ghost' : 'primary';
    if (!sel) {
      box.innerHTML = '<p>Tap a skill to see what it does and spend points. Reset points any time; it\'s free.</p>';
      return;
    }
    const st = nodeState(id, sel.id, nodes, level);
    const head = `<b>${esc(sel.name)}</b> · ${KIND[sel.kind]}${sel.max > 1 ? ` · rank ${st.rank}/${sel.max}` : ''}`;
    let body = '';
    if (st.rank > 0) body += ` Now: ${esc(sel.desc(st.rank))}.`;
    if (st.rank < sel.max) body += ` ${st.rank ? 'Next' : 'Gives'}: ${esc(sel.desc(st.rank + 1))}.`;
    const why = st.why && !st.canBuy && st.rank < sel.max ? ` <span class="why">${esc(st.why)}.</span>` : '';
    box.innerHTML = `<p>${head}.${body}${why}</p>`;
    add.disabled = !st.canBuy;
    del.disabled = !st.canRefund;
  }
}

export { activesFor };
