// Festival events (a scene, a question, choices that state their outcome) and the PRIZE stall (a charm and gold).
import { ctx, INK, HEAVY, panel, text, button, wrap } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { CHARM_BY_ID } from '../charms/30-charms-9-triggers.js';
import { drawMotif } from '../art/card-motifs.js';
import { icon } from '../art/icon-library.js';
import { drawRoomFrame, finishRoomFrame } from './room-frame.js';

export function renderEvent(t) {
  const r = G.room;
  const ev = r.event;
  drawRoomFrame(t, `EVENT · ${ev.title.toUpperCase()}`, 'Every choice says what it costs');
  panel(70, 220, 420, 420, { fill: '#fff8e7', r: 22 });
  ctx.save();
  ctx.beginPath(); ctx.arc(280, 400, 150, 0, Math.PI * 2); ctx.fillStyle = '#bdefff'; ctx.fill();
  ctx.restore();
  drawMotif(ev.motif, 280, 400, 110, '#ff5d8f');
  const lines = wrap(ev.text, 640, 24);
  panel(530, 220, 690, 40 + lines.length * 32, { fill: '#ffffff', r: 18 });
  lines.forEach((l, i) => text(l, 555, 248 + i * 32, { size: 24, color: INK }));
  ev.options.forEach((o, i) => {
    const y = 300 + lines.length * 32 + i * 96;
    const chosen = r.chosen === i;
    button(530, y, 690, 82, `${o.label.toUpperCase()}`, () => act.eventChoose(i), { key: String(i + 1), sub: o.outcome, fill: chosen ? '#9ef01a' : '#ffd23f', size: 24, disabled: r.chosen !== null && !chosen });
  });
  if (r.chosen !== null) button(840, 690, 380, 64, 'CONTINUE', () => act.leaveRoom(), { key: 'Enter', fill: '#38d26b', size: 24 });
  finishRoomFrame();
}

export function eventKeys(e) {
  const k = Number(e.key);
  if (k >= 1 && k <= 3) act.eventChoose(k - 1);
  else if (e.key === 'Enter' && G.room.chosen !== null) act.leaveRoom();
}

export function renderTreasure(t) {
  const r = G.room;
  const c = r.charm ? CHARM_BY_ID[r.charm] : null;
  drawRoomFrame(t, r.taken ? 'PRIZE CLAIMED!' : 'PRIZE STALL · CLAIM YOUR PRIZE', 'Halfway up the grounds, the judges hand out prizes');
  panel(340, 230, 600, 300, { fill: '#fff8e7', r: 24 });
  icon('treasure', 470, 380, 150, '#ffbe0b');
  icon('coin', 650, 300, 50);
  text(`+${r.gold} GOLD`, 690, 300, { size: 30, font: HEAVY, color: '#b07d00' });
  if (c) {
    icon('star', 650, 380, 54, c.color);
    text(c.name.toUpperCase(), 690, 372, { size: 26, font: HEAVY, color: INK, maxW: 240 });
    text(c.text, 690, 404, { size: 18, color: '#44446a', maxW: 240 });
  }
  if (!r.taken) button(500, 560, 280, 76, 'TAKE PRIZE', () => act.takeTreasure(), { key: '1', fill: '#ffd23f', size: 26 });
  else button(500, 560, 280, 76, 'CONTINUE', () => act.leaveRoom(), { key: 'Enter', fill: '#38d26b', size: 26 });
  finishRoomFrame();
}

export function treasureKeys(e) {
  if (e.key === '1') act.takeTreasure();
  else if (e.key === 'Enter') { act.takeTreasure(); act.leaveRoom(); }
}
