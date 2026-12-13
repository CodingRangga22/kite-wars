// WIND: a forecast NOW · NEXT · THEN. Cards flown with the wind gain +2 per strength; foes riding it hit harder.

export const WIND_LABEL = { E: 'EAST', W: 'WEST', UP: 'UPDRAFT' };
export const WIND_ARROW = { E: '→', W: '←', UP: '↑' };
export const WIND_COLOR = { E: '#ff7a1a', W: '#1f8fff', UP: '#22b35e' };
const DIRS = ['E', 'W', 'UP'];

/** Next wind: never the same direction three turns running, strength 1–3. */
export function rollWind(rng, history) {
  const last = history[history.length - 1];
  const before = history[history.length - 2];
  let options = DIRS;
  if (last && before && last.dir === before.dir) options = DIRS.filter((d) => d !== last.dir);
  return { dir: rng.pick(options), str: rng.weighted([[1, 4], [2, 4], [3, 2]]) };
}

/** Keep at least four winds queued: [0] blows now, [1] next turn, [2] the turn after. */
export function fillWindForecast(fight) {
  while (fight.wind.length < 4) fight.wind.push(rollWind(fight.rng, fight.wind));
}

export function advanceWind(fight) {
  fight.wind.shift();
  fillWindForecast(fight);
}

export function windNow(fight) {
  return fight.wind[0];
}

export function isFlownWithWind(card, wind) {
  return !!card.gust && !!wind && card.gust === wind.dir;
}

/** Bonus a wind-aligned card adds to each damage or guard op (+1 per strength per hit for multi-hits). */
export function alignedBonus(card, wind, fight, perHit = false) {
  if (!isFlownWithWind(card, wind)) return 0;
  const tailwind = fight?.styles?.tailwind ?? 0;
  return perHit ? wind.str + tailwind : 2 * wind.str + tailwind;
}

/** Foes ride a wind too: when it blows their way their attacks gain +strength. */
export function foeWindBonus(foe, wind) {
  return wind && foe.def.rides === wind.dir ? wind.str : 0;
}
