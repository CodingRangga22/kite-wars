// Switches screens and tells listeners (FX reset, music mood) so nothing from one screen leaks onto the next.
import { G } from './game-state.js';

const listeners = [];
export function onScreenChange(fn) {
  listeners.push(fn);
}

export function setScreen(name) {
  const from = G.screen;
  G.screen = name;
  G.ui.hoverCard = -1;
  G.ui.lift = -1;
  for (const fn of listeners) fn(name, from);
}

const fightListeners = [];
export function onFightEvents(fn) {
  fightListeners.push(fn);
}

/** Hand a fight's new events to the FX layer (none when headless), then clear them. */
export function flushFightEvents(fight) {
  if (!fight || fight.events.length === 0) return;
  const events = fight.events;
  fight.events = [];
  for (const fn of fightListeners) fn(events, fight);
}
