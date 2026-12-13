// Build a fight from a room: roll the foes, shuffle the deck, queue the wind and intents, fire fight-start charms.
import { encounterFor } from '../foes/24-foes-6-elites-3-bosses.js';
import { fillWindForecast } from '../wind/wind-forecast-buffs-aligned-cards.js';
import { fireCharms } from '../charms/30-charms-9-triggers.js';
import { newStatuses } from './damage-guard-and-statuses.js';
import { fillIntentQueue } from './three-turn-intent-forecast.js';
import { charmApi } from './fight-helpers.js';
import { startHeroTurn } from './hero-and-foe-turns.js';
import { rngFor } from '../core/seeded-rng.js';

let nextUid = 1;

function makeFoe(def, rng, act) {
  const hp = rng.int(def.hp[0], def.hp[1]);
  const foe = { uid: nextUid++, def, name: def.name, hp, maxHp: hp, guard: 0, st: newStatuses(), moves: def.moves, queue: [], cycle: rng.int(0, def.moves.length - 1), phase: 1, dead: false };
  if (def.tier === 'boss') foe.cycle = 0;
  fillIntentQueue(foe);
  return foe;
}

export function startFight(run, room) {
  const rng = rngFor(run.seed, `fight ${run.act}-${room.col}-${room.lane}`);
  const defs = room.foes ? room.foes : encounterFor(room.kind, run.act, room.col, rng);
  const fight = {
    run, rng, kind: room.kind,
    foes: defs.map((d) => makeFoe(d, rng, run.act)),
    hero: { hp: run.hp, guard: 0, st: newStatuses() },
    energy: 0, maxEnergy: 3,
    draw: rng.shuffle(run.deck.map((c) => ({ ...c }))), hand: [], discard: [], spent: [],
    tension: 0, snapPenalty: 0, snaps: 0, cuts: 0, styles: {},
    wind: [], turn: 0, target: 0, events: [], endArmed: false, windReaderUsed: false,
    over: null, dmgByCard: {}, totalDealt: 0, cardsPlayed: 0,
  };
  fillWindForecast(fight);
  startHeroTurn(fight);
  fireCharms(run, 'fightStart', charmApi(fight));
  fight.target = Math.max(0, fight.foes.findIndex((f) => !f.dead));
  return fight;
}
