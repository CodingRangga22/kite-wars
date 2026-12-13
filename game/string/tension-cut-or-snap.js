// STRING TENSION 0–10: cards pull it up, CUT cards spend it all for a burst, and past 10 the string SNAPS.

export const TENSION_MAX = 10;
export const SNAP_DAMAGE = 5;

/** Raise (or ease) tension. Returns true when the string snapped: tension resets, next turn has 1 less energy. */
export function pullTension(fight, amount) {
  fight.tension = Math.max(0, fight.tension + amount);
  if (fight.tension > TENSION_MAX) {
    fight.tension = 0;
    fight.snapPenalty = 1;
    fight.snaps += 1;
    return true;
  }
  return false;
}

/** A CUT spends all tension: damage = base + per × tension (+ sharp-cut style). Returns the burst size. */
export function cutBurst(fight, base, per) {
  const spent = fight.tension;
  const burst = base + (per + (fight.styles.sharpCut ?? 0)) * spent;
  fight.tension = 0;
  fight.cuts += 1;
  return { burst, spent };
}

/** What tension would be after a pull, without changing the fight: used by the PLAN line and End Turn preview. */
export function tensionAfter(current, amount) {
  const t = Math.max(0, current + amount);
  return t > TENSION_MAX ? { value: 0, snaps: true } : { value: t, snaps: false };
}
