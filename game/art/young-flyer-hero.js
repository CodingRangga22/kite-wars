// The young flyer on the festival field: a shaded, rim-lit kid with a spool, the hero's kite above on a taut string that
// glows with tension, a soft ground shadow, and a ring of orbiting shields while Guard is up.
import { ctx, INK } from '../render/canvas-kit.js';

function sunburstBox(x, y, s, c, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 1.3) * 0.08 - 0.12);
  // tail ribbons with bows
  ctx.beginPath(); ctx.moveTo(0, s);
  const tail = [];
  for (let i = 1; i <= 8; i++) { const p = [Math.sin(t * 3 + i * 0.8) * (5 + i * 2) - i * 5, s + i * 14]; tail.push(p); ctx.lineTo(p[0], p[1]); }
  ctx.lineWidth = 3; ctx.strokeStyle = c.tail; ctx.stroke();
  for (const i of [2, 5]) {
    const [bx, by] = tail[i];
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - 9, by - 6); ctx.lineTo(bx - 9, by + 6); ctx.closePath();
    ctx.moveTo(bx, by); ctx.lineTo(bx + 9, by - 6); ctx.lineTo(bx + 9, by + 6); ctx.closePath();
    ctx.fillStyle = c.tail; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
  }
  // soft drop shadow behind the box
  ctx.fillStyle = 'rgba(20,30,80,0.18)';
  ctx.fillRect(-s * 0.75 + 8, -s + 10, s * 1.5, s * 2);
  // box cells, shaded top to bottom
  for (const [dy, fill] of [[-s, c.kite], [s * 0.15, c.kite2]]) {
    const g = ctx.createLinearGradient(0, dy, 0, dy + s * 0.85);
    g.addColorStop(0, fill); g.addColorStop(1, shade(fill, -0.18));
    ctx.beginPath(); ctx.rect(-s * 0.75, dy, s * 1.5, s * 0.85);
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    // rim light along the sunny top-left edges
    ctx.beginPath(); ctx.moveTo(-s * 0.75 + 4, dy + s * 0.8); ctx.lineTo(-s * 0.75 + 4, dy + 4); ctx.lineTo(s * 0.75 - 4, dy + 4);
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.stroke();
  }
  ctx.save();
  ctx.beginPath(); ctx.rect(-s * 0.75, -s, s * 1.5, s * 0.85); ctx.clip();
  ctx.translate(0, -s * 0.58);
  for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(-3, 0, 6, s); }
  ctx.beginPath(); ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2); ctx.fillStyle = '#fff3a3'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-s * 0.75, -s); ctx.lineTo(-s * 0.75, s); ctx.moveTo(s * 0.75, -s); ctx.lineTo(s * 0.75, s); ctx.lineWidth = 5; ctx.strokeStyle = '#8b5a2b'; ctx.stroke();
  ctx.restore();
}

/** TAVI's Swift Delta: a swept triangle with a keel spar, shaded, with a long twin tail. */
function swiftDelta(x, y, s, c, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 1.6) * 0.1 + 0.05);
  for (const dx of [-0.25, 0.25]) {
    ctx.beginPath(); ctx.moveTo(dx * s, s * 0.45);
    for (let i = 1; i <= 8; i++) ctx.lineTo(dx * s + Math.sin(t * 3.2 + i * 0.9 + dx * 4) * (4 + i * 2) - i * 4, s * 0.45 + i * 14);
    ctx.lineWidth = 3; ctx.strokeStyle = c.tail; ctx.stroke();
  }
  const wing = () => { ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 1.15, s * 0.5); ctx.lineTo(0, s * 0.3); ctx.lineTo(-s * 1.15, s * 0.5); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(20,30,80,0.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 9;
  wing(); const g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, shade(c.kite, 0.25)); g.addColorStop(1, shade(c.kite, -0.2));
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.save(); wing(); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-s * 1.2, s * 0.5); ctx.lineTo(0, -s * 0.2); ctx.lineTo(s * 1.2, s * 0.5); ctx.closePath(); ctx.fillStyle = c.kite2; ctx.fill();
  ctx.restore();
  wing(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.8); ctx.lineTo(-s * 0.95, s * 0.4); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s * 0.3); ctx.lineWidth = 4; ctx.strokeStyle = '#8b5a2b'; ctx.stroke();
  ctx.restore();
}

