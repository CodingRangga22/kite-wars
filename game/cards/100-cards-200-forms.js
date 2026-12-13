// The card library: 100 kite-fighting cards, each with an upgraded form (200 forms). Text is generated from `ops`.
// 60 shared cards live here; TAVI and NELL bring 20 of their own each. MIKA flies the shared set.
// type: ATTACK hits foes · SKILL guards and tricks · CUT spends string tension · STYLE stays for the whole fight.
// gust: the wind a card flies with (E, W, UP) — flown with the wind it gains +2 per wind strength.
import { TAVI_CARDS } from './tavi-swift-delta-20-cards.js';
import { NELL_CARDS } from './nell-silk-serpent-20-cards.js';

const card = (id, name, type, rarity, cost, gust, ops, up, motif, extra = {}) => ({ id, name, type, rarity, cost, gust, ops, up, art: { motif }, hero: null, ...extra });

const SHARED_CARDS = [
  // ---- starters
  card('line-slash', 'Line Slash', 'ATTACK', 'starter', 1, null, [{ op: 'deal', n: 6 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 9 }, { op: 'tension', n: 1 }] }, 'slash'),
  card('brace', 'Brace', 'SKILL', 'starter', 1, null, [{ op: 'guard', n: 5 }], { ops: [{ op: 'guard', n: 8 }] }, 'shield'),
  card('snip', 'Snip', 'CUT', 'starter', 1, null, [{ op: 'cut', base: 2, per: 2 }], { ops: [{ op: 'cut', base: 4, per: 3 }] }, 'scissors'),
  card('east-lash', 'East Lash', 'ATTACK', 'starter', 1, 'E', [{ op: 'deal', n: 5 }, { op: 'tension', n: 2 }], { ops: [{ op: 'deal', n: 8 }, { op: 'tension', n: 2 }] }, 'gust'),
  card('updraft-hop', 'Updraft Hop', 'SKILL', 'starter', 1, 'UP', [{ op: 'guard', n: 4 }, { op: 'tension', n: 1 }], { ops: [{ op: 'guard', n: 7 }, { op: 'tension', n: 1 }] }, 'cloud'),

  // ---- attacks
  card('gust-lash', 'Gust Lash', 'ATTACK', 'common', 1, 'E', [{ op: 'deal', n: 7 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 10 }, { op: 'tension', n: 1 }] }, 'gust'),
  card('west-whip', 'West Whip', 'ATTACK', 'common', 1, 'W', [{ op: 'deal', n: 7 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 10 }, { op: 'tension', n: 1 }] }, 'ribbon'),
  card('skyhook', 'Skyhook', 'ATTACK', 'common', 1, 'UP', [{ op: 'deal', n: 6 }, { op: 'tension', n: 2 }, { op: 'draw', n: 1 }], { ops: [{ op: 'deal', n: 9 }, { op: 'tension', n: 2 }, { op: 'draw', n: 1 }] }, 'hook'),
  card('twin-tails', 'Twin Tails', 'ATTACK', 'common', 1, null, [{ op: 'hits', n: 3, k: 2 }, { op: 'tension', n: 1 }], { ops: [{ op: 'hits', n: 5, k: 2 }, { op: 'tension', n: 1 }] }, 'tails'),
  card('dive-bomb', 'Dive Bomb', 'ATTACK', 'common', 2, 'UP', [{ op: 'deal', n: 14 }, { op: 'tension', n: 2 }], { ops: [{ op: 'deal', n: 19 }, { op: 'tension', n: 2 }] }, 'dive'),
  card('crosswind', 'Crosswind', 'ATTACK', 'common', 1, 'W', [{ op: 'dealAll', n: 4 }, { op: 'tension', n: 1 }], { ops: [{ op: 'dealAll', n: 7 }, { op: 'tension', n: 1 }] }, 'swirl'),
  card('paper-cut', 'Paper Cut', 'ATTACK', 'common', 0, null, [{ op: 'deal', n: 3 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 5 }, { op: 'tension', n: 1 }] }, 'star'),
  card('sharp-spar', 'Sharp Spar', 'ATTACK', 'common', 1, 'E', [{ op: 'deal', n: 5 }, { op: 'apply', status: 'frayed', n: 1 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 7 }, { op: 'apply', status: 'frayed', n: 2 }, { op: 'tension', n: 1 }] }, 'spar'),
  card('tangle-toss', 'Tangle Toss', 'ATTACK', 'common', 1, 'W', [{ op: 'deal', n: 4 }, { op: 'apply', status: 'tangled', n: 1 }], { ops: [{ op: 'deal', n: 6 }, { op: 'apply', status: 'tangled', n: 2 }] }, 'knot'),
  card('swoop', 'Swoop', 'ATTACK', 'common', 1, 'UP', [{ op: 'deal', n: 5 }, { op: 'guard', n: 4 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 7 }, { op: 'guard', n: 6 }, { op: 'tension', n: 1 }] }, 'bird'),
  card('ribbon-flurry', 'Ribbon Flurry', 'ATTACK', 'uncommon', 2, 'E', [{ op: 'hits', n: 3, k: 4 }, { op: 'tension', n: 2 }], { ops: [{ op: 'hits', n: 4, k: 4 }, { op: 'tension', n: 2 }] }, 'ribbon'),
  card('tug-of-war', 'Tug of War', 'ATTACK', 'common', 1, null, [{ op: 'deal', n: 8 }, { op: 'tension', n: 3 }], { ops: [{ op: 'deal', n: 11 }, { op: 'tension', n: 3 }] }, 'fist'),
  card('spinning-top', 'Spinning Top', 'ATTACK', 'uncommon', 1, 'W', [{ op: 'apply', status: 'spin', n: 4 }, { op: 'tension', n: 1 }], { ops: [{ op: 'apply', status: 'spin', n: 7 }, { op: 'tension', n: 1 }] }, 'pinwheel'),
  card('dragon-tail', 'Dragon Tail', 'ATTACK', 'uncommon', 2, null, [{ op: 'dealAll', n: 7 }, { op: 'tension', n: 2 }], { ops: [{ op: 'dealAll', n: 10 }, { op: 'tension', n: 2 }] }, 'dragon'),
  card('high-flyer', 'High Flyer', 'ATTACK', 'uncommon', 1, 'UP', [{ op: 'deal', n: 7 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 9 }, { op: 'tension', n: 1 }] }, 'sun', { bonus: { tension: 6, ops: [{ op: 'deal', n: 6 }] } }),
  card('headwind-punch', 'Headwind Punch', 'ATTACK', 'common', 1, 'W', [{ op: 'deal', n: 6 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 8 }, { op: 'tension', n: 1 }] }, 'fist', { bonus: { tension: 5, ops: [{ op: 'draw', n: 1 }] } }),
  card('hawk-stoop', 'Hawk Stoop', 'ATTACK', 'uncommon', 2, 'UP', [{ op: 'deal', n: 10 }, { op: 'apply', status: 'frayed', n: 2 }, { op: 'tension', n: 2 }], { ops: [{ op: 'deal', n: 13 }, { op: 'apply', status: 'frayed', n: 3 }, { op: 'tension', n: 2 }] }, 'bird'),
  card('string-burn', 'String Burn', 'ATTACK', 'uncommon', 1, 'W', [{ op: 'deal', n: 4 }, { op: 'dealPerTension', per: 1 }], { ops: [{ op: 'deal', n: 6 }, { op: 'dealPerTension', per: 2 }] }, 'flame'),
  card('festival-drum', 'Festival Drum', 'ATTACK', 'rare', 2, 'E', [{ op: 'dealAll', n: 5 }, { op: 'applyAll', status: 'frayed', n: 1 }, { op: 'tension', n: 2 }], { ops: [{ op: 'dealAll', n: 8 }, { op: 'applyAll', status: 'frayed', n: 2 }, { op: 'tension', n: 2 }] }, 'drum'),
  card('frayed-finish', 'Frayed Finish', 'ATTACK', 'uncommon', 1, 'E', [{ op: 'deal', n: 6 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 8 }, { op: 'tension', n: 1 }] }, 'spar', { bonus: { frayed: true, ops: [{ op: 'deal', n: 6 }] } }),

  // ---- CUT cards: spend all tension for a burst
  card('clean-cut', 'Clean Cut', 'CUT', 'common', 1, null, [{ op: 'cut', base: 4, per: 2 }], { ops: [{ op: 'cut', base: 6, per: 3 }] }, 'scissors'),
  card('scissor-dive', 'Scissor Dive', 'CUT', 'uncommon', 2, 'UP', [{ op: 'cut', base: 6, per: 3 }], { ops: [{ op: 'cut', base: 8, per: 4 }] }, 'dive'),
  card('let-go', 'Let Go', 'CUT', 'common', 0, null, [{ op: 'cutGuard', per: 2 }], { ops: [{ op: 'cutGuard', per: 3 }] }, 'shield'),
  card('razor-line', 'Razor Line', 'CUT', 'uncommon', 2, 'W', [{ op: 'cutAll', base: 3, per: 2 }], { ops: [{ op: 'cutAll', base: 5, per: 3 }] }, 'glass'),
  card('glass-string', 'Glass String', 'CUT', 'common', 1, 'E', [{ op: 'apply', status: 'frayed', n: 2 }, { op: 'cut', base: 3, per: 2 }], { ops: [{ op: 'apply', status: 'frayed', n: 3 }, { op: 'cut', base: 4, per: 2 }] }, 'glass'),
  card('grand-cut', 'Grand Cut', 'CUT', 'rare', 3, null, [{ op: 'cut', base: 10, per: 4 }, { op: 'spent' }], { cost: 2, ops: [{ op: 'cut', base: 12, per: 5 }, { op: 'spent' }] }, 'star'),
  card('snap-back', 'Snap Back', 'CUT', 'common', 1, 'W', [{ op: 'cut', base: 2, per: 2 }, { op: 'draw', n: 2 }], { ops: [{ op: 'cut', base: 4, per: 2 }, { op: 'draw', n: 2 }] }, 'spool'),
  card('reel-and-cut', 'Reel and Cut', 'CUT', 'uncommon', 1, null, [{ op: 'tension', n: 3 }, { op: 'cut', base: 2, per: 2 }], { ops: [{ op: 'tension', n: 4 }, { op: 'cut', base: 3, per: 2 }] }, 'spool'),
  card('kite-duel', 'Kite Duel', 'CUT', 'rare', 2, 'E', [{ op: 'deal', n: 6 }, { op: 'cut', base: 0, per: 3 }], { ops: [{ op: 'deal', n: 9 }, { op: 'cut', base: 0, per: 4 }] }, 'slash'),
  card('cut-loose', 'Cut Loose', 'CUT', 'uncommon', 1, 'UP', [{ op: 'cut', base: 3, per: 2 }, { op: 'energy', n: 1 }], { ops: [{ op: 'cut', base: 5, per: 2 }, { op: 'energy', n: 1 }] }, 'moon'),

  // ---- skills
  card('slack-line', 'Slack Line', 'SKILL', 'common', 1, null, [{ op: 'guard', n: 6 }, { op: 'tension', n: -3 }], { ops: [{ op: 'guard', n: 9 }, { op: 'tension', n: -3 }] }, 'spool'),
  card('spool-up', 'Spool Up', 'SKILL', 'common', 0, null, [{ op: 'tension', n: 3 }, { op: 'draw', n: 1 }], { ops: [{ op: 'tension', n: 3 }, { op: 'draw', n: 2 }] }, 'spool'),
  card('second-wind', 'Second Wind', 'SKILL', 'uncommon', 1, 'UP', [{ op: 'energy', n: 2 }, { op: 'spent' }], { cost: 0 }, 'swirl'),
  card('weather-eye', 'Weather Eye', 'SKILL', 'common', 0, null, [{ op: 'draw', n: 2 }, { op: 'tension', n: 1 }], { ops: [{ op: 'draw', n: 3 }, { op: 'tension', n: 1 }] }, 'eye'),
  card('call-east', 'Call the East', 'SKILL', 'common', 1, 'E', [{ op: 'setWind', dir: 'E' }, { op: 'draw', n: 1 }], { cost: 0 }, 'gust'),
  card('call-west', 'Call the West', 'SKILL', 'common', 1, 'W', [{ op: 'setWind', dir: 'W' }, { op: 'draw', n: 1 }], { cost: 0 }, 'ribbon'),
  card('call-updraft', 'Call the Updraft', 'SKILL', 'common', 1, 'UP', [{ op: 'setWind', dir: 'UP' }, { op: 'draw', n: 1 }], { cost: 0 }, 'cloud'),
  card('box-frame', 'Box Frame', 'SKILL', 'common', 2, null, [{ op: 'guard', n: 12 }], { ops: [{ op: 'guard', n: 16 }] }, 'box'),
  card('tight-weave', 'Tight Weave', 'SKILL', 'common', 1, 'E', [{ op: 'guard', n: 6 }], { ops: [{ op: 'guard', n: 9 }] }, 'knot'),
  card('cloud-cover', 'Cloud Cover', 'SKILL', 'uncommon', 1, 'UP', [{ op: 'guard', n: 5 }, { op: 'applyAll', status: 'tangled', n: 1 }], { ops: [{ op: 'guard', n: 7 }, { op: 'applyAll', status: 'tangled', n: 2 }] }, 'cloud'),
  card('pinwheel', 'Pinwheel', 'SKILL', 'uncommon', 1, 'W', [{ op: 'guard', n: 4 }, { op: 'applyAll', status: 'spin', n: 2 }], { ops: [{ op: 'guard', n: 6 }, { op: 'applyAll', status: 'spin', n: 3 }] }, 'pinwheel'),
  card('tail-ribbons', 'Tail Ribbons', 'SKILL', 'uncommon', 1, null, [{ op: 'guard', n: 3 }, { op: 'guardPerTension', per: 1 }], { ops: [{ op: 'guard', n: 5 }, { op: 'guardPerTension', per: 2 }] }, 'tails'),
  card('honey-bun', 'Honey Bun', 'SKILL', 'uncommon', 1, null, [{ op: 'heal', n: 5 }, { op: 'spent' }], { ops: [{ op: 'heal', n: 8 }, { op: 'spent' }] }, 'bun'),
  card('fray-the-line', 'Fray the Line', 'SKILL', 'common', 1, 'E', [{ op: 'apply', status: 'frayed', n: 2 }, { op: 'tension', n: 2 }], { ops: [{ op: 'apply', status: 'frayed', n: 3 }, { op: 'tension', n: 2 }] }, 'glass'),
  card('knot-trick', 'Knot Trick', 'SKILL', 'common', 1, 'W', [{ op: 'apply', status: 'tangled', n: 2 }, { op: 'guard', n: 3 }], { ops: [{ op: 'apply', status: 'tangled', n: 3 }, { op: 'guard', n: 5 }] }, 'knot'),
  card('lucky-breeze', 'Lucky Breeze', 'SKILL', 'rare', 0, 'UP', [{ op: 'draw', n: 2 }, { op: 'energy', n: 1 }, { op: 'spent' }], { ops: [{ op: 'draw', n: 3 }, { op: 'energy', n: 1 }, { op: 'spent' }] }, 'star'),
  card('paper-moon', 'Paper Moon', 'SKILL', 'uncommon', 1, 'UP', [{ op: 'heal', n: 3 }, { op: 'guard', n: 4 }], { ops: [{ op: 'heal', n: 4 }, { op: 'guard', n: 7 }] }, 'moon'),

  // ---- STYLE cards: last the whole fight
  card('tailwind-trim', 'Tailwind Trim', 'STYLE', 'uncommon', 1, null, [{ op: 'style', key: 'tailwind', n: 2 }], { ops: [{ op: 'style', key: 'tailwind', n: 3 }] }, 'gust'),
  card('glass-coated-line', 'Glass-Coated Line', 'STYLE', 'rare', 2, null, [{ op: 'style', key: 'sharpCut', n: 1 }], { cost: 1 }, 'glass'),
  card('steady-hands', 'Steady Hands', 'STYLE', 'uncommon', 1, null, [{ op: 'style', key: 'steady', n: 3 }], { ops: [{ op: 'style', key: 'steady', n: 5 }] }, 'shield'),
  card('reel-master', 'Reel Master', 'STYLE', 'rare', 1, null, [{ op: 'style', key: 'reel', n: 1 }], { cost: 0 }, 'spool'),
  card('crowd-cheer', 'Crowd Cheer', 'STYLE', 'uncommon', 1, null, [{ op: 'style', key: 'cheer', n: 4 }], { ops: [{ op: 'style', key: 'cheer', n: 7 }] }, 'drum'),
  card('sunlift', 'Sunlift', 'STYLE', 'common', 1, 'UP', [{ op: 'self', status: 'lift', n: 2 }], { ops: [{ op: 'self', status: 'lift', n: 3 }] }, 'sun'),
  card('taut-guard', 'Taut Guard', 'STYLE', 'uncommon', 1, null, [{ op: 'style', key: 'tautGuard', n: 1 }], { cost: 0 }, 'box'),
  card('wind-reader', 'Wind Reader', 'STYLE', 'rare', 1, null, [{ op: 'style', key: 'windReader', n: 1 }], { cost: 0 }, 'eye'),
];

export const CARDS = [...SHARED_CARDS, ...TAVI_CARDS, ...NELL_CARDS];
export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

/** The rules a card plays by: its upgraded form merges `up` over the base. */
export function cardForm(inst) {
  const base = CARD_BY_ID[inst.id];
  if (!inst.up) return base;
  return { ...base, ...base.up, name: `${base.name}+`, up: undefined, upgraded: true, art: base.art };
}

export const DRAFT_POOL = CARDS.filter((c) => c.rarity !== 'starter');

/** What a flyer can be offered: the shared cards plus their own set. */
export function draftPoolFor(heroId) {
  return DRAFT_POOL.filter((c) => !c.hero || c.hero === heroId);
}
