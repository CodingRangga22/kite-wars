// The round: your turn starts (guard resets, energy, draw 5), you end it, foes act on their NOW intent, wind moves on.
import { fireCharms } from '../charms/30-charms-9-triggers.js';
import { advanceWind } from '../wind/wind-forecast-buffs-aligned-cards.js';
import { spinTick, takeHit, wearOffStatuses } from './damage-guard-and-statuses.js';
import { fillIntentQueue, resolveIntent } from './three-turn-intent-forecast.js';
import { charmApi, drawCards, gainGuard, pullString, settleFoes, settleHero } from './fight-helpers.js';

export function startHeroTurn(fight) {
  fight.turn += 1;
  fight.hero.guard = 0;
  fight.energy = Math.max(0, fight.maxEnergy - fight.snapPenalty);
  fight.snapPenalty = 0;
  fight.endArmed = false;
  fight.windReaderUsed = false;
  drawCards(fight, 5 + (fight.styles.reel ?? 0));
  if (fight.styles.steady) gainGuard(fight, fight.styles.steady);
  fireCharms(fight.run, 'turnStart', charmApi(fight));
  settleFoes(fight);
}

/** End the turn: discard the hand, every living foe acts, statuses wear off, the wind advances. */
export function endHeroTurn(fight) {
  if (fight.over) return;
  if (fight.styles.tautGuard) gainGuard(fight, fight.tension);
  fight.discard.push(...fight.hand);
  fight.hand = [];
  for (const foe of fight.foes) {
    if (foe.dead || fight.over) continue;
    foe.guard = 0;
    const spun = spinTick(foe);
    if (spun > 0) fight.events.push({ t: 'hit', foe: foe.uid, dealt: spun, blocked: 0, label: 'SPIN' });
    settleFoes(fight);
    if (foe.dead) continue;
    foeActs(fight, foe);
    if (fight.over) break;
  }
  for (const foe of fight.foes) wearOffStatuses(foe.st);
  wearOffStatuses(fight.hero.st);
  advanceWind(fight);
  fight.run.stats.turns += 1;
  if (!fight.over) startHeroTurn(fight);
}

function foeActs(fight, foe) {
  const r = resolveIntent(foe, foe.queue[0], fight, 0);
  const m = r.move;
  foe.queue.shift();
  fillIntentQueue(foe);
  if (m.guard) foe.guard += m.guard;
  if (m.lift) foe.st.lift += m.lift;
  if (m.heal) foe.hp = Math.min(foe.maxHp, foe.hp + m.heal);
  if (m.atk) {
    for (let h = 0; h < r.hits; h++) {
      const { blocked, dealt } = takeHit(fight.hero, r.perHit);
      fight.events.push({ t: 'heroHit', dealt, blocked, foe: foe.uid, wind: r.windBoost });
      fight.run.stats.damageTaken += dealt;
      settleHero(fight);
      if (fight.over) return;
    }
  }
  if (m.fray) fight.hero.st.frayed += m.fray;
  if (m.tangle) fight.hero.st.tangled += m.tangle;
  if (m.tug) {
    fight.events.push({ t: 'tug', n: m.tug, foe: foe.uid });
    pullString(fight, m.tug);
  }
  fight.events.push({ t: 'foeMove', foe: foe.uid });
}