/** NELL's Silk Serpent: a round dragon-face head with a long, waving silk body of coloured segments. */
function silkSerpent(x, y, s, c, t) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 9; i >= 1; i--) {
    const px = Math.sin(t * 2.4 + i * 0.7) * (6 + i * 2.5) - i * 4;
    const py = s * 0.35 + i * 15;
    ctx.beginPath(); ctx.arc(px, py, s * 0.36 * (1 - i * 0.06), 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? c.kite2 : c.tail; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.save(); ctx.shadowColor = 'rgba(20,30,80,0.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 9;
  ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.62, 0, Math.PI * 2);
  const g = ctx.createRadialGradient(-s * 0.25, -s * 0.45, 3, 0, -s * 0.2, s * 0.65); g.addColorStop(0, shade(c.kite, 0.3)); g.addColorStop(1, shade(c.kite, -0.15));
  ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.62, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  for (const dx of [-0.35, 0.35]) { ctx.beginPath(); ctx.moveTo(dx * s, -s * 0.7); ctx.lineTo(dx * s * 1.6, -s * 1.15); ctx.lineTo(dx * s * 0.5, -s * 0.78); ctx.fillStyle = c.kite2; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke(); }
  ctx.fillStyle = '#fff';
  for (const dx of [-0.22, 0.22]) { ctx.beginPath(); ctx.arc(dx * s, -s * 0.28, s * 0.14, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.arc(dx * s + 2, -s * 0.27, s * 0.06, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill(); ctx.fillStyle = '#fff'; }
  ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 0.2, 0.2, Math.PI - 0.2); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(-s * 0.2, -s * 0.45, s * 0.3, Math.PI * 1.1, Math.PI * 1.5); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  ctx.restore();
}

const HERO_KITES = { box: sunburstBox, delta: swiftDelta, serpent: silkSerpent };

/** Lighten (k > 0) or darken (k < 0) a #rrggbb colour. */
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/** Six little shields orbiting the waist; front = the half nearer the viewer. */
function shieldRing(t, front, guard) {
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = t * 1.4 + (i / n) * Math.PI * 2;
    const isFront = Math.sin(a) > 0;
    if (isFront !== front) continue;
    const sx = Math.cos(a) * 62;
    const sy = -64 + Math.sin(a) * 16;
    const k = isFront ? 1 : 0.75;
    ctx.save();
    ctx.translate(sx, sy); ctx.scale(k, k);
    ctx.globalAlpha = isFront ? 1 : 0.6;
    ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(11, -8); ctx.quadraticCurveTo(10, 8, 0, 14); ctx.quadraticCurveTo(-10, 8, -11, -8); ctx.closePath();
    ctx.fillStyle = '#48cae4'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, -7); ctx.lineTo(0, -10); ctx.lineTo(0, 9); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
    ctx.restore();
  }
  // the ring itself: back arc behind the body, front arc over it
  ctx.beginPath();
  ctx.ellipse(0, -64, 62, 16, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
  ctx.lineWidth = 4; ctx.strokeStyle = `rgba(72,202,228,${front ? 0.9 : 0.5})`; ctx.stroke();
  return guard;
}

