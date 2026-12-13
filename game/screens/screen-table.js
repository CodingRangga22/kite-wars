// Which renderer and key handler belong to the current screen, plus the overlays (codex, deck, card picker).
import { G } from '../core/game-state.js';
import { renderCombat, combatKeys } from './combat-screen.js';
import { renderMap, mapKeys } from './map-screen.js';
import { renderTitle, titleKeys } from './title-screen.js';
import { renderReward, rewardKeys } from './reward-draft-screen.js';
import { renderShop, shopKeys } from './shop-screen.js';
import { renderRest, restKeys, renderForge, forgeKeys } from './picnic-and-patch-tent-screen.js';
import { renderEvent, eventKeys, renderTreasure, treasureKeys } from './event-and-prize-screen.js';
import { renderSummary, summaryKeys } from './run-summary-screen.js';
import { renderCodex, codexKeys } from './codex-screen.js';
import { renderDeckOverlay, renderPicker, overlayKeys } from './deck-and-card-picker.js';

const SCREENS = {
  title: [renderTitle, titleKeys],
  map: [renderMap, mapKeys],
  combat: [renderCombat, combatKeys],
  reward: [renderReward, rewardKeys],
  shop: [renderShop, shopKeys],
  rest: [renderRest, restKeys],
  forge: [renderForge, forgeKeys],
  event: [renderEvent, eventKeys],
  treasure: [renderTreasure, treasureKeys],
  summary: [renderSummary, summaryKeys],
};

const OVERLAYS = {
  codex: [renderCodex, codexKeys],
  deck: [renderDeckOverlay, overlayKeys],
  picker: [renderPicker, () => {}],
};

export function renderScreen(t) {
  SCREENS[G.screen]?.[0](t);
  if (G.overlay && OVERLAYS[G.overlay] && (G.overlay !== 'deck' || G.run)) OVERLAYS[G.overlay][0](t);
  if (G.picker) OVERLAYS.picker[0](t);
}

export function screenKeys(e) {
  if (G.picker) return OVERLAYS.picker[1](e);
  if (G.overlay && OVERLAYS[G.overlay]) return OVERLAYS[G.overlay][1](e);
  SCREENS[G.screen]?.[1](e);
}
