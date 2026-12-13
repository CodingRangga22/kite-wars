// END TURN shows what ending now costs ("you take 13 · tension 7 → 10") and asks for a second press if energy is unspent.
import { cardForm } from '../cards/100-cards-200-forms.js';
import { resolveIntent } from './three-turn-intent-forecast.js';
import { tensionAfter } from '../string/tension-cut-or-snap.js';

export function previewEndTurn(fight) {
  let incoming = 0;
  let tug = 0;
  for (const foe of fight.foes) {
    if (foe.dead) continue;
    const r = resolveIntent(foe, foe.queue[0], fight, 0);
    incoming += r.total;
    tug += r.move.tug ?? 0;
  }
  const guard = fight.hero.guard + (fight.styles.tautGuard ? fight.tension : 0);
  const take = Math.max(0, incoming - guard);
  const after = tensionAfter(fight.tension, tug);
  const playable = fight.hand.filter((c) => cardForm(c).cost <= fight.energy).length;
  return { take, incoming, guard, tug, tensionTo: after.value, snaps: after.snaps, unspent: fight.energy, playable };
}

/** True when a press should only arm the button (energy left and something playable). */
export function needsSecondPress(fight) {
  const p = previewEndTurn(fight);
  return p.unspent > 0 && p.playable > 0 && !fight.endArmed;
}

export function endTurnCaption(fight) {
  const p = previewEndTurn(fight);
  const string = p.snaps ? 'STRING SNAPS!' : p.tug > 0 ? `tension ${fight.tension}→${p.tensionTo}` : `tension ${fight.tension}`;
  return { line: `you take ${p.take} · ${string}`, warn: fight.endArmed ? `PRESS AGAIN · ${p.unspent} ENERGY UNSPENT` : null, p };
}
