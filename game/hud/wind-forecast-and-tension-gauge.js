// The WIND forecast (NOW · NEXT · THEN tiles) and the STRING TENSION gauge 0–10 with its SNAP zone and CUT readout.
import { ctx, INK, HEAVY, panel, text, rr } from '../render/canvas-kit.js';
import { icon } from '../art/icon-library.js';
import { WIND_COLOR, WIND_LABEL } from '../wind/wind-forecast-buffs-aligned-cards.js';
import { TENSION_MAX } from '../string/tension-cut-or-snap.js';

export function drawWindForecast(fight, x, y, w) {
  const labels = ['NOW', 'NEXT', 'THEN'];
  const tileW = (w - 16) / 3;
  for (let i = 0; i < 3; i++) {
    const wind = fight.wind[i];
    const tx = x + i * (tileW + 8);
    const big = i === 0;
    panel(tx, y, tileW, 74, { fill: big ? '#fff7d1' : '#f1f5ff', r: 10, lw: big ? 3.5 : 2, shadow: false, stroke: big ? WIND_COLOR[wind.dir] : INK });
    text(labels[i], tx + 8, y + 13, { size: 13, font: HEAVY, color: INK });
    icon(`wind${wind.dir}`, tx + 26, y + 46, 34, WIND_COLOR[wind.dir]);
    text(WIND_LABEL[wind.dir], tx + tileW - 6, y + 34, { size: 14, font: HEAVY, color: WIND_COLOR[wind.dir], align: 'right', maxW: tileW - 50 });
    for (let p = 0; p < 3; p++) {
      ctx.beginPath(); ctx.arc(tx + tileW - 40 + p * 13, y + 56, 5, 0, Math.PI * 2);
      ctx.fillStyle = p < wind.str ? WIND_COLOR[wind.dir] : '#d9dde8'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
    }
  }
}

export function drawTensionGauge(fight, x, y, w, cutPreview = null) {
  const t = fight.tension;
  text('STRING TENSION', x, y + 10, { size: 16, font: HEAVY, color: INK });
  text(`${t}/${TENSION_MAX}`, x + w, y + 10, { size: 26, font: HEAVY, color: t >= 8 ? '#e0003c' : INK, align: 'right' });
  const segW = (w - 40) / TENSION_MAX;
  for (let i = 0; i < TENSION_MAX; i++) {
    const sx = x + i * segW;
    rr(sx, y + 26, segW - 3, 24, 5);
    const hue = i < 5 ? '#2dc653' : i < 8 ? '#ffb703' : '#ff3b3b';
    ctx.fillStyle = i < t ? hue : '#e6e9f2'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
  // the snap zone past 10
  const zx = x + TENSION_MAX * segW + 2;
  rr(zx, y + 22, 36, 32, 6); ctx.fillStyle = '#1b1b3a'; ctx.fill();
  text('SNAP', zx + 18, y + 38, { size: 11, font: HEAVY, color: '#ff5c5c', align: 'center' });
  if (cutPreview) text(cutPreview, x, y + 66, { size: 15, color: '#b5179e', font: HEAVY, maxW: w });
}

export function drawWindAndTensionPanel(fight, x, y, w, h, cutPreview) {
  panel(x, y, w, h, { fill: '#ffffff', r: 14 });
  text('WIND FORECAST', x + 14, y + 18, { size: 17, font: HEAVY, color: INK });
  drawWindForecast(fight, x + 10, y + 34, w - 20);
  drawTensionGauge(fight, x + 14, y + 120, w - 28, cutPreview);
}
