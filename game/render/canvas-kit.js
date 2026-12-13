// One canvas at a fixed 1280×800, letterboxed to the window; text, panel and click-region helpers used by every screen.
import { G } from '../core/game-state.js';

export const W = 1280;
export const H = 800;
export const FONT = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';
export const HEAVY = '"Arial Black", "Segoe UI Black", "Trebuchet MS", sans-serif';
export const INK = '#1b1b3a';

export const canvas = document.getElementById('game');
export const ctx = canvas.getContext('2d');

export function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
  canvas.width = Math.round(W * Math.max(1, scale) * dpr);
  canvas.height = Math.round(H * Math.max(1, scale) * dpr);
  canvas._scale = canvas.width / W;
}

export function beginFrame() {
  ctx.setTransform(canvas._scale, 0, 0, canvas._scale, 0, 0);
  ctx.clearRect(0, 0, W, H);
  G.hot = [];
}

export function rr(x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** A rounded panel with a thick dark outline and an optional drop shadow — the house style that reads when shrunk. */
export function panel(x, y, w, h, { fill = '#fff', stroke = INK, lw = 3, r = 14, shadow = true, alpha = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha = alpha;
  if (shadow) {
    ctx.fillStyle = 'rgba(20,20,60,0.22)';
    rr(x + 4, y + 6, w, h, r);
    ctx.fill();
  }
  ctx.fillStyle = fill;
  rr(x, y, w, h, r);
  ctx.fill();
  if (lw > 0) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  ctx.restore();
}

export function text(str, x, y, { size = 20, color = '#fff', align = 'left', baseline = 'middle', font = FONT, weight = 'bold', stroke = null, lw = 5, maxW = 0 } = {}) {
  ctx.save();
  let s = size;
  ctx.font = `${weight} ${s}px ${font}`;
  if (maxW > 0) {
    while (s > 9 && ctx.measureText(str).width > maxW) {
      s -= 1;
      ctx.font = `${weight} ${s}px ${font}`;
    }
  }
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  if (stroke) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.strokeText(str, x, y);
  }
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
  ctx.restore();
  return s;
}

export function measure(str, size, font = FONT, weight = 'bold') {
  ctx.save();
  ctx.font = `${weight} ${size}px ${font}`;
  const w = ctx.measureText(str).width;
  ctx.restore();
  return w;
}

/** Word-wrap into lines no wider than maxW. */
export function wrap(str, maxW, size, font = FONT, weight = 'bold') {
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const tryLine = line ? `${line} ${word}` : word;
    if (measure(tryLine, size, font, weight) > maxW && line) {
      lines.push(line);
      line = word;
    } else line = tryLine;
  }
  if (line) lines.push(line);
  return lines;
}

/** Register a clickable region for this frame. Later regions sit on top. */
export function hot(x, y, w, h, onClick, id = null) {
  G.hot.push({ x, y, w, h, onClick, id });
}

export function hovering(x, y, w, h) {
  const m = G.ui.mouse;
  return m.x >= x && m.x <= x + w && m.y >= y && m.y <= y + h;
}

export function button(x, y, w, h, label, onClick, { fill = '#ffd23f', color = INK, size = 22, key = null, disabled = false, sub = null } = {}) {
  const over = !disabled && hovering(x, y, w, h);
  panel(x, y - (over ? 3 : 0), w, h, { fill: disabled ? '#c9c9d6' : over ? lighten(fill) : fill, r: 14 });
  const cy = y - (over ? 3 : 0) + (sub ? h / 2 - 10 : h / 2);
  text(label, x + w / 2, cy, { size, color: disabled ? '#77778a' : color, align: 'center', font: HEAVY, maxW: w - (key ? 70 : 20) });
  if (sub) text(sub, x + w / 2, cy + 24, { size: 15, color: disabled ? '#77778a' : color, align: 'center', maxW: w - 16 });
  if (key) keycap(key, x + w - 40, y - (over ? 3 : 0) + 8);
  if (!disabled) hot(x, y, w, h, onClick);
}

export function keycap(key, x, y, size = 18) {
  const w = Math.max(30, measure(key, size) + 14);
  panel(x, y, w, 28, { fill: '#ffffff', r: 6, lw: 2, shadow: false });
  text(key, x + w / 2, y + 14, { size, color: INK, align: 'center' });
}

export function lighten(hex, amt = 0.18) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((n >> 16) & 255) + 255 * amt);
  const g = Math.min(255, ((n >> 8) & 255) + 255 * amt);
  const b = Math.min(255, (n & 255) + 255 * amt);
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

export function darken(hex, amt = 0.25) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) * (1 - amt);
  const g = ((n >> 8) & 255) * (1 - amt);
  const b = (n & 255) * (1 - amt);
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
