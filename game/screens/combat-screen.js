// The fight: hero and kite on the left, rival kites with intent badges, road-ahead + wind/tension panels on the right,
// the PLAN line, a hand you hover to lift and click to fly, the energy orb, piles, END TURN and the counts strip.
import { ctx, INK, HEAVY, panel, text, hot, hovering, measure } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { onFightEvents } from '../core/screen-router.js';
import { cardForm } from '../cards/100-cards-200-forms.js';
import { alignedBonus, isFlownWithWind, windNow } from '../wind/wind-forecast-buffs-aligned-cards.js';
import { forecastIntents } from '../combat/three-turn-intent-forecast.js';
import { STATUS_INFO } from '../combat/damage-guard-and-statuses.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawRivalKite } from '../art/rival-kite-sprites.js';
import { drawFlyer } from '../art/young-flyer-hero.js';
import { drawCard } from '../art/card-face.js';
import { icon } from '../art/icon-library.js';
import { drawRuleRibbon, drawTopBar } from '../hud/top-bar-and-rule-ribbon.js';
import { drawRoadAhead } from '../hud/road-ahead-panel.js';
import { drawWindAndTensionPanel } from '../hud/wind-forecast-and-tension-gauge.js';
import { drawIntentBadge, badgeSize, drawForecastPill, forecastSize, windTagRect } from '../hud/intent-badges.js';
import { drawPlanLine } from '../hud/plan-line.js';
import { drawEnergyOrb, drawPile, drawEndTurnButton } from '../hud/energy-orb-piles-end-turn.js';
import { drawCountsStrip } from '../hud/counts-strip.js';
import { solveLabels } from '../hud/label-solver.js';
import { spawnPop, spawnBanner, spawnConfetti, addShake, flashFoe, flashHero, hurtAmount, heroHurtAmount, shakeOffset } from '../fx/damage-pops-shake-banners.js';
import { sfx } from '../audio/sfx-voices.js';

export const HERO_SPOT = { x: 150, y: 440, kx: 262, ky: 205 };
const HERO_POP = { x: 112, y: 170 }; // open sky left of the hero's kite: pops never cover the kite or the face
const CARD_W = 158;
const CARD_H = 222;
const HAND_X0 = 215;
const HAND_X1 = 1035;
const HAND_Y = 548;
const SAFE = { x: 326, y: 100, w: 610, h: 372 };

/** Where each foe flies: 1 boss in the middle, 2 or 3 spread across the safe box. */
export function foeSlots(fight) {
  const n = fight.foes.length;
  const xs = n === 1 ? [630] : n === 2 ? [515, 780] : [405, 634, 865];
  return fight.foes.map((f, i) => {
    const tier = f.def.tier;
    const size = tier === 'boss' ? 180 : tier === 'elite' ? 148 : 118;
    return { x: xs[i], y: tier === 'boss' ? 305 : 304, size, s: size / 2 };
  });
}

export function handSlots(n) {
  if (n === 0) return [];
  const span = HAND_X1 - HAND_X0 - CARD_W;
  const step = n === 1 ? 0 : Math.min(CARD_W + 6, span / (n - 1));
  const total = step * (n - 1) + CARD_W;
  const x0 = (HAND_X0 + HAND_X1) / 2 - total / 2;
  return Array.from({ length: n }, (_, i) => ({ x: x0 + i * step, y: HAND_Y, rot: (i - (n - 1) / 2) * 0.025 }));
}

function cardContext(fight, form) {
  const wind = windNow(fight);
  return { bonus: alignedBonus(form, wind, fight), perHit: alignedBonus(form, wind, fight, true), lift: fight.hero.st.lift, tension: fight.tension, sharpCut: fight.styles.sharpCut ?? 0 };
}

function targets(form) {
  return form.ops.some((o) => ['deal', 'hits', 'cut', 'apply', 'dealPerTension'].includes(o.op));
}

