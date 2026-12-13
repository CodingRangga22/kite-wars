// 30 festival charms (relics), each fired by one of 9 triggers through a small API the fight or run hands in.
// Triggers: fightStart · turnStart · aligned (a wind card played) · cut · snap · kill · fightWon · rest · pickup.

const charm = (id, name, on, text, run, color, icon) => ({ id, name, on, text, run, color, icon });

export const CHARMS = [
  charm('oak-spool', 'Oak Spool', 'fightStart', 'Start each fight with 6 Guard', (a) => a.guard(6), '#a0522d', 'spool'),
  charm('lucky-tassel', 'Lucky Tassel', 'fightStart', 'Draw 2 extra cards on turn 1', (a) => a.draw(2), '#ff006e', 'tassel'),
  charm('sun-hat', 'Sun Hat', 'pickup', '+8 Max HP', (a) => a.maxHp(8), '#ffbe0b', 'sun'),
  charm('paper-fan', 'Paper Fan', 'aligned', 'Wind cards also give 2 Guard', (a) => a.guard(2), '#3a86ff', 'fan'),
  charm('glass-shard-pouch', 'Glass Shard Pouch', 'cut', 'Each CUT also deals 4 to ALL', (a) => a.dealAll(4), '#4cc9f0', 'glass'),
  charm('spare-line', 'Spare Line', 'snap', 'When your string snaps, heal 6', (a) => a.heal(6), '#8ac926', 'spool'),
  charm('cheer-whistle', 'Cheer Whistle', 'kill', 'When a foe falls, draw 1', (a) => a.draw(1), '#ff595e', 'whistle'),
  charm('picnic-basket', 'Picnic Basket', 'rest', 'Picnics heal 12 more', (a) => a.heal(12), '#e76f51', 'basket'),
  charm('golden-tail', 'Golden Tail', 'fightWon', 'Win a fight: +10 gold', (a) => a.gold(10), '#ffd60a', 'tail'),
  charm('windsock-pin', 'Windsock Pin', 'turnStart', 'Strong wind (3): +1 Energy', (a) => { if (a.windStrength() === 3) a.energy(1); }, '#fb5607', 'windsock'),
  charm('taut-gloves', 'Taut Gloves', 'fightStart', 'Start each fight at 3 Tension', (a) => a.tension(3), '#6a4c93', 'glove'),
  charm('fray-hook', 'Fray Hook', 'fightStart', 'Start: 1 Frayed to ALL foes', (a) => a.frayAll(1), '#e5383b', 'hook'),
  charm('cotton-candy', 'Cotton Candy', 'fightWon', 'Win a fight: heal 5', (a) => a.heal(5), '#ff8fab', 'candy'),
  charm('tin-drum', 'Tin Drum', 'turnStart', 'Each turn: deal 2 to ALL', (a) => a.dealAll(2), '#adb5bd', 'drum'),
  charm('ribbon-medal', 'Ribbon Medal', 'fightStart', 'Start each fight with 1 Lift', (a) => a.lift(1), '#f15bb5', 'medal'),
  charm('repair-kit', 'Repair Kit', 'turnStart', 'Each turn: gain 2 Guard', (a) => a.guard(2), '#2a9d8f', 'kit'),
  charm('mango-juice', 'Mango Juice', 'pickup', 'Heal 20 now', (a) => a.heal(20), '#ff9f1c', 'cup'),
  charm('compass-rose', 'Compass Rose', 'cut', 'Each CUT also gives 5 Guard', (a) => a.guard(5), '#00b4d8', 'compass'),
  charm('paper-crane', 'Paper Crane', 'fightStart', 'Start: 3 Guard and draw 1', (a) => { a.guard(3); a.draw(1); }, '#ffffff', 'crane'),
  charm('festival-ticket', 'Festival Ticket', 'pickup', '+60 gold now', (a) => a.gold(60), '#ffd166', 'ticket'),
  charm('kite-glove', 'Kite Glove', 'fightStart', 'Start: 1 Lift and 3 Guard', (a) => { a.lift(1); a.guard(3); }, '#e76f51', 'glove'),
  charm('wind-chime', 'Wind Chime', 'aligned', 'Wind cards also deal 2 to ALL', (a) => a.dealAll(2), '#90e0ef', 'chime'),
  charm('bamboo-frame', 'Bamboo Frame', 'pickup', '+12 Max HP', (a) => a.maxHp(12), '#80b918', 'frame'),
  charm('lucky-coin', 'Lucky Coin', 'fightWon', 'Win a fight: +10 gold', (a) => a.gold(10), '#ffd60a', 'coin'),
  charm('warm-thermos', 'Warm Thermos', 'fightWon', 'Win a fight: heal 4', (a) => a.heal(4), '#ef476f', 'cup'),
  charm('glass-ring', 'Glass Ring', 'cut', 'Each CUT: +1 Energy', (a) => a.energy(1), '#caf0f8', 'ring'),
  charm('storm-cap', 'Storm Cap', 'turnStart', 'Each turn: +1 Tension', (a) => a.tension(1), '#5a189a', 'cap'),
  charm('burr-thorn', 'Burr Thorn', 'fightStart', 'Start: 1 Frayed on ALL foes', (a) => a.frayAll(1), '#6a994e', 'thorn'),
  charm('cheer-banner', 'Cheer Banner', 'kill', 'When a foe falls, gain 4 Guard', (a) => a.guard(4), '#ff006e', 'banner'),
  charm('cool-towel', 'Cool Towel', 'snap', 'When your string snaps, gain 8 Guard', (a) => a.guard(8), '#48cae4', 'towel'),
];

export const CHARM_BY_ID = Object.fromEntries(CHARMS.map((c) => [c.id, c]));
export const CHARM_TRIGGERS = [...new Set(CHARMS.map((c) => c.on))];

/** Fire every charm the run holds for one trigger. */
export function fireCharms(run, trigger, api) {
  for (const id of run.charms) {
    const c = CHARM_BY_ID[id];
    if (c && c.on === trigger) {
      c.run(api);
      api.flash?.(c);
    }
  }
}
