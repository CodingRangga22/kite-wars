// The autoplay steward: a plain, sensible player that drives any seed through `act` — it plays the PLAN line in fights,
// picks rooms by HP, drafts for its deck. Used for balance runs (?steward=N) and by the shot director to reach a pose.
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { computeTurnPlan } from '../combat/turn-plan-preview.js';
import { reachableNext } from '../map/three-acts-15-rooms-each.js';
import { CARD_BY_ID, cardForm } from '../cards/100-cards-200-forms.js';
import { CHARM_BY_ID } from '../charms/30-charms-9-triggers.js';

function roomScore(kind, run) {
  const hpPct = run.hp / run.maxHp;
  const table = {
    fight: 6, event: 5, treasure: 9, shop: run.gold >= 140 ? 7 : 2,
    rest: hpPct < 0.5 ? 12 : hpPct < 0.75 ? 5 : 1,
    forge: hpPct > 0.6 ? 7 : 3,
    elite: hpPct > 0.75 ? 7 : hpPct > 0.55 ? 3 : -5,
    boss: 10,
  };
  return table[kind] ?? 0;
}

function draftScore(run, id) {
  const c = CARD_BY_ID[id];
  const deck = run.deck.map((i) => CARD_BY_ID[i.id]);
  const cuts = deck.filter((d) => d.type === 'CUT').length;
  let s = { common: 2, uncommon: 3, rare: 4 }[c.rarity];
  if (c.type === 'CUT' && cuts < 3) s += 2;
  if (c.type === 'ATTACK') s += 1;
  if (c.ops.some((o) => o.op === 'dealAll' || o.op === 'cutAll')) s += 1;
  if (c.type === 'STYLE' && deck.filter((d) => d.type === 'STYLE').length >= 2) s -= 3;
  return s;
}

function pickUpgrade(run) {
  const options = run.deck.filter((c) => !c.up);
  options.sort((a, b) => (CARD_BY_ID[b.id].rarity !== 'starter') - (CARD_BY_ID[a.id].rarity !== 'starter') || (CARD_BY_ID[b.id].type === 'CUT') - (CARD_BY_ID[a.id].type === 'CUT'));
  return options[0];
}

/** One decision. Returns false when the run is over. */
export function stewardStep() {
  const run = G.run;
  if (!run) return false;
  if (G.picker) {
    const choice = G.picker.mode === 'trim' ? run.deck.find((c) => c.id === 'line-slash' || c.id === 'brace') : pickUpgrade(run);
    if (choice) act.pickFromDeck(choice.uid);
    else act.closePicker();
    return true;
  }
  switch (G.screen) {
    case 'map': {
      const options = reachableNext(run.maps[run.act - 1], run.pos);
      options.sort((a, b) => roomScore(b.kind, run) - roomScore(a.kind, run) || Math.abs(a.lane - 1) - Math.abs(b.lane - 1));
      return act.travel(options[0].col, options[0].lane);
    }
    case 'combat': {
      const f = G.fight;
      const plan = computeTurnPlan(f);
      if (plan.seq.length > 0) {
        const i = f.hand.findIndex((c) => c.uid === plan.seq[0].uid);
        if (i >= 0 && act.playCard(i, plan.targetIndex)) return true;
      }
      act.endTurn(true);
      return true;
    }
    case 'reward': {
      act.takeGold();
      act.takeCharm();
      const r = G.room;
      const best = r.draft.map((id, i) => [i, draftScore(run, id)]).sort((a, b) => b[1] - a[1])[0];
      if (best && best[1] >= 3 && run.deck.length < 22) act.takeDraft(best[0]);
      else act.skipDraft();
      act.leaveRoom();
      return true;
    }
    case 'shop': {
      const r = G.room;
      r.charms.forEach((c, i) => { if (!c.sold && run.gold >= c.price) act.buyCharm(i); });
      const cards = r.cards.map((c, i) => [i, draftScore(run, c.id), c]).filter((x) => !x[2].sold).sort((a, b) => b[1] - a[1]);
      if (cards[0] && cards[0][1] >= 4 && run.gold >= cards[0][2].price) act.buyCard(cards[0][0]);
      if (!r.trimUsed && run.gold >= 60) { act.shopTrim(); return true; }
      act.leaveRoom();
      return true;
    }
    case 'rest':
      if (!G.room.done) {
        if (run.hp / run.maxHp < 0.65) act.restHeal();
        else { act.restRetie(); return true; }
      }
      act.leaveRoom();
      return true;
    case 'forge':
      if (!G.room.done) { act.restRetie(); if (G.picker) return true; }
      act.leaveRoom();
      return true;
    case 'event': {
      const opts = G.room.event.options;
      const low = run.hp / run.maxHp < 0.5;
      let pick = 0;
      if (low) pick = Math.max(0, opts.findIndex((o) => /heal/i.test(o.outcome) && !/lose \d+ hp/i.test(o.outcome)));
      else pick = Math.max(0, opts.findIndex((o) => !/gold/i.test(o.outcome) || run.gold >= 40));
      act.eventChoose(pick);
      act.leaveRoom();
      return true;
    }
    case 'treasure':
      act.takeTreasure();
      act.leaveRoom();
      return true;
    default:
      return false;
  }
}

/** Play a whole seeded run and report how it went. */
export function stewardPlayRun(seed, maxSteps = 6000) {
  act.newRun(seed);
  let steps = 0;
  while (steps++ < maxSteps && G.screen !== 'summary' && stewardStep()) { /* keep flying */ }
  const run = G.run;
  return { seed, won: run.won, act: run.act, room: (run.act - 1) * 15 + run.pos.col + 1, hp: run.hp, deck: run.deck.length, turns: run.stats.turns, fights: run.stats.fights, charms: run.charms.length, steps };
}

export function describeCharm(id) {
  return CHARM_BY_ID[id]?.name ?? id;
}
export { cardForm };
