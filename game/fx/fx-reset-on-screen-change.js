// Clears every pop, banner and flash whenever the screen changes, so no combat FX ever sits on a summary or map.
import { onScreenChange } from '../core/screen-router.js';
import { resetFx } from './damage-pops-shake-banners.js';
import { resetPlanCache } from '../hud/plan-line.js';

export function installFxReset() {
  onScreenChange(() => {
    resetFx();
    resetPlanCache();
  });
}
