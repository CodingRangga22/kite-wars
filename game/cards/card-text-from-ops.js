// Card rules text and the big headline number, generated from a card's ops (with live wind/lift/tension numbers).

const STATUS_NAME = { frayed: 'Frayed', tangled: 'Tangled', spin: 'Spin', lift: 'Lift' };
const STYLE_TEXT = {
  tailwind: (n) => `Wind cards gain +${n} more`,
  sharpCut: (n) => `CUTs deal +${n} per Tension`,
  steady: (n) => `Each turn: gain ${n} Guard`,
  reel: (n) => `Each turn: draw ${n} more`,
  cheer: (n) => `Each CUT: gain ${n} Guard`,
  tautGuard: () => `Turn end: Guard = Tension`,
  windReader: () => `1st wind card a turn: draw 1`,
};

/** ctx: { bonus, perHit, lift, tension, sharpCut } — all optional; numbers shown are what the card will do now. */
export function cardLines(card, ctx = {}) {
  const bonus = ctx.bonus ?? 0;
  const perHit = ctx.perHit ?? 0;
  const lift = ctx.lift ?? 0;
  const lines = [];
  for (const o of card.ops) lines.push(opLine(o, { bonus, perHit, lift, ctx }));
  if (card.bonus) {
    const cond = card.bonus.tension ? `Tension ${card.bonus.tension}+` : 'Target Frayed';
    lines.push(`${cond}: ${card.bonus.ops.map((o) => opLine(o, { bonus: 0, perHit: 0, lift: 0, ctx }).replace(/^Deal/, 'deal').replace(/^Draw/, 'draw')).join(', ')} more`);
  }
  return lines.filter(Boolean);
}

function opLine(o, { bonus, perHit, lift, ctx }) {
  switch (o.op) {
    case 'deal': return `Deal ${o.n + bonus + lift}`;
    case 'hits': return `Deal ${o.n + perHit + lift} ×${o.k}`;
    case 'dealAll': return `Deal ${o.n + bonus + lift} to ALL`;
    case 'guard': return `Gain ${o.n + bonus} Guard`;
    case 'tension': return o.n >= 0 ? `+${o.n} Tension` : `${o.n} Tension`;
    // compact forms that fit one 18 px card line: "CUT 4×Tension", "CUT 2+3×Tension"
    case 'cut': return `CUT ${o.base ? `${o.base}+` : ''}${o.per + (ctx.sharpCut ?? 0)}×Tension`;
    case 'cutAll': return `CUT ALL ${o.base ? `${o.base}+` : ''}${o.per + (ctx.sharpCut ?? 0)}×Tension`;
    case 'cutGuard': return `CUT: Guard ${o.per}×Tension`;
    case 'draw': return `Draw ${o.n}`;
    case 'energy': return `+${o.n} Energy`;
    case 'apply': return `Apply ${o.n} ${STATUS_NAME[o.status]}`;
    case 'applyAll': return `${o.n} ${STATUS_NAME[o.status]} to ALL`;
    case 'self': return `Gain ${o.n} ${STATUS_NAME[o.status]}`;
    case 'heal': return `Heal ${o.n}`;
    case 'setWind': return `Wind turns ${o.dir === 'UP' ? 'UPDRAFT' : o.dir === 'E' ? 'EAST' : 'WEST'}`;
    case 'guardPerTension': return `+${o.per} Guard per Tension`;
    case 'dealPerTension': return `+${o.per} dmg per Tension`;
    case 'spent': return 'Spent after use';
    case 'style': return STYLE_TEXT[o.key](o.n);
    default: return '';
  }
}

/** The one big number a card face shows (damage, guard or CUT burst) and its kind, for the 40px headline. */
export function cardHeadline(card, ctx = {}) {
  const bonus = ctx.bonus ?? 0;
  const perHit = ctx.perHit ?? 0;
  const lift = ctx.lift ?? 0;
  const tension = ctx.tension ?? 0;
  const sharp = ctx.sharpCut ?? 0;
  for (const o of card.ops) {
    if (o.op === 'deal' || o.op === 'dealAll') return { value: o.n + bonus + lift, kind: 'dmg' };
    if (o.op === 'hits') return { value: `${o.n + perHit + lift}×${o.k}`, kind: 'dmg' };
    if (o.op === 'cut' || o.op === 'cutAll') return { value: o.base + (o.per + sharp) * tension + lift, kind: 'cut' };
    if (o.op === 'cutGuard') return { value: o.per * tension, kind: 'guard' };
    if (o.op === 'guard') return { value: o.n + bonus, kind: 'guard' };
  }
  const first = card.ops[0];
  if (first?.op === 'apply' || first?.op === 'applyAll') return { value: first.n, kind: first.status };
  if (first?.op === 'tension') return { value: `+${first.n}`, kind: 'tension' };
  if (first?.op === 'energy') return { value: `+${first.n}`, kind: 'energy' };
  if (first?.op === 'draw') return { value: `+${first.n}`, kind: 'draw' };
  if (first?.op === 'heal') return { value: first.n, kind: 'heal' };
  if (first?.op === 'self') return { value: `+${first.n}`, kind: 'lift' };
  return { value: '★', kind: 'style' };
}
