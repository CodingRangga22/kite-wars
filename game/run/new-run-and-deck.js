// A run: seed, hero, HP, gold, deck, charms, the three act maps, where you stand, and the stats for the summary.
import { HERO_BY_ID } from '../heroes/festival-flyers.js';
import { generateActMap } from '../map/three-acts-15-rooms-each.js';
import { CARD_BY_ID, draftPoolFor } from '../cards/100-cards-200-forms.js';
import { CHARMS, CHARM_BY_ID } from '../charms/30-charms-9-triggers.js';
import { rngFor } from '../core/seeded-rng.js';

let uid = 1;
export function cardInstance(id, up = false) {
  return { id, up, uid: uid++ };
}

export function createRun(seed, heroId = 'mika') {
  const hero = HERO_BY_ID[heroId];
  return {
    seed, hero, hp: hero.hp, maxHp: hero.hp, gold: 99,
    deck: hero.starter.map((id) => cardInstance(id)),
    charms: ['paper-crane'],
    act: 1, maps: [1, 2, 3].map((a) => generateActMap(seed, a)),
    pos: { col: -1, lane: 1 }, path: [],
    bossesBeaten: [], won: false, lost: false,
    stats: { cardsPlayed: 0, damageDealt: 0, damageTaken: 0, turns: 0, fights: 0, elites: 0, rooms: 0, goldEarned: 0, dmgByCard: {} },
  };
}

export function addCard(run, id, up = false) {
  const inst = cardInstance(id, up);
  run.deck.push(inst);
  return inst;
}

export function gainCharm(run, id) {
  if (run.charms.includes(id)) return false;
  run.charms.push(id);
  const c = CHARM_BY_ID[id];
  if (c.on === 'pickup') c.run(runApi(run));
  return true;
}

export function randomUnownedCharm(run, rng) {
  const options = CHARMS.filter((c) => !run.charms.includes(c.id));
  return options.length ? rng.pick(options).id : null;
}

/** What events and pickup charms may do to the run outside a fight. */
export function runApi(run, rng = rngFor(run.seed, `api ${run.act}-${run.pos.col}`)) {
  return {
    gold: (n) => { run.gold = Math.max(0, run.gold + n); if (n > 0) run.stats.goldEarned += n; },
    hurt: (n) => { run.hp = Math.max(1, run.hp - n); },
    heal: (n) => { run.hp = Math.min(run.maxHp, run.hp + n); },
    maxHp: (n) => { run.maxHp = Math.max(10, run.maxHp + n); run.hp = Math.min(run.maxHp, Math.max(1, run.hp + Math.max(0, n))); },
    addCard: (id, up = false) => addCard(run, id, up),
    randomCard: (rarity) => addCard(run, rng.pick(draftPoolFor(run.hero.id).filter((c) => c.rarity === rarity)).id),
    upgradeRandom: (k) => {
      const options = rng.shuffle(run.deck.filter((c) => !c.up));
      options.slice(0, k).forEach((c) => { c.up = true; });
    },
    trimStarter: () => {
      const i = run.deck.findIndex((c) => CARD_BY_ID[c.id].rarity === 'starter' && (c.id === 'line-slash' || c.id === 'brace'));
      if (i >= 0) run.deck.splice(i, 1);
    },
    charm: () => { const id = randomUnownedCharm(run, rng); if (id) gainCharm(run, id); },
  };
}