function statusChips(st, x, y, guard = 0) {
  let cx = x;
  if (guard > 0) {
    panel(cx, y, 58, 26, { fill: '#d7f3ff', r: 13, lw: 2, shadow: false });
    icon('shield', cx + 14, y + 13, 20);
    text(String(guard), cx + 28, y + 14, { size: 17, font: HEAVY, color: '#0077b6' });
    cx += 64;
  }
  for (const key of ['lift', 'frayed', 'tangled', 'spin']) {
    if (st[key] > 0) {
      const info = STATUS_INFO[key];
      panel(cx, y, 58, 26, { fill: '#ffffff', r: 13, lw: 2, shadow: false, stroke: info.color });
      icon(key, cx + 14, y + 13, 20, info.color);
      text(String(st[key]), cx + 28, y + 14, { size: 17, font: HEAVY, color: info.color });
      cx += 64;
    }
  }
  return cx;
}

function hpBar(x, y, w, h, hp, max, color = '#ff3b3b') {
  panel(x, y, w, h, { fill: '#3a3a5a', r: h / 2, lw: 2.5, shadow: false });
  const fillW = Math.max(0, (w - 6) * (hp / max));
  if (fillW > 0) panel(x + 3, y + 3, fillW, h - 6, { fill: color, r: (h - 6) / 2, lw: 0, shadow: false });
  text(`${hp}/${max}`, x + w / 2, y + h / 2 + 1, { size: h - 5, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 4 });
}

/** Intent badge + NEXT/THEN pill rects for every live foe, pushed apart inside the safe box. */
function foeLabels(fight) {
  const slots = foeSlots(fight);
  const labels = [];
  fight.foes.forEach((foe, i) => {
    const sl = slots[i];
    if (foe.dead) return;
    const fc = forecastIntents(foe, fight);
    const bs = badgeSize(fc[0], foe.def.tier === 'boss' ? 36 : 32);
    const fs = forecastSize(fc[1], fc[2]);
    // badge, then the two-row forecast, stacked just above the kite's top edge
    const top = sl.y - sl.s * 1.08 - 6;
    const by = top - fs.h - 4 - bs.h;
    labels.push({ i, foe, fc, badge: { x: sl.x - bs.w / 2, y: by, w: bs.w, h: bs.h }, pill: { x: sl.x - fs.w / 2, y: by + bs.h + 4, w: fs.w, h: fs.h } });
  });
  solveLabels(labels.map((l) => l.badge), SAFE);
  solveLabels(labels.map((l) => l.pill), SAFE);
  return labels;
}

