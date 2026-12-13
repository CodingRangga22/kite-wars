// 26 small vector motifs painted into card art windows (no image files): slash, scissors, gust, dragon, spool…
import { ctx, INK } from '../render/canvas-kit.js';

const L = (lw = 4, c = INK) => { ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
const F = (c) => { ctx.fillStyle = c; ctx.fill(); };

const MOTIFS = {
  slash(s, c) { for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-s + i * 14, s * 0.7); ctx.quadraticCurveTo(i * 10, 0, s * 0.9 + i * 14, -s * 0.8); L(9, INK); L(5, i === 0 ? '#fff' : c); } },
  shield(s, c) { ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 0.8, -s * 0.6); ctx.quadraticCurveTo(s * 0.7, s * 0.6, 0, s); ctx.quadraticCurveTo(-s * 0.7, s * 0.6, -s * 0.8, -s * 0.6); ctx.closePath(); F(c); L(4); ctx.beginPath(); ctx.moveTo(0, -s * 0.7); ctx.lineTo(0, s * 0.7); L(3); },
  scissors(s, c) { ctx.beginPath(); ctx.arc(-s * 0.5, s * 0.55, s * 0.28, 0, 7); F('#fff'); L(4); ctx.beginPath(); ctx.arc(s * 0.5, s * 0.55, s * 0.28, 0, 7); F('#fff'); L(4); ctx.beginPath(); ctx.moveTo(-s * 0.35, s * 0.3); ctx.lineTo(s * 0.5, -s); ctx.moveTo(s * 0.35, s * 0.3); ctx.lineTo(-s * 0.5, -s); L(9); L(5, c); },
  gust(s, c) { for (let i = 0; i < 3; i++) { ctx.beginPath(); const y = -s * 0.6 + i * s * 0.55; ctx.moveTo(-s, y); ctx.lineTo(s * 0.4, y); ctx.arc(s * 0.4, y - s * 0.22, s * 0.22, Math.PI / 2, -Math.PI * 0.9, true); L(9); L(5, i === 1 ? '#fff' : c); } },
  cloud(s, c) { ctx.beginPath(); ctx.arc(-s * 0.4, s * 0.1, s * 0.4, 0, 7); ctx.arc(s * 0.1, -s * 0.2, s * 0.5, 0, 7); ctx.arc(s * 0.55, s * 0.15, s * 0.38, 0, 7); F('#fff'); ctx.beginPath(); ctx.moveTo(-s * 0.4, -s * 0.1); ctx.lineTo(0, -s * 0.9); ctx.lineTo(s * 0.3, -s * 0.2); L(6, c); },
  ribbon(s, c) { ctx.beginPath(); ctx.moveTo(-s, -s * 0.5); for (let i = 0; i <= 8; i++) ctx.lineTo(-s + (i * s) / 4, -s * 0.5 + Math.sin(i) * s * 0.5 + i * 6); L(14); L(9, c); },
  hook(s, c) { ctx.beginPath(); ctx.moveTo(s * 0.2, -s); ctx.lineTo(s * 0.2, s * 0.3); ctx.arc(-s * 0.15, s * 0.3, s * 0.35, 0, Math.PI); ctx.lineTo(-s * 0.5, s * 0.05); L(10); L(6, c); },
  tails(s, c) { for (const dx of [-0.35, 0.35]) { ctx.beginPath(); ctx.moveTo(dx * s, -s); for (let i = 1; i <= 6; i++) ctx.lineTo(dx * s + Math.sin(i * 1.3) * 12, -s + (i * s) / 3); L(8); L(4, c); for (let i = 1; i <= 5; i += 2) { ctx.beginPath(); ctx.arc(dx * s + Math.sin(i * 1.3) * 12, -s + (i * s) / 3, 7, 0, 7); F(c); L(2); } } },
  dive(s, c) { ctx.beginPath(); ctx.moveTo(-s * 0.4, -s); ctx.lineTo(s * 0.4, -s * 0.2); ctx.lineTo(0, s * 0.9); ctx.closePath(); F(c); L(4); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.9 + i * 10, -s * 0.9 + i * 22); ctx.lineTo(-s * 0.5 + i * 10, -s * 0.4 + i * 22); L(4, '#fff'); } },
  swirl(s, c) { ctx.beginPath(); for (let a = 0; a < 14; a += 0.15) ctx.lineTo(Math.cos(a) * a * s * 0.065, Math.sin(a) * a * s * 0.065); L(10); L(6, c); },
  star(s, c) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? s * 0.4 : s; const a = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); F(c); L(4); },
  spar(s, c) { ctx.beginPath(); ctx.moveTo(-s, s * 0.8); ctx.lineTo(s * 0.8, -s * 0.8); L(12); L(7, '#c68642'); ctx.beginPath(); ctx.moveTo(s * 0.8, -s * 0.8); ctx.lineTo(s * 0.45, -s * 0.75); ctx.lineTo(s * 0.75, -s * 0.45); ctx.closePath(); F(c); L(3); },
  knot(s, c) { ctx.beginPath(); ctx.ellipse(-s * 0.25, 0, s * 0.55, s * 0.32, 0.7, 0, 7); ctx.moveTo(s * 0.8, 0); ctx.ellipse(s * 0.25, 0, s * 0.55, s * 0.32, -0.7, 0, 7); L(11); L(6, c); },
  bird(s, c) { ctx.beginPath(); ctx.moveTo(-s, -s * 0.2); ctx.quadraticCurveTo(-s * 0.4, -s * 0.8, 0, -s * 0.05); ctx.quadraticCurveTo(s * 0.4, -s * 0.8, s, -s * 0.2); ctx.quadraticCurveTo(s * 0.4, s * 0.1, 0, s * 0.5); ctx.quadraticCurveTo(-s * 0.4, s * 0.1, -s, -s * 0.2); F(c); L(4); },
  fist(s, c) { ctx.beginPath(); ctx.rect(-s * 0.6, -s * 0.4, s * 1.2, s * 0.9); F(c); L(4); for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.6 + i * s * 0.3, -s * 0.4); ctx.lineTo(-s * 0.6 + i * s * 0.3, 0); L(3); } ctx.beginPath(); ctx.moveTo(-s * 0.9, -s * 0.8); ctx.lineTo(-s * 0.7, -s * 0.55); ctx.moveTo(0, -s); ctx.lineTo(0, -s * 0.65); ctx.moveTo(s * 0.9, -s * 0.8); ctx.lineTo(s * 0.7, -s * 0.55); L(4, '#fff'); },
  pinwheel(s, c) { for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.9, -s * 0.1); ctx.lineTo(s * 0.5, -s * 0.6); ctx.closePath(); F(i % 2 ? c : '#fff'); L(3); ctx.restore(); } },
  dragon(s, c) { for (let i = 4; i >= 0; i--) { ctx.beginPath(); ctx.arc(-s * 0.8 + i * s * 0.38, Math.sin(i) * s * 0.3, s * (0.28 + (4 - i) * 0.03), 0, 7); F(i % 2 ? c : '#ffd23f'); L(3); } ctx.beginPath(); ctx.arc(-s * 0.8 + s * 0.1, -s * 0.05, 4, 0, 7); F(INK); },
  sun(s, c) { for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 6); ctx.beginPath(); ctx.moveTo(s * 0.5, 0); ctx.lineTo(s, 0); L(5, c); ctx.restore(); } ctx.beginPath(); ctx.arc(0, 0, s * 0.45, 0, 7); F('#ffd23f'); L(4); },
  flame(s, c) { ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.8, 0, s * 0.3, s * 0.8); ctx.quadraticCurveTo(0, s, -s * 0.3, s * 0.8); ctx.quadraticCurveTo(-s * 0.8, 0, 0, -s); F(c); L(4); ctx.beginPath(); ctx.moveTo(0, -s * 0.2); ctx.quadraticCurveTo(s * 0.35, s * 0.3, 0, s * 0.7); ctx.quadraticCurveTo(-s * 0.35, s * 0.3, 0, -s * 0.2); F('#ffd23f'); },
  drum(s, c) { ctx.beginPath(); ctx.ellipse(0, -s * 0.4, s * 0.8, s * 0.25, 0, 0, 7); F('#fff'); L(4); ctx.beginPath(); ctx.moveTo(-s * 0.8, -s * 0.4); ctx.lineTo(-s * 0.8, s * 0.5); ctx.ellipse(0, s * 0.5, s * 0.8, s * 0.25, 0, Math.PI, 0, true); ctx.lineTo(s * 0.8, -s * 0.4); F(c); L(4); ctx.beginPath(); ctx.moveTo(-s, -s); ctx.lineTo(-s * 0.2, -s * 0.45); ctx.moveTo(s, -s); ctx.lineTo(s * 0.2, -s * 0.45); L(6, '#8b5a2b'); },
  glass(s, c) { ctx.beginPath(); ctx.moveTo(-s, s * 0.6); ctx.lineTo(s, -s * 0.6); L(5); for (let i = 0; i < 6; i++) { const x = -s + i * s * 0.4; const y = s * 0.6 - i * s * 0.24; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x + 7, y); ctx.lineTo(x, y + 9); ctx.lineTo(x - 7, y); ctx.closePath(); F(i % 2 ? c : '#e0fbfc'); L(2); } },
  spool(s, c) { ctx.beginPath(); ctx.rect(-s * 0.5, -s * 0.5, s, s); F(c); L(4); ctx.beginPath(); ctx.ellipse(0, -s * 0.5, s * 0.75, s * 0.18, 0, 0, 7); ctx.moveTo(s * 0.75, s * 0.5); ctx.ellipse(0, s * 0.5, s * 0.75, s * 0.18, 0, 0, 7); F('#c68642'); L(4); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.5, i * s * 0.15); ctx.lineTo(s * 0.5, i * s * 0.15 + 4); L(2, '#fff'); } },
  moon(s, c) { ctx.beginPath(); ctx.arc(0, 0, s * 0.8, 0, 7); F('#fff3c4'); L(4); ctx.beginPath(); ctx.arc(s * 0.35, -s * 0.2, s * 0.62, 0, 7); F(c); },
  eye(s, c) { ctx.beginPath(); ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, -s * 0.9, s, 0); ctx.quadraticCurveTo(0, s * 0.9, -s, 0); F('#fff'); L(4); ctx.beginPath(); ctx.arc(0, 0, s * 0.35, 0, 7); F(c); L(3); ctx.beginPath(); ctx.arc(0, 0, s * 0.14, 0, 7); F(INK); },
  box(s, c) { ctx.beginPath(); ctx.rect(-s * 0.55, -s, s * 1.1, s * 0.8); F(c); L(4); ctx.beginPath(); ctx.rect(-s * 0.55, s * 0.15, s * 1.1, s * 0.8); F('#fff'); L(4); ctx.beginPath(); ctx.moveTo(-s * 0.55, -s); ctx.lineTo(-s * 0.55, s * 0.95); ctx.moveTo(s * 0.55, -s); ctx.lineTo(s * 0.55, s * 0.95); L(6, '#8b5a2b'); },
  delta(s, c) { ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, s * 0.45); ctx.lineTo(0, s * 0.2); ctx.lineTo(-s, s * 0.45); ctx.closePath(); F(c); L(4); ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s * 0.2); L(3, '#fff'); ctx.beginPath(); ctx.moveTo(0, s * 0.2); ctx.quadraticCurveTo(s * 0.3, s * 0.6, -s * 0.1, s); L(4); },
  serpent(s, c) { ctx.beginPath(); ctx.moveTo(-s, s * 0.6); for (let i = 0; i <= 10; i++) ctx.lineTo(-s + (i * s * 1.7) / 10, s * 0.6 - i * s * 0.08 + Math.sin(i * 1.1) * s * 0.3); L(12); L(7, c); ctx.beginPath(); ctx.arc(s * 0.72, -s * 0.35, s * 0.32, 0, 7); F(c); L(4); ctx.beginPath(); ctx.arc(s * 0.8, -s * 0.42, 3.5, 0, 7); F(INK); },
  bun(s, c) { ctx.beginPath(); ctx.ellipse(0, s * 0.2, s * 0.9, s * 0.6, 0, 0, 7); F('#ffe8c2'); L(4); ctx.beginPath(); ctx.moveTo(-s * 0.4, -s * 0.1); ctx.quadraticCurveTo(0, -s * 0.6, s * 0.4, -s * 0.1); L(4, c); for (const dx of [-0.3, 0, 0.3]) { ctx.beginPath(); ctx.moveTo(dx * s, -s * 0.5); ctx.quadraticCurveTo(dx * s + 10, -s * 0.8, dx * s, -s); L(3, '#fff'); } },
};

export const MOTIF_COUNT = Object.keys(MOTIFS).length;

export function drawMotif(name, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  (MOTIFS[name] ?? MOTIFS.star)(size, color);
  ctx.restore();
}
