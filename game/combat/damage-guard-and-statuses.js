// Damage math shared by real hits and every preview: LIFT adds, TANGLED attackers deal −25%, FRAYED targets take +50%.

export function newStatuses() {
  return { lift: 0, frayed: 0, tangled: 0, spin: 0 };
}

/** Damage of one hit before guard. */
export function hitDamage(base, attacker, defender) {
  let dmg = base + (attacker?.lift ?? 0);
  if ((attacker?.tangled ?? 0) > 0) dmg *= 0.75;
  if ((defender?.frayed ?? 0) > 0) dmg *= 1.5;
  return Math.max(0, Math.floor(dmg));
}

/** Guard soaks first. Returns { blocked, dealt }. `body` has hp and guard. */
export function takeHit(body, amount) {
  const blocked = Math.min(body.guard, amount);
  body.guard -= blocked;
  const dealt = amount - blocked;
  body.hp = Math.max(0, body.hp - dealt);
  return { blocked, dealt };
}

/** Frayed and tangled wear off by one at the end of each round; lift stays for the fight. */
export function wearOffStatuses(st) {
  if (st.frayed > 0) st.frayed -= 1;
  if (st.tangled > 0) st.tangled -= 1;
}

/** Spin: lose N HP, then N−1 (ignores guard). Returns the HP lost. */
export function spinTick(body) {
  const n = body.st.spin;
  if (n <= 0) return 0;
  body.hp = Math.max(0, body.hp - n);
  body.st.spin = n - 1;
  return n;
}

export const STATUS_INFO = {
  lift: { label: 'LIFT', color: '#ff8c00', tip: '+1 damage per stack' },
  frayed: { label: 'FRAYED', color: '#e5383b', tip: 'takes +50% damage' },
  tangled: { label: 'TANGLED', color: '#7b2cbf', tip: 'deals −25% damage' },
  spin: { label: 'SPIN', color: '#0096c7', tip: 'loses N HP each turn' },
};
