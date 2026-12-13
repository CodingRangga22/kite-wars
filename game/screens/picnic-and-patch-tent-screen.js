// Rest stops: the PICNIC (snack to heal 35% or retie a card) and the PATCH TENT (upgrade any one card for free).
import { W, INK, HEAVY, panel, text, button } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { drawFlyer } from '../art/young-flyer-hero.js';
import { icon } from '../art/icon-library.js';
import { drawRoomFrame, finishRoomFrame } from './room-frame.js';

function option(x, y, w, h, ic, color, title, sub, key, fn, disabled) {
  button(x, y, w, h, title, fn, { fill: color, size: 30, key, sub, disabled });
  icon(ic, x + 46, y + h / 2 - 4, 54, '#ffffff');
}

export function renderRest(t) {
  const r = G.room;
  const run = G.run;
  const heal = Math.floor(run.maxHp * 0.35);
  drawRoomFrame(t, r.done ? 'PICNIC · RESTED' : `PICNIC · HP ${run.hp}/${run.maxHp}`, 'Lay out the blanket: eat, or retie your kite before the Champion');
  drawFlyer(run.hero, 250, 620, 360, 320, t, { tension: 2 });
  panel(150, 630, 220, 40, { fill: '#ff6f61', r: 10 });
  text('PICNIC BLANKET', 260, 650, { size: 18, font: HEAVY, color: '#fff', align: 'center' });
  option(520, 250, 600, 120, 'heal', '#2dc653', `SNACK · HEAL ${heal}`, `HP ${run.hp} → ${Math.min(run.maxHp, run.hp + heal)}`, '1', () => act.restHeal(), r.done);
  option(520, 400, 600, 120, 'forge', '#00a6a6', 'RETIE · UPGRADE A CARD', 'Pick any card: it gains its + form for the rest of the run', '2', () => act.restRetie(), r.done);
  button(700, 580, 260, 70, 'CONTINUE', () => act.leaveRoom(), { key: 'Enter', fill: '#ffd23f', size: 24 });
  finishRoomFrame();
}

export function restKeys(e) {
  if (e.key === '1') act.restHeal();
  else if (e.key === '2') act.restRetie();
  else if (e.key === 'Enter') act.leaveRoom();
}

export function renderForge(t) {
  const r = G.room;
  drawRoomFrame(t, r.done ? 'PATCH TENT · CARD UPGRADED' : 'PATCH TENT · UPGRADE ONE CARD', 'The festival tailors patch and reinforce one card for free');
  drawFlyer(G.run.hero, 250, 620, 360, 320, t, { tension: 3 });
  option(520, 300, 600, 130, 'forge', '#00a6a6', 'CHOOSE A CARD', 'Its + form deals or guards more, or costs less', '1', () => act.restRetie(), r.done);
  button(700, 500, 260, 70, 'CONTINUE', () => act.leaveRoom(), { key: 'Enter', fill: '#ffd23f', size: 24 });
  text('Upgraded cards show a + after their name', W / 2 + 180, 610, { size: 18, color: '#fff', align: 'center', stroke: INK, lw: 5 });
  finishRoomFrame();
}

export function forgeKeys(e) {
  if (e.key === '1') act.restRetie();
  else if (e.key === 'Enter') act.leaveRoom();
}
