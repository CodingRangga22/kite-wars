// Rival kites drawn as layered vector shapes: sticker halo, painted trim and surface patterns, stitched seams,
// shading, rim light and gloss, faces (owls their own), ribbon tails and strings; elites get a purple aura,
// Champion bosses a gold one and a chest medallion.
import { ctx, INK } from '../render/canvas-kit.js';

function poly(points) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

/** Body path for each shape at half-size s; returns where the tail hangs from. */
const SHAPES = {
  diamond(s) { poly([[0, -1.2 * s], [0.85 * s, -0.15 * s], [0, 1.2 * s], [-0.85 * s, -0.15 * s]]); return 1.2 * s; },
  delta(s) { poly([[0, -1.0 * s], [1.15 * s, 0.7 * s], [0, 0.42 * s], [-1.15 * s, 0.7 * s]]); return 0.5 * s; },
  box(s) { ctx.beginPath(); ctx.rect(-0.65 * s, -1.0 * s, 1.3 * s, 2.0 * s); return 1.0 * s; },
  bird(s) {
    ctx.beginPath(); ctx.moveTo(0, -0.35 * s);
    ctx.quadraticCurveTo(0.7 * s, -1.0 * s, 1.35 * s, -0.55 * s); ctx.quadraticCurveTo(0.8 * s, -0.2 * s, 0.3 * s, 0.25 * s);
    ctx.lineTo(0.18 * s, 0.9 * s); ctx.lineTo(-0.18 * s, 0.9 * s); ctx.lineTo(-0.3 * s, 0.25 * s);
    ctx.quadraticCurveTo(-0.8 * s, -0.2 * s, -1.35 * s, -0.55 * s); ctx.quadraticCurveTo(-0.7 * s, -1.0 * s, 0, -0.35 * s); ctx.closePath();
    return 0.9 * s;
  },
  roc(s) { return SHAPES.bird(s * 1.1); },
  bee(s) { ctx.beginPath(); ctx.ellipse(0, 0.1 * s, 0.62 * s, 0.85 * s, 0, 0, Math.PI * 2); return 0.95 * s; },
  fish(s) {
    ctx.beginPath(); ctx.ellipse(0.1 * s, 0, 1.0 * s, 0.55 * s, 0, 0, Math.PI * 2);
    ctx.moveTo(-0.8 * s, 0); ctx.lineTo(-1.45 * s, -0.55 * s); ctx.lineTo(-1.3 * s, 0); ctx.lineTo(-1.45 * s, 0.55 * s); ctx.closePath();
    return 0.55 * s;
  },
  frog(s) { ctx.beginPath(); ctx.ellipse(0, 0.15 * s, 0.95 * s, 0.75 * s, 0, 0, Math.PI * 2); ctx.moveTo(-0.2 * s, -0.55 * s); ctx.arc(-0.42 * s, -0.55 * s, 0.28 * s, 0, Math.PI * 2); ctx.moveTo(0.7 * s, -0.55 * s); ctx.arc(0.42 * s, -0.55 * s, 0.28 * s, 0, Math.PI * 2); return 0.9 * s; },
  moth(s) {
    ctx.beginPath();
    ctx.ellipse(-0.55 * s, -0.35 * s, 0.65 * s, 0.5 * s, -0.5, 0, Math.PI * 2); ctx.moveTo(1.2 * s, -0.35 * s);
    ctx.ellipse(0.55 * s, -0.35 * s, 0.65 * s, 0.5 * s, 0.5, 0, Math.PI * 2); ctx.moveTo(-0.05 * s, 0.45 * s);
    ctx.ellipse(-0.45 * s, 0.45 * s, 0.4 * s, 0.35 * s, 0.4, 0, Math.PI * 2); ctx.moveTo(0.85 * s, 0.45 * s);
    ctx.ellipse(0.45 * s, 0.45 * s, 0.4 * s, 0.35 * s, -0.4, 0, Math.PI * 2);
    return 0.8 * s;
  },
  crab(s) {
    ctx.beginPath(); ctx.ellipse(0, 0.1 * s, 0.9 * s, 0.6 * s, 0, 0, Math.PI * 2);
    ctx.moveTo(-0.8 * s, -0.4 * s); ctx.arc(-1.05 * s, -0.6 * s, 0.32 * s, 0, Math.PI * 2);
    ctx.moveTo(1.37 * s, -0.6 * s); ctx.arc(1.05 * s, -0.6 * s, 0.32 * s, 0, Math.PI * 2);
    return 0.7 * s;
  },
  // one continuous owl outline: egg body, two feathered ear tufts, a soft crown between them
  owl(s) {
    ctx.beginPath(); ctx.moveTo(-0.86 * s, -0.15 * s);
    ctx.quadraticCurveTo(-0.92 * s, -0.75 * s, -0.98 * s, -1.28 * s);
    ctx.quadraticCurveTo(-0.6 * s, -1.0 * s, -0.3 * s, -0.86 * s);
    ctx.quadraticCurveTo(0, -0.96 * s, 0.3 * s, -0.86 * s);
    ctx.quadraticCurveTo(0.6 * s, -1.0 * s, 0.98 * s, -1.28 * s);
    ctx.quadraticCurveTo(0.92 * s, -0.75 * s, 0.86 * s, -0.15 * s);
    ctx.bezierCurveTo(0.96 * s, 0.7 * s, 0.5 * s, 1.12 * s, 0, 1.12 * s);
    ctx.bezierCurveTo(-0.5 * s, 1.12 * s, -0.96 * s, 0.7 * s, -0.86 * s, -0.15 * s);
    ctx.closePath();
    return 1.1 * s;
  },
  squid(s) { poly([[0, -1.25 * s], [0.75 * s, 0.1 * s], [0.6 * s, 0.55 * s], [-0.6 * s, 0.55 * s], [-0.75 * s, 0.1 * s]]); return 0.55 * s; },
  cat(s) { poly([[-0.85 * s, -1.0 * s], [-0.35 * s, -0.62 * s], [0.35 * s, -0.62 * s], [0.85 * s, -1.0 * s], [0.95 * s, 0.6 * s], [0.6 * s, 0.95 * s], [-0.6 * s, 0.95 * s], [-0.95 * s, 0.6 * s]]); return 0.95 * s; },
  star(s) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.5 * s : 1.15 * s; const a = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath();
    return 0.95 * s;
  },
  hex(s) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; ctx.lineTo(Math.cos(a) * 1.05 * s, Math.sin(a) * 1.05 * s); } ctx.closePath(); return 1.05 * s; },
  serpent(s) { ctx.beginPath(); ctx.ellipse(0, -0.1 * s, 0.85 * s, 0.7 * s, 0, 0, Math.PI * 2); return 0.6 * s; },
  wheel(s) { ctx.beginPath(); ctx.arc(0, 0, 1.0 * s, 0, Math.PI * 2); return 1.0 * s; },
  drum(s) { ctx.beginPath(); ctx.ellipse(0, -0.65 * s, 0.9 * s, 0.3 * s, 0, Math.PI, 0); ctx.lineTo(0.9 * s, 0.65 * s); ctx.ellipse(0, 0.65 * s, 0.9 * s, 0.3 * s, 0, 0, Math.PI); ctx.closePath(); return 0.95 * s; },
  dragon(s) { ctx.beginPath(); ctx.moveTo(-1.0 * s, -0.2 * s); ctx.quadraticCurveTo(-0.9 * s, -1.1 * s, 0, -1.0 * s); ctx.quadraticCurveTo(1.0 * s, -0.9 * s, 1.0 * s, -0.1 * s); ctx.quadraticCurveTo(0.9 * s, 0.85 * s, 0, 0.8 * s); ctx.quadraticCurveTo(-1.0 * s, 0.7 * s, -1.0 * s, -0.2 * s); ctx.closePath(); return 0.8 * s; },
  queen(s) { poly([[0, -1.3 * s], [0.6 * s, -0.7 * s], [1.3 * s, -0.4 * s], [0.75 * s, 0.25 * s], [0, 1.25 * s], [-0.75 * s, 0.25 * s], [-1.3 * s, -0.4 * s], [-0.6 * s, -0.7 * s]]); return 1.25 * s; },
};

