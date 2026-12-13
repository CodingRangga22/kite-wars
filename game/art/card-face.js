// A card, readable at a glance: cost gem, heavy name banner, painted motif, one big number, live effect text,
// gust badge, rarity gem. Wind-aligned cards glow green with "+N WIND"; cards in the PLAN wear a numbered tag.
import { ctx, INK, HEAVY, rr, text, panel, wrap, measure } from '../render/canvas-kit.js';
import { cardLines, cardHeadline } from '../cards/card-text-from-ops.js';
import { drawMotif } from './card-motifs.js';
import { icon } from './icon-library.js';
import { WIND_COLOR } from '../wind/wind-forecast-buffs-aligned-cards.js';

export const TYPE_COLOR = { ATTACK: '#ff4d5e', SKILL: '#1fb5a8', CUT: '#d42fbf', STYLE: '#ffb703' };
const TYPE_ART = { ATTACK: ['#ffd6d9', '#ff8a94'], SKILL: ['#d3f8f4', '#7fe0d5'], CUT: ['#ffd9f7', '#f28ce4'], STYLE: ['#fff1c1', '#ffd166'] };
const RARITY_COLOR = { starter: '#c9c9d6', common: '#ffffff', uncommon: '#4cc9f0', rare: '#ffd60a' };
const KIND_ICON = { dmg: 'sword', cut: 'sword', guard: 'shield', frayed: 'frayed', tangled: 'tangled', spin: 'spin', tension: 'tug', energy: 'bolt', draw: 'deck', heal: 'heal', lift: 'lift', style: 'star' };

/**
 * opts: { ctx: live numbers, aligned, alignedBonus, lifted, glow, dim, planStep, key, scale }
 */
