// Every foe shows NOW · NEXT · THEN, with exact numbers after lift, tangled, your frayed and that turn's wind.
import { hitDamage } from './damage-guard-and-statuses.js';
import { foeWindBonus } from '../wind/wind-forecast-buffs-aligned-cards.js';

/** Refill a foe's move queue from its cycle so three turns are always known. */
export function fillIntentQueue(foe) {
  const moves = foe.moves;
  while (foe.queue.length < 3) {
    foe.queue.push(moves[foe.cycle % moves.length]);
    foe.cycle += 1;
  }
}

/** A move resolved against the hero for a given turn ahead (0 = now): per-hit damage, total, wind boost. */
export function resolveIntent(foe, move, fight, turnsAhead = 0) {
  const wind = fight.wind[turnsAhead];
  const windBoost = foeWindBonus(foe, wind);
  const heroSt = turnsAhead === 0 ? fight.hero.st : { ...fight.hero.st, frayed: Math.max(0, fight.hero.st.frayed - turnsAhead) };
  const foeSt = turnsAhead === 0 ? foe.st : { ...foe.st, tangled: Math.max(0, foe.st.tangled - turnsAhead) };
  const out = { move, windBoost, perHit: 0, hits: move.hits ?? 1, total: 0, kind: 'atk' };
  if (move.atk) {
    out.perHit = hitDamage(move.atk + windBoost, foeSt, heroSt);
    out.total = out.perHit * out.hits;
  } else if (move.guard) out.kind = 'guard';
  else if (move.lift) out.kind = 'buff';
  else if (move.tug) out.kind = 'tug';
  else if (move.fray || move.tangle) out.kind = 'debuff';
  else if (move.heal) out.kind = 'heal';
  return out;
}

/** The three-turn forecast for one foe. */
export function forecastIntents(foe, fight) {
  return foe.queue.slice(0, 3).map((move, i) => resolveIntent(foe, move, fight, i));
}

/** Short text of a resolved intent, e.g. "⚔6×2", "🛡12", "TUG+3". */
export function intentShort(r) {
  const m = r.move;
  const parts = [];
  if (m.atk) parts.push(r.hits > 1 ? `⚔${r.perHit}×${r.hits}` : `⚔${r.perHit}`);
  if (m.guard) parts.push(`🛡${m.guard}`);
  if (m.lift) parts.push(`▲${m.lift}`);
  if (m.tug) parts.push(`TUG+${m.tug}`);
  if (m.fray) parts.push(`FRAY${m.fray}`);
  if (m.tangle) parts.push(`KNOT${m.tangle}`);
  if (m.heal) parts.push(`+${m.heal}HP`);
  return parts.join(' ');
}

/** Total damage all foes deal to the hero this turn (before guard). */
export function incomingDamage(fight) {
  let sum = 0;
  for (const foe of fight.foes) {
    if (foe.dead) continue;
    sum += resolveIntent(foe, foe.queue[0], fight, 0).total;
  }
  return sum;
}