function drawFoes(fight, t) {
  const slots = foeSlots(fight);
  G.layout.foes = new Map();
  fight.foes.forEach((foe, i) => {
    const sl = slots[i];
    G.layout.foes.set(foe.uid, sl);
    if (foe.dead) return;
    drawRivalKite(foe.def, sl.x, sl.y, sl.size, { t, tier: foe.def.tier, hurt: hurtAmount(foe.uid) });
    hot(sl.x - sl.s * 1.2, sl.y - sl.s * 1.2, sl.s * 2.4, sl.s * 2.4, () => act.target(i));
  });
  for (const l of foeLabels(fight)) {
    const sl = slots[l.i];
    const foe = l.foe;
    // nameplate + HP + statuses
    const tier = foe.def.tier;
    const plateY = sl.y + sl.s * 1.12 + 8;
    const plateW = Math.max(150, sl.s * 2.3);
    const label = tier === 'elite' ? `ELITE · ${foe.name.toUpperCase()}` : tier === 'boss' ? `CHAMPION${foe.phase === 2 ? ' · PHASE 2' : ''}` : foe.name.toUpperCase();
    panel(sl.x - plateW / 2, plateY, plateW, 26, { fill: tier === 'elite' ? '#9b30ff' : tier === 'boss' ? '#e0003c' : '#ffffff', r: 10, lw: 2.5, shadow: false });
    text(label, sl.x, plateY + 14, { size: 15, font: HEAVY, color: tier === 'foe' ? INK : '#fff', align: 'center', maxW: plateW - 12 });
    hpBar(sl.x - plateW / 2, plateY + 30, plateW, 22, foe.hp, foe.maxHp);
    const chipsW = (foe.guard > 0 ? 64 : 0) + Object.keys(STATUS_INFO).filter((k) => foe.st[k] > 0).length * 64;
    if (chipsW > 0) statusChips(foe.st, sl.x - chipsW / 2, plateY + 56, foe.guard);
    // target marker
    if (fight.target === l.i) {
      const by = sl.y - sl.s * 0.2 + Math.sin(t * 6) * 4;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(sl.x - sl.s * 1.25 - 26, by - 14); ctx.lineTo(sl.x - sl.s * 1.25, by); ctx.lineTo(sl.x - sl.s * 1.25 - 26, by + 14); ctx.closePath();
      ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
    drawIntentBadge(l.fc[0], l.badge.x, l.badge.y, l.badge.w, l.badge.h, tier === 'boss' ? 36 : 32);
    drawForecastPill(l.fc[1], l.fc[2], l.pill.x, l.pill.y, l.pill.w, l.pill.h);
  }
}

/** The lifted card: 1.08× just under the PLAN line; its PLAN pill clears the line and its foot meets the counts strip. */
function liftedRect(sl) {
  const k = 1.08;
  return { x: Math.min(Math.max(sl.x - 6, 200), 1044 - CARD_W * k), y: 536, w: CARD_W * k, h: CARD_H * k };
}

function drawTargetArrow(fromX, fromY, toX, toY) {
  ctx.save();
  ctx.beginPath();
  const cx = (fromX + toX) / 2 - 60;
  const cy = Math.min(fromY, toY) - 80;
  ctx.moveTo(fromX, fromY); ctx.quadraticCurveTo(cx, cy, toX, toY);
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.setLineDash([18, 10]); ctx.stroke();
  ctx.lineWidth = 7; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
  ctx.setLineDash([]);
  const a = Math.atan2(toY - cy, toX - cx);
  ctx.translate(toX, toY); ctx.rotate(a);
  ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-22, -18); ctx.lineTo(-14, 0); ctx.lineTo(-22, 18); ctx.closePath();
  ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

function cutReadout(fight) {
  const cuts = fight.hand.map((c) => cardForm(c)).filter((f) => f.type === 'CUT');
  if (cuts.length === 0) return fight.tension >= 8 ? 'Careful: 3 more and the string SNAPS' : 'No CUT in hand · build tension for later';
  const best = cuts.map((f) => {
    const o = f.ops.find((x) => x.op.startsWith('cut'));
    return [f.name, o.op === 'cutGuard' ? o.per * fight.tension : o.base + (o.per + (fight.styles.sharpCut ?? 0)) * fight.tension];
  }).sort((a, b) => b[1] - a[1])[0];
  return `CUT READY: ${best[0].toUpperCase()} bursts for ${best[1]}`;
}

export function renderCombat(t) {
  const fight = G.fight;
  const run = G.run;
  // which card is lifted is known first, so its aim arrow can be painted BEHIND the kites and their labels
  const slots = handSlots(fight.hand.length);
  let hover = -1;
  for (let i = slots.length - 1; i >= 0; i--) {
    if (hovering(slots[i].x, slots[i].y - (G.ui.lift === i ? 40 : 0), CARD_W, CARD_H)) { hover = i; break; }
  }
  if (G.ui.lift >= 0 && G.ui.lift < slots.length && hover < 0 && G.ui.forceLift) hover = G.ui.lift;
  G.ui.hoverCard = hover;
  const lifted = hover >= 0 ? liftedRect(slots[hover]) : null;

  const [sx, sy] = shakeOffset();
  ctx.save();
  ctx.translate(sx, sy);
  drawFestivalSky(run.act, t);
  drawFlyer(run.hero, HERO_SPOT.x, HERO_SPOT.y, HERO_SPOT.kx, HERO_SPOT.ky, t, { hurt: heroHurtAmount(), tension: fight.tension, guard: fight.hero.guard, scale: 1.55 });
  if (lifted) {
    const form = cardForm(fight.hand[hover]);
    const tf = fight.foes[fight.target];
    const target = tf && !tf.dead ? foeSlots(fight)[fight.target] : null;
    const fromX = lifted.x + lifted.w * 0.5;
    const side = fromX > target?.x ? 1 : -1; // land on the near side of the target
    if (targets(form) && target && form.cost <= fight.energy) drawTargetArrow(fromX, lifted.y + 6, target.x + side * target.s * 0.95, target.y - target.s * 0.1);
  }
  drawFoes(fight, t);
  ctx.restore();

  // hero plate
  panel(18, 462, 300, 34, { fill: '#ffffff', r: 12, lw: 2.5 });
  icon('heart', 38, 479, 24);
  hpBar(56, 467, 150, 24, fight.hero.hp, run.maxHp, '#2dc653');
  statusChips(fight.hero.st, 212, 466, fight.hero.guard);

  drawRoadAhead(944, 100, 326, 164, t);
  drawWindAndTensionPanel(fight, 944, 272, 326, 200, cutReadout(fight));
  drawRuleRibbon();
  drawTopBar(fight.hero.hp, run.maxHp);
  const plan = drawPlanLine(fight, 330, 478, 932, 40);

  // hand
  const planSteps = new Map(plan.seq.map((c, i) => [c.uid, i + 1]));
  const wind = windNow(fight);
  slots.forEach((sl, i) => {
    if (i === hover) return;
    const inst = fight.hand[i];
    const form = cardForm(inst);
    drawCard(form, sl.x, sl.y, CARD_W, CARD_H, { ctx: cardContext(fight, form), aligned: isFlownWithWind(form, wind), alignedBonus: alignedBonus(form, wind, fight), dim: form.cost > fight.energy, planStep: planSteps.get(inst.uid), key: i < 9 ? i + 1 : null, rot: sl.rot });
    hot(sl.x, sl.y, CARD_W, CARD_H, () => act.playCard(i));
  });

  drawEnergyOrb(108, 618, fight.energy, fight.maxEnergy, t);
  drawPile(16, 716, 184, 'DRAW PILE', fight.draw.length, 'deck');
  drawPile(1066, 716, 204, 'DISCARD', fight.discard.length, 'discard');
  drawEndTurnButton(fight, 1066, 566, 204, 76, () => act.endTurn());

  if (lifted) {
    const inst = fight.hand[hover];
    const form = cardForm(inst);
    drawCard(form, lifted.x, lifted.y, lifted.w, lifted.h, { ctx: cardContext(fight, form), aligned: isFlownWithWind(form, wind), alignedBonus: alignedBonus(form, wind, fight), glow: true, planStep: planSteps.get(inst.uid), key: hover + 1 });
    hot(lifted.x, lifted.y, lifted.w, lifted.h, () => act.playCard(hover));
  }
  drawCountsStrip();
}

export function combatKeys(e) {
  const fight = G.fight;
  if (!fight) return;
  if (e.key >= '1' && e.key <= '9') act.playCard(Number(e.key) - 1);
  else if (e.key === 'e' || e.key === 'E') act.endTurn();
  else if (e.key === 'Tab' || e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault?.();
    const alive = fight.foes.map((f, i) => (f.dead ? -1 : i)).filter((i) => i >= 0);
    const at = alive.indexOf(fight.target);
    const dir = e.key === 'ArrowLeft' || e.shiftKey ? -1 : 1;
    act.target(alive[(at + dir + alive.length) % alive.length]);
  }
}

function overlapArea(a, b) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}