function decorate(shape, s, art, t) {
  ctx.save();
  ctx.clip();
  ctx.fillStyle = art.trim;
  ctx.globalAlpha = 0.9;
  switch (shape) {
    case 'diamond': case 'queen': poly([[0, -1.3 * s], [1.3 * s, -0.15 * s], [0, -0.15 * s]]); ctx.fill(); poly([[0, 1.3 * s], [-1.3 * s, -0.15 * s], [0, -0.15 * s]]); ctx.fill(); break;
    case 'delta': ctx.fillRect(-1.2 * s, 0.1 * s, 2.4 * s, 0.22 * s); break;
    case 'box': ctx.fillRect(-0.7 * s, -0.25 * s, 1.4 * s, 0.5 * s); break;
    case 'bee': for (let i = -1; i <= 1; i++) ctx.fillRect(-s, i * 0.42 * s - 0.08 * s + 0.1 * s, 2 * s, 0.18 * s); break;
    case 'fish': for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0.6 * s - i * 0.35 * s, 0.1 * s, 0.25 * s, 0, Math.PI); ctx.fill(); } break;
    case 'hex': for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate((i * Math.PI) / 3); ctx.fillRect(-1.2 * s, -0.08 * s, 2.4 * s, 0.16 * s); ctx.restore(); } break;
    case 'wheel': ctx.save(); ctx.rotate(t * 0.8); for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-0.06 * s, 0, 0.12 * s, 1.1 * s); } ctx.restore(); break;
    case 'drum': ctx.beginPath(); for (let i = -4; i <= 4; i++) { ctx.moveTo(i * 0.22 * s, -0.7 * s); ctx.lineTo(i * 0.22 * s + 0.11 * s, 0.7 * s); } ctx.lineWidth = 4; ctx.strokeStyle = art.trim; ctx.stroke(); break;
    case 'star': ctx.beginPath(); ctx.arc(0, 0, 0.55 * s, 0, Math.PI * 2); ctx.fill(); break;
    case 'owl':
      // folded wings on both sides, then rows of belly feathers
      for (const dx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(dx * 0.8 * s, 0.38 * s, 0.32 * s, 0.68 * s, dx * 0.22, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 0.7; ctx.lineWidth = Math.max(2, s * 0.05); ctx.strokeStyle = art.trim;
      for (let row = 0; row < 3; row++) {
        const y = 0.38 * s + row * 0.2 * s;
        for (let i = -2; i <= 2; i++) {
          const x = i * 0.17 * s + (row % 2) * 0.085 * s;
          if (Math.abs(x) > 0.46 * s - row * 0.06 * s) continue;
          ctx.beginPath(); ctx.arc(x, y, 0.075 * s, 0.15, Math.PI - 0.15); ctx.stroke();
        }
      }
      break;
    default: ctx.beginPath(); ctx.ellipse(0, 0.55 * s, 1.2 * s, 0.32 * s, 0, 0, Math.PI * 2); ctx.fill();
  }
  // rim light along the upper-left edge
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(-0.45 * s, -0.55 * s, 0.6 * s, 0.25 * s, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function face(s, mood, boss) {
  const eye = boss ? 0.2 * s : 0.16 * s;
  for (const dx of [-0.3, 0.3]) {
    ctx.beginPath(); ctx.arc(dx * s, -0.05 * s, eye, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(dx * s - eye * 0.35, -0.02 * s, eye * 0.5, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(dx * s - eye * 0.5, -0.1 * s, eye * 0.17, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-0.5 * s, -0.32 * s); ctx.lineTo(-0.14 * s, -0.2 * s);
  ctx.moveTo(0.5 * s, -0.32 * s); ctx.lineTo(0.14 * s, -0.2 * s);
  ctx.lineWidth = boss ? 6 : 4.5; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  if (mood === 'hurt') ctx.ellipse(0, 0.32 * s, 0.14 * s, 0.1 * s, 0, 0, Math.PI * 2);
  else { ctx.moveTo(-0.24 * s, 0.26 * s); ctx.quadraticCurveTo(0, 0.42 * s, 0.24 * s, 0.26 * s); ctx.closePath(); }
  ctx.fillStyle = INK; ctx.fill();
  if (mood !== 'hurt') { ctx.fillStyle = '#fff'; ctx.fillRect(-0.12 * s, 0.26 * s, 0.08 * s, 0.06 * s); ctx.fillRect(0.04 * s, 0.26 * s, 0.08 * s, 0.06 * s); }
}

/** Surface detail clipped to the body: scales, feathers, spots or paper polka dots, by shape. */
function pattern(shape, s, art) {
  ctx.save();
  ctx.clip();
  const dark = 'rgba(20,20,60,0.16)';
  const light = 'rgba(255,255,255,0.42)';
  const dots = (pts, r, color) => { ctx.fillStyle = color; for (const [x, y] of pts) { ctx.beginPath(); ctx.arc(x * s, y * s, r * s, 0, Math.PI * 2); ctx.fill(); } };
  const scallops = (x0, x1, y0, y1, r, color) => {
    ctx.lineWidth = Math.max(1.5, s * 0.035); ctx.strokeStyle = color;
    for (let y = y0, row = 0; y <= y1; y += r * 1.1, row++) for (let x = x0 + (row % 2) * r; x <= x1; x += r * 2) { ctx.beginPath(); ctx.arc(x * s, y * s, r * s, 0.1, Math.PI - 0.1); ctx.stroke(); }
  };
  switch (shape) {
    case 'fish': scallops(-0.6, 0.6, -0.35, 0.35, 0.13, dark); break;
    case 'serpent': case 'dragon': scallops(-0.8, 0.8, 0.35, 0.8, 0.12, dark); break;
    case 'bird': case 'roc':
      ctx.lineWidth = Math.max(2, s * 0.045); ctx.strokeStyle = dark;
      for (const dx of [-1, 1]) for (let i = 0; i < 3; i++) { const x = dx * (0.6 + i * 0.22) * s; ctx.beginPath(); ctx.moveTo(x - dx * 0.1 * s, -0.62 * s + i * 0.04 * s); ctx.lineTo(x, -0.42 * s + i * 0.05 * s); ctx.lineTo(x + dx * 0.12 * s, -0.5 * s + i * 0.05 * s); ctx.stroke(); }
      break;
    case 'frog': dots([[-0.6, 0.35], [0.55, 0.45], [-0.25, 0.7], [0.7, 0.05], [-0.75, -0.05]], 0.1, dark); break;
    case 'squid': dots([[-0.3, 0.2], [0.3, 0.25], [0, -0.6], [-0.15, -0.3], [0.2, -0.35]], 0.08, light); break;
    case 'moth':
      for (const dx of [-0.6, 0.6]) { dots([[dx, -0.45]], 0.2, art.trim); dots([[dx, -0.45]], 0.1, '#ffffff'); dots([[dx, -0.45]], 0.05, INK); }
      break;
    case 'crab': dots([[-0.45, 0.4], [0, 0.5], [0.45, 0.4]], 0.08, light); break;
    case 'cat':
      ctx.lineWidth = Math.max(2.5, s * 0.06); ctx.strokeStyle = art.trim; ctx.lineCap = 'round';
      for (const dx of [-0.18, 0, 0.18]) { ctx.beginPath(); ctx.moveTo(dx * s, -0.6 * s); ctx.lineTo(dx * s * 0.8, -0.4 * s); ctx.stroke(); }
      break;
    case 'owl': case 'bee': break; // owls carry belly feathers, bees their stripes
    default: dots([[-0.45, 0.45], [0.45, 0.45], [0, 0.75], [-0.55, -0.55], [0.55, -0.55]], 0.07, light);
  }
  ctx.restore();
}

/** Owl's face: a cream facial disc, big round amber eyes, feathered angry brows and a hooked beak. */
function owlFace(s, mood, boss) {
  for (const dx of [-0.29, 0.29]) { ctx.beginPath(); ctx.arc(dx * s, -0.26 * s, 0.37 * s, 0, Math.PI * 2); ctx.fillStyle = '#fff3d6'; ctx.fill(); }
  for (const dx of [-0.29, 0.29]) { ctx.beginPath(); ctx.arc(dx * s, -0.26 * s, 0.37 * s, 0, Math.PI * 2); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); }
  for (const dx of [-0.29, 0.29]) { ctx.beginPath(); ctx.arc(dx * s, -0.26 * s, 0.35 * s, 0, Math.PI * 2); ctx.fillStyle = '#fff3d6'; ctx.fill(); } // hides the inner overlap line
  const r = (boss ? 0.27 : 0.24) * s;
  for (const dx of [-0.29, 0.29]) {
    ctx.beginPath(); ctx.arc(dx * s, -0.24 * s, r, 0, Math.PI * 2); ctx.fillStyle = '#ffb703'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(dx * s, -0.24 * s, mood === 'hurt' ? r * 0.3 : r * 0.55, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.arc(dx * s - r * 0.3, -0.24 * s - r * 0.32, r * 0.2, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  }
  ctx.beginPath();
  for (const dx of [-1, 1]) { ctx.moveTo(dx * 0.66 * s, -0.66 * s); ctx.lineTo(dx * 0.4 * s, -0.5 * s); ctx.lineTo(dx * 0.1 * s, -0.46 * s); }
  ctx.lineWidth = boss ? 7 : 5.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -0.12 * s); ctx.quadraticCurveTo(0.17 * s, -0.08 * s, 0.11 * s, 0.08 * s); ctx.quadraticCurveTo(0.04 * s, 0.2 * s, 0, 0.3 * s);
  ctx.quadraticCurveTo(-0.04 * s, 0.2 * s, -0.11 * s, 0.08 * s); ctx.quadraticCurveTo(-0.17 * s, -0.08 * s, 0, -0.12 * s); ctx.closePath();
  ctx.fillStyle = '#ff8800'; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.04 * s, -0.06 * s); ctx.lineTo(-0.06 * s, 0.08 * s); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
}

function tail(x, y, len, color, t, s) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y);
  const pts = [];
  for (let i = 1; i <= 10; i++) {
    const py = y + (i * len) / 10;
    const px = x + Math.sin(t * 3 + i * 0.7) * (6 + i * 1.6) * (s / 70) - i * 3;
    pts.push([px, py]);
    ctx.lineTo(px, py);
  }
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 1; i < pts.length; i += 2) {
    const [px, py] = pts[i];
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 11, py - 7); ctx.lineTo(px - 11, py + 7); ctx.closePath();
    ctx.moveTo(px, py); ctx.lineTo(px + 11, py - 7); ctx.lineTo(px + 11, py + 7); ctx.closePath();
    ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
  }
  ctx.restore();
}