/** Draw the flyer with feet at (x, y) and the kite at (kx, ky); scale grows the kid around the feet. */
export function drawFlyer(hero, x, y, kx, ky, t, { hurt = 0, tension = 0, guard = 0, scale = 1, kiteScale = 1 } = {}) {
  const c = hero.colors;
  const bob = Math.sin(t * 2.2) * 2;
  // taut string from the spool to the kite: colour heats up with tension
  const heat = Math.min(1, tension / 10);
  const hx = x + 30 * scale;
  const hy = y + (-80 + bob) * scale;
  ctx.beginPath(); ctx.moveTo(hx, hy);
  ctx.quadraticCurveTo(hx + 10 + (1 - heat) * 60, (hy + ky) / 2 + (1 - heat) * 40, kx, ky + 50);
  ctx.lineWidth = 2 + heat * 3;
  ctx.strokeStyle = heat > 0.7 ? `rgb(255,${Math.floor(120 - heat * 80)},60)` : '#1b1b3a';
  ctx.stroke();
  (HERO_KITES[hero.kiteShape] ?? sunburstBox)(kx, ky, 46 * kiteScale, c, t);

  // soft ground shadow
  const sg = ctx.createRadialGradient(x, y + 4, 4, x, y + 4, 62 * scale);
  sg.addColorStop(0, 'rgba(20,50,20,0.42)'); sg.addColorStop(1, 'rgba(20,50,20,0)');
  ctx.save(); ctx.translate(x, y + 4); ctx.scale(1, 0.24); ctx.translate(-x, -(y + 4));
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(x, y + 4, 62 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(x, y + bob * scale);
  ctx.scale(scale, scale);
  if (guard > 0) shieldRing(t, false, guard);
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // legs + shorts
  ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(-16, -4); ctx.moveTo(10, -40); ctx.lineTo(18, -4); ctx.lineWidth = 9; ctx.strokeStyle = c.skin; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-21, -52); ctx.lineTo(-20, -30); ctx.lineTo(-2, -30); ctx.lineTo(0, -40); ctx.lineTo(2, -30); ctx.lineTo(20, -30); ctx.lineTo(21, -52); ctx.closePath();
  ctx.fillStyle = '#3d5a9e'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
  // sneakers with a sole stripe and laces
  for (const [sx, dir] of [[-18, -1], [20, 1]]) {
    ctx.beginPath(); ctx.ellipse(sx + dir * 2, -3, 13, 7, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx + dir * 2 - 11, 1); ctx.lineTo(sx + dir * 2 + 11, 1); ctx.lineWidth = 3; ctx.strokeStyle = '#ff4d5e'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx - 3, -7); ctx.lineTo(sx + 3, -4); ctx.moveTo(sx + 3, -7); ctx.lineTo(sx - 3, -4); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
  }
  // body: shaded shirt with a sunny rim on the left, a stripe and a pocket
  ctx.beginPath(); ctx.moveTo(-24, -46); ctx.quadraticCurveTo(-28, -96, 0, -100); ctx.quadraticCurveTo(28, -96, 24, -46); ctx.closePath();
  const bg = ctx.createLinearGradient(-26, 0, 26, 0);
  bg.addColorStop(0, shade(c.shirt, 0.25)); bg.addColorStop(0.55, c.shirt); bg.addColorStop(1, shade(c.shirt, -0.28));
  ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(-23, -76, 46, 7);
  ctx.beginPath(); ctx.moveTo(-20, -90); ctx.quadraticCurveTo(-25, -70, -21, -50); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
  ctx.beginPath(); ctx.rect(6, -66, 11, 9); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(27,27,58,0.6)'; ctx.stroke();
  // arms: one holds the spool up toward the kite, the other waves a fist
  ctx.beginPath(); ctx.moveTo(14, -90); ctx.lineTo(28, -80); ctx.moveTo(-16, -88); ctx.lineTo(-30, -62); ctx.lineWidth = 9; ctx.strokeStyle = c.skin; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-28, -67); ctx.lineTo(-31, -60); ctx.lineWidth = 9; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
  ctx.beginPath(); ctx.arc(30, -80, 12, 0, Math.PI * 2); ctx.fillStyle = '#c68642'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(30, -80, 5, 0, Math.PI * 2); ctx.fillStyle = '#fff3a3'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(27, -84, 4, Math.PI, Math.PI * 1.6); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  // head: shaded skin, rim light, hair puffs, a sun cap
  ctx.beginPath(); ctx.arc(0, -122, 26, 0, Math.PI * 2);
  const hg = ctx.createRadialGradient(-8, -130, 4, 0, -122, 28);
  hg.addColorStop(0, shade(c.skin, 0.2)); hg.addColorStop(1, shade(c.skin, -0.15));
  ctx.fillStyle = hg; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(-24, -130, 10, 0, Math.PI * 2); ctx.arc(24, -130, 10, 0, Math.PI * 2); ctx.fillStyle = c.hair; ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -128, 27, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(28, -126); ctx.lineTo(-28, -126); ctx.closePath();
  ctx.fillStyle = c.kite; ctx.fill(); ctx.lineWidth = 3.5; ctx.stroke(); // cap in the flyer's kite colours
  ctx.beginPath(); ctx.ellipse(16, -126, 20, 5, 0.1, 0, Math.PI * 2); ctx.fillStyle = c.kite2; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -146, 4, 0, Math.PI * 2); ctx.fillStyle = '#ff4d5e'; ctx.fill(); ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(-6, -140, 12, Math.PI * 1.1, Math.PI * 1.5); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  // face looks up at the kite: brows, eyes with shine, nose, grin, blush
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-13, -121); ctx.lineTo(-4, -123); ctx.moveTo(2, -123); ctx.lineTo(11, -121); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(6, -116, 3.8, 0, Math.PI * 2); ctx.arc(-8, -116, 3.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(7, -117.5, 1.3, 0, Math.PI * 2); ctx.arc(-7, -117.5, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-1, -112); ctx.lineTo(-3, -108); ctx.lineTo(0, -108); ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(-1, -105, 7, 0.15, Math.PI - 0.15); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(255,90,120,0.45)';
  ctx.beginPath(); ctx.arc(-16, -108, 5, 0, Math.PI * 2); ctx.arc(14, -108, 5, 0, Math.PI * 2); ctx.fill();
  if (guard > 0) shieldRing(t, true, guard);
  if (hurt > 0) {
    ctx.globalAlpha = hurt * 0.6;
    ctx.fillStyle = '#ff2244';
    ctx.beginPath(); ctx.arc(0, -90, 70, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
