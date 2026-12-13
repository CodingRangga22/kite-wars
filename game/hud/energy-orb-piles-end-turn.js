// Bottom HUD: the big sun-orb energy counter, draw and discard piles with counts, and END TURN with its outcome preview.
import { ctx, INK, HEAVY, panel, text, hot, hovering, keycap } from '../render/canvas-kit.js';
import { icon } from '../art/icon-library.js';
import { endTurnCaption } from '../combat/end-turn-outcome.js';

export function drawEnergyOrb(x, y, energy, max, t = 0) {
  const r = 66;
  const pulse = energy > 0 ? 1 + Math.sin(t * 3) * 0.03 : 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  for (let i = 0; i < 12; i++) {
    ctx.save(); ctx.rotate((i * Math.PI) / 6 + t * 0.3);
    ctx.beginPath(); ctx.moveTo(-10, -r + 4); ctx.lineTo(0, -r - 18); ctx.lineTo(10, -r + 4); ctx.closePath();
    ctx.fillStyle = energy > 0 ? '#ffb703' : '#b8b8c8'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }
  const g = ctx.createRadialGradient(-18, -20, 8, 0, 0, r);
  g.addColorStop(0, energy > 0 ? '#fff7b0' : '#e6e6ee');
  g.addColorStop(1, energy > 0 ? '#ff9f1c' : '#9a9aae');
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  text(`${energy}/${max}`, x, y + 4, { size: 46, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 7 });
  panel(x - 48, y + 60, 96, 24, { fill: '#ffffff', r: 8, lw: 2, shadow: false });
  text('ENERGY', x, y + 72, { size: 15, font: HEAVY, color: INK, align: 'center' });
}

export function drawPile(x, y, w, label, count, iconName, key = null) {
  panel(x, y, w, 50, { fill: '#ffffff', r: 12 });
  icon(iconName, x + 28, y + 25, 34);
  text(label, x + 52, y + 16, { size: 13, font: HEAVY, color: '#6c6c8a' });
  text(String(count), x + 52, y + 35, { size: 24, font: HEAVY, color: INK });
  if (key) keycap(key, x + w - 40, y + 11, 15);
}

/** END TURN [E]: "you take 13 · tension 7"; armed state asks for a second press when energy is unspent. */
export function drawEndTurnButton(fight, x, y, w, h, onPress) {
  const cap = endTurnCaption(fight);
  const armed = !!cap.warn;
  const over = hovering(x, y, w, h);
  const fill = armed ? '#ff6b6b' : over ? '#7cf0a0' : '#38d26b';
  panel(x, y - (over ? 3 : 0), w, h, { fill, r: 16, lw: 4 });
  text(armed ? 'PRESS AGAIN' : 'END TURN', x + w / 2 - 16, y + h / 2 - (over ? 3 : 0), { size: 28, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 6, maxW: w - 70 });
  keycap('E', x + w - 42, y + h / 2 - 14 - (over ? 3 : 0), 18);
  hot(x, y, w, h, onPress);
  panel(x - 6, y + h + 8, w + 12, 30, { fill: armed ? '#fff0f0' : '#ffffff', r: 10, lw: 2.5, shadow: false });
  text(armed ? cap.warn : cap.line, x + w / 2, y + h + 23, { size: 16, font: HEAVY, color: armed ? '#d00000' : cap.p.take > 0 ? '#d00000' : '#0a8f3c', align: 'center', maxW: w + 4 });
}
