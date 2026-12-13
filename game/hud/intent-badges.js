// Big intent badges above each foe (icon + number, coloured by intent) with a NEXT · THEN forecast pill beneath.
import { ctx, INK, HEAVY, panel, text, measure } from '../render/canvas-kit.js';
import { icon } from '../art/icon-library.js';

const KIND_COLOR = { atk: '#ff3b3b', guard: '#2f80ed', buff: '#ff8c00', debuff: '#8e44ad', tug: '#ff006e', heal: '#2dc653' };

/** The pieces of an intent as [icon, label, colour], attack first. */
export function intentParts(r) {
  const m = r.move;
  const parts = [];
  if (m.atk) parts.push(['sword', r.hits > 1 ? `${r.perHit}×${r.hits}` : `${r.perHit}`, KIND_COLOR.atk]);
  if (m.guard) parts.push(['shield', `${m.guard}`, KIND_COLOR.guard]);
  if (m.lift) parts.push(['lift', `+${m.lift}`, KIND_COLOR.buff]);
  if (m.tug) parts.push(['tug', `+${m.tug}`, KIND_COLOR.tug]);
  if (m.fray) parts.push(['frayed', `${m.fray}`, KIND_COLOR.debuff]);
  if (m.tangle) parts.push(['tangled', `${m.tangle}`, KIND_COLOR.debuff]);
  if (m.heal) parts.push(['heal', `${m.heal}`, KIND_COLOR.heal]);
  return parts;
}

function partsWidth(parts, size) {
  return parts.reduce((s, [, label], i) => s + size * 1.05 + measure(label, size, HEAVY) + (i ? 10 : 0), 0);
}

function drawParts(parts, x, y, size, textColor = '#fff', stroke = INK) {
  let cx = x;
  parts.forEach(([ic, label, color], i) => {
    if (i) cx += 10;
    icon(ic, cx + size * 0.45, y, size * 0.95, ic === 'sword' ? '#ffffff' : color === KIND_COLOR.atk ? '#fff' : color);
    cx += size * 1.05;
    text(label, cx, y + 1, { size, font: HEAVY, color: textColor, stroke, lw: size * 0.22 });
    cx += measure(label, size, HEAVY);
  });
}

export function badgeSize(r, size = 32) {
  const parts = intentParts(r);
  return { w: partsWidth(parts, size) + 26, h: size + 18 };
}

/** The NOW badge at rect (x, y, w, h). */
export function drawIntentBadge(r, x, y, w, h, size = 32) {
  const parts = intentParts(r);
  const main = parts[0]?.[2] ?? INK;
  panel(x, y, w, h, { fill: main, r: h / 2, lw: 3.5 });
  drawParts(parts, x + 13, y + h / 2, size);
  const tag = windTagRect(r, x, y, w);
  if (tag) {
    // the wind only adds to attacks, so the tag says exactly that and shows on attack intents only
    panel(tag.x, tag.y, tag.w, tag.h, { fill: '#2dc653', r: 8, lw: 2, shadow: false });
    text(tag.label, tag.x + tag.w / 2, tag.y + 12, { size: 13, font: HEAVY, color: '#fff', align: 'center' });
  }
}

/** The "WIND +N DMG" tag riding on the badge's top-right corner, or null when the wind adds nothing. */
export function windTagRect(r, x, y, w) {
  if (!(r.windBoost > 0 && r.move.atk)) return null;
  const label = `WIND +${r.windBoost} DMG`;
  const tw = measure(label, 13, HEAVY) + 16;
  return { x: x + w - tw + 20, y: y - 16, w: tw, h: 24, label };
}

const LABEL_W = () => Math.max(measure('NEXT', 13, HEAVY), measure('THEN', 13, HEAVY));
const ROW_H = 23;

/** Two stacked rows, NEXT then THEN, so the forecast stays as narrow as one foe's column. */
export function forecastSize(next, then, size = 17) {
  const a = partsWidth(intentParts(next), size);
  const b = then ? partsWidth(intentParts(then), size) : 0;
  return { w: Math.max(a, b) + LABEL_W() + 30, h: (then ? 2 : 1) * ROW_H + 6 };
}

/** NEXT ⚔6 / THEN 🛡12 drawn with real icons, one row each. */
export function drawForecastPill(next, then, x, y, w, h, size = 17) {
  panel(x, y, w, h, { fill: '#ffffff', r: 12, lw: 2.5, shadow: false });
  const rows = then ? [['NEXT', next], ['THEN', then]] : [['NEXT', next]];
  rows.forEach(([label, r], i) => {
    const cy = y + 3 + ROW_H * i + ROW_H / 2;
    if (i) { ctx.fillStyle = '#e6e6f0'; ctx.fillRect(x + 8, y + 3 + ROW_H - 1, w - 16, 2); }
    text(label, x + 10, cy + 1, { size: 13, font: HEAVY, color: '#6c6c8a' });
    drawParts(intentParts(r), x + 16 + LABEL_W(), cy, size, INK, null);
  });
}
