// The festival-grounds map: giant headline, 15 rooms × 3 lanes with coloured room icons, the walked path glowing,
// next rooms pulsing (keys 1–3), the Champion boss kite at the end of the road, and a legend of every room kind.
import { ctx, W, INK, HEAVY, panel, text, hot, keycap } from '../render/canvas-kit.js';
import { G } from '../core/game-state.js';
import { act } from '../core/act-dispatch.js';
import { ACTS, ROOM_KINDS, ROOMS_PER_ACT, ROOMS_A_RUN, reachableNext, roomNumber } from '../map/three-acts-15-rooms-each.js';
import { FOES } from '../foes/24-foes-6-elites-3-bosses.js';
import { drawFestivalSky } from '../art/festival-sky-scene.js';
import { drawRivalKite } from '../art/rival-kite-sprites.js';
import { drawRoomNode } from '../hud/road-ahead-panel.js';
import { drawTopBar } from '../hud/top-bar-and-rule-ribbon.js';
import { drawCountsStrip } from '../hud/counts-strip.js';

const COL_X = (c) => 78 + c * 72;
const LANE_Y = (l) => 300 + l * 112;

export function nodeXY(node) {
  if (node.kind === 'boss') return [1150, LANE_Y(1)];
  return [COL_X(node.col), LANE_Y(node.lane)];
}

export function renderMap(t) {
  const run = G.run;
  const map = run.maps[run.act - 1];
  drawFestivalSky(run.act, t, { horizon: 760, crowd: false });
  drawTopBar(run.hp, run.maxHp);

  const col = run.pos.col;
  const toBoss = ROOMS_PER_ACT - 1 - col;
  const roomNo = col < 0 ? roomNumber(run.act, 0) : roomNumber(run.act, col);
  text(`ACT ${run.act} · ROOM ${roomNo} OF ${ROOMS_A_RUN} · BOSS IN ${toBoss} ROOMS`, W / 2, 132, { size: 50, font: HEAVY, color: '#fff', align: 'center', stroke: INK, lw: 10, maxW: W - 60 });
  text(ACTS[run.act - 1].name.toUpperCase(), W / 2, 178, { size: 24, font: HEAVY, color: '#ffe94d', align: 'center', stroke: INK, lw: 6 });

  panel(30, 200, W - 60, 440, { fill: 'rgba(255,250,235,0.93)', r: 22, lw: 4 });
  // lane edges
  for (let c = 0; c < ROOMS_PER_ACT - 1; c++) {
    for (let lane = 0; lane < 3; lane++) {
      const node = map.nodes[c][lane];
      if (!node) continue;
      const [x1, y1] = nodeXY(node);
      const nexts = c + 1 === ROOMS_PER_ACT - 1 ? [map.nodes[c + 1][1]] : [-1, 0, 1].map((d) => map.nodes[c + 1][lane + d]).filter(Boolean);
      for (const n2 of nexts) {
        const [x2, y2] = nodeXY(n2);
        const walked = run.path.some((p) => p.act === run.act && p.col === c && p.lane === lane) && run.path.some((p) => p.act === run.act && p.col === n2.col && p.lane === n2.lane);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        if (walked) { ctx.lineWidth = 14; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
        else { ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(27,27,58,0.35)'; ctx.stroke(); ctx.setLineDash([]); }
      }
    }
  }
  // room numbers
  for (let c = 0; c < ROOMS_PER_ACT - 1; c++) text(String(roomNumber(run.act, c)), COL_X(c), 232, { size: 16, font: HEAVY, color: '#6c6c8a', align: 'center' });
  text(String(roomNumber(run.act, ROOMS_PER_ACT - 1)), 1150, 232, { size: 16, font: HEAVY, color: '#e0003c', align: 'center' });

  const next = reachableNext(map, run.pos);
  for (let c = 0; c < ROOMS_PER_ACT - 1; c++) {
    for (let lane = 0; lane < 3; lane++) {
      const node = map.nodes[c][lane];
      const [x, y] = nodeXY(node);
      const visited = run.path.some((p) => p.act === run.act && p.col === c && p.lane === lane);
      const open = next.includes(node);
      const pulse = open ? 1 + Math.sin(t * 5) * 0.08 : 1;
      drawRoomNode(node.kind, x, y, 25 * pulse, { dim: c <= col && !visited, ring: visited ? '#ffd23f' : open ? '#9ef01a' : null });
      if (open) {
        const k = next.indexOf(node) + 1;
        keycap(String(k), x - 15, y + 32, 15);
        hot(x - 30, y - 30, 60, 60, () => act.travel(node.col, node.lane));
      }
      if (c === col && lane === run.pos.lane) {
        ctx.beginPath(); ctx.moveTo(x, y - 34); ctx.lineTo(x + 14, y - 58); ctx.lineTo(x, y - 82); ctx.lineTo(x - 14, y - 58); ctx.closePath();
        ctx.fillStyle = run.hero.colors.kite; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
        text('YOU', x, y - 92, { size: 15, font: HEAVY, color: INK, align: 'center' });
      }
    }
  }
  // boss at the end of the road
  const boss = FOES.find((f) => f.tier === 'boss' && f.act === run.act);
  const bossNode = map.nodes[ROOMS_PER_ACT - 1][1];
  ctx.save(); // keep the Champion's tail, train and string inside the map panel
  ctx.beginPath(); ctx.rect(34, 204, W - 68, 432); ctx.clip();
  // coiled train and a slightly smaller head, so the whole Champion sits inside the frame
  drawRivalKite(boss, 1136, 380, 108, { t, tier: 'boss', coiled: true });
  ctx.restore();
  panel(1060, 498, 180, 52, { fill: '#e0003c', r: 12, lw: 3 });
  text('CHAMPION', 1150, 512, { size: 14, font: HEAVY, color: '#ffe94d', align: 'center' });
  text(boss.name, 1150, 533, { size: 17, font: HEAVY, color: '#fff', align: 'center', maxW: 170 });
  if (next.includes(bossNode)) {
    keycap('1', 1135, 560, 15);
    hot(1070, 320, 160, 230, () => act.travel(bossNode.col, bossNode.lane));
  }

  // legend
  const kinds = Object.keys(ROOM_KINDS);
  panel(30, 656, W - 60, 92, { fill: '#ffffff', r: 16, lw: 3 });
  text('LEGEND', 54, 702, { size: 18, font: HEAVY, color: INK });
  kinds.forEach((k, i) => {
    const x = 166 + i * 136;
    drawRoomNode(k, x, 702, 20);
    text(ROOM_KINDS[k].label, x + 27, 702, { size: 16, font: HEAVY, color: INK, maxW: 82 });
  });
  drawCountsStrip();
}

export function mapKeys(e) {
  const run = G.run;
  const next = reachableNext(run.maps[run.act - 1], run.pos);
  const k = Number(e.key);
  if (k >= 1 && k <= next.length) act.travel(next[k - 1].col, next[k - 1].lane);
}
