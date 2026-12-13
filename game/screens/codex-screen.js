// The CODEX: every card (filter by type, flip to + forms with U), every rival kite and every charm, paged with ←/→.
import { ctx, W, INK, HEAVY, panel, text, button, hot } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { CARDS, cardForm } from '../cards/100-cards-200-forms.js';
import { FOES } from '../foes/24-foes-6-elites-3-bosses.js';
import { CHARMS } from '../charms/30-charms-9-triggers.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawCard } from '../art/card-face.js';
import { drawRivalKite } from '../art/rival-kite-sprites.js';
import { icon } from '../art/icon-library.js';
import { contentCounts } from '../hud/counts-strip.js';
import { drawCountsStrip } from '../hud/counts-strip.js';

const TABS = ['ALL', 'ATTACK', 'SKILL', 'CUT', 'STYLE', 'FOES', 'CHARMS'];
const PER_PAGE = 14;

// one strip of every rival kite under the cards, so the ALL page shows the foes too
function drawKiteParade(t) {
  panel(16, 650, 1248, 92, { fill: '#ffffff', r: 16, lw: 3 });
  text(`${FOES.length} KITES`, 96, 696, { size: 24, font: HEAVY, color: INK, align: 'center' });
  // two staggered rows so every kite fits the strip
  FOES.forEach((foe, i) => drawRivalKite(foe, 196 + Math.floor(i / 2) * 63 + (i % 2) * 31, i % 2 ? 718 : 676, 32, { t: 0, tier: foe.tier, portrait: true }));
}

function cardList() {
  const f = G.ui.codexFilter;
  return CARDS.filter((c) => f === 'ALL' || c.type === f);
}

function pages() {
  const f = G.ui.codexFilter;
  if (f === 'FOES') return 1;
  if (f === 'CHARMS') return 1;
  return Math.max(1, Math.ceil(cardList().length / PER_PAGE));
}

export function renderCodex(t) {
  drawFestivalSky(1, t, { horizon: 700, crowd: false });
  const c = contentCounts();
  text(`CODEX · ${c.cards} CARDS · ${c.forms} FORMS · ${c.foes + c.elites + c.bosses} KITES · ${c.charms} CHARMS`, W / 2, 46, { size: 44, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 10, maxW: W - 40 });
  TABS.forEach((tab, i) => {
    const on = G.ui.codexFilter === tab;
    const x = 40 + i * 150;
    panel(x, 84, 140, 42, { fill: on ? '#ffd23f' : '#ffffff', r: 12, lw: on ? 3.5 : 2.5, shadow: false });
    text(tab, x + 70, 106, { size: 19, font: HEAVY, color: INK, align: 'center' });
    hot(x, 84, 140, 42, () => { G.ui.codexFilter = tab; G.ui.codexPage = 0; });
  });
  button(1100, 82, 150, 46, 'CLOSE', () => act.closeOverlay(), { key: 'Esc', fill: '#ff8fab', size: 18 });

  const f = G.ui.codexFilter;
  if (f === 'FOES') {
    // 9 across × 4 rows holds every rival kite
    FOES.forEach((foe, i) => {
      const x = 82 + (i % 9) * 139;
      const y = 214 + Math.floor(i / 9) * 150;
      panel(x - 66, y - 66, 132, 142, { fill: foe.tier === 'boss' ? '#ffe0e6' : foe.tier === 'elite' ? '#f1e0ff' : '#ffffff', r: 14, lw: 2.5 });
      drawRivalKite(foe, x, y - 12, 56, { t, tier: foe.tier, portrait: true });
      text(foe.name.toUpperCase(), x, y + 44, { size: 13, font: HEAVY, color: INK, align: 'center', maxW: 122 });
      text(`${foe.tier === 'foe' ? `ACT ${foe.act}` : foe.tier.toUpperCase()} · ${foe.hp[0]} HP`, x, y + 62, { size: 12, color: '#6c6c8a', align: 'center' });
    });
  } else if (f === 'CHARMS') {
    // 5 across × 6 rows
    CHARMS.forEach((ch, i) => {
      const x = 22 + (i % 5) * 248;
      const y = 142 + Math.floor(i / 5) * 100;
      panel(x, y, 238, 90, { fill: '#ffffff', r: 14 });
      icon('star', x + 32, y + 45, 42, ch.color);
      text(ch.name.toUpperCase(), x + 62, y + 24, { size: 16, font: HEAVY, color: INK, maxW: 166 });
      text(ch.text, x + 62, y + 48, { size: 14, color: '#44446a', maxW: 166 });
      text(`on ${ch.on}`, x + 62, y + 70, { size: 12, color: '#9b30ff' });
    });
  } else {
    const list = cardList().slice(G.ui.codexPage * PER_PAGE, (G.ui.codexPage + 1) * PER_PAGE);
    list.forEach((card, i) => {
      const x = 16 + (i % 7) * 180;
      const y = 142 + Math.floor(i / 7) * 252;
      const form = G.ui.codexUp ? cardForm({ id: card.id, up: true }) : card;
      drawCard(form, x, y, 168, 236, {});
    });
    if (f === 'ALL') drawKiteParade(t);
    text(`PAGE ${G.ui.codexPage + 1}/${pages()} · ←/→ · [U] ${G.ui.codexUp ? 'base forms' : '+ forms'}`, W / 2, 760, { size: 17, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 5 });
  }
  drawCountsStrip();
}

export function codexKeys(e) {
  const n = pages();
  if (e.key === 'ArrowRight') G.ui.codexPage = (G.ui.codexPage + 1) % n;
  else if (e.key === 'ArrowLeft') G.ui.codexPage = (G.ui.codexPage - 1 + n) % n;
  else if (e.key === 'u' || e.key === 'U') G.ui.codexUp = !G.ui.codexUp;
  else if (e.key === 'c' || e.key === 'C') act.closeOverlay();
  else {
    const k = Number(e.key);
    if (k >= 1 && k <= TABS.length) { G.ui.codexFilter = TABS[k - 1]; G.ui.codexPage = 0; }
  }
}

export { ctx };