/** The extent of a subBelow pop around its centre: digits, 1–2 label lines, plus its upward drift. */
function popExtent(label, size, sub) {
  const subSize = Math.max(18, size * 0.27);
  const lines = sub ? (sub.length > 10 && sub.includes(' ') ? 2 : 1) : 0;
  const w = Math.max(measure(label, size, HEAVY), sub ? measure(sub, subSize, HEAVY) / lines : 0) + 14;
  return { w, up: size * 0.55 + 14, down: lines ? size * 0.6 + (lines - 0.5) * subSize * 1.05 + subSize * 0.6 : size * 0.5 };
}

/**
 * Where a hit pop goes: the spot nearest the target's head (in the gap beside it, or above it) whose box covers
 * no kite body or face, no nameplate, no intent badge, wind tag or NEXT/THEN line; a crowded sky shrinks the pop.
 */
function popSpot(at, fight, label, size, sub) {
  const slots = foeSlots(fight);
  const keepOut = [];
  fight.foes.forEach((f, i) => {
    if (f.dead) return;
    const sl = slots[i];
    keepOut.push({ x: sl.x - sl.s * 1.02, y: sl.y - sl.s * 1.14, w: sl.s * 2.04, h: sl.s * 2.26 + 60 });
  });
  for (const l of foeLabels(fight)) {
    keepOut.push(l.badge, l.pill);
    const tag = windTagRect(l.fc[0], l.badge.x, l.badge.y, l.badge.w);
    if (tag) keepOut.push(tag);
  }
  const arena = { x: SAFE.x, y: SAFE.y, w: SAFE.w + 4, h: SAFE.h };
  const home = { x: at.x, y: at.y - at.s * 0.6 };
  let best = null;
  for (const sz of [size, size - 8, size - 16]) {
    const ext = popExtent(label, sz, sub);
    for (let x = arena.x + 40; x <= arena.x + arena.w - 40; x += 6) {
      for (let y = arena.y + 30; y <= at.y + at.s * 0.3; y += 6) {
        const box = { x: x - ext.w / 2, y: y - ext.up, w: ext.w, h: ext.up + ext.down };
        const outside = box.w * box.h - overlapArea(box, arena);
        const hit = keepOut.reduce((s, r) => s + overlapArea(box, r), 0) + outside;
        const score = hit * 50 + Math.hypot(x - home.x, (y - home.y) * 1.3) + (size - sz) * 6;
        if (!best || score < best.score) best = { x, y, size: sz, score };
      }
    }
    if (best && best.score < 400) break; // a clear spot near the head at this size
  }
  return best;
}

