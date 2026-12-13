// After a fight: pick 1 of 3 cards. Each choice says how it combines with your deck ("+ 4 EAST cards ride with it").
import { CARD_BY_ID, draftPoolFor } from '../cards/100-cards-200-forms.js';

const RARITY_WEIGHTS = { normal: [['common', 62], ['uncommon', 32], ['rare', 6]], elite: [['common', 40], ['uncommon', 45], ['rare', 15]], boss: [['uncommon', 30], ['rare', 70]] };

export function rollDraft(run, rng, tier = 'normal') {
  const picks = [];
  let guard = 0;
  while (picks.length < 3 && guard++ < 200) {
    const rarity = rng.weighted(RARITY_WEIGHTS[tier]);
    const c = rng.pick(draftPoolFor(run.hero.id).filter((x) => x.rarity === rarity));
    if (!picks.includes(c.id)) picks.push(c.id);
  }
  return picks;
}

const builds = (c) => c.ops.some((o) => o.op === 'tension' && o.n > 0);
const cuts = (c) => c.type === 'CUT';

/** One line on how a card fits the deck you already hold. */
export function synergyHint(run, id) {
  const card = CARD_BY_ID[id];
  const deck = run.deck.map((i) => CARD_BY_ID[i.id]);
  const sameWind = card.gust ? deck.filter((c) => c.gust === card.gust).length : 0;
  if (cuts(card)) return `CUT · ${deck.filter(builds).length} of your cards build tension for it`;
  if (builds(card) && deck.some(cuts)) return `Builds tension for your ${deck.filter(cuts).length} CUT card${deck.filter(cuts).length > 1 ? 's' : ''}`;
  if (card.gust && sameWind > 0) return `+ ${sameWind} ${card.gust === 'UP' ? 'UPDRAFT' : card.gust === 'E' ? 'EAST' : 'WEST'} card${sameWind > 1 ? 's' : ''} already fly this wind`;
  if (card.ops.some((o) => o.op === 'setWind')) return `Turns the wind for ${deck.filter((c) => c.gust).length} wind cards`;
  if (card.ops.some((o) => o.op === 'apply' && o.status === 'frayed')) return 'Frayed foes take +50% from every hit';
  if (card.type === 'STYLE') return 'Lasts the whole fight';
  if (card.ops.some((o) => o.op === 'guard')) return 'Steadies you against big intents';
  return 'A fresh line of attack';
}

export const CARD_PRICE = { common: 48, uncommon: 72, rare: 120 };
export const CHARM_PRICE = 140;
export const TRIM_PRICE = 60;

export function rollShopStock(run, rng) {
  const cards = [];
  while (cards.length < 5) {
    const c = rng.pick(draftPoolFor(run.hero.id));
    if (!cards.some((x) => x.id === c.id)) cards.push({ id: c.id, price: CARD_PRICE[c.rarity] + rng.int(-6, 6), sold: false });
  }
  return cards;
}
