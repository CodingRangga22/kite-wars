// Playing a card: pay energy, read the wind, run its ops in order, fire charms, then discard or spend it.
import { cardForm } from '../cards/100-cards-200-forms.js';
import { alignedBonus, isFlownWithWind, windNow } from '../wind/wind-forecast-buffs-aligned-cards.js';
import { cutBurst } from '../string/tension-cut-or-snap.js';
import { fireCharms } from '../charms/30-charms-9-triggers.js';
import { aliveFoes, charmApi, drawCards, gainGuard, healHero, hitFoe, liveTarget, pullString } from './fight-helpers.js';

export function canPlay(fight, inst) {
  return !fight.over && cardForm(inst).cost <= fight.energy;
}

export function playCard(fight, handIndex, targetIndex = fight.target) {
  const inst = fight.hand[handIndex];
  if (!inst || !canPlay(fight, inst)) return false;
  const form = cardForm(inst);
  fight.energy -= form.cost;
  fight.hand.splice(handIndex, 1);
  const wind = windNow(fight);
  const aligned = isFlownWithWind(form, wind);
  const target = liveTarget(fight, fight.foes[targetIndex]);
  const bonusReady = form.bonus && ((form.bonus.tension && fight.tension >= form.bonus.tension) || (form.bonus.frayed && target && target.st.frayed > 0));
  fight.events.push({ t: 'play', id: form.id, name: form.name, aligned, target: target?.uid ?? null, type: form.type });
  fight.cardsPlayed += 1;
  fight.run.stats.cardsPlayed += 1;

  let spent = form.type === 'STYLE';
  const ops = bonusReady ? [...form.ops, ...form.bonus.ops] : form.ops;
  for (const o of ops) {
    if (fight.over) break;
    const tgt = liveTarget(fight, target);
    switch (o.op) {
      case 'deal': hitFoe(fight, tgt, o.n + alignedBonus(form, wind, fight), form.id, { label: aligned ? 'WITH THE WIND!' : null }); break;
      case 'hits': for (let k = 0; k < o.k; k++) hitFoe(fight, liveTarget(fight, target), o.n + alignedBonus(form, wind, fight, true), form.id); break;
      case 'dealAll': for (const f of aliveFoes(fight)) hitFoe(fight, f, o.n + alignedBonus(form, wind, fight), form.id); break;
      case 'guard': gainGuard(fight, o.n + alignedBonus(form, wind, fight)); break;
      case 'tension': pullString(fight, o.n); break;
      case 'cut':
      case 'cutAll': {
        const { burst, spent: t } = cutBurst(fight, o.base, o.per);
        fight.events.push({ t: 'cut', burst, spent: t });
        if (o.op === 'cut') hitFoe(fight, tgt, burst, form.id, { label: `CUT ×${t}` });
        else for (const f of aliveFoes(fight)) hitFoe(fight, f, burst, form.id, { label: 'CUT ALL' });
        afterCut(fight);
        break;
      }
      case 'cutGuard': {
        const t = fight.tension;
        fight.tension = 0;
        fight.cuts += 1;
        fight.events.push({ t: 'cut', burst: o.per * t, spent: t });
        gainGuard(fight, o.per * t);
        afterCut(fight);
        break;
      }
      case 'draw': drawCards(fight, o.n); break;
      case 'energy': fight.energy += o.n; break;
      case 'apply': if (tgt) tgt.st[o.status] += o.n; break;
      case 'applyAll': for (const f of aliveFoes(fight)) f.st[o.status] += o.n; break;
      case 'self': fight.hero.st[o.status] += o.n; break;
      case 'heal': healHero(fight, o.n); break;
      case 'setWind': fight.wind[0] = { dir: o.dir, str: fight.wind[0].str }; fight.events.push({ t: 'wind', dir: o.dir }); break;
      case 'guardPerTension': gainGuard(fight, o.per * fight.tension); break;
      case 'dealPerTension': if (fight.tension > 0) hitFoe(fight, tgt, o.per * fight.tension, form.id, { raw: true }); break;
      case 'spent': spent = true; break;
      case 'style': fight.styles[o.key] = (fight.styles[o.key] ?? 0) + o.n; fight.events.push({ t: 'style', key: o.key }); break;
    }
  }
  if (aligned) {
    fireCharms(fight.run, 'aligned', charmApi(fight));
    if (fight.styles.windReader && !fight.windReaderUsed) {
      fight.windReaderUsed = true;
      drawCards(fight, 1);
    }
  }
  (spent ? fight.spent : fight.discard).push(inst);
  if (fight.foes[fight.target]?.dead) {
    const next = fight.foes.findIndex((f) => !f.dead);
    if (next >= 0) fight.target = next;
  }
  return true;
}

function afterCut(fight) {
  if (fight.styles.cheer) gainGuard(fight, fight.styles.cheer);
  fireCharms(fight.run, 'cut', charmApi(fight));
}
