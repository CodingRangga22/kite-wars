// Shared fight verbs: draw, hit a foe, guard, heal, deaths, boss phase change and the charm API.
import { hitDamage, takeHit } from './damage-guard-and-statuses.js';
import { fireCharms } from '../charms/30-charms-9-triggers.js';
import { pullTension, SNAP_DAMAGE } from '../string/tension-cut-or-snap.js';
import { fillIntentQueue } from './three-turn-intent-forecast.js';

export function aliveFoes(fight) {
  return fight.foes.filter((f) => !f.dead);
}

export function drawCards(fight, n) {
  if (fight.sim) return; // the PLAN preview never peeks at the draw pile
  for (let i = 0; i < n; i++) {
    if (fight.hand.length >= 10) return;
    if (fight.draw.length === 0) {
      if (fight.discard.length === 0) return;
      fight.draw = fight.rng.shuffle(fight.discard);
      fight.discard = [];
      fight.events.push({ t: 'shuffle' });
    }
    fight.hand.push(fight.draw.pop());
  }
}

/** Retarget to the next living foe when the chosen one already fell. */
export function liveTarget(fight, foe) {
  if (foe && !foe.dead) return foe;
  return aliveFoes(fight)[0] ?? null;
}

export function hitFoe(fight, foe, base, source, opts = {}) {
  foe = liveTarget(fight, foe);
  if (!foe) return 0;
  const dmg = opts.raw ? base : hitDamage(base, fight.hero.st, foe.st);
  const { blocked, dealt } = takeHit(foe, dmg);
  fight.events.push({ t: 'hit', foe: foe.uid, dealt, blocked, label: opts.label ?? null, big: dmg >= 15 });
  fight.totalDealt += dealt;
  if (source) fight.dmgByCard[source] = (fight.dmgByCard[source] ?? 0) + dealt;
  settleFoes(fight);
  return dealt;
}

export function gainGuard(fight, n) {
  if (n <= 0) return;
  fight.hero.guard += n;
  fight.events.push({ t: 'guard', n });
}

export function healHero(fight, n) {
  const before = fight.hero.hp;
  fight.hero.hp = Math.min(fight.run.maxHp, fight.hero.hp + n);
  if (fight.hero.hp > before) fight.events.push({ t: 'heal', n: fight.hero.hp - before });
}

/** Pull tension; on a snap the hero takes damage and next turn loses an energy. */
export function pullString(fight, n) {
  if (pullTension(fight, n)) {
    fight.hero.hp = Math.max(0, fight.hero.hp - SNAP_DAMAGE);
    fight.events.push({ t: 'snap' });
    fireCharms(fight.run, 'snap', charmApi(fight));
    settleHero(fight);
  }
}

/** Mark deaths, fire kill charms, switch bosses to phase 2 at half HP, and end the fight when all fall. */
export function settleFoes(fight) {
  for (const foe of fight.foes) {
    if (!foe.dead && foe.hp <= 0) {
      foe.dead = true;
      fight.events.push({ t: 'kill', foe: foe.uid });
      fireCharms(fight.run, 'kill', charmApi(fight));
    }
    if (!foe.dead && foe.def.tier === 'boss' && foe.phase === 1 && foe.hp <= foe.maxHp / 2) {
      foe.phase = 2;
      foe.moves = foe.def.phase2.moves;
      foe.queue = [];
      foe.cycle = 0;
      foe.st.lift += 1;
      fillIntentQueue(foe);
      fight.events.push({ t: 'phase', title: foe.def.phase2.title });
    }
  }
  if (!fight.over && fight.foes.every((f) => f.dead)) fight.over = 'won';
}

export function settleHero(fight) {
  if (!fight.over && fight.hero.hp <= 0) fight.over = 'lost';
}

/** What charms may do inside a fight. */
export function charmApi(fight) {
  return {
    guard: (n) => gainGuard(fight, n),
    draw: (n) => drawCards(fight, n),
    energy: (n) => { fight.energy += n; },
    tension: (n) => pullString(fight, n),
    dealAll: (n) => { for (const f of aliveFoes(fight)) hitFoe(fight, f, n, null, { raw: true }); },
    heal: (n) => healHero(fight, n),
    lift: (n) => { fight.hero.st.lift += n; },
    frayAll: (n) => { for (const f of aliveFoes(fight)) f.st.frayed += n; },
    gold: (n) => { fight.run.gold += n; },
    maxHp: (n) => { fight.run.maxHp += n; healHero(fight, n); },
    windStrength: () => fight.wind[0].str,
    flash: (c) => fight.events.push({ t: 'charm', id: c.id }),
  };
}
