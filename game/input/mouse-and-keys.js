// Mouse and keyboard: canvas coordinates, click regions (topmost wins), global keys (C codex, D deck, N mute, Esc),
// then the current screen's own keys. Every action goes through `act`.
import { G } from '../core/game-state.js';
import { canvas, W, H } from '../render/canvas-kit.js';
import { act } from '../core/act-dispatch.js';
import { screenKeys } from '../screens/screen-table.js';
import { unlockAudio, applyMute } from '../audio/synth-bus.js';
import { sfx } from '../audio/sfx-voices.js';

function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
}

export function clickAt(x, y) {
  for (let i = G.hot.length - 1; i >= 0; i--) {
    const h = G.hot[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
      sfx('click');
      h.onClick();
      return true;
    }
  }
  return false;
}

export function installInput() {
  canvas.addEventListener('mousemove', (e) => { G.ui.mouse = toGame(e); G.ui.forceLift = false; });
  canvas.addEventListener('mouseleave', () => { G.ui.mouse = { x: -1, y: -1 }; });
  canvas.addEventListener('mousedown', (e) => {
    unlockAudio();
    const p = toGame(e);
    G.ui.mouse = p;
    clickAt(p.x, p.y);
  });
  window.addEventListener('keydown', (e) => {
    unlockAudio();
    if (e.key === 'Tab') e.preventDefault();
    if (e.key === 'n' || e.key === 'N') { act.toggleMute(); applyMute(); return; }
    if (e.key === 'Escape') { if (G.picker) act.closePicker(); else act.closeOverlay(); return; }
    if (G.overlay || G.picker) { screenKeys(e); return; }
    if (e.key === 'c' || e.key === 'C') { act.openCodex(); return; }
    if (e.key === 'd' || e.key === 'D') { act.openDeck(); return; }
    screenKeys(e);
  });
}
