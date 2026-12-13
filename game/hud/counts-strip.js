// The bottom strip: the game's real content counts, read from the data (never typed in by hand).
import { ctx, W, H, HEAVY, text } from '../render/canvas-kit.js';
import { CARDS } from '../cards/100-cards-200-forms.js';
import { CHARMS, CHARM_TRIGGERS } from '../charms/30-charms-9-triggers.js';
import { FOE_COUNT, ELITE_COUNT, BOSS_COUNT } from '../foes/24-foes-6-elites-3-bosses.js';
import { EVENTS } from '../events/18-festival-events.js';
import { ROOMS_A_RUN, ACT_COUNT } from '../map/three-acts-15-rooms-each.js';
import { HEROES } from '../heroes/festival-flyers.js';

export function contentCounts() {
  return {
    cards: CARDS.length, forms: CARDS.length * 2, charms: CHARMS.length, triggers: CHARM_TRIGGERS.length,
    foes: FOE_COUNT, elites: ELITE_COUNT, bosses: BOSS_COUNT, events: EVENTS.length, rooms: ROOMS_A_RUN, acts: ACT_COUNT, heroes: HEROES.length,
  };
}

export function countsLine() {
  const c = contentCounts();
  return `${c.heroes} HEROES · ${c.cards} CARDS · ${c.forms} FORMS · ${c.charms} CHARMS · ${c.foes} FOES · ${c.elites} ELITES · ${c.bosses} TWO-PHASE BOSSES · ${c.events} EVENTS · ${c.acts} ACTS · ${c.rooms} ROOMS A RUN`;
}

export function drawCountsStrip() {
  ctx.fillStyle = '#1b1b3a';
  ctx.fillRect(0, H - 24, W, 24);
  text(countsLine(), W / 2, H - 12, { size: 16, font: HEAVY, color: '#ffe94d', align: 'center', maxW: W - 20 });
}
