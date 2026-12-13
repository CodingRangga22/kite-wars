// The one shared game state: which screen is up, the run in progress, the fight in progress and UI hover state.

export const G = {
  screen: 'title',
  overlay: null,
  run: null,
  fight: null,
  room: null,
  ui: { mouse: { x: -1, y: -1 }, hoverCard: -1, hoverFoe: -1, lift: -1, forceLift: false, codexFilter: 'ALL', codexPage: 0, deckView: false },
  layout: { foes: new Map() },
  hot: [],
  picker: null,
  settings: { muted: false },
  clock: 0,
  frozen: false,
  log: [],
};

export function logLine(text) {
  G.log.push(text);
  if (G.log.length > 40) G.log.shift();
}