export function drawCard(form, x, y, w, h, opts = {}) {
  const color = TYPE_COLOR[form.type];
  const k = w / 158;
  ctx.save();
  ctx.translate(x, y);
  if (opts.rot) ctx.rotate(opts.rot);

  if (opts.glow || opts.aligned) {
    ctx.save();
    ctx.shadowColor = opts.aligned ? '#39ff88' : '#fff27a';
    ctx.shadowBlur = 26 * k;
    rr(0, 0, w, h, 14 * k); ctx.fillStyle = opts.aligned ? '#39ff88' : '#fff27a'; ctx.fill();
    ctx.restore();
  }
  // frame
  ctx.fillStyle = 'rgba(20,20,60,0.28)'; rr(4 * k, 7 * k, w, h, 14 * k); ctx.fill();
  rr(0, 0, w, h, 14 * k); ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 3.5 * k; ctx.strokeStyle = INK; ctx.stroke();
  rr(7 * k, 36 * k, w - 14 * k, h - 44 * k, 9 * k); ctx.fillStyle = '#fff8e7'; ctx.fill(); ctx.lineWidth = 2 * k; ctx.stroke();

  // name banner (kept clear of the cost gem on the left and the PLAN pill above the right corner)
  text(form.name.toUpperCase(), w / 2 + 8 * k, 19 * k, { size: 18 * k, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 4 * k, maxW: w - 50 * k });

  // rules text: 18 px lines that wrap rather than shrink; a long card trades art height for text room
  const textW = w - 18 * k;
  let size = 18 * k;
  let lines = cardLines(form, opts.ctx).flatMap((line) => wrap(line, textW, size));
  if (lines.length > 4) { size = 16 * k; lines = cardLines(form, opts.ctx).flatMap((line) => wrap(line, textW, size)); }
  const ah = (lines.length <= 3 ? 64 : 48) * k;

  // art window
  const ax = 12 * k, ay = 42 * k, aw = w - 24 * k;
  ctx.save();
  rr(ax, ay, aw, ah, 7 * k); ctx.clip();
  const g = ctx.createLinearGradient(0, ay, 0, ay + ah);
  g.addColorStop(0, TYPE_ART[form.type][0]); g.addColorStop(1, TYPE_ART[form.type][1]);
  ctx.fillStyle = g; ctx.fillRect(ax, ay, aw, ah);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.arc(ax + aw * 0.75, ay + ah * 0.2, 30 * k, 0, 7); ctx.fill();
  drawMotif(form.art.motif, ax + aw * 0.33, ay + ah * 0.54, (ah / k > 50 ? 25 : 20) * k, color);
  ctx.restore();
  rr(ax, ay, aw, ah, 7 * k); ctx.lineWidth = 2 * k; ctx.strokeStyle = INK; ctx.stroke();

  // big headline number, inside the art band on the right (never over the type strip)
  const head = cardHeadline(form, opts.ctx);
  const hr = Math.min(27 * k, ah / 2 + 3 * k);
  const hx = ax + aw - 30 * k, hy = ay + ah / 2;
  ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3 * k; ctx.strokeStyle = INK; ctx.stroke();
  icon(KIND_ICON[head.kind] ?? 'star', hx - hr - 6 * k, hy - hr * 0.55, 20 * k);
  const boosted = opts.aligned && (head.kind === 'dmg' || head.kind === 'guard' || head.kind === 'cut');
  text(String(head.value), hx, hy + 2 * k, { size: String(head.value).length > 3 ? 22 * k : 30 * k, font: HEAVY, color: boosted ? '#0a8f3c' : INK, align: 'center', maxW: hr * 1.9 });

  // gust badge
  if (form.gust) {
    ctx.beginPath(); ctx.arc(ax + 16 * k, ay + 15 * k, 14 * k, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2 * k; ctx.strokeStyle = INK; ctx.stroke();
    icon(`wind${form.gust}`, ax + 16 * k, ay + 15 * k, 20 * k, WIND_COLOR[form.gust]);
  }

  // type pill under the art, then the rules lines
  const ty = ay + ah + 4 * k;
  const typeLabel = form.hero ? `${form.type} · ${form.hero.toUpperCase()}` : form.type; // hero cards name their flyer
  const tw = Math.min(w - 16 * k, measure(typeLabel, 14 * k, HEAVY) + 20 * k);
  panel(w / 2 - tw / 2, ty, tw, 19 * k, { fill: color, r: 9 * k, lw: 2 * k, shadow: false });
  text(typeLabel, w / 2, ty + 10 * k, { size: 14 * k, color: '#fff', align: 'center', font: HEAVY, stroke: INK, lw: 3 * k, maxW: tw - 8 * k });
  const step = lines.length <= 3 ? 21 * k : lines.length === 4 ? 20 * k : 17 * k;
  const y0 = ty + 19 * k + 13 * k;
  lines.slice(0, 5).forEach((line, i) => text(line, w / 2, y0 + i * step, { size, color: INK, align: 'center', maxW: textW + 4 * k }));

  // cost gem
  ctx.beginPath(); ctx.arc(14 * k, 14 * k, 19 * k, 0, 7); ctx.fillStyle = '#ffe94d'; ctx.fill(); ctx.lineWidth = 3.5 * k; ctx.strokeStyle = INK; ctx.stroke();
  text(String(form.cost), 14 * k, 15 * k, { size: 26 * k, font: HEAVY, color: INK, align: 'center' });
  // rarity gem
  ctx.beginPath(); ctx.moveTo(w / 2, h - 9 * k); ctx.lineTo(w / 2 + 8 * k, h - 1 * k); ctx.lineTo(w / 2, h + 7 * k); ctx.lineTo(w / 2 - 8 * k, h - 1 * k); ctx.closePath();
  ctx.fillStyle = RARITY_COLOR[form.rarity]; ctx.fill(); ctx.lineWidth = 2 * k; ctx.strokeStyle = INK; ctx.stroke();

  if (opts.key) {
    panel(6 * k, h - 24 * k, 24 * k, 20 * k, { fill: '#fff', r: 5 * k, lw: 2 * k, shadow: false });
    text(String(opts.key), 18 * k, h - 14 * k, { size: 14 * k, color: INK, align: 'center' });
  }
  if (opts.aligned && opts.alignedBonus) {
    panel(w - 74 * k, h - 24 * k, 70 * k, 20 * k, { fill: '#2dc653', r: 6 * k, lw: 2 * k, shadow: false });
    text(`+${opts.alignedBonus} WIND`, w - 39 * k, h - 14 * k, { size: 13 * k, color: '#fff', align: 'center', font: HEAVY });
  }
  if (opts.planStep) {
    // sits above the top-right corner, clear of the name banner
    panel(w - 66 * k, -17 * k, 70 * k, 22 * k, { fill: '#fff27a', r: 8 * k, lw: 2.5 * k, shadow: false });
    text(`PLAN ${opts.planStep}`, w - 31 * k, -6 * k, { size: 14 * k, color: INK, align: 'center', font: HEAVY });
  }
  if (opts.dim) {
    rr(0, 0, w, h, 14 * k); ctx.fillStyle = 'rgba(40,40,70,0.45)'; ctx.fill();
  }
  ctx.restore();
}