/**
 * Extra train discs behind the dragon head, and the serpent's body coils.
 * coiled: the train curls round behind the head instead of streaming right, so it fits a tight frame (map screen).
 */
function trainBehind(shape, s, art, t, coiled = false) {
  if (shape !== 'dragon' && shape !== 'serpent') return;
  const n = shape === 'dragon' ? 7 : 5;
  for (let i = n; i >= 1; i--) {
    // coiled: a clean chain hooking from the upper right, under the head, to the lower left
    const a = -0.9 + ((i - 1) / (n - 1)) * 3.3;
    const x = coiled ? 0.1 * s + Math.cos(a) * 1.35 * s : 0.75 * s * i + 0.2 * s;
    const y = coiled ? 0.25 * s + Math.sin(a) * 1.15 * s + Math.sin(t * 2 + i * 0.8) * 0.06 * s
      : Math.sin(t * 2 + i * 0.8) * 0.3 * s + 0.2 * s * i;
    const r = (shape === 'dragon' ? 0.55 : 0.42) * s * (1 - i * (coiled ? 0.09 : 0.07));
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? art.trim : art.body; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  }
}

/**
 * Draw one rival kite centred at (x, y). opts: { hurt 0..1, tier, t, mood, dead, coiled }
 * Returns the bounding box it used, so badges and plates can be placed around it.
 */
