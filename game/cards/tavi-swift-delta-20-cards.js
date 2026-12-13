// TAVI's own 20 cards (Swift Delta kite): cheap multi-hits, card draw and turning the wind your way.
// Only TAVI drafts these; the 60 shared cards are open to every flyer.

const card = (id, name, type, rarity, cost, gust, ops, up, motif, extra = {}) => ({ id, name, type, rarity, cost, gust, ops, up, art: { motif }, hero: 'tavi', ...extra });

export const TAVI_CARDS = [
  card('delta-jab', 'Delta Jab', 'ATTACK', 'starter', 1, 'E', [{ op: 'hits', n: 3, k: 2 }, { op: 'tension', n: 1 }], { ops: [{ op: 'hits', n: 4, k: 2 }, { op: 'tension', n: 1 }] }, 'delta'),
  card('tailwind-step', 'Tailwind Step', 'SKILL', 'starter', 1, 'W', [{ op: 'guard', n: 4 }, { op: 'draw', n: 1 }], { ops: [{ op: 'guard', n: 6 }, { op: 'draw', n: 1 }] }, 'gust'),
  card('quick-loop', 'Quick Loop', 'ATTACK', 'common', 0, 'UP', [{ op: 'deal', n: 4 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 6 }, { op: 'tension', n: 1 }] }, 'swirl'),
  card('zigzag', 'Zigzag', 'ATTACK', 'common', 1, 'W', [{ op: 'hits', n: 2, k: 3 }, { op: 'tension', n: 1 }], { ops: [{ op: 'hits', n: 3, k: 3 }, { op: 'tension', n: 1 }] }, 'delta'),
  card('slipstream', 'Slipstream', 'SKILL', 'common', 1, 'E', [{ op: 'draw', n: 2 }, { op: 'tension', n: 1 }], { ops: [{ op: 'draw', n: 3 }, { op: 'tension', n: 1 }] }, 'gust'),
  card('feather-guard', 'Feather Guard', 'SKILL', 'common', 1, 'UP', [{ op: 'guard', n: 6 }], { ops: [{ op: 'guard', n: 9 }] }, 'bird'),
  card('gale-kick', 'Gale Kick', 'ATTACK', 'common', 1, 'E', [{ op: 'deal', n: 7 }, { op: 'tension', n: 1 }], { ops: [{ op: 'deal', n: 10 }, { op: 'tension', n: 1 }] }, 'fist'),
  card('swallow-dart', 'Swallow Dart', 'ATTACK', 'common', 1, 'UP', [{ op: 'deal', n: 5 }, { op: 'draw', n: 1 }], { ops: [{ op: 'deal', n: 7 }, { op: 'draw', n: 1 }] }, 'bird'),
  card('spin-out', 'Spin Out', 'ATTACK', 'common', 1, 'W', [{ op: 'deal', n: 4 }, { op: 'apply', status: 'spin', n: 3 }], { ops: [{ op: 'deal', n: 6 }, { op: 'apply', status: 'spin', n: 4 }] }, 'pinwheel'),
  card('wind-chaser', 'Wind Chaser', 'SKILL', 'uncommon', 0, null, [{ op: 'setWind', dir: 'E' }, { op: 'draw', n: 1 }], { ops: [{ op: 'setWind', dir: 'E' }, { op: 'draw', n: 2 }] }, 'gust'),
  card('tail-flurry', 'Tail Flurry', 'ATTACK', 'uncommon', 2, 'E', [{ op: 'hits', n: 2, k: 6 }, { op: 'tension', n: 2 }], { ops: [{ op: 'hits', n: 3, k: 6 }, { op: 'tension', n: 2 }] }, 'tails'),
  card('sky-sprint', 'Sky Sprint', 'SKILL', 'uncommon', 1, 'UP', [{ op: 'energy', n: 2 }, { op: 'tension', n: 2 }, { op: 'spent' }], { cost: 0 }, 'sun'),
  card('delta-cut', 'Delta Cut', 'CUT', 'uncommon', 1, 'E', [{ op: 'cut', base: 3, per: 2 }, { op: 'draw', n: 1 }], { ops: [{ op: 'cut', base: 5, per: 3 }, { op: 'draw', n: 1 }] }, 'scissors'),
  card('weather-eye', 'Weather Eye', 'SKILL', 'uncommon', 1, null, [{ op: 'draw', n: 2 }, { op: 'self', status: 'lift', n: 1 }], { ops: [{ op: 'draw', n: 3 }, { op: 'self', status: 'lift', n: 1 }] }, 'eye'),
  card('whirl-dash', 'Whirl Dash', 'ATTACK', 'uncommon', 1, 'W', [{ op: 'dealAll', n: 3 }, { op: 'applyAll', status: 'tangled', n: 1 }], { ops: [{ op: 'dealAll', n: 5 }, { op: 'applyAll', status: 'tangled', n: 1 }] }, 'swirl'),
  card('turnabout', 'Turnabout', 'SKILL', 'uncommon', 1, null, [{ op: 'setWind', dir: 'W' }, { op: 'guard', n: 5 }], { ops: [{ op: 'setWind', dir: 'W' }, { op: 'guard', n: 8 }] }, 'pinwheel'),
  card('storm-chaser', 'Storm Chaser', 'STYLE', 'rare', 1, null, [{ op: 'style', key: 'tailwind', n: 3 }], { cost: 0 }, 'delta'),
  card('hundred-flicks', 'Hundred Flicks', 'ATTACK', 'rare', 2, null, [{ op: 'hits', n: 2, k: 8 }, { op: 'tension', n: 3 }], { ops: [{ op: 'hits', n: 3, k: 8 }, { op: 'tension', n: 3 }] }, 'tails'),
  card('delta-dive', 'Delta Dive', 'ATTACK', 'rare', 2, 'UP', [{ op: 'deal', n: 16 }, { op: 'tension', n: 2 }], { ops: [{ op: 'deal', n: 20 }, { op: 'tension', n: 2 }] }, 'dive', { bonus: { tension: 6, ops: [{ op: 'deal', n: 8 }] } }),
  card('fair-winds', 'Fair Winds', 'SKILL', 'rare', 1, null, [{ op: 'self', status: 'lift', n: 2 }, { op: 'draw', n: 1 }], { ops: [{ op: 'self', status: 'lift', n: 3 }, { op: 'draw', n: 1 }] }, 'sun'),
];
