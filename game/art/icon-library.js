// Vector icons drawn in code (no image files): intents, statuses, map rooms, pickups and wind arrows.
import { ctx, INK } from '../render/canvas-kit.js';

function outline(lw = 2.5) {
  ctx.lineWidth = lw;
  ctx.strokeStyle = INK;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

const ICONS = {
  sword(s, c) {
    ctx.beginPath();
    ctx.moveTo(-0.45 * s, 0.45 * s); ctx.lineTo(0.3 * s, -0.3 * s); ctx.lineTo(0.45 * s, -0.45 * s); ctx.lineTo(0.35 * s, -0.2 * s); ctx.lineTo(-0.35 * s, 0.5 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#e9ecef'; ctx.fill(); outline();
    ctx.beginPath(); ctx.moveTo(-0.38 * s, 0.12 * s); ctx.lineTo(-0.12 * s, 0.38 * s); ctx.lineWidth = s * 0.14; ctx.strokeStyle = INK; ctx.stroke();
  },
  shield(s, c) {
    ctx.beginPath();
    ctx.moveTo(0, -0.48 * s); ctx.quadraticCurveTo(0.3 * s, -0.36 * s, 0.42 * s, -0.36 * s); ctx.quadraticCurveTo(0.42 * s, 0.25 * s, 0, 0.5 * s);
    ctx.quadraticCurveTo(-0.42 * s, 0.25 * s, -0.42 * s, -0.36 * s); ctx.quadraticCurveTo(-0.3 * s, -0.36 * s, 0, -0.48 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#48cae4'; ctx.fill(); outline();
  },
  heart(s, c) {
    ctx.beginPath();
    ctx.moveTo(0, 0.42 * s);
    ctx.bezierCurveTo(-0.6 * s, 0, -0.45 * s, -0.5 * s, 0, -0.2 * s);
    ctx.bezierCurveTo(0.45 * s, -0.5 * s, 0.6 * s, 0, 0, 0.42 * s);
    ctx.fillStyle = c ?? '#ff3355'; ctx.fill(); outline();
  },
  coin(s, c) {
    ctx.beginPath(); ctx.arc(0, 0, 0.42 * s, 0, Math.PI * 2); ctx.fillStyle = c ?? '#ffd23f'; ctx.fill(); outline();
    ctx.beginPath(); ctx.arc(0, 0, 0.24 * s, 0, Math.PI * 2); ctx.lineWidth = 2; ctx.strokeStyle = '#c98a00'; ctx.stroke();
  },
  bolt(s, c) {
    ctx.beginPath();
    ctx.moveTo(0.1 * s, -0.5 * s); ctx.lineTo(-0.3 * s, 0.08 * s); ctx.lineTo(-0.02 * s, 0.08 * s); ctx.lineTo(-0.12 * s, 0.5 * s); ctx.lineTo(0.32 * s, -0.1 * s); ctx.lineTo(0.04 * s, -0.1 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#ffe94d'; ctx.fill(); outline();
  },
  deck(s, c) {
    for (let i = 2; i >= 0; i--) {
      ctx.beginPath(); ctx.rect(-0.3 * s + i * 0.07 * s, -0.42 * s - i * 0.05 * s, 0.6 * s, 0.84 * s);
      ctx.fillStyle = i === 0 ? (c ?? '#fff3c4') : '#ffe08a'; ctx.fill(); outline(2);
    }
  },
  discard(s, c) {
    ctx.save(); ctx.rotate(-0.25);
    ctx.beginPath(); ctx.rect(-0.28 * s, -0.4 * s, 0.56 * s, 0.8 * s); ctx.fillStyle = c ?? '#d0d6ff'; ctx.fill(); outline(2);
    ctx.restore();
    ctx.save(); ctx.rotate(0.2);
    ctx.beginPath(); ctx.rect(-0.28 * s, -0.4 * s, 0.56 * s, 0.8 * s); ctx.fillStyle = '#eef0ff'; ctx.fill(); outline(2);
    ctx.restore();
  },
  spin(s, c) {
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 4; a += 0.2) {
      const r = (a / (Math.PI * 4)) * 0.45 * s;
      const x = Math.cos(a) * r; const y = Math.sin(a) * r;
      a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.lineWidth = s * 0.12; ctx.strokeStyle = c ?? '#0096c7'; ctx.lineCap = 'round'; ctx.stroke();
  },
  lift(s, c) {
    ctx.beginPath(); ctx.moveTo(0, -0.45 * s); ctx.lineTo(0.42 * s, 0.1 * s); ctx.lineTo(0.15 * s, 0.1 * s); ctx.lineTo(0.15 * s, 0.45 * s); ctx.lineTo(-0.15 * s, 0.45 * s); ctx.lineTo(-0.15 * s, 0.1 * s); ctx.lineTo(-0.42 * s, 0.1 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#ff8c00'; ctx.fill(); outline();
  },
  frayed(s, c) {
    ctx.beginPath(); ctx.moveTo(-0.45 * s, -0.1 * s); ctx.lineTo(-0.1 * s, -0.25 * s); ctx.lineTo(0.05 * s, 0.05 * s); ctx.lineTo(0.45 * s, -0.12 * s);
    ctx.moveTo(-0.45 * s, 0.25 * s); ctx.lineTo(-0.05 * s, 0.12 * s); ctx.lineTo(0.1 * s, 0.38 * s); ctx.lineTo(0.45 * s, 0.2 * s);
    ctx.lineWidth = s * 0.14; ctx.strokeStyle = c ?? '#e5383b'; ctx.lineCap = 'round'; ctx.stroke();
  },
  tangled(s, c) {
    ctx.beginPath(); ctx.ellipse(-0.12 * s, 0, 0.28 * s, 0.18 * s, 0.6, 0, Math.PI * 2); ctx.ellipse(0.12 * s, 0, 0.28 * s, 0.18 * s, -0.6, 0, Math.PI * 2);
    ctx.lineWidth = s * 0.11; ctx.strokeStyle = c ?? '#7b2cbf'; ctx.stroke();
  },
  tug(s, c) {
    ctx.beginPath(); ctx.moveTo(-0.45 * s, 0.3 * s); ctx.bezierCurveTo(-0.1 * s, -0.4 * s, 0.1 * s, 0.4 * s, 0.45 * s, -0.3 * s);
    ctx.lineWidth = s * 0.14; ctx.strokeStyle = c ?? '#ff006e'; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.45 * s, -0.3 * s); ctx.lineTo(0.18 * s, -0.32 * s); ctx.moveTo(0.45 * s, -0.3 * s); ctx.lineTo(0.38 * s, -0.04 * s); ctx.stroke();
  },
  heal(s, c) {
    ctx.beginPath(); ctx.rect(-0.12 * s, -0.42 * s, 0.24 * s, 0.84 * s); ctx.rect(-0.42 * s, -0.12 * s, 0.84 * s, 0.24 * s);
    ctx.fillStyle = c ?? '#2dc653'; ctx.fill(); outline(2);
  },
  star(s, c) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.2 * s : 0.48 * s; const a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fillStyle = c ?? '#ffd23f'; ctx.fill(); outline();
  },
  fight(s, c) {
    ctx.save(); ICONS.sword(s * 0.95, c ?? '#ffffff'); ctx.scale(-1, 1); ICONS.sword(s * 0.95, c ?? '#ffffff'); ctx.restore();
  },
  elite(s, c) {
    ctx.beginPath(); ctx.moveTo(-0.42 * s, -0.45 * s); ctx.lineTo(-0.2 * s, -0.12 * s); ctx.lineTo(0.2 * s, -0.12 * s); ctx.lineTo(0.42 * s, -0.45 * s); ctx.lineTo(0.38 * s, 0.1 * s);
    ctx.quadraticCurveTo(0.3 * s, 0.48 * s, 0, 0.48 * s); ctx.quadraticCurveTo(-0.3 * s, 0.48 * s, -0.38 * s, 0.1 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#ffffff'; ctx.fill(); outline();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-0.14 * s, 0.1 * s, 0.07 * s, 0, 7); ctx.arc(0.14 * s, 0.1 * s, 0.07 * s, 0, 7); ctx.fill();
  },
  event(s, c) {
    ctx.font = `900 ${s * 0.95}px "Arial Black", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeText('?', 0, s * 0.04); ctx.fillStyle = c ?? '#ffffff'; ctx.fillText('?', 0, s * 0.04);
  },
  shop(s, c) {
    ctx.beginPath(); ctx.moveTo(-0.3 * s, -0.2 * s); ctx.lineTo(0.3 * s, -0.2 * s); ctx.quadraticCurveTo(0.5 * s, 0.45 * s, 0, 0.45 * s); ctx.quadraticCurveTo(-0.5 * s, 0.45 * s, -0.3 * s, -0.2 * s);
    ctx.fillStyle = c ?? '#ffffff'; ctx.fill(); outline();
    ctx.beginPath(); ctx.moveTo(-0.15 * s, -0.2 * s); ctx.lineTo(-0.22 * s, -0.45 * s); ctx.lineTo(0.22 * s, -0.45 * s); ctx.lineTo(0.15 * s, -0.2 * s); ctx.fill(); outline();
    ctx.font = `900 ${s * 0.4}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK; ctx.fillText('$', 0, 0.15 * s);
  },
  rest(s, c) {
    ctx.beginPath(); ctx.moveTo(-0.45 * s, -0.05 * s); ctx.lineTo(0.45 * s, -0.05 * s); ctx.lineTo(0.35 * s, 0.42 * s); ctx.lineTo(-0.35 * s, 0.42 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#ffffff'; ctx.fill(); outline();
    ctx.beginPath(); ctx.arc(0, -0.05 * s, 0.32 * s, Math.PI, 0); ctx.lineWidth = s * 0.08; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.38 * s, 0.17 * s); ctx.lineTo(0.38 * s, 0.17 * s); ctx.lineWidth = 2; ctx.stroke();
  },
  forge(s, c) {
    ctx.save(); ctx.rotate(0.7);
    ctx.beginPath(); ctx.rect(-0.06 * s, -0.48 * s, 0.12 * s, 0.9 * s); ctx.fillStyle = c ?? '#ffffff'; ctx.fill(); outline(2);
    ctx.beginPath(); ctx.ellipse(0, -0.36 * s, 0.03 * s, 0.07 * s, 0, 0, 7); ctx.fillStyle = INK; ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-0.3 * s, -0.3 * s); ctx.bezierCurveTo(-0.5 * s, 0.2 * s, 0.4 * s, 0, 0.1 * s, 0.45 * s); ctx.lineWidth = s * 0.07; ctx.strokeStyle = INK; ctx.stroke();
  },
  treasure(s, c) {
    ctx.beginPath(); ctx.rect(-0.4 * s, -0.1 * s, 0.8 * s, 0.55 * s); ctx.fillStyle = c ?? '#ffffff'; ctx.fill(); outline();
    ctx.beginPath(); ctx.rect(-0.45 * s, -0.3 * s, 0.9 * s, 0.22 * s); ctx.fill(); outline();
    ctx.beginPath(); ctx.rect(-0.08 * s, -0.3 * s, 0.16 * s, 0.75 * s); ctx.fillStyle = '#e63946'; ctx.fill(); outline(2);
  },
  boss(s, c) {
    ctx.beginPath(); ctx.moveTo(-0.45 * s, 0.35 * s); ctx.lineTo(-0.45 * s, -0.3 * s); ctx.lineTo(-0.22 * s, 0); ctx.lineTo(0, -0.42 * s); ctx.lineTo(0.22 * s, 0); ctx.lineTo(0.45 * s, -0.3 * s); ctx.lineTo(0.45 * s, 0.35 * s); ctx.closePath();
    ctx.fillStyle = c ?? '#ffd23f'; ctx.fill(); outline();
  },
  windE(s, c) { windArrow(s, c ?? '#ff7a1a', 0); },
  windW(s, c) { windArrow(s, c ?? '#1f8fff', Math.PI); },
  windUP(s, c) { windArrow(s, c ?? '#22b35e', -Math.PI / 2); },
};

function windArrow(s, c, rot) {
  ctx.save(); ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(-0.45 * s, -0.14 * s); ctx.lineTo(0.08 * s, -0.14 * s); ctx.lineTo(0.08 * s, -0.36 * s); ctx.lineTo(0.48 * s, 0); ctx.lineTo(0.08 * s, 0.36 * s); ctx.lineTo(0.08 * s, 0.14 * s); ctx.lineTo(-0.45 * s, 0.14 * s); ctx.closePath();
  ctx.fillStyle = c; ctx.fill(); outline();
  ctx.restore();
}

export function icon(name, x, y, size, color) {
  const fn = ICONS[name];
  if (!fn) return;
  ctx.save();
  ctx.translate(x, y);
  fn(size, color);
  ctx.restore();
}

export const ICON_NAMES = Object.keys(ICONS);
