// Shared frame for every room screen: festival sky, top bar, one giant headline with a sub-line, and the counts strip.
import { W, INK, HEAVY, text } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawTopBar } from '../hud/top-bar-and-rule-ribbon.js';
import { drawCountsStrip } from '../hud/counts-strip.js';

export function drawRoomFrame(t, headline, sub = null, { horizon = 520, color = '#fff' } = {}) {
  drawFestivalSky(G.run?.act ?? 1, t, { horizon });
  if (G.run) drawTopBar(G.run.hp, G.run.maxHp);
  text(headline, W / 2, 138, { size: 54, font: HEAVY, color, align: 'center', stroke: INK, lw: 11, maxW: W - 60 });
  if (sub) text(sub, W / 2, 186, { size: 24, font: HEAVY, color: '#ffe94d', align: 'center', stroke: INK, lw: 6, maxW: W - 80 });
}

export function finishRoomFrame() {
  drawCountsStrip();
}
