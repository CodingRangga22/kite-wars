// NELL's own 20 cards (Silk Serpent kite): tangle and spin the rivals, coil up behind Guard, then CUT them all at once.
// Only NELL drafts these; the 60 shared cards are open to every flyer.

const card = (id, name, type, rarity, cost, gust, ops, up, motif, extra = {}) => ({ id, name, type, rarity, cost, gust, ops, up, art: { motif }, hero: 'nell', ...extra });

export const NELL_CARDS = [
  card('serpent-coil', 'Serpent Coil', 'SKILL', 'starter', 1, 'W', [{ op: 'guard', n: 5 }, { op: 'tension', n: 1 }], { ops: [{ op: 'guard', n: 8 }, { op: 'tension', n: 1 }] }, 'serpent'),
  card('silk-whip', 'Silk Whip', 'ATTACK', 'starter', 1, 'UP', [{ op: 'deal', n: 5 }, { op: 'apply', status: 'tangled', n: 1 }], { ops: [{ op: 'deal', n: 7 }, { op: 'apply', status: 'tangled', n: 1 }, { op: 'tension', n: 1 }] }, 'ribbon'),
  card('long-tail', 'Long Tail', 'ATTACK', 'common', 1, 'W', [{ op: 'deal', n: 6 }, { op: 'tension', n: 2 }], { ops: [{ op: 'deal', n: 9 }, { op: 'tension', n: 2 }] }, 'serpent'),
  card('silk-snare', 'Silk Snare', 'SKILL', 'common', 1, null, [{ op: 'apply', status: 'tangled', n: 2 }, { op: 'tension', n: 1 }], { ops: [{ op: 'apply', status: 'tangled', n: 3 }, { op: 'tension', n: 1 }] }, 'knot'),
  card('coil-up', 'Coil Up', 'SKILL', 'common', 1, 'UP', [{ op: 'guard', n: 4 }, { op: 'tension', n: 2 }], { ops: [{ op: 'guard', n: 7 }, { op: 'tension', n: 2 }] }, 'spool'),
  card('scale-shed', 'Scale Shed', 'SKILL', 'common', 0, null, [{ op: 'guardPerTension', per: 1 }], { ops: [{ op: 'guardPerTension', per: 2 }] }, 'shield'),
  card('fang-flick', 'Fang Flick', 'ATTACK', 'common', 1, 'E', [{ op: 'deal', n: 4 }, { op: 'apply', status: 'spin', n: 2 }], { ops: [{ op: 'deal', n: 6 }, { op: 'apply', status: 'spin', n: 3 }] }, 'spar'),
  card('river-wind', 'River Wind', 'ATTACK', 'common', 1, 'W', [{ op: 'dealAll', n: 4 }, { op: 'tension', n: 1 }], { ops: [{ op: 'dealAll', n: 6 }, { op: 'tension', n: 1 }] }, 'swirl'),
  card('patient-pull', 'Patient Pull', 'SKILL', 'common', 1, null, [{ op: 'tension', n: 3 }, { op: 'draw', n: 1 }], { ops: [{ op: 'tension', n: 3 }, { op: 'draw', n: 2 }] }, 'spool'),
  card('serpent-strike', 'Serpent Strike', 'CUT', 'uncommon', 2, 'W', [{ op: 'cut', base: 6, per: 3 }], { ops: [{ op: 'cut', base: 8, per: 4 }] }, 'serpent'),
  card('silk-cocoon', 'Silk Cocoon', 'SKILL', 'uncommon', 2, null, [{ op: 'guard', n: 12 }, { op: 'heal', n: 2 }], { ops: [{ op: 'guard', n: 16 }, { op: 'heal', n: 3 }] }, 'moon'),
  card('venom-spin', 'Venom Spin', 'ATTACK', 'uncommon', 1, 'UP', [{ op: 'apply', status: 'spin', n: 6 }], { ops: [{ op: 'apply', status: 'spin', n: 9 }] }, 'pinwheel'),
  card('tangle-web', 'Tangle Web', 'SKILL', 'uncommon', 1, 'W', [{ op: 'applyAll', status: 'tangled', n: 1 }, { op: 'applyAll', status: 'spin', n: 2 }], { ops: [{ op: 'applyAll', status: 'tangled', n: 2 }, { op: 'applyAll', status: 'spin', n: 3 }] }, 'knot'),
  card('tail-sweep', 'Tail Sweep', 'CUT', 'uncommon', 1, null, [{ op: 'cutAll', base: 2, per: 1 }], { ops: [{ op: 'cutAll', base: 4, per: 2 }] }, 'tails'),
  card('shed-skin', 'Shed Skin', 'CUT', 'uncommon', 0, null, [{ op: 'cutGuard', per: 3 }], { ops: [{ op: 'cutGuard', per: 4 }] }, 'serpent'),
  card('slow-squeeze', 'Slow Squeeze', 'ATTACK', 'uncommon', 2, null, [{ op: 'deal', n: 6 }, { op: 'dealPerTension', per: 2 }], { ops: [{ op: 'deal', n: 8 }, { op: 'dealPerTension', per: 3 }] }, 'knot'),
  card('endless-silk', 'Endless Silk', 'STYLE', 'rare', 1, null, [{ op: 'style', key: 'tautGuard', n: 1 }], { cost: 0 }, 'ribbon'),
  card('great-unwinding', 'Great Unwinding', 'CUT', 'rare', 2, null, [{ op: 'cutAll', base: 6, per: 3 }], { ops: [{ op: 'cutAll', base: 9, per: 4 }] }, 'serpent'),
  card('serpent-crown', 'Serpent Crown', 'STYLE', 'rare', 1, null, [{ op: 'self', status: 'lift', n: 1 }, { op: 'style', key: 'steady', n: 3 }], { ops: [{ op: 'self', status: 'lift', n: 2 }, { op: 'style', key: 'steady', n: 4 }] }, 'sun'),
  card('nine-coils', 'Nine Coils', 'ATTACK', 'rare', 2, 'W', [{ op: 'hits', n: 3, k: 4 }, { op: 'apply', status: 'tangled', n: 2 }], { ops: [{ op: 'hits', n: 4, k: 4 }, { op: 'apply', status: 'tangled', n: 2 }] }, 'tails'),
];
