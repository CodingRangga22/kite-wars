// After a win: gold and (from elites and Champions) a charm, then pick 1 of 3 big cards, each with a synergy hint.
import { ctx, INK, HEAVY, panel, text, button, hot, hovering } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { CARD_BY_ID } from '../cards/100-cards-200-forms.js';
import { CHARM_BY_ID } from '../charms/30-charms-9-triggers.js';
import { synergyHint } from '../run/card-draft-with-synergy-hints.js';
import { drawCard } from '../art/card-face.js';
import { icon } from '../art/icon-library.js';
import { drawRoomFrame, finishRoomFrame } from './room-frame.js';

const TITLES = { normal: 'HEAT WON!', elite: 'ELITE BEATEN!', boss: 'CHAMPION BEATEN!' };

export function renderReward(t) {
  const r = G.room;
  drawRoomFrame(t, `${TITLES[r.tier]} · PICK 1 OF 3 CARDS`, r.tier === 'boss' ? 'The crowd cheers — fully healed for the next act' : 'Every pick changes what your next hand can do');

  // pickups
  const pickups = [['coin', `${r.took.gold ? '✓ ' : ''}+${r.gold} GOLD`, '#ffd23f', () => act.takeGold(), r.took.gold]];
  if (r.charm) pickups.push(['star', `${r.took.charm ? '✓ ' : ''}${CHARM_BY_ID[r.charm].name.toUpperCase()}`, CHARM_BY_ID[r.charm].color, () => act.takeCharm(), r.took.charm]);
  pickups.forEach(([ic, label, color, fn, done], i) => {
    const x = 190 + i * 460;
    panel(x, 214, 420, 56, { fill: done ? '#e8ffe0' : '#ffffff', r: 14 });
    icon(ic, x + 32, 242, 34, color);
    text(label, x + 60, 236, { size: 22, font: HEAVY, color: INK, maxW: 340 });
    if (ic === 'star') text(CHARM_BY_ID[r.charm].text, x + 60, 258, { size: 15, color: '#55557a', maxW: 340 });
    if (!done) hot(x, 214, 420, 56, fn);
  });

  // three draft cards
  const cw = 230;
  const ch = 323;
  r.draft.forEach((id, i) => {
    const x = 170 + i * 330;
    const y = 290;
    const over = !r.took.card && hovering(x, y, cw, ch);
    const form = CARD_BY_ID[id];
    drawCard(form, x, y - (over ? 12 : 0), cw, ch, { glow: over, dim: r.took.card, key: i + 1 });
    panel(x - 20, y + ch + 14, cw + 40, 56, { fill: '#fff27a', r: 14, lw: 2.5 });
    const hint = synergyHint(G.run, id);
    text(hint, x + cw / 2, y + ch + 42, { size: 17, font: HEAVY, color: INK, align: 'center', maxW: cw + 24 });
    if (!r.took.card) hot(x, y, cw, ch, () => act.takeDraft(i));
  });
  button(1080, 420, 170, 60, 'SKIP', () => act.skipDraft(), { fill: '#c9d6ff', size: 22, disabled: r.took.card });
  button(1050, 500, 210, 74, 'CONTINUE', () => act.leaveRoom(), { key: 'Enter', fill: '#38d26b', size: 24 });
  ctx.save();
  finishRoomFrame();
  ctx.restore();
}

export function rewardKeys(e) {
  const k = Number(e.key);
  if (k >= 1 && k <= 3) act.takeDraft(k - 1);
  else if (e.key === 'Enter') act.leaveRoom();
}
