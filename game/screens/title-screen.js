// Title: the KITE WARS logo over the festival, a pick of three flyers (keys 1–3), START RUN [Enter] and CODEX [C].
import { ctx, W, INK, HEAVY, panel, text, button, keycap, hot, wrap } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { HEROES } from '../heroes/festival-flyers.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawFlyer } from '../art/young-flyer-hero.js';
import { drawRivalKite } from '../art/rival-kite-sprites.js';
import { FOE_BY_ID } from '../foes/24-foes-6-elites-3-bosses.js';
import { drawCountsStrip } from '../hud/counts-strip.js';

const LOGO_COLORS = ['#ff006e', '#ffbe0b', '#3a86ff', '#38b000', '#fb5607', '#8338ec', '#ff006e', '#3a86ff', '#ffbe0b'];

export function newSeed() {
  return (Date.now() % 1000000) + 1;
}

/** Three flyer cards: art, name, kite, HP and a two-line pitch; keys 1–3 pick, the pick glows. */
function heroPicker(t) {
  const pick = G.ui.heroPick ?? 'mika';
  HEROES.forEach((hero, i) => {
    const px = 70 + i * 390, py = 268, pw = 360, ph = 330;
    const on = hero.id === pick;
    if (on) { ctx.save(); ctx.shadowColor = '#fff27a'; ctx.shadowBlur = 30; panel(px, py, pw, ph, { fill: '#fff27a', r: 22, lw: 0, shadow: false }); ctx.restore(); }
    panel(px, py, pw, ph, { fill: on ? '#fffbe6' : 'rgba(255,255,255,0.92)', r: 22, lw: on ? 5 : 3 });
    ctx.save(); ctx.beginPath(); ctx.rect(px + 4, py + 4, pw - 8, 212); ctx.clip();
    drawFlyer(hero, px + 110, py + 205, px + 250, py + 80, t + i, { tension: on ? 6 : 2, scale: 0.85 });
    ctx.restore();
    text(hero.name, px + 22, py + 240, { size: 32, font: HEAVY, color: hero.colors.shirt, stroke: INK, lw: 7 });
    text(`${hero.kite} · ${hero.hp} HP`, px + pw - 20, py + 242, { size: 17, font: HEAVY, color: INK, align: 'right', maxW: 200 });
    wrap(hero.blurb, pw - 40, 17).slice(0, 2).forEach((l, k) => text(l, px + 20, py + 278 + k * 22, { size: 17, color: '#44446a' }));
    keycap(String(i + 1), px + 22, py + 22, 15);
    hot(px, py, pw, ph, () => { G.ui.heroPick = hero.id; });
  });
}

function startRun() {
  act.newRun(G.nextSeed ?? newSeed(), G.ui.heroPick ?? 'mika');
}

export function renderTitle(t) {
  drawFestivalSky(1, t);
  drawRivalKite(FOE_BY_ID['red-roc'], 1150, 150, 120, { t, tier: 'boss' });
  drawRivalKite(FOE_BY_ID['koi-windsock'], 120, 160, 90, { t });
  const word = 'KITE WARS';
  let x = W / 2 - 330;
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const y = 150 + Math.sin(t * 2 + i * 0.6) * 8;
    if (ch !== ' ') text(ch, x, y, { size: 118, font: HEAVY, color: LOGO_COLORS[i], align: 'center', stroke: INK, lw: 14 });
    x += ch === ' ' ? 50 : 84;
  }
  text('Pick a flyer · fly WITH the wind · CUT your string before it SNAPS', W / 2, 232, { size: 26, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 7 });
  heroPicker(t);
  button(400, 624, 320, 70, 'START RUN', startRun, { key: 'Enter', size: 30, fill: '#38d26b' });
  button(764, 632, 200, 56, 'CODEX', () => act.openCodex(), { key: 'C', size: 22, fill: '#ffd23f' });
  text('Mouse or keys · 1–3 pick · 1–9 play · Tab target · E end turn · N mute', W / 2, 734, { size: 18, color: '#fff', align: 'center', stroke: INK, lw: 5 });
  drawCountsStrip();
}

export function titleKeys(e) {
  if (e.key === 'Enter') startRun();
  const k = Number(e.key);
  if (k >= 1 && k <= HEROES.length) G.ui.heroPick = HEROES[k - 1].id;
}
