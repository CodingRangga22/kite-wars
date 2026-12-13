// Keeps intent badges, forecasts and nameplates inside a safe box and out of each other and of the HUD panels.

/** rects: [{x, y, w, h}] (mutated). bounds: {x, y, w, h}. blockers: fixed rects to avoid. */
export function solveLabels(rects, bounds, blockers = []) {
  for (let pass = 0; pass < 12; pass++) {
    let moved = false;
    for (const r of rects) {
      if (r.x < bounds.x) { r.x = bounds.x; moved = true; }
      if (r.y < bounds.y) { r.y = bounds.y; moved = true; }
      if (r.x + r.w > bounds.x + bounds.w) { r.x = bounds.x + bounds.w - r.w; moved = true; }
      if (r.y + r.h > bounds.y + bounds.h) { r.y = bounds.y + bounds.h - r.h; moved = true; }
      for (const b of blockers) {
        if (overlaps(r, b)) {
          const pushLeft = b.x - (r.x + r.w);
          const pushDown = b.y + b.h - r.y;
          if (Math.abs(pushLeft) < Math.abs(pushDown)) r.x += pushLeft - 4;
          else r.y += pushDown + 4;
          moved = true;
        }
      }
    }
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i];
        const b = rects[j];
        if (!overlaps(a, b)) continue;
        const dx = (a.x + a.w / 2 < b.x + b.w / 2 ? -1 : 1) * ((Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) / 2 + 3);
        a.x += dx;
        b.x -= dx;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return rects;
}

export function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
