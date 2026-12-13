// The PLAN banner: the best play for this hand in one line, recomputed whenever the hand, energy or target changes.
import { HEAVY, INK, panel, text } from '../render/canvas-kit.js';
import { icon } from '../art/icon-library.js';
import { computeTurnPlan, planText } from '../combat/turn-plan-preview.js';

let cacheKey = '';
let cached = null;

function keyOf(fight) {
  return `${fight.turn}|${fight.energy}|${fight.tension}|${fight.hand.map((c) => c.uid).join(',')}|${fight.foes.map((f) => f.hp + ':' + f.guard).join(',')}|${fight.wind[0].dir}`;
}

export function currentPlan(fight) {
  const key = keyOf(fight);
  if (key !== cacheKey) {
    cacheKey = key;
    cached = computeTurnPlan(fight);
  }
  return cached;
}

export function resetPlanCache() {
  cacheKey = '';
  cached = null;
}

export function drawPlanLine(fight, x, y, w, h) {
  const plan = currentPlan(fight);
  const kills = plan.kills.length > 0 || plan.won;
  panel(x, y, w, h, { fill: kills ? '#c7ffb8' : '#fff27a', r: h / 2, lw: 3 });
  icon('star', x + 24, y + h / 2, 26, kills ? '#2dc653' : '#ff8c00');
  text(planText(fight, plan), x + 44, y + h / 2 + 1, { size: 20, font: HEAVY, color: INK, maxW: w - 60 });
  return plan;
}
