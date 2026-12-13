// The rule ribbon (one sentence of the signature mechanic) and the top bar: HP, gold, act, ROOM X OF 45, deck, charms.
import { ctx, W, INK, HEAVY, panel, text, hot, keycap } from '../render/canvas-kit.js';
import { icon } from '../art/icon-library.js';
import { ACTS, roomNumber, ROOMS_A_RUN } from '../map/three-acts-15-rooms-each.js';
import { CHARM_BY_ID } from '../charms/30-charms-9-triggers.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';

export const RULE_TEXT = 'FLY WITH THE WIND for +2 per strength  ·  TENSION powers your CUT  ·  past 10 your string SNAPS';

export function drawRuleRibbon(textLine = RULE_TEXT) {
  ctx.fillStyle = '#ffd23f';
  ctx.fillRect(0, 0, W, 38);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 36, W, 3);
  for (let x = -20; x < W; x += 34) {
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 14, 0); ctx.lineTo(x - 6, 36); ctx.lineTo(x - 20, 36); ctx.fill();
  }
  text(textLine, W / 2, 19, { size: 21, font: HEAVY, color: INK, align: 'center', maxW: W - 40 });
}

/** Charm chips: a coloured disc with the charm's first letter; hover names it. */
export function drawCharmRow(x, y, ids, size = 30) {
  ids.forEach((id, i) => {
    const c = CHARM_BY_ID[id];
    const cx = x + i * (size + 6) + size / 2;
    ctx.beginPath(); ctx.arc(cx, y, size / 2, 0, Math.PI * 2);
    ctx.fillStyle = c.color; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    text(c.name[0], cx, y + 1, { size: size * 0.55, font: HEAVY, color: INK, align: 'center' });
  });
}

export function drawTopBar(hp, maxHp) {
  const run = G.run;
  if (!run) return;
  panel(8, 44, W - 16, 48, { fill: '#ffffff', r: 12, lw: 3 });
  // hero + HP
  icon('heart', 34, 68, 30);
  text(`${run.hero.name}  ${hp}/${maxHp}`, 56, 68, { size: 24, font: HEAVY, color: '#d90429' });
  // gold
  icon('coin', 262, 68, 28);
  text(`${run.gold}`, 282, 68, { size: 24, font: HEAVY, color: '#b07d00' });
  // act + room
  const col = Math.max(0, run.pos.col);
  const actInfo = ACTS[run.act - 1];
  panel(352, 50, 470, 36, { fill: '#3a86ff', r: 10, lw: 2.5, shadow: false });
  text(`ACT ${run.act} · ${actInfo.name.toUpperCase()} · ROOM ${roomNumber(run.act, col)} OF ${ROOMS_A_RUN}`, 587, 68, { size: 19, font: HEAVY, color: '#fff', align: 'center', maxW: 450 });
  // deck
  icon('deck', 846, 68, 28);
  text(`DECK ${run.deck.length}`, 864, 68, { size: 18, font: HEAVY, color: INK, maxW: 84 });
  keycap('D', 952, 54, 15);
  hot(832, 48, 160, 40, () => act.openDeck());
  // charms
  drawCharmRow(1000, 68, run.charms.slice(0, 7), 28);
  if (run.charms.length > 7) text(`+${run.charms.length - 7}`, 1250, 68, { size: 16, color: INK });
}
