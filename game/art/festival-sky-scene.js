// The bright festival sky behind every screen: sun, drifting clouds, far kites, hills, striped tents, bunting and crowd.
import { ctx, W, H, INK } from '../render/canvas-kit.js';
import { ACTS } from '../map/three-acts-15-rooms-each.js';

const CLOUDS = [[120, 130, 1.1], [470, 80, 0.8], [760, 150, 1.25], [1050, 95, 0.9], [300, 230, 0.7], [960, 250, 0.75]];
const FAR_KITES = [[220, 70, '#ff006e'], [640, 60, '#3a86ff'], [880, 40, '#ffbe0b'], [1180, 210, '#8338ec'], [380, 180, '#fb5607']];
const TENT_COLORS = [['#ff4d6d', '#fff'], ['#3a86ff', '#fff'], ['#ffbe0b', '#fff'], ['#2ec4b6', '#fff'], ['#9d4edd', '#fff']];
const FLAGS = ['#ff006e', '#ffbe0b', '#3a86ff', '#38b000', '#fb5607', '#8338ec'];

export function drawCloud(x, y, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.ellipse(x, y, 60 * s, 26 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 38 * s, y + 6 * s, 36 * s, 20 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 40 * s, y + 4 * s, 40 * s, 22 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 6 * s, y - 18 * s, 34 * s, 26 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function farKite(x, y, c, t) {
  ctx.save();
  ctx.translate(x + Math.sin(t * 0.7 + x) * 6, y + Math.cos(t * 0.9 + y) * 4);
  ctx.rotate(Math.sin(t + x) * 0.12);
  ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(10, 0); ctx.lineTo(0, 18); ctx.lineTo(-10, 0); ctx.closePath();
  ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(27,27,58,0.6)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(8, 30, -2, 42); ctx.strokeStyle = 'rgba(27,27,58,0.5)'; ctx.stroke();
  ctx.restore();
}

function tent(x, y, w, h, [c1, c2]) {
  ctx.save();
  const stripes = 6;
  for (let i = 0; i < stripes; i++) {
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + (i / stripes) * w, y + h);
    ctx.lineTo(x + ((i + 1) / stripes) * w, y + h);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? c2 : c1;
    ctx.fill();
  }
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.closePath();
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y - 16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w / 2, y - 16); ctx.lineTo(x + w / 2 + 14, y - 11); ctx.lineTo(x + w / 2, y - 6); ctx.fillStyle = c1; ctx.fill();
  ctx.restore();
}

function bunting(x1, y1, x2, y2, sag, t) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  const n = 14;
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    const sway = Math.sin(t * 2 + i) * 2;
    ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y); ctx.lineTo(x + sway, y + 20); ctx.closePath();
    ctx.fillStyle = FLAGS[i % FLAGS.length]; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
  }
  ctx.restore();
}

/** Full background for an act. `horizon` is where the hills meet the field. */
export function drawFestivalSky(act = 1, t = 0, { horizon = 470, crowd = true } = {}) {
  const a = ACTS[act - 1] ?? ACTS[0];
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, a.sky[0]);
  sky.addColorStop(1, a.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, horizon + 10);

  // sun with soft rays
  ctx.save();
  ctx.translate(640, 70);
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 12; i++) {
    ctx.rotate(Math.PI / 6 + Math.sin(t * 0.2) * 0.002);
    ctx.fillStyle = '#fff7c2';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-30, 420); ctx.lineTo(30, 420); ctx.closePath(); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.fillStyle = act === 3 ? '#ffd166' : '#fff3a3'; ctx.fill();
  ctx.restore();

  for (const [x, y, s] of CLOUDS) drawCloud(((x + t * 8 * s) % (W + 200)) - 100, y, s);
  for (const [x, y, c] of FAR_KITES) farKite(x, y, c, t);

  // rolling hills
  ctx.fillStyle = act === 3 ? '#9ccf6a' : '#a7e08b';
  ctx.beginPath(); ctx.moveTo(0, horizon - 30);
  for (let x = 0; x <= W; x += 40) ctx.lineTo(x, horizon - 40 - Math.sin(x / 160) * 26 - Math.cos(x / 70) * 6);
  ctx.lineTo(W, horizon + 20); ctx.lineTo(0, horizon + 20); ctx.fill();

  [[60, 360], [250, 380], [1000, 372], [1150, 356]].forEach(([x, y], i) => tent(x, y + (horizon - 470), 110, 80, TENT_COLORS[i % TENT_COLORS.length]));

  // field
  const field = ctx.createLinearGradient(0, horizon, 0, H);
  field.addColorStop(0, a.grass);
  field.addColorStop(1, '#4fa34a');
  ctx.fillStyle = field;
  ctx.fillRect(0, horizon, W, H - horizon);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  for (let i = 0; i < 9; i++) ctx.fillRect(0, horizon + 22 + i * 38, W, 10);

  if (crowd) {
    for (let i = 0; i < 34; i++) {
      const x = 20 + i * 38 + ((i * 17) % 13);
      const y = horizon + 4 + ((i * 7) % 9);
      const bob = Math.sin(t * 3 + i) * 1.5;
      ctx.fillStyle = FLAGS[i % FLAGS.length];
      ctx.beginPath(); ctx.ellipse(x, y + 18 + bob, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = ['#f2b48a', '#c68642', '#8d5524', '#ffdbac'][i % 4];
      ctx.beginPath(); ctx.arc(x, y + bob, 9, 0, Math.PI * 2); ctx.fill();
    }
  }
  bunting(-10, 96, 420, 110, 40, t);
  bunting(860, 110, 1290, 96, 40, t);
}
