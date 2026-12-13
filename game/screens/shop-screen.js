// The festival shop: 5 cards and 2 charms with price tags, a card-trim service, and your gold at a glance.
import { INK, HEAVY, panel, text, button, hot, hovering } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { CARD_BY_ID } from '../cards/100-cards-200-forms.js';
import { CHARM_BY_ID } from '../charms/30-charms-9-triggers.js';
import { TRIM_PRICE } from '../run/card-draft-with-synergy-hints.js';
import { drawCard } from '../art/card-face.js';
import { icon } from '../art/icon-library.js';
import { drawRoomFrame, finishRoomFrame } from './room-frame.js';

function priceTag(x, y, price, afford, sold) {
  panel(x, y, 96, 34, { fill: sold ? '#c9c9d6' : afford ? '#ffd23f' : '#ffb3b3', r: 10, lw: 2.5, shadow: false });
  icon('coin', x + 18, y + 17, 22);
  text(sold ? 'SOLD' : String(price), x + 58, y + 18, { size: 20, font: HEAVY, color: INK, align: 'center' });
}

export function renderShop(t) {
  const r = G.room;
  const run = G.run;
  drawRoomFrame(t, `FESTIVAL SHOP · ${run.gold} GOLD`, 'Buy cards and charms, or trim a weak card from your deck');
  r.cards.forEach((item, i) => {
    const x = 60 + i * 204;
    const y = 222;
    const form = CARD_BY_ID[item.id];
    const afford = run.gold >= item.price;
    const over = !item.sold && afford && hovering(x, y, 180, 252);
    drawCard(form, x, y - (over ? 10 : 0), 180, 252, { glow: over, dim: item.sold || !afford, key: i + 1 });
    priceTag(x + 42, y + 262, item.price, afford, item.sold);
    if (!item.sold && afford) hot(x, y, 180, 252, () => act.buyCard(i));
  });
  r.charms.forEach((item, i) => {
    const c = CHARM_BY_ID[item.id];
    const x = 60 + i * 420;
    const y = 560;
    const afford = run.gold >= item.price;
    panel(x, y, 396, 92, { fill: item.sold ? '#e6e6ee' : '#ffffff', r: 16 });
    icon('star', x + 44, y + 46, 54, c.color);
    text(c.name.toUpperCase(), x + 84, y + 30, { size: 22, font: HEAVY, color: INK, maxW: 200 });
    text(c.text, x + 84, y + 60, { size: 17, color: '#44446a', maxW: 190 });
    priceTag(x + 290, y + 29, item.price, afford, item.sold);
    if (!item.sold && afford) hot(x, y, 396, 92, () => act.buyCharm(i));
  });
  button(906, 560, 316, 60, `TRIM A CARD · ${TRIM_PRICE}`, () => act.shopTrim(), { fill: '#ff8fab', size: 21, disabled: r.trimUsed || run.gold < TRIM_PRICE });
  button(906, 666, 316, 72, 'LEAVE SHOP', () => act.leaveRoom(), { key: 'Enter', fill: '#38d26b', size: 24 });
  finishRoomFrame();
}

export function shopKeys(e) {
  const k = Number(e.key);
  if (k >= 1 && k <= 5) act.buyCard(k - 1);
  else if (e.key === 'Enter') act.leaveRoom();
}
