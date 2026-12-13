// The shot director (?shot=cover|map|codex|won&seed=N): drives the real game through `act` with the autoplay steward
// to a moment, poses it (plays a card so its damage pop is at full size, lifts one card), freezes FX and flags
// window.__shotReady. It draws nothing the game does not draw itself. ?steward=N logs N seeded balance runs.
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { stewardStep, stewardPlayRun } from '../steward/steward-autoplay.js';
import { computeTurnPlan } from '../combat/turn-plan-preview.js';
import { cardForm } from '../cards/100-cards-200-forms.js';
import { reachableNext } from '../map/three-acts-15-rooms-each.js';
import { drawFrame } from '../main.js';

/** On the map, head for an escorted elite (room 7+); elsewhere the steward decides. */
function steerToElite() {
  const run = G.run;
  if (G.screen !== 'map' || G.picker) return false;
  const map = run.maps[run.act - 1];
  const options = reachableNext(map, run.pos);
  const goal = [];
  // rooms 7–10: escorted, and still 5 rooms of road ahead of the Champion for the ROAD AHEAD panel
  for (let c = 6; c <= 9; c++) for (const n of map.nodes[c]) if (n?.kind === 'elite' && c > run.pos.col) goal.push(n);
  if (!goal.length) return false;
  const best = options
    .map((o) => [o, Math.min(...goal.filter((gn) => gn.col >= o.col).map((gn) => (gn.col === o.col ? (gn.lane === o.lane ? 0 : 99) : Math.max(0, Math.abs(gn.lane - o.lane) - (gn.col - o.col)) * 10 + (o.kind === 'elite' && o.col < 6 ? 5 : 0))))])
    .sort((a, b) => a[1] - b[1])[0];
  if (!best) return false;
  return act.travel(best[0].col, best[0].lane);
}

/** Let the steward play until `stop()` is true (or the run ends). */
function playUntil(stop, maxSteps = 5000, steer = null) {
  for (let i = 0; i < maxSteps; i++) {
    if (stop()) return true;
    if (steer && steer()) continue;
    if (G.screen === 'summary' || !stewardStep()) return stop();
  }
  return false;
}

function settle(seconds) {
  for (let i = 0; i < Math.round(seconds * 60); i++) drawFrame(1 / 60);
}

function ready() {
  G.frozen = true;
  window.__shotReady = true;
}

const POSES = {
  /** An elite heat with three kites in the sky: play the plan's first attack so its pop lands, lift the next card. */
  cover(seed) {
    act.newRun(seed);
    playUntil(() => G.screen === 'combat' && G.fight.kind === 'elite' && G.fight.foes.length === 3 && G.run.pos.col <= 9 && G.fight.turn === 1 && G.fight.hand.length === 6, 5000, steerToElite);
    const f = G.fight;
    const plan = computeTurnPlan(f);
    const wind = f.wind[0].dir;
    const attack = plan.seq.find((c) => cardForm(c).type === 'ATTACK' && cardForm(c).gust === wind) ?? plan.seq.find((c) => cardForm(c).type === 'ATTACK') ?? plan.seq[0];
    const elite = f.foes.findIndex((x) => x.def.tier === 'elite');
    if (attack) act.playCard(f.hand.findIndex((c) => c.uid === attack.uid), elite >= 0 ? elite : plan.targetIndex);
    settle(0.3);
    const next = computeTurnPlan(f);
    act.target(next.targetIndex);
    const lift = next.seq.length ? f.hand.findIndex((c) => c.uid === next.seq[0].uid) : Math.min(f.hand.length - 1, 2);
    G.ui.lift = lift;
    G.ui.forceLift = true;
    G.ui.mouse = { x: -1, y: -1 };
  },
  map(seed) {
    act.newRun(seed);
    playUntil(() => G.run.act === 2 && G.run.pos.col >= 6 && G.screen === 'map', 8000);
  },
  codex(seed) {
    act.newRun(seed);
    act.toTitle();
    act.openCodex();
  },
  won(seed) {
    act.newRun(seed);
    playUntil(() => G.screen === 'summary', 20000);
  },
  combat(seed) {
    act.newRun(seed);
    playUntil(() => G.screen === 'combat');
  },
};

export function runShot(name, seed = 1) {
  const pose = POSES[name] ?? POSES.combat;
  pose(seed);
  settle(name === 'cover' ? 0 : 0.5);
  ready();
}

export function runBalance(n) {
  const out = [];
  for (let s = 1; s <= n; s++) out.push(stewardPlayRun(s));
  window.__balance = out;
  console.log(JSON.stringify(out));
  act.toTitle();
}
