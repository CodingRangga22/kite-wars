// The one action dispatcher: mouse, keys, the autoplay steward and the shot director all play through `act`.
import { G, logLine } from './game-state.js';
import { setScreen, flushFightEvents } from './screen-router.js';
import { rngFor } from './seeded-rng.js';
import { createRun, addCard, gainCharm, randomUnownedCharm, runApi } from '../run/new-run-and-deck.js';
import { rollDraft, rollShopStock, CHARM_PRICE, TRIM_PRICE } from '../run/card-draft-with-synergy-hints.js';
import { reachableNext, ROOMS_PER_ACT, ACT_COUNT } from '../map/three-acts-15-rooms-each.js';
import { startFight } from '../combat/start-fight.js';
import { playCard } from '../combat/play-card.js';
import { endHeroTurn } from '../combat/hero-and-foe-turns.js';
import { needsSecondPress } from '../combat/end-turn-outcome.js';
import { EVENTS } from '../events/18-festival-events.js';
import { CHARMS, fireCharms } from '../charms/30-charms-9-triggers.js';

function afterFightAction() {
  const fight = G.fight;
  flushFightEvents(fight);
  if (!fight?.over) return;
  const run = G.run;
  run.hp = Math.max(0, fight.hero.hp);
  run.stats.damageDealt += fight.totalDealt;
  for (const [id, n] of Object.entries(fight.dmgByCard)) run.stats.dmgByCard[id] = (run.stats.dmgByCard[id] ?? 0) + n;
  if (fight.over === 'lost') {
    run.lost = true;
    logLine('Your kite came down.');
    setScreen('summary');
    return;
  }
  run.stats.fights += 1;
  const api = runApi(run);
  fireCharms(run, 'fightWon', api);
  const rng = rngFor(run.seed, `reward ${run.act}-${run.pos.col}`);
  const kind = fight.kind;
  if (kind === 'elite') run.stats.elites += 1;
  if (kind === 'boss') run.bossesBeaten.push(fight.foes[0].def.id);
  const tier = kind === 'boss' ? 'boss' : kind === 'elite' ? 'elite' : 'normal';
  G.room = {
    kind: 'reward', tier,
    gold: kind === 'boss' ? 90 : kind === 'elite' ? rng.int(30, 40) : rng.int(14, 22),
    draft: rollDraft(run, rng, tier),
    charm: kind === 'fight' ? null : randomUnownedCharm(run, rng),
    took: { gold: false, card: false, charm: false },
  };
  if (kind === 'boss') run.hp = run.maxHp; // a Champion beaten: the crowd carries you to the next act, fully rested
  setScreen('reward');
}

function enterRoom(node) {
  const run = G.run;
  const rng = rngFor(run.seed, `room ${run.act}-${node.col}-${node.lane}`);
  G.room = null;
  G.fight = null;
  switch (node.kind) {
    case 'fight': case 'elite': case 'boss':
      G.fight = startFight(run, node);
      G.room = { kind: node.kind };
      setScreen('combat');
      flushFightEvents(G.fight);
      break;
    case 'event':
      G.room = { kind: 'event', event: rng.pick(EVENTS), chosen: null };
      setScreen('event');
      break;
    case 'shop': {
      const charmIds = rng.shuffle(CHARMS.filter((c) => !run.charms.includes(c.id)).map((c) => c.id)).slice(0, 2);
      G.room = { kind: 'shop', cards: rollShopStock(run, rng), charms: charmIds.map((id) => ({ id, price: CHARM_PRICE + rng.int(-10, 10), sold: false })), trimUsed: false };
      setScreen('shop');
      break;
    }
    case 'rest':
      G.room = { kind: 'rest', done: false };
      setScreen('rest');
      break;
    case 'forge':
      G.room = { kind: 'forge', done: false };
      setScreen('forge');
      break;
    case 'treasure':
      G.room = { kind: 'treasure', charm: randomUnownedCharm(run, rng), gold: rng.int(25, 45), taken: false };
      setScreen('treasure');
      break;
  }
}

