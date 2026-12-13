// The end of a run, won or lost: giant headline, the three Champions (beaten ones stamped), the flyer, six big stats,
// the top card by damage, a FINAL DECK strip of grouped card tiles, score and seed. No combat FX survive here.
import { ctx, W, INK, HEAVY, panel, text, button, measure } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { FOES } from '../foes/24-foes-6-elites-3-bosses.js';
import { CARD_BY_ID, cardForm } from '../cards/100-cards-200-forms.js';
import { roomNumber, ROOMS_A_RUN } from '../map/three-acts-15-rooms-each.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawRivalKite } from '../art/rival-kite-sprites.js';
import { drawFlyer } from '../art/young-flyer-hero.js';
import { drawCard, TYPE_COLOR } from '../art/card-face.js';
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

const TYPE_ORDER = ['ATTACK', 'SKILL', 'CUT', 'STYLE'];

/** The deck the run ended with: one tile per card form (cost gem, name, ×count), grouped and coloured by type. */
function drawFinalDeckStrip(run, x, y, w, h) {
  const groups = new Map();
  for (const inst of run.deck) {
    const form = cardForm(inst);
    const key = `${inst.id}${inst.up ? '+' : ''}`;
    const g = groups.get(key) ?? { form, n: 0 };
    g.n++;
    groups.set(key, g);
  }
  const tiles = [...groups.values()].sort((a, b) => TYPE_ORDER.indexOf(a.form.type) - TYPE_ORDER.indexOf(b.form.type) || b.n - a.n || a.form.cost - b.form.cost);
  panel(x, y, w, h, { fill: '#ffffff', r: 18, lw: 4 });
  text(`FINAL DECK · ${run.deck.length} CARDS`, x + 18, y + 20, { size: 20, font: HEAVY, color: INK });
  // type counts as coloured chips on the header row: the grouping key for the tiles below
  let cx = x + w - 16;
  for (const type of [...TYPE_ORDER].reverse()) {
    const n = run.deck.filter((i) => cardForm(i).type === type).length;
    if (!n) continue;
    const label = `${type} ${n}`;
    const cw = measure(label, 15, HEAVY) + 20;
    cx -= cw;
    panel(cx, y + 8, cw, 24, { fill: TYPE_COLOR[type], r: 12, lw: 2, shadow: false });
    text(label, cx + cw / 2, y + 21, { size: 15, font: HEAVY, color: '#fff', align: 'center' });
    cx -= 8;
  }
  const perRow = 5;
  const gap = 6;
  const tw = (w - 32 - gap * (perRow - 1)) / perRow;
  const th = 38;
  // too many forms for two rows: share the slots round-robin across types (most-held first), then regroup,
  // so every type of the deck shows, not just its attacks
  let shown = tiles;
  if (tiles.length > perRow * 2) {
    const byType = TYPE_ORDER.map((type) => tiles.filter((g) => g.form.type === type));
    const pick = new Set();
    for (let round = 0; pick.size < perRow * 2 - 1; round++) {
      for (const list of byType) if (list[round] && pick.size < perRow * 2 - 1) pick.add(list[round]);
    }
    shown = tiles.filter((g) => pick.has(g));
  }
  shown.forEach((g, i) => {
    const tx = x + 16 + (i % perRow) * (tw + gap);
    const ty = y + 38 + Math.floor(i / perRow) * (th + 4);
    panel(tx, ty, tw, th, { fill: TYPE_COLOR[g.form.type], r: 10, lw: 2.5, shadow: false });
    ctx.beginPath(); ctx.arc(tx + 19, ty + th / 2, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#ffe066'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    text(String(g.form.cost), tx + 19, ty + th / 2 + 1, { size: 18, font: HEAVY, color: INK, align: 'center' });
    const countW = g.n > 1 ? 30 : 0;
    text(g.form.name.toUpperCase(), tx + 38, ty + th / 2 + 1, { size: 16, font: HEAVY, color: '#fff', stroke: INK, lw: 3.5, maxW: tw - 44 - countW });
    if (g.n > 1) {
      panel(tx + tw - 32, ty + 8, 26, 22, { fill: '#ffffff', r: 8, lw: 2, shadow: false });
      text(`×${g.n}`, tx + tw - 19, ty + 20, { size: 15, font: HEAVY, color: INK, align: 'center' });
    }
  });
  if (shown.length < tiles.length) {
    const i = shown.length;
    const tx = x + 16 + (i % perRow) * (tw + gap);
    const ty = y + 38 + Math.floor(i / perRow) * (th + 4);
    const rest = run.deck.length - shown.reduce((s, g) => s + g.n, 0);
    panel(tx, ty, tw, th, { fill: '#e6e6f0', r: 10, lw: 2.5, shadow: false });
    text(`+${rest} MORE`, tx + tw / 2, ty + th / 2 + 1, { size: 16, font: HEAVY, color: INK, align: 'center' });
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
  panel(300, 428, 664, 208, { fill: '#ffffff', r: 20, lw: 5 });
  stats.forEach(([label, value], i) => {
    const x = 300 + (i % 3) * 221 + 110;
    const y = 472 + Math.floor(i / 3) * 96;
    text(String(value), x, y, { size: 56, font: HEAVY, color: INK, align: 'center' });
    text(label, x, y + 40, { size: 19, font: HEAVY, color: '#6c6c8a', align: 'center' });
  });

  drawFinalDeckStrip(run, 300, 648, 964, 122);

  // top card gets its own column, clear of the Champions and the buttons
  const top = Object.entries(s.dmgByCard).sort((a, b) => b[1] - a[1])[0];
  if (top) {
    text(`TOP CARD · ${top[1]} DMG`, 1135, 182, { size: 22, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 6, maxW: 240 });
    drawCard(CARD_BY_ID[top[0]], 1036, 202, 198, 278, { glow: true });
  }
  button(1010, 494, 250, 64, 'NEW RUN', () => { G.nextSeed = newSeed(); act.newRun(G.nextSeed); }, { key: 'Enter', fill: '#38d26b', size: 26 });
  button(1010, 570, 250, 54, 'TITLE', () => act.toTitle(), { fill: '#ffd23f', size: 22 });
  drawCountsStrip();
}

export function summaryKeys(e) {
  if (e.key === 'Enter') { G.nextSeed = newSeed(); act.newRun(G.nextSeed); }
}
