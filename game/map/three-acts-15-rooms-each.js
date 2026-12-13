// The festival grounds: 3 acts × 15 rooms (45 rooms a run) in 3 lanes; each step moves one lane at most; the 15th
// room of every act is its Champion boss. Rooms: fight, elite, event, shop, picnic (rest), patch tent (forge), prize, boss.
import { rngFor } from '../core/seeded-rng.js';

export const ACTS = [
  { n: 1, name: 'The Meadow Heats', sky: ['#5ec8ff', '#bdf0ff'], grass: '#7ed957' },
  { n: 2, name: 'The River-Bank Rounds', sky: ['#4fb3ff', '#ffe8a3'], grass: '#5cc46b' },
  { n: 3, name: 'The Hilltop Finals', sky: ['#ff9e6d', '#ffe0a8'], grass: '#8fcf4f' },
];
export const ROOMS_PER_ACT = 15;
export const ACT_COUNT = ACTS.length;
export const ROOMS_A_RUN = ROOMS_PER_ACT * ACT_COUNT;
export const LANES = 3;

export const ROOM_KINDS = {
  fight: { label: 'HEAT', color: '#ff4d4d', key: 'fight' },
  elite: { label: 'ELITE', color: '#9b30ff', key: 'elite' },
  event: { label: 'EVENT', color: '#1e90ff', key: 'event' },
  shop: { label: 'SHOP', color: '#ffb300', key: 'shop' },
  rest: { label: 'PICNIC', color: '#22b14c', key: 'rest' },
  forge: { label: 'PATCH TENT', color: '#00a6a6', key: 'forge' },
  treasure: { label: 'PRIZE', color: '#ff7f00', key: 'treasure' },
  boss: { label: 'CHAMPION', color: '#e0003c', key: 'boss' },
};

function kindFor(col, rng, prevKind) {
  if (col === 0) return 'fight';
  if (col === 13) return rng.pick(['rest', 'rest', 'forge']);
  if (col === 7) return rng.weighted([['treasure', 6], ['shop', 2], ['rest', 2]]);
  const weights = [['fight', 46], ['event', 22], ['shop', col >= 2 ? 9 : 0], ['rest', col >= 5 ? 8 : 0], ['forge', col >= 3 ? 7 : 0], ['elite', col >= 4 ? 12 : 0]];
  let kind = rng.weighted(weights.filter((w) => w[1] > 0));
  if (kind === prevKind && kind !== 'fight') kind = 'fight';
  return kind;
}

/** One act's map: nodes[col][lane]; column 14 holds the boss alone in the middle lane. */
export function generateActMap(seed, act) {
  const rng = rngFor(seed, `map ${act}`);
  const nodes = [];
  for (let col = 0; col < ROOMS_PER_ACT; col++) {
    const column = [];
    for (let lane = 0; lane < LANES; lane++) {
      if (col === ROOMS_PER_ACT - 1) column.push(lane === 1 ? { col, lane, kind: 'boss' } : null);
      else column.push({ col, lane, kind: kindFor(col, rng, nodes[col - 1]?.[lane]?.kind) });
    }
    nodes.push(column);
  }
  // every lane path gets at least one elite between rooms 5 and 12
  for (let lane = 0; lane < LANES; lane++) {
    let has = false;
    for (let col = 4; col < 13; col++) if (nodes[col][lane].kind === 'elite') has = true;
    if (!has) nodes[rng.int(5, 11)][lane].kind = 'elite';
  }
  return { act, nodes };
}

/** Rooms you may step into next from (col, lane): the next column, one lane over at most; the boss from anywhere. */
export function reachableNext(map, pos) {
  const col = pos.col + 1;
  if (col >= ROOMS_PER_ACT) return [];
  if (col === ROOMS_PER_ACT - 1) return [map.nodes[col][1]];
  return map.nodes[col].filter((node) => node && (pos.col < 0 || Math.abs(node.lane - pos.lane) <= 1));
}

/** "ROOM 18 OF 45" counting across acts. */
export function roomNumber(act, col) {
  return (act - 1) * ROOMS_PER_ACT + col + 1;
}
