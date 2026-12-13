// The live PLAN line: tries the hand's affordable card sets on a copy of the fight (real rules, no peeking at draws)
// and names the best: "PLAN: GUST LASH + SNIP = 31 → HAWK FALLS · TENSION 0/10 · YOU TAKE 4". The steward plays it too.
import { cardForm } from '../cards/100-cards-200-forms.js';
import { playCard } from './play-card.js';
import { resolveIntent } from './three-turn-intent-forecast.js';
import { TENSION_MAX } from '../string/tension-cut-or-snap.js';

const ORDER = { setWind: 0, style: 1, self: 2, apply: 3, applyAll: 3, tension: 4, deal: 5, hits: 5, dealAll: 5, cut: 8, cutAll: 8, cutGuard: 9 };

/** Cards that set up go first, attacks that pull tension next, CUTs last. */
function playOrder(inst) {
  const form = cardForm(inst);
  const first = form.ops[0]?.op;
  if (form.ops.some((o) => o.op === 'cut' || o.op === 'cutAll' || o.op === 'cutGuard')) return ORDER.cut;
  return ORDER[first] ?? 6;
}

const inertRng = { shuffle: (a) => a, pick: (a) => a[0], int: (a) => a, next: () => 0.5, weighted: (e) => e[0][0], chance: () => false };

export function cloneFightForSim(f) {
  return {
    ...f, sim: true, rng: inertRng,
    run: { ...f.run, stats: { ...f.run.stats } },
    foes: f.foes.map((x) => ({ ...x, st: { ...x.st }, queue: [...x.queue] })),
    hero: { ...f.hero, st: { ...f.hero.st } },
    draw: [], hand: [...f.hand], discard: [], spent: [], styles: { ...f.styles },
    wind: f.wind.map((w) => ({ ...w })), events: [], dmgByCard: {},
  };
}

/** Damage the living foes will deal after the plan, net of guard. */
function damageTakenAfter(sim) {
  let incoming = 0;
  for (const foe of sim.foes) if (!foe.dead) incoming += resolveIntent(foe, foe.queue[0], sim, 0).total;
  const guard = sim.hero.guard + (sim.styles.tautGuard ? sim.tension : 0);
  return Math.max(0, incoming - guard);
}

function simulate(fight, seq, targetIndex) {
  const sim = cloneFightForSim(fight);
  const startHp = sim.foes.map((x) => x.hp);
  for (const inst of seq) {
    const i = sim.hand.findIndex((c) => c.uid === inst.uid);
    if (i < 0 || !playCard(sim, i, targetIndex)) return null;
  }
  const dealt = sim.foes.reduce((s, x, i) => s + (startHp[i] - x.hp), 0);
  const kills = sim.foes.filter((x, i) => x.dead && !fight.foes[i].dead);
  const taken = sim.over === 'won' ? 0 : damageTakenAfter(sim);
  const snapped = sim.snaps > fight.snaps;
  const score = (sim.over === 'won' ? 5000 : 0) + kills.length * 400 + dealt * 3 - taken * 4 - (snapped ? 40 : 0) + sim.tension * 0.5 - (fight.hero.hp - sim.hero.hp) * 4;
  const guarded = Math.max(0, sim.hero.guard - fight.hero.guard);
  return { seq, targetIndex, dealt, kills, taken, guarded, tension: sim.tension, snapped, score, won: sim.over === 'won' };
}

/** Best plan for the current hand (cached by the caller). */
export function computeTurnPlan(fight) {
  const hand = [...fight.hand].sort((a, b) => playOrder(a) - playOrder(b));
  const n = Math.min(hand.length, 10);
  const targets = fight.foes.map((f, i) => (f.dead ? -1 : i)).filter((i) => i >= 0);
  let best = { seq: [], targetIndex: fight.target, dealt: 0, kills: [], taken: damageTakenAfter(cloneFightForSim(fight)), tension: fight.tension, snapped: false, score: -Infinity, won: false };
  best.score = -best.taken * 4;
  for (let mask = 1; mask < 1 << n; mask++) {
    let cost = 0;
    const seq = [];
    for (let b = 0; b < n; b++) if (mask & (1 << b)) { cost += cardForm(hand[b]).cost; seq.push(hand[b]); }
    if (cost > fight.energy + 2) continue;
    const anyTargeted = seq.some((c) => cardForm(c).ops.some((o) => ['deal', 'hits', 'cut', 'apply', 'dealPerTension'].includes(o.op)));
    for (const t of anyTargeted ? targets : [fight.target]) {
      const r = simulate(fight, seq, t);
      if (r && r.score > best.score) best = r;
    }
  }
  return best;
}

/** The words of the PLAN line. */
export function planText(fight, plan) {
  if (plan.seq.length === 0) return fight.energy > 0 ? `PLAN: hold your cards · YOU TAKE ${plan.taken}` : `PLAN: out of energy — END TURN · YOU TAKE ${plan.taken}`;
  const names = plan.seq.map((c) => cardForm(c).name.toUpperCase()).join(' + ');
  const target = fight.foes[plan.targetIndex];
  const result = plan.won ? 'FIGHT WON' : plan.kills.length > 0 ? `${plan.kills.map((k) => k.name.toUpperCase()).join(' & ')} FALLS` : `${plan.dealt} DMG on ${target?.name.toUpperCase() ?? 'FOE'}`;
  const tension = plan.snapped ? 'STRING SNAPS!' : `TENSION ${plan.tension}/${TENSION_MAX}`;
  // a plan that deals nothing is a defence: say what it buys instead of "= 0 → 0 DMG"
  if (plan.dealt === 0 && !plan.won) return `PLAN: ${names} → +${plan.guarded} GUARD · ${tension} · YOU TAKE ${plan.taken}`;
  return `PLAN: ${names} = ${plan.dealt} → ${result} · ${tension} · YOU TAKE ${plan.taken}`;
}