export function drawRivalKite(def, x, y, size, opts = {}) {
  const t = opts.t ?? 0;
  const s = size / 2;
  const art = def.art;
  const bob = Math.sin(t * 1.6 + x * 0.01) * 6;
  const sway = Math.sin(t * 1.1 + x) * 0.06;
  ctx.save();
  ctx.translate(x, y + bob);

  // the string down to the unseen rival flyer (portraits, e.g. the codex parade, skip string and tail)
  if (!opts.portrait) {
    ctx.beginPath(); ctx.moveTo(0, 0.3 * s); ctx.quadraticCurveTo(0.6 * s, 2.5 * s, 2.2 * s + 60, 820 - y);
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(27,27,58,0.55)'; ctx.stroke();
  }

  if (opts.tier === 'elite' || opts.tier === 'boss') {
    const pulse = 0.55 + Math.sin(t * 3) * 0.2;
    const g = ctx.createRadialGradient(0, 0, s * 0.4, 0, 0, s * 1.9);
    g.addColorStop(0, opts.tier === 'boss' ? `rgba(255,214,10,${pulse})` : `rgba(180,60,255,${pulse})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, s * 1.9, 0, Math.PI * 2); ctx.fill();
  }

  ctx.rotate(sway);
  trainBehind(art.shape, s, art, t, opts.coiled);
  const shapeFn = SHAPES[art.shape] ?? SHAPES.diamond;
  const tailY = shapeFn(s);
  if (!opts.portrait) tail(0, tailY, s * 1.6, art.trim, t, s);

  // a white sticker halo so every kite stands off the sky even as a thumbnail
  shapeFn(s);
  ctx.lineWidth = (opts.tier === 'boss' ? 6 : 4.5) + 7; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.stroke();
  // body with a soft cast shadow on the sky behind it
  ctx.save();
  ctx.shadowColor = 'rgba(20,30,80,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetX = 7; ctx.shadowOffsetY = 11;
  shapeFn(s);
  ctx.fillStyle = art.body; ctx.fill();
  ctx.restore();
  decorate(art.shape, s, art, t);
  shapeFn(s);
  pattern(art.shape, s, art);
  // shading (sun top-left, shade bottom-right) and a rim light along the sunny edges, clipped to the body
  ctx.save();
  shapeFn(s); ctx.clip();
  const lg = ctx.createLinearGradient(-s, -s, s, s);
  lg.addColorStop(0, 'rgba(255,255,255,0.38)'); lg.addColorStop(0.45, 'rgba(255,255,255,0)'); lg.addColorStop(1, 'rgba(20,20,60,0.3)');
  ctx.fillStyle = lg; ctx.fillRect(-2.5 * s, -2.5 * s, 5 * s, 5 * s);
  ctx.translate(s * 0.07, s * 0.08);
  shapeFn(s); ctx.lineWidth = Math.max(3, s * 0.11); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.stroke();
  ctx.restore();
  // a stitched seam just inside the edge, like sewn kite cloth
  ctx.save();
  ctx.scale(0.84, 0.84);
  shapeFn(s);
  ctx.setLineDash([s * 0.09, s * 0.07]); ctx.lineWidth = Math.max(1.5, s * 0.03); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
  ctx.restore();
  // glossy highlight (owls carry theirs on the wing, clear of the brows)
  const [gx, gy] = art.shape === 'owl' ? [-0.74, 0.12] : [-0.42, -0.62];
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath(); ctx.ellipse(gx * s, gy * s, 0.17 * s, 0.07 * s, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc((gx - 0.2) * s, (gy + 0.15) * s, 0.04 * s, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  shapeFn(s);
  ctx.lineWidth = opts.tier === 'boss' ? 6 : 4.5; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke();
  if (art.shape === 'diamond' || art.shape === 'queen') {
    ctx.beginPath(); ctx.moveTo(0, -1.2 * s); ctx.lineTo(0, 1.2 * s); ctx.moveTo(-0.85 * s, -0.15 * s); ctx.lineTo(0.85 * s, -0.15 * s); ctx.lineWidth = 2; ctx.stroke();
  }
  if (art.shape === 'queen' || art.shape === 'roc') {
    poly([[-0.4 * s, -1.25 * s], [-0.25 * s, -1.6 * s], [-0.1 * s, -1.35 * s], [0, -1.7 * s], [0.1 * s, -1.35 * s], [0.25 * s, -1.6 * s], [0.4 * s, -1.25 * s]]);
    ctx.fillStyle = '#ffd60a'; ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
  }
  const mood = opts.hurt > 0.3 ? 'hurt' : 'grin';
  if (art.shape === 'owl') owlFace(s, mood, opts.tier === 'boss');
  else face(s * (art.shape === 'fish' ? 0.8 : 1), mood, opts.tier === 'boss');
  if (opts.tier === 'boss') {
    // the Champion's chest medallion: a gold disc with a ruby
    ctx.beginPath(); ctx.arc(0, 0.62 * s, 0.13 * s, 0, Math.PI * 2); ctx.fillStyle = '#ffd60a'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    poly([[0, 0.53 * s], [0.07 * s, 0.62 * s], [0, 0.71 * s], [-0.07 * s, 0.62 * s]]); ctx.fillStyle = '#e63946'; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
  }

  if (opts.hurt > 0) {
    shapeFn(s);
    ctx.fillStyle = `rgba(255,255,255,${opts.hurt * 0.75})`;
    ctx.fill();
  }
  ctx.restore();
  return { x: x - s * 1.3, y: y - s * 1.3, w: s * 2.6, h: s * 2.6 };
}
