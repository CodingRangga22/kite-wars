// WebAudio master bus: unlocked on the first key or click, muted with N; every sound in the game is synthesized here.
import { G } from '../core/game-state.js';

let ac = null;
let master = null;
let musicBus = null;
let sfxBus = null;

export function unlockAudio() {
  if (ac) {
    if (ac.state === 'suspended') ac.resume();
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ac = new AC();
  master = ac.createGain();
  master.gain.value = G.settings.muted ? 0 : 0.8;
  master.connect(ac.destination);
  musicBus = ac.createGain();
  musicBus.gain.value = 0.28;
  musicBus.connect(master);
  sfxBus = ac.createGain();
  sfxBus.gain.value = 0.6;
  sfxBus.connect(master);
}

export function audio() {
  return ac ? { ac, master, musicBus, sfxBus } : null;
}

export function applyMute() {
  if (master) master.gain.setTargetAtTime(G.settings.muted ? 0 : 0.8, ac.currentTime, 0.02);
}

/** One enveloped oscillator note. */
export function tone(bus, { type = 'sine', freq = 440, to = null, at = 0, dur = 0.2, vol = 0.3, attack = 0.005 }) {
  const a = audio();
  if (!a) return;
  const t0 = a.ac.currentTime + at;
  const osc = a.ac.createOscillator();
  const g = a.ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(bus === 'music' ? a.musicBus : a.sfxBus);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** A burst of filtered noise (whooshes, snaps, drums). */
export function noise(bus, { at = 0, dur = 0.2, vol = 0.3, freq = 1200, q = 1, type = 'bandpass', sweepTo = null }) {
  const a = audio();
  if (!a) return;
  const t0 = a.ac.currentTime + at;
  const len = Math.max(1, Math.floor(a.ac.sampleRate * dur));
  const buf = a.ac.createBuffer(1, len, a.ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = a.ac.createBufferSource();
  src.buffer = buf;
  const f = a.ac.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(freq, t0);
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  f.Q.value = q;
  const g = a.ac.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f); f.connect(g); g.connect(bus === 'music' ? a.musicBus : a.sfxBus);
  src.start(t0);
}
