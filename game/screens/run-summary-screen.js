// The end of a run, won or lost: giant headline, the three Champions (beaten ones stamped), the flyer, six big stats,
// the top card by damage, score and seed. No combat FX survive here (fx reset on screen change).
import { ctx, W, INK, HEAVY, panel, text, button } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { FOES } from '../foes/24-foes-6-elites-3-bosses.js';
import { CARD_BY_ID } from '../cards/100-cards-200-forms.js';
import { roomNumber, ROOMS_A_RUN } from '../map/three-acts-15-rooms-each.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawRivalKite } from '../art/rival-kite-sprites.js';
import { drawFlyer } from '../art/young-flyer-hero.js';
import { drawCard } from '../art/card-face.js';
import { drawCountsStrip } from '../hud/counts-strip.js';
import { newSeed } from './title-screen.js';

export function runScore(run) {
  const rooms = run.won ? ROOMS_A_RUN : roomNumber(run.act, Math.max(0, run.pos.col));
  return rooms * 10 + run.bossesBeaten.length * 250 + run.stats.elites * 60 + Math.floor(run.stats.damageDealt / 5) + (run.won ? 1000 : 0);
}

function confettiStill(t) {
  const colors = ['#ff006e', '#ffbe0b', '#3a86ff', '#38b000', '#fb5607', '#8338ec'];
  for (let i = 0; i < 90; i++) {
    const x = (i * 137.5 + t * 30 * ((i % 3) + 1)) % W;
    const y = (i * 61.3 + t * 60 * ((i % 4) + 1)) % 760;
    ctx.save(); ctx.translate(x, y); ctx.rotate(i + t * 2);
    ctx.fillStyle = colors[i % colors.length]; ctx.fillRect(-6, -3, 12, 7);
    ctx.restore();
  }
}

export function renderSummary(t) {
  const run = G.run;
  const won = run.won;
  const rooms = won ? ROOMS_A_RUN : roomNumber(run.act, Math.max(0, run.pos.col));
  drawFestivalSky(won ? 3 : run.act, t, { horizon: 560 });
  if (won) confettiStill(t);
  const head = won ? `RUN WON · ${ROOMS_A_RUN} ROOMS · 3 CHAMPIONS BEATEN` : `KITE DOWN · ROOM ${rooms} OF ${ROOMS_A_RUN}`;
  panel(30, 26, W - 60, 120, { fill: won ? '#ffd23f' : '#ff6b6b', r: 24, lw: 5 });
  text(head, W / 2, 72, { size: 52, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 11, maxW: W - 100 });
  text(`${run.hero.name} & the ${run.hero.kite} · seed ${run.seed} · score ${runScore(run)}`, W / 2, 122, { size: 24, font: HEAVY, color: INK, align: 'center' });

  // the flyer big in the foreground, kite high on a taut string after a win
  drawFlyer(run.hero, 140, 705, 205, 255, t, { tension: won ? 10 : 0, scale: 1.75, kiteScale: 1.5 });

  // the three Champions
  const bosses = FOES.filter((f) => f.tier === 'boss');
  bosses.forEach((b, i) => {
    const x = 420 + i * 222;
    const beaten = run.bossesBeaten.includes(b.id);
    ctx.save();
    if (!beaten) ctx.globalAlpha = 0.35;
    drawRivalKite(b, x, 262, 112, { t, tier: 'boss', hurt: 0 });
    ctx.restore();
    panel(x - 102, 352, 204, 60, { fill: beaten ? '#2dc653' : '#8a8aa0', r: 12, lw: 3 });
    text(beaten ? 'BEATEN ✓' : `ACT ${i + 1} CHAMPION`, x, 371, { size: 20, font: HEAVY, color: '#fff', align: 'center' });
    text(b.name, x, 395, { size: 16, font: HEAVY, color: '#fff', align: 'center', maxW: 194 });
  });

  // stats: big numbers so they survive the 250 px contact-sheet cell
  const s = run.stats;
  const stats = [['DAMAGE', s.damageDealt], ['CARDS PLAYED', s.cardsPlayed], ['TURNS', s.turns], ['FIGHTS', s.fights], ['ELITES', s.elites], ['ROOMS', rooms]];
  panel(300, 432, 664, 236, { fill: '#ffffff', r: 20, lw: 5 });
  stats.forEach(([label, value], i) => {
    const x = 300 + (i % 3) * 221 + 110;
    const y = 488 + Math.floor(i / 3) * 110;
    text(String(value), x, y, { size: 60, font: HEAVY, color: INK, align: 'center' });
    text(label, x, y + 44, { size: 20, font: HEAVY, color: '#6c6c8a', align: 'center' });
  });

  // top card gets its own column, clear of the Champions and the buttons
  const top = Object.entries(s.dmgByCard).sort((a, b) => b[1] - a[1])[0];
  if (top) {
    text(`TOP CARD · ${top[1]} DMG`, 1135, 182, { size: 22, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 6, maxW: 240 });
    drawCard(CARD_BY_ID[top[0]], 1036, 202, 198, 278, { glow: true });
  }
  button(1010, 520, 250, 72, 'NEW RUN', () => { G.nextSeed = newSeed(); act.newRun(G.nextSeed); }, { key: 'Enter', fill: '#38d26b', size: 26 });
  button(1010, 608, 250, 58, 'TITLE', () => act.toTitle(), { fill: '#ffd23f', size: 22 });
  drawCountsStrip();
}

export function summaryKeys(e) {
  if (e.key === 'Enter') { G.nextSeed = newSeed(); act.newRun(G.nextSeed); }
}