/** Turn fight events into pops, flashes, shakes, banners and sounds at the right spots. */
export function installCombatFx() {
  onFightEvents((events, fight) => {
    for (const ev of events) {
      const at = ev.foe ? G.layout.foes?.get(ev.foe) ?? foeSlots(fight)[fight.foes.findIndex((f) => f.uid === ev.foe)] : null;
      switch (ev.t) {
        case 'hit':
          if (!at) break;
          if (ev.dealt > 0) {
            // beside the kite's head, in the wider free gap: never over a face or any intent line
            const spot = popSpot(at, fight, `-${ev.dealt}`, ev.big ? 74 : 62, ev.label);
            spawnPop(spot.x, spot.y, `-${ev.dealt}`, { size: spot.size, sub: ev.label, subBelow: true, color: ev.label?.startsWith('CUT') ? '#ff4fd8' : '#ff2e4d' });
            flashFoe(ev.foe);
            addShake(ev.big ? 12 : 6);
            sfx(ev.big ? 'crit' : 'hit');
          } else if (ev.blocked > 0) {
            spawnPop(at.x, at.y - 10, 'BLOCKED', { size: 40, color: '#48cae4' });
            sfx('guard');
          }
          break;
        case 'heroHit':
          if (ev.dealt > 0) {
            spawnPop(HERO_POP.x, HERO_POP.y,`-${ev.dealt}`, { size: 66, sub: ev.wind > 0 ? `+${ev.wind} WIND` : null });
            flashHero();
            addShake(8);
            sfx('hurt');
          } else {
            spawnPop(HERO_POP.x, HERO_POP.y,'BLOCKED', { size: 40, color: '#48cae4' });
            sfx('guard');
          }
          break;
        case 'guard': spawnPop(HERO_POP.x, HERO_POP.y - 6,`+${ev.n} GUARD`, { size: 34, color: '#48cae4', life: 1 }); sfx('guard'); break;
        case 'heal': spawnPop(HERO_POP.x, HERO_POP.y - 6,`+${ev.n} HP`, { size: 38, color: '#2dc653' }); break;
        case 'snap': spawnBanner('STRING SNAPPED!', '#e0003c', '−5 HP · 1 less energy next turn'); addShake(16); sfx('snap'); break;
        case 'cut': spawnPop(1100, 410, `CUT ×${ev.spent}`, { size: 44, color: '#ff4fd8', life: 1.1 }); sfx('cut'); break;
        case 'kill': if (at) { spawnConfetti(at.x, at.y); spawnPop(at.x, at.y + 40, 'DOWN!', { size: 46, color: '#ffd23f' }); } sfx('kill'); break;
        case 'phase': spawnBanner(ev.title, '#9b30ff', 'PHASE 2 · new moves, +1 Lift'); sfx('phase'); break;
        case 'tug': spawnPop(1100, 420, `TUG +${ev.n}`, { size: 40, color: '#ff006e' }); break;
        case 'wind': spawnBanner(`THE WIND TURNS ${ev.dir === 'UP' ? 'UP' : ev.dir === 'E' ? 'EAST' : 'WEST'}`, '#22b35e'); sfx('gust'); break;
        case 'play': sfx(ev.aligned ? 'gust' : 'card'); break;
        case 'shuffle': sfx('shuffle'); break;
        default: break;
      }
    }
  });
}
