// Feel: huge damage pops that land (60–90px, with combo labels), screen shake, hit flashes, centre banners, confetti.
import { ctx, W, HEAVY, INK, text, measure } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';

const fx = { pops: [], banners: [], confetti: [], shake: 0, hurt: new Map(), heroHurt: 0 };

let popCount = 0;

/** A damage/feedback number. subSide puts the combo label beside the digits (two short lines) instead of above
 * them, so a pop on a foe's lower body never climbs over its face or its intent lines. Drift is deterministic. */
export function spawnPop(x, y, label, { color = '#ff2e4d', size = 64, sub = null, life = 1.3, subSide = false, subBelow = false } = {}) {
  // Hits that land on the same kite in the same instant (a strike plus a splash) merge into one total
  // instead of printing over each other; any other pop already sitting there pushes the new one upward.
  const near = fx.pops.find((p) => p.age < 0.25 && Math.abs(p.x - x) < 40 && Math.abs(p.y - y) < 40);
  const dmg = (s) => /^-\d+$/.test(String(s)) ? Number(String(s).slice(1)) : null;
  if (near && dmg(near.label) !== null && dmg(label) !== null) {
    near.label = `-${dmg(near.label) + dmg(label)}`;
    near.size = Math.max(near.size, size);
    near.sub = near.sub ?? sub;
    near.subSide = near.subSide || subSide;
    near.subBelow = near.subBelow || subBelow;
    near.age = 0;
    return;
  }
  if (near) y -= near.size * 0.9;
  popCount++;
  // pops placed in a tight gap (subBelow) rise straight up so they stay in it
  fx.pops.push({ x, y, label, color, size, sub, subSide, subBelow, age: 0, life, vx: subBelow ? 0 : ((popCount % 5) - 2) * 6 });
}

function splitTwo(str) {
  if (str.length <= 10 || !str.includes(' ')) return [str];
  const mid = str.length / 2;
  let best = -1;
  for (let i = 0; i < str.length; i++) if (str[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return [str.slice(0, best), str.slice(best + 1)];
}

export function spawnBanner(label, color = '#ff006e', sub = null) {
  fx.banners.push({ label, color, sub, age: 0, life: 1.6 });
}

export function spawnConfetti(x, y, n = 26) {
  const colors = ['#ff006e', '#ffbe0b', '#3a86ff', '#38b000', '#fb5607', '#8338ec'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 120 + Math.random() * 220;
    fx.confetti.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160, c: colors[i % colors.length], r: Math.random() * 6, age: 0, life: 1.4 });
  }
}

export function addShake(amount) {
  fx.shake = Math.min(18, fx.shake + amount);
}

export function flashFoe(uid) {
  fx.hurt.set(uid, 1);
}

export function flashHero() {
  fx.heroHurt = 1;
}

export function hurtAmount(uid) {
  return fx.hurt.get(uid) ?? 0;
}

export function heroHurtAmount() {
  return fx.heroHurt;
}

export function stepFx(dt) {
  if (G.frozen) return;
  for (const p of fx.pops) p.age += dt;
  for (const b of fx.banners) b.age += dt;
  for (const c of fx.confetti) { c.age += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 420 * dt; }
  fx.pops = fx.pops.filter((p) => p.age < p.life);
  fx.banners = fx.banners.filter((b) => b.age < b.life);
  fx.confetti = fx.confetti.filter((c) => c.age < c.life);
  fx.shake = Math.max(0, fx.shake - dt * 40);
  for (const [k, v] of fx.hurt) fx.hurt.set(k, Math.max(0, v - dt * 3));
  fx.heroHurt = Math.max(0, fx.heroHurt - dt * 3);
}

export function shakeOffset() {
  if (fx.shake <= 0) return [0, 0];
  return [(Math.random() - 0.5) * fx.shake, (Math.random() - 0.5) * fx.shake];
}

export function drawFx() {
  for (const c of fx.confetti) {
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.age * 8 + c.r);
    ctx.fillStyle = c.c; ctx.fillRect(-5, -3, 10, 6);
    ctx.restore();
  }
  for (const p of fx.pops) {
    const k = p.age / p.life;
    const grow = k < 0.12 ? 0.6 + (k / 0.12) * 0.55 : k < 0.22 ? 1.15 - ((k - 0.12) / 0.1) * 0.15 : 1;
    const alpha = k > 0.75 ? 1 - (k - 0.75) / 0.25 : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x + p.vx * k, p.y - k * 40);
    ctx.scale(grow, grow);
    if (p.sub && p.subBelow) {
      // narrow: digits, then the label as 1–2 centred lines under them (fits the gap beside a kite's head)
      const subSize = Math.max(18, p.size * 0.27);
      const parts = splitTwo(p.sub);
      text(p.label, 0, 0, { size: p.size, font: HEAVY, color: p.color, align: 'center', stroke: INK, lw: p.size * 0.16 });
      parts.forEach((s, i) => text(s, 0, p.size * 0.6 + i * subSize * 1.05, { size: subSize, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 5 }));
    } else if (p.sub && p.subSide) {
      // digits on the left, the label as a 1–2 line tag on their right, the pair centred on (x, y)
      const subSize = Math.max(18, p.size * 0.27);
      const parts = splitTwo(p.sub);
      const dw = measure(p.label, p.size, HEAVY);
      const sw = Math.max(...parts.map((s) => measure(s, subSize, HEAVY)));
      const left = -(dw + 8 + sw) / 2;
      text(p.label, left + dw / 2, 0, { size: p.size, font: HEAVY, color: p.color, align: 'center', stroke: INK, lw: p.size * 0.16 });
      parts.forEach((s, i) => text(s, left + dw + 8, (i - (parts.length - 1) / 2) * subSize * 1.05, { size: subSize, font: HEAVY, color: '#fff', stroke: INK, lw: 5 }));
    } else {
      text(p.label, 0, 0, { size: p.size, font: HEAVY, color: p.color, align: 'center', stroke: INK, lw: p.size * 0.16 });
      if (p.sub) text(p.sub, 0, -p.size * 0.72, { size: Math.max(18, p.size * 0.32), font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 5 });
    }
    ctx.restore();
  }
  for (const b of fx.banners) {
    const k = b.age / b.life;
    const alpha = k < 0.1 ? k / 0.1 : k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = b.color;
    ctx.fillRect(0, 300, W, 90);
    ctx.fillStyle = INK; ctx.fillRect(0, 296, W, 4); ctx.fillRect(0, 390, W, 4);
    text(b.label, W / 2, b.sub ? 334 : 345, { size: 48, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 8 });
    if (b.sub) text(b.sub, W / 2, 372, { size: 22, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 5 });
    ctx.restore();
  }
}

export function resetFx() {
  fx.pops = [];
  fx.banners = [];
  fx.confetti = [];
  fx.shake = 0;
  fx.hurt.clear();
  fx.heroHurt = 0;
}

export function fxBusy() {
  return fx.pops.length + fx.banners.length;
}
