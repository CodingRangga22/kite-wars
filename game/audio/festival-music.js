// Procedural festival music: a pentatonic pluck melody, bass and light hand-drum loop, a key per act, tenser for bosses.
import { audio, tone, noise } from './synth-bus.js';
import { G } from '../core/game-state.js';

const PENTA = [0, 2, 4, 7, 9, 12, 14, 16];
const ROOTS = { 1: 293.66, 2: 329.63, 3: 261.63 };
let nextBeat = 0;
let step = 0;
let seed = 7;

function rand() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}

/** Schedule the next beats a little ahead of time; call every frame. */
export function tickMusic() {
  const a = audio();
  if (!a || G.settings.muted) return;
  const boss = G.fight?.kind === 'boss';
  const bpm = boss ? 132 : G.screen === 'combat' ? 112 : 96;
  const beat = 60 / bpm / 2;
  const now = a.ac.currentTime;
  if (nextBeat < now) nextBeat = now + 0.05;
  while (nextBeat < now + 0.2) {
    const at = nextBeat - now;
    const root = ROOTS[G.run?.act ?? 1] * (boss ? 0.94 : 1);
    if (step % 8 === 0) tone('music', { type: 'triangle', freq: root / 2, at, dur: beat * 3, vol: 0.22 });
    if (step % 8 === 4) tone('music', { type: 'triangle', freq: (root / 2) * 1.5, at, dur: beat * 3, vol: 0.18 });
    if (step % 4 === 0) noise('music', { at, dur: 0.12, vol: 0.35, freq: 140, type: 'lowpass' });
    if (step % 4 === 2) noise('music', { at, dur: 0.05, vol: boss ? 0.3 : 0.18, freq: 4000, q: 0.6 });
    if (rand() < (boss ? 0.7 : 0.55)) {
      const n = PENTA[Math.floor(rand() * PENTA.length)];
      tone('music', { type: 'triangle', freq: root * 2 ** (n / 12) * (rand() < 0.2 ? 2 : 1), at, dur: beat * 1.6, vol: 0.12, attack: 0.003 });
    }
    nextBeat += beat;
    step = (step + 1) % 64;
  }
}
