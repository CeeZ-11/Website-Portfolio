// Interface sounds: tiny tones made in the browser with Web Audio (no audio files to download).
// On by default; the speaker button in the top bar turns them off and the choice is saved.
// Nothing can play until the visitor first clicks or presses a key (browser rule), so a page
// never makes noise on its own.

export const SOUND_KEY = 'sound';

export type SoundName = 'tap' | 'tick' | 'switch' | 'on' | 'off' | 'pop';

export const SOUND_NAMES: readonly SoundName[] = ['tap', 'tick', 'switch', 'on', 'off', 'pop'];

/** Saved preference: only an explicit "off" turns sounds off. */
export function soundEnabled(saved: string | null | undefined): boolean {
  return saved !== 'off';
}

export function isSoundName(value: string | null | undefined): value is SoundName {
  return SOUND_NAMES.includes(value as SoundName);
}

/** Hovers fire often; ignore one that comes sooner than this after the last. */
export const HOVER_GAP_MS = 70;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

/** Create (or wake) the audio engine. Call from a user gesture. */
export function unlock(): void {
  if (!ctx) {
    const Ctor = window.AudioContext;
    if (!Ctor) return;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
}

function tone(
  type: OscillatorType,
  from: number,
  to: number,
  start: number,
  length: number,
  volume: number,
) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  // Quick fade in and out, so there is never a hard click at the edges.
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + length + 0.02);
}

function noise(start: number, length: number, volume: number, frequency: number) {
  if (!ctx || !master) return;
  const frames = Math.ceil(ctx.sampleRate * length);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 3;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 1.2;
  const gain = ctx.createGain();
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(master);
  source.start(start);
}

/** Play a sound if the engine is awake. Silently does nothing otherwise. */
export function play(name: SoundName): void {
  if (!ctx || ctx.state !== 'running') return;
  const t = ctx.currentTime + 0.005;
  switch (name) {
    case 'tap': // soft, woody click
      tone('sine', 820, 420, t, 0.07, 0.22);
      noise(t, 0.025, 0.12, 2400);
      break;
    case 'tick': // very quiet hover tick
      tone('sine', 1900, 1500, t, 0.03, 0.05);
      break;
    case 'switch': // two-part light switch
      noise(t, 0.02, 0.25, 1800);
      noise(t + 0.045, 0.02, 0.18, 2600);
      break;
    case 'on': // rising two notes
      tone('triangle', 660, 660, t, 0.08, 0.18);
      tone('triangle', 990, 990, t + 0.07, 0.12, 0.18);
      break;
    case 'off': // falling two notes
      tone('triangle', 990, 990, t, 0.08, 0.15);
      tone('triangle', 660, 660, t + 0.07, 0.12, 0.15);
      break;
    case 'pop': // a message arriving
      tone('sine', 520, 980, t, 0.09, 0.2);
      break;
  }
}
