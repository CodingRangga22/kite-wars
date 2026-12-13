// The deck viewer (D) and the card picker used by retie, patch tent and shop trim: one grid of your cards.
import { ctx, W, H, INK, HEAVY, text, button, hot, hovering } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { cardForm } from '../cards/100-cards-200-forms.js';
import { drawCard } from '../art/card-face.js';

const ORDER = { ATTACK: 0, CUT: 1, SKILL: 2, STYLE: 3 };

function deckGrid(pick) {
  const deck = [...G.run.deck].sort((a, b) => ORDER[cardForm(a).type] - ORDER[cardForm(b).type] || a.id.localeCompare(b.id));
  const perRow = 10;
  const cw = deck.length > 20 ? 108 : 118;
  const chh = cw * 1.405;
  deck.forEach((inst, i) => {
    const x = 30 + (i % perRow) * (cw + 8);
    const y = 150 + Math.floor(i / perRow) * (chh + 10);
    const form = cardForm(inst);
    const eligible = !pick || G.picker.mode !== 'upgrade' || !inst.up;
    const over = pick && eligible && hovering(x, y, cw, chh);
    // in upgrade mode, hovering shows the + form
    const shown = over && G.picker.mode === 'upgrade' ? cardForm({ ...inst, up: true }) : form;
    drawCard(shown, x, y - (over ? 8 : 0), cw, chh, { glow: over, dim: !eligible });
    if (pick && eligible) hot(x, y, cw, chh, () => act.pickFromDeck(inst.uid));
  });
}

export function renderDeckOverlay() {
  ctx.fillStyle = 'rgba(20,30,70,0.86)';
  ctx.fillRect(0, 0, W, H);
  text(`YOUR DECK · ${G.run.deck.length} CARDS`, W / 2, 70, { size: 46, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 9 });
  button(1080, 40, 170, 56, 'CLOSE', () => act.closeOverlay(), { key: 'Esc', fill: '#ff8fab', size: 20 });
  deckGrid(false);
}

export function renderPicker() {
  ctx.fillStyle = 'rgba(20,30,70,0.86)';
  ctx.fillRect(0, 0, W, H);
  text(G.picker.title, W / 2, 70, { size: 44, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 9 });
  text(G.picker.mode === 'upgrade' ? 'Hover a card to preview its + form · click to choose' : 'Click a card to remove it from your deck', W / 2, 116, { size: 20, color: '#ffe94d', align: 'center' });
  button(1080, 40, 170, 56, 'CANCEL', () => act.closePicker(), { key: 'Esc', fill: '#ff8fab', size: 20 });
  deckGrid(true);
}

export function overlayKeys(e) {
  if (e.key === 'd' || e.key === 'D') act.closeOverlay();
}
