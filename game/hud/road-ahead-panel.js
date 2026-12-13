// ROAD AHEAD: one row of the next rooms on a road from YOU to the Champion's crown, and how far the boss is.
import { ctx, INK, HEAVY, panel, text } from '../render/canvas-kit.js';
import { icon } from '../art/icon-library.js';
import { ROOM_KINDS, ROOMS_PER_ACT, reachableNext, roomNumber } from '../map/three-acts-15-rooms-each.js';
import { G } from '../core/game-state.js';

export function drawRoomNode(kind, x, y, r, { dim = false, ring = null } = {}) {
  const k = ROOM_KINDS[kind];
  ctx.save();
  if (dim) ctx.globalAlpha = 0.45;
  if (ring) {
    ctx.beginPath(); ctx.arc(x, y, r + 6, 0, Math.PI * 2); ctx.fillStyle = ring; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = k.color; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  icon(kind, x, y, r * 1.25, '#ffffff');
  ctx.restore();
}

export function drawRoadAhead(x, y, w, h, t = 0) {
  const run = G.run;
  if (!run) return;
  const map = run.maps[run.act - 1];
  const col = run.pos.col;
  const toBoss = ROOMS_PER_ACT - 1 - col;
  panel(x, y, w, h, { fill: '#ffffff', r: 14 });
  text('ROAD AHEAD', x + 14, y + 20, { size: 19, font: HEAVY, color: INK });
  panel(x + w - 150, y + 7, 140, 28, { fill: '#e0003c', r: 8, lw: 2, shadow: false });
  text(`BOSS IN ${toBoss}`, x + w - 80, y + 21, { size: 18, font: HEAVY, color: '#fff', align: 'center' });

  // one row: YOU, then the rooms along the likeliest lane, on a sand road that ends at the Champion's crown
  const road = roadAhead(map, run.pos, 5);
  const rowY = y + 82;
  const x0 = x + 34;
  const bx = x + w - 44;
  const step = (bx - x0) / 5;
  const xs = road.map((_, i) => x0 + i * step);
  const lastX = xs[xs.length - 1] ?? x0;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, rowY); ctx.lineTo(bx, rowY);
  ctx.lineWidth = 20; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = 14; ctx.strokeStyle = '#f6d98b'; ctx.stroke();
  ctx.setLineDash([7, 7]); ctx.lineWidth = 2.5; ctx.strokeStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(x0, rowY); ctx.lineTo(lastX, rowY); ctx.stroke();
  ctx.strokeStyle = '#e0003c';
  ctx.beginPath(); ctx.moveTo(lastX, rowY); ctx.lineTo(bx, rowY); ctx.stroke();
  ctx.restore();
  road.forEach((node, i) => {
    drawRoomNode(node.kind, xs[i], rowY, i === 0 ? 19 : 17, { ring: i === 0 ? '#ffd23f' : null });
    if (i === 0) {
      panel(xs[i] - 24, rowY + 28, 48, 22, { fill: '#ffd23f', r: 8, lw: 2, shadow: false });
      text('YOU', xs[i], rowY + 40, { size: 15, font: HEAVY, color: INK, align: 'center' });
    } else text(String(roomNumber(run.act, node.col)), xs[i], rowY + 38, { size: 15, font: HEAVY, color: '#6c6c8a', align: 'center' });
  });
  const pulse = 1 + Math.sin(t * 4) * 0.06;
  drawRoomNode('boss', bx, rowY, 23 * pulse, { ring: '#ffd23f' });
  text(`ROOM ${roomNumber(run.act, ROOMS_PER_ACT - 1)}`, bx, rowY + 44, { size: 14, font: HEAVY, color: '#e0003c', align: 'center' });
  text(`${ROOM_KINDS[road[1]?.kind ?? 'boss'].label} NEXT`, x + 14, y + h - 14, { size: 14, font: HEAVY, color: '#6c6c8a', maxW: w - 28 });
}

/** The current room and up to n−1 rooms after it, keeping to the same lane where the map allows (boss excluded). */
export function roadAhead(map, pos, n) {
  const road = [];
  let at = pos.col >= 0 ? map.nodes[pos.col][pos.lane] : null;
  if (at) road.push(at);
  let cur = { col: pos.col, lane: pos.lane };
  while (road.length < n) {
    const next = reachableNext(map, cur).filter((nd) => nd.col < ROOMS_PER_ACT - 1);
    if (next.length === 0) break;
    const pick = next.slice().sort((a, b) => Math.abs(a.lane - cur.lane) - Math.abs(b.lane - cur.lane))[0];
    road.push(pick);
    cur = { col: pick.col, lane: pick.lane };
  }
  return road;
}