export const act = {
  newRun(seed, heroId = 'mika') {
    G.run = createRun(seed, heroId);
    G.fight = null;
    G.room = null;
    G.picker = null;
    setScreen('map');
  },

  travel(col, lane) {
    const run = G.run;
    if (!run || G.screen !== 'map') return false;
    const map = run.maps[run.act - 1];
    const node = reachableNext(map, run.pos).find((n) => n.col === col && n.lane === lane);
    if (!node) return false;
    run.pos = { col, lane };
    run.path.push({ act: run.act, col, lane });
    run.stats.rooms += 1;
    enterRoom(node);
    return true;
  },

  target(i) {
    const f = G.fight;
    if (f && f.foes[i] && !f.foes[i].dead) f.target = i;
  },

  playCard(handIndex, targetIndex) {
    const f = G.fight;
    if (!f || f.over || G.screen !== 'combat') return false;
    if (targetIndex !== undefined) act.target(targetIndex);
    const ok = playCard(f, handIndex, f.target);
    f.endArmed = false;
    afterFightAction();
    return ok;
  },

  /** First press with energy unspent only arms the button; the second ends the turn. */
  endTurn(force = false) {
    const f = G.fight;
    if (!f || f.over || G.screen !== 'combat') return 'none';
    if (!force && needsSecondPress(f)) {
      f.endArmed = true;
      return 'armed';
    }
    endHeroTurn(f);
    afterFightAction();
    return 'ended';
  },

  takeGold() {
    const r = G.room;
    if (r?.kind !== 'reward' || r.took.gold) return;
    r.took.gold = true;
    runApi(G.run).gold(r.gold);
  },
  takeDraft(i) {
    const r = G.room;
    if (r?.kind !== 'reward' || r.took.card || !r.draft[i]) return;
    r.took.card = true;
    addCard(G.run, r.draft[i]);
  },
  skipDraft() {
    if (G.room?.kind === 'reward') G.room.took.card = true;
  },
  takeCharm() {
    const r = G.room;
    if (r?.kind !== 'reward' || r.took.charm || !r.charm) return;
    r.took.charm = true;
    gainCharm(G.run, r.charm);
  },

  buyCard(i) {
    const r = G.room;
    const item = r?.cards?.[i];
    if (!item || item.sold || G.run.gold < item.price) return false;
    G.run.gold -= item.price;
    item.sold = true;
    addCard(G.run, item.id);
    return true;
  },
  buyCharm(i) {
    const r = G.room;
    const item = r?.charms?.[i];
    if (!item || item.sold || G.run.gold < item.price) return false;
    G.run.gold -= item.price;
    item.sold = true;
    gainCharm(G.run, item.id);
    return true;
  },
  shopTrim() {
    const r = G.room;
    if (r?.kind !== 'shop' || r.trimUsed || G.run.gold < TRIM_PRICE) return;
    G.picker = { title: `TRIM A CARD · ${TRIM_PRICE} GOLD`, mode: 'trim' };
  },

  restHeal() {
    const r = G.room;
    if (r?.kind !== 'rest' || r.done) return;
    r.done = true;
    const api = runApi(G.run);
    api.heal(Math.floor(G.run.maxHp * 0.35));
    fireCharms(G.run, 'rest', api);
  },
  restRetie() {
    const r = G.room;
    if ((r?.kind !== 'rest' && r?.kind !== 'forge') || r.done) return;
    G.picker = { title: r.kind === 'forge' ? 'PATCH TENT · UPGRADE A CARD' : 'RETIE · UPGRADE A CARD', mode: 'upgrade' };
  },

  pickFromDeck(uid) {
    const p = G.picker;
    const run = G.run;
    const i = run.deck.findIndex((c) => c.uid === uid);
    if (!p || i < 0) return;
    if (p.mode === 'upgrade') {
      if (run.deck[i].up) return;
      run.deck[i].up = true;
      G.room.done = true;
    } else if (p.mode === 'trim') {
      run.deck.splice(i, 1);
      run.gold -= TRIM_PRICE;
      G.room.trimUsed = true;
    }
    G.picker = null;
  },
  closePicker() {
    G.picker = null;
  },

  eventChoose(i) {
    const r = G.room;
    if (r?.kind !== 'event' || r.chosen !== null) return;
    const o = r.event.options[i];
    if (!o) return;
    r.chosen = i;
    o.run(runApi(G.run, rngFor(G.run.seed, `event ${G.run.act}-${G.run.pos.col}`)));
  },

  takeTreasure() {
    const r = G.room;
    if (r?.kind !== 'treasure' || r.taken) return;
    r.taken = true;
    runApi(G.run).gold(r.gold);
    if (r.charm) gainCharm(G.run, r.charm);
  },

  /** Back to the map; after a boss reward the next act opens, after the third the run is won. */
  leaveRoom() {
    const run = G.run;
    if (!run || G.screen === 'combat' || G.screen === 'summary') return;
    G.picker = null;
    if (G.room?.kind === 'reward') {
      act.takeGold();
      act.takeCharm();
    }
    const wasBoss = G.room?.kind === 'reward' && G.room.tier === 'boss';
    G.room = null;
    G.fight = null;
    if (wasBoss) {
      if (run.act >= ACT_COUNT) {
        run.won = true;
        setScreen('summary');
        return;
      }
      run.act += 1;
      run.pos = { col: -1, lane: 1 };
    }
    setScreen('map');
  },

  openCodex() {
    G.overlay = 'codex';
  },
  openDeck() {
    if (G.run) G.overlay = 'deck';
  },
  closeOverlay() {
    G.overlay = null;
  },
  toggleMute() {
    G.settings.muted = !G.settings.muted;
  },
  toTitle() {
    G.run = null;
    G.fight = null;
    G.room = null;
    G.overlay = null;
    setScreen('title');
  },
};

export { ROOMS_PER_ACT };
