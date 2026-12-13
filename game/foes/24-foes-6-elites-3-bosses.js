// The rival kites: 24 foes (8 per act), 6 elites (2 per act) and 3 two-phase Champion bosses. Moves cycle, so intents forecast.
// A move: atk n (×hits) plus optional guard, lift (buff), fray / tangle (debuff you), tug (adds to YOUR tension), heal.
// rides: the wind a kite flies best in — when it blows that way its attacks gain +strength.

const foe = (id, name, act, hp, rides, moves, art, extra = {}) => ({ id, name, act, hp, rides, moves, art, tier: 'foe', ...extra });

export const FOES = [
  // ---- act 1: the meadow heats
  foe('rascal-diamond', 'Rascal Diamond', 1, [18, 22], 'E', [{ atk: 6 }, { guard: 5, atk: 3 }, { atk: 4, hits: 2 }], { shape: 'diamond', body: '#ff4d6d', trim: '#ffd23f' }),
  foe('gull-glider', 'Gull Glider', 1, [14, 17], 'UP', [{ atk: 5 }, { atk: 3, tangle: 1 }, { atk: 7 }], { shape: 'bird', body: '#f4f7ff', trim: '#3a86ff' }),
  foe('bee-bomber', 'Bee Bomber', 1, [12, 15], 'W', [{ atk: 3, hits: 3 }, { lift: 2 }, { atk: 4 }], { shape: 'bee', body: '#ffcc00', trim: '#2b2d42' }),
  foe('koi-windsock', 'Koi Windsock', 1, [22, 26], 'W', [{ guard: 6, atk: 5 }, { tug: 3, atk: 4 }], { shape: 'fish', body: '#ff7b00', trim: '#ffffff' }),
  foe('paper-frog', 'Paper Frog', 1, [16, 20], 'UP', [{ atk: 7 }, { fray: 2 }, { atk: 5 }], { shape: 'frog', body: '#38b000', trim: '#ccff33' }),
  foe('pinwheel-pip', 'Pinwheel Pip', 1, [15, 18], 'E', [{ atk: 4, hits: 2 }, { guard: 4, lift: 1 }, { atk: 6 }], { shape: 'wheel', body: '#3a86ff', trim: '#ffbe0b' }),
  foe('puddle-duck', 'Puddle Duck', 1, [17, 21], 'W', [{ atk: 5, guard: 3 }, { atk: 7 }, { tug: 2, atk: 3 }], { shape: 'bird', body: '#ffd166', trim: '#06d6a0' }),
  foe('clover-diamond', 'Clover Diamond', 1, [16, 20], 'UP', [{ atk: 6 }, { fray: 1, atk: 3 }, { guard: 6 }], { shape: 'diamond', body: '#2dc653', trim: '#ffffff' }),
  // ---- act 2: the river-bank rounds
  foe('velvet-moth', 'Velvet Moth', 2, [26, 30], 'W', [{ tangle: 1, atk: 4 }, { atk: 8 }, { atk: 4, hits: 2 }], { shape: 'moth', body: '#9d4edd', trim: '#ffd6ff' }),
  foe('pincer-crab', 'Pincer Crab', 2, [32, 36], 'E', [{ guard: 8, atk: 5 }, { atk: 10 }], { shape: 'crab', body: '#e63946', trim: '#ffb703' }),
  foe('hoot-owl', 'Hoot Owl', 2, [28, 32], 'UP', [{ lift: 2 }, { atk: 7, fray: 1 }, { atk: 8 }], { shape: 'owl', body: '#bc6c25', trim: '#fefae0' }),
  foe('ink-squid', 'Ink Squid', 2, [24, 28], 'W', [{ atk: 3, hits: 3 }, { tug: 3, tangle: 1 }], { shape: 'squid', body: '#4361ee', trim: '#f72585' }),
  foe('lucky-cat', 'Lucky Cat', 2, [30, 34], 'E', [{ atk: 9 }, { heal: 6, guard: 5 }, { atk: 6 }], { shape: 'cat', body: '#ffffff', trim: '#ff006e' }),
  foe('origami-crane', 'Origami Crane', 2, [26, 30], 'E', [{ atk: 5, hits: 2 }, { lift: 2 }, { atk: 9 }], { shape: 'bird', body: '#ff99c8', trim: '#1b1b3a' }),
  foe('river-carp', 'River Carp', 2, [30, 34], 'W', [{ guard: 8, atk: 4 }, { atk: 6, tug: 2 }, { atk: 10 }], { shape: 'fish', body: '#00b4d8', trim: '#ffd60a' }),
  foe('mossy-toad', 'Mossy Toad', 2, [28, 33], 'UP', [{ atk: 8 }, { fray: 2, guard: 4 }, { atk: 4, hits: 2 }], { shape: 'frog', body: '#606c38', trim: '#dda15e' }),
  // ---- act 3: the hilltop finals
  foe('thunder-box', 'Thunder Box', 3, [40, 46], 'UP', [{ atk: 10 }, { guard: 10 }, { atk: 5, hits: 2 }], { shape: 'box', body: '#ffbe0b', trim: '#3a0ca3' }),
  foe('shooting-star', 'Shooting Star', 3, [36, 40], 'E', [{ atk: 4, hits: 3 }, { lift: 1, guard: 5 }], { shape: 'star', body: '#ffd60a', trim: '#ff5400' }),
  foe('hexa-kite', 'Hexa Kite', 3, [38, 44], 'W', [{ fray: 2, tangle: 1 }, { atk: 10 }, { atk: 7 }], { shape: 'hex', body: '#06d6a0', trim: '#073b4c' }),
  foe('silk-viper', 'Silk Viper', 3, [38, 42], 'W', [{ atk: 7, tug: 3 }, { atk: 4, hits: 2 }], { shape: 'serpent', body: '#8ac926', trim: '#1982c4' }),
  foe('sun-wheel', 'Sun Wheel', 3, [42, 48], 'E', [{ atk: 11 }, { guard: 10, lift: 1 }, { atk: 6 }], { shape: 'wheel', body: '#fb5607', trim: '#ffbe0b' }),
  foe('comet-tail', 'Comet Tail', 3, [38, 42], 'UP', [{ atk: 5, hits: 3 }, { atk: 12 }, { guard: 8, lift: 1 }], { shape: 'star', body: '#4cc9f0', trim: '#f72585' }),
  foe('steel-moth', 'Steel Moth', 3, [40, 44], 'E', [{ tangle: 2, atk: 6 }, { atk: 11 }, { guard: 10 }], { shape: 'moth', body: '#8d99ae', trim: '#ef233c' }),
  foe('sky-kraken', 'Sky Kraken', 3, [42, 46], 'W', [{ atk: 4, hits: 3, tug: 2 }, { atk: 12 }, { heal: 8, guard: 6 }], { shape: 'squid', body: '#7b2cbf', trim: '#c77dff' }),

  // ---- elites: aura frame + ELITE nameplate (two per act; a room picks one)
  foe('golden-owl', 'Golden Owl', 1, [60, 66], 'W', [{ atk: 10 }, { fray: 2, guard: 8 }, { atk: 5, hits: 2 }], { shape: 'owl', body: '#ffbe0b', trim: '#9d0208' }, { tier: 'elite' }),
  foe('great-koi', 'Great Koi', 2, [68, 74], 'W', [{ atk: 8, hits: 2 }, { guard: 12, tug: 3 }, { atk: 16 }], { shape: 'fish', body: '#ff006e', trim: '#ffe94d' }, { tier: 'elite' }),
  foe('thunder-crab', 'Thunder Crab', 3, [92, 100], 'E', [{ atk: 18 }, { guard: 16, lift: 1 }, { atk: 5, hits: 4 }], { shape: 'crab', body: '#3a0ca3', trim: '#ffd60a' }, { tier: 'elite' }),
  foe('champions-hawk', "Champion's Hawk", 1, [62, 68], 'UP', [{ atk: 11 }, { atk: 4, hits: 3 }, { lift: 2, guard: 8 }], { shape: 'bird', body: '#d00000', trim: '#ffba08' }, { tier: 'elite' }),
  foe('razorline-twin', 'Razorline Twin', 2, [64, 70], 'E', [{ atk: 6, hits: 2, tug: 2 }, { guard: 10, fray: 2 }, { atk: 15 }], { shape: 'delta', body: '#3a0ca3', trim: '#4cc9f0' }, { tier: 'elite' }),
  foe('storm-drum', 'Storm Drum', 3, [90, 100], 'W', [{ atk: 16 }, { atk: 4, hits: 4 }, { lift: 2, tug: 3 }], { shape: 'drum', body: '#c1121f', trim: '#fdf0d5' }, { tier: 'elite' }),

  // ---- Champion bosses: 2 phases, the second at half HP
  foe('red-roc', 'THE RED ROC', 1, [120, 120], 'UP',
    [{ atk: 9 }, { atk: 4, hits: 2, fray: 1 }, { guard: 8, lift: 1 }],
    { shape: 'roc', body: '#ef233c', trim: '#ffd166' },
    { tier: 'boss', phase2: { title: 'THE ROC DIVES', moves: [{ atk: 4, hits: 3 }, { tug: 3, atk: 8 }, { atk: 13 }] } }),
  foe('twin-dragon-train', 'TWIN DRAGON TRAIN', 2, [170, 170], 'E',
    [{ atk: 7, hits: 2 }, { tangle: 1, guard: 12 }, { atk: 15 }],
    { shape: 'dragon', body: '#2ec4b6', trim: '#ff9f1c' },
    { tier: 'boss', phase2: { title: 'THE TRAIN UNCOILS', moves: [{ atk: 4, hits: 4 }, { tug: 3, atk: 10 }, { lift: 1, heal: 10 }] } }),
  foe('queen-of-gales', 'QUEEN OF GALES', 3, [220, 220], 'W',
    [{ atk: 11, fray: 1 }, { atk: 5, hits: 3 }, { guard: 15, lift: 1 }],
    { shape: 'queen', body: '#7209b7', trim: '#f7b801' },
    { tier: 'boss', phase2: { title: 'THE QUEEN CALLS THE GALE', moves: [{ atk: 7, hits: 3 }, { tug: 4, atk: 12 }, { atk: 21 }] } }),
];

export const FOE_BY_ID = Object.fromEntries(FOES.map((f) => [f.id, f]));
export const FOE_COUNT = FOES.filter((f) => f.tier === 'foe').length;
export const ELITE_COUNT = FOES.filter((f) => f.tier === 'elite').length;
export const BOSS_COUNT = FOES.filter((f) => f.tier === 'boss').length;

/** The foes a room puts in the sky: normal heats 2–3 foes, elites with an escort, the act boss alone. */
export function encounterFor(kind, act, col, rng) {
  const pool = FOES.filter((f) => f.tier === 'foe' && f.act === act);
  if (kind === 'boss') return [FOES.find((f) => f.tier === 'boss' && f.act === act)];
  if (kind === 'elite') {
    const elite = rng.pick(FOES.filter((f) => f.tier === 'elite' && f.act === act));
    return col >= 6 ? [rng.pick(pool), elite, rng.pick(pool)] : [elite, rng.pick(pool)];
  }
  const count = col < 2 ? 2 : rng.weighted([[2, 6], [3, 4]]);
  const out = [];
  for (let i = 0; i < count; i++) out.push(rng.pick(pool));
  return out;
}
