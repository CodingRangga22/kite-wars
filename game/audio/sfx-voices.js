// Synthesized sound effects: card flick, gust whoosh, hit, crit, guard, hurt, string cut, snap, kill, coin, UI click.
import { tone, noise } from './synth-bus.js';

const VOICES = {
  card: () => { noise('sfx', { dur: 0.08, vol: 0.25, freq: 3000, q: 0.8 }); tone('sfx', { type: 'triangle', freq: 660, to: 880, dur: 0.08, vol: 0.12 }); },
  gust: () => { noise('sfx', { dur: 0.45, vol: 0.35, freq: 400, sweepTo: 2400, q: 2 }); tone('sfx', { type: 'sine', freq: 520, to: 1040, dur: 0.3, vol: 0.1 }); },
  hit: () => { noise('sfx', { dur: 0.12, vol: 0.45, freq: 900, q: 1 }); tone('sfx', { type: 'square', freq: 180, to: 90, dur: 0.12, vol: 0.18 }); },
  crit: () => { noise('sfx', { dur: 0.25, vol: 0.6, freq: 700, q: 0.7 }); tone('sfx', { type: 'sawtooth', freq: 240, to: 60, dur: 0.3, vol: 0.25 }); tone('sfx', { type: 'triangle', freq: 1200, at: 0.02, dur: 0.15, vol: 0.12 }); },
  guard: () => { tone('sfx', { type: 'triangle', freq: 520, dur: 0.18, vol: 0.2 }); tone('sfx', { type: 'triangle', freq: 780, at: 0.04, dur: 0.18, vol: 0.14 }); },
  hurt: () => { tone('sfx', { type: 'sawtooth', freq: 300, to: 120, dur: 0.22, vol: 0.22 }); noise('sfx', { dur: 0.1, vol: 0.3, freq: 600 }); },
  cut: () => { noise('sfx', { dur: 0.18, vol: 0.5, freq: 5000, sweepTo: 1500, q: 3 }); tone('sfx', { type: 'square', freq: 1400, to: 300, dur: 0.2, vol: 0.12 }); },
  snap: () => { noise('sfx', { dur: 0.06, vol: 0.9, freq: 2500, q: 0.5 }); tone('sfx', { type: 'sawtooth', freq: 900, to: 50, dur: 0.5, vol: 0.25 }); },
  kill: () => { [523, 659, 784, 1046].forEach((f, i) => tone('sfx', { type: 'triangle', freq: f, at: i * 0.06, dur: 0.18, vol: 0.16 })); },
  phase: () => { [196, 233, 277, 330].forEach((f, i) => tone('sfx', { type: 'sawtooth', freq: f, at: i * 0.12, dur: 0.35, vol: 0.12 })); noise('sfx', { dur: 0.8, vol: 0.2, freq: 200, sweepTo: 1200 }); },
  coin: () => { tone('sfx', { type: 'square', freq: 988, dur: 0.08, vol: 0.1 }); tone('sfx', { type: 'square', freq: 1319, at: 0.07, dur: 0.18, vol: 0.1 }); },
  click: () => tone('sfx', { type: 'triangle', freq: 880, dur: 0.05, vol: 0.12 }),
  shuffle: () => { for (let i = 0; i < 5; i++) noise('sfx', { at: i * 0.04, dur: 0.05, vol: 0.15, freq: 2500 }); },
  win: () => { [523, 659, 784, 1046, 1319].forEach((f, i) => tone('sfx', { type: 'triangle', freq: f, at: i * 0.11, dur: 0.4, vol: 0.18 })); },
  lose: () => { [392, 349, 311, 262].forEach((f, i) => tone('sfx', { type: 'triangle', freq: f, at: i * 0.2, dur: 0.45, vol: 0.16 })); },
};

export function sfx(name) {
  try {
    VOICES[name]?.();
  } catch {
    /* audio not unlocked yet */
  }
}
