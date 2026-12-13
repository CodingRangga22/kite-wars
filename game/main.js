// Boot: size the canvas, wire input, FX and music, then run the frame loop; ?shot=… hands control to the shot director.
import { G } from './core/game-state.js';
import { fitCanvas, beginFrame } from './render/canvas-kit.js';
import { installInput } from './input/mouse-and-keys.js';
import { renderScreen } from './screens/screen-table.js';
import { stepFx, drawFx } from './fx/damage-pops-shake-banners.js';
import { installFxReset } from './fx/fx-reset-on-screen-change.js';
import { installCombatFx } from './screens/combat-screen.js';
import { tickMusic } from './audio/festival-music.js';

const params = new URLSearchParams(location.search);
fitCanvas();
window.addEventListener('resize', fitCanvas);
installFxReset();
installCombatFx();
installInput();

let last = performance.now();
export function drawFrame(dt) {
  if (!G.frozen) G.clock += dt;
  stepFx(dt);
  beginFrame();
  renderScreen(G.clock);
  drawFx();
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  drawFrame(dt);
  tickMusic();
  requestAnimationFrame(frame);
}

if (params.has('shot')) {
  import('./dev/shot-director.js').then((m) => m.runShot(params.get('shot'), Number(params.get('seed') ?? 1)));
} else if (params.has('steward')) {
  import('./dev/shot-director.js').then((m) => m.runBalance(Number(params.get('steward')) || 10));
}
requestAnimationFrame(frame);
window.__kite = G;
