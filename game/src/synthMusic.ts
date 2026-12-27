// Original procedural Web Audio API soundtrack synthesizer for arcade racing.
// Generates distinct looping synthwave/arcade tracks per course and outcome with
// zero external audio samples.

export type TrackKey =
  | 'menu'
  | '777'
  | 'bluewater'
  | 'cairn'
  | 'redrock'
  | 'coast'
  | 'harbour'
  | 'win'
  | 'finish'
  | 'championship';

interface SongSpec {
  bpm: number;
  chords: readonly number[]; // MIDI roots (8-step bar progression)
  minor: boolean;
  bassOct: number;
  arpSteps: readonly number[]; // semitone offsets
  leadPattern: readonly number[]; // scale degree index, -1 = rest
  drive: number; // sawtooth filter cutoff factor
}

const MAJOR = [0, 2, 4, 5, 7, 9, 11, 12];
const MINOR = [0, 2, 3, 5, 7, 8, 10, 12];

const SONGS: Record<TrackKey, SongSpec> = {
  menu: {
    bpm: 118,
    chords: [57, 53, 55, 52],
    minor: true,
    bassOct: -12,
    arpSteps: [0, 3, 7, 12, 7, 3, 10, 7],
    leadPattern: [0, -1, 2, 3, 4, -1, 3, 2, 0, -1, 4, 5, 7, -1, 5, 4],
    drive: 1.0,
  },
  '777': {
    bpm: 138,
    chords: [60, 55, 57, 53],
    minor: false,
    bassOct: -12,
    arpSteps: [0, 4, 7, 12, 7, 4, 12, 7],
    leadPattern: [0, 2, 4, -1, 5, 4, 2, -1, 4, 5, 7, -1, 5, 4, 2, 0],
    drive: 1.25,
  },
  bluewater: {
    bpm: 138,
    chords: [60, 55, 57, 53],
    minor: false,
    bassOct: -12,
    arpSteps: [0, 4, 7, 12, 7, 4, 12, 7],
    leadPattern: [0, 2, 4, -1, 5, 4, 2, -1, 4, 5, 7, -1, 5, 4, 2, 0],
    drive: 1.25,
  },
  cairn: {
    bpm: 142,
    chords: [55, 51, 53, 50],
    minor: true,
    bassOct: -12,
    arpSteps: [0, 3, 7, 10, 12, 7, 3, 7],
    leadPattern: [0, -1, 4, 3, 2, 3, 4, -1, 5, -1, 4, 2, 3, 2, 0, -1],
    drive: 1.15,
  },
  redrock: {
    bpm: 146,
    chords: [52, 55, 57, 59],
    minor: true,
    bassOct: -12,
    arpSteps: [0, 7, 0, 7, 3, 7, 10, 7],
    leadPattern: [0, 0, 3, -1, 4, 4, 3, 2, 0, -1, 5, 4, 3, 2, 0, -1],
    drive: 1.45,
  },
  coast: {
    bpm: 134,
    chords: [62, 57, 59, 55],
    minor: false,
    bassOct: -12,
    arpSteps: [0, 4, 7, 11, 12, 11, 7, 4],
    leadPattern: [4, -1, 5, 4, 2, -1, 4, 5, 7, -1, 5, 4, 2, 0, 2, -1],
    drive: 1.05,
  },
  harbour: {
    bpm: 150,
    chords: [54, 50, 52, 49],
    minor: true,
    bassOct: -12,
    arpSteps: [0, 3, 7, 12, 15, 12, 7, 3],
    leadPattern: [7, 5, 4, -1, 3, 4, 5, 7, 4, -1, 2, 3, 4, -1, 0, -1],
    drive: 1.35,
  },
  win: {
    bpm: 132,
    chords: [60, 57, 53, 55],
    minor: false,
    bassOct: -12,
    arpSteps: [0, 4, 7, 12, 16, 12, 7, 4],
    leadPattern: [0, 2, 4, 7, -1, 5, 4, 7, 4, 5, 7, -1, 5, 4, 2, 4],
    drive: 1.15,
  },
  finish: {
    bpm: 120,
    chords: [57, 55, 53, 55],
    minor: true,
    bassOct: -12,
    arpSteps: [0, 3, 7, 10, 7, 3, 7, 10],
    leadPattern: [4, -1, 3, 2, 0, -1, 2, 3, 4, -1, 5, 4, 2, -1, 0, -1],
    drive: 0.95,
  },
  championship: {
    bpm: 128,
    chords: [58, 53, 55, 51],
    minor: false,
    bassOct: -12,
    arpSteps: [0, 4, 7, 12, 7, 12, 16, 12],
    leadPattern: [0, 4, 7, -1, 5, 4, 2, 4, 7, -1, 5, 4, 2, 0, 2, 4],
    drive: 1.2,
  },
};

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

function noiseBuffer(ctx: AudioContext) {
  const len = Math.floor(ctx.sampleRate * 0.25);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export class SynthTrackPlayer {
  private timer?: number;
  private step = 0;
  private nextTime = 0;
  private active = false;
  private semitoneShift = 0;
  private tempoScale = 1;
  private noise: AudioBuffer;
  private readonly bus: GainNode;
  private readonly spec: SongSpec;

  private readonly comp: DynamicsCompressorNode;

  constructor(private readonly ctx: AudioContext, destination: AudioNode, key: TrackKey) {
    this.spec = SONGS[key] ?? SONGS.bluewater;
    this.noise = noiseBuffer(ctx);
    this.bus = ctx.createGain();
    this.bus.gain.value = 0.72;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16;
    this.comp.ratio.value = 4;
    this.bus.connect(this.comp);
    this.comp.connect(destination);
  }

  start(delay = 0) {
    if (this.active) return;
    this.active = true;
    this.nextTime = this.ctx.currentTime + Math.max(0.02, delay);
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  pause() {
    this.active = false;
    if (this.timer !== undefined) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  resume() {
    if (this.active) return;
    this.active = true;
    this.nextTime = Math.max(this.nextTime, this.ctx.currentTime + 0.03);
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  setFinalLap() {
    this.tempoScale = 1.075;
    this.semitoneShift = 1;
  }

  stop(fadeSeconds = 0.25) {
    this.pause();
    const now = this.ctx.currentTime;
    try {
      this.bus.gain.cancelScheduledValues(now);
      this.bus.gain.setTargetAtTime(0.0001, now, Math.max(0.015, fadeSeconds / 4));
      window.setTimeout(() => {
        try {
          this.bus.disconnect();
          this.comp.disconnect();
        } catch {
          /* Already disconnected. */
        }
      }, Math.ceil(fadeSeconds * 1200) + 120);
    } catch {
      /* Context already closed. */
    }
  }

  private schedule() {
    if (!this.active || this.ctx.state !== 'running') return;
    const stepLen = 60 / (this.spec.bpm * this.tempoScale) / 2; // eighth notes
    while (this.nextTime < this.ctx.currentTime + 0.14) {
      this.playStep(this.step, this.nextTime, stepLen);
      this.nextTime += stepLen;
      this.step++;
    }
  }

  private playStep(step: number, t: number, dur: number) {
    const { chords, minor, bassOct, arpSteps, leadPattern, drive } = this.spec;
    const bar = Math.floor(step / 8) % chords.length;
    const beat = step % 8;
    const root = chords[bar] + this.semitoneShift;
    const scale = minor ? MINOR : MAJOR;

    // Kick drum on 0, 2, 4, 6 (four-on-the-floor arcade pulse)
    if (beat % 2 === 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.11);
      g.gain.setValueAtTime(0.55, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g).connect(this.bus);
      osc.start(t);
      osc.stop(t + 0.15);
    }

    // Snare clap on 2, 6
    if (beat === 2 || beat === 6) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      filter.Q.value = 0.8;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      src.connect(filter).connect(g).connect(this.bus);
      src.start(t);
      src.stop(t + 0.12);
    }

    // Offbeat hi-hat
    if (beat % 2 === 1) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noise;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6500;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      src.connect(hp).connect(g).connect(this.bus);
      src.start(t);
      src.stop(t + 0.05);
    }

    // Driving octave synth bass
    const bassMidi = root + bassOct + (beat % 2 === 1 ? 12 : 0);
    const bass = this.ctx.createOscillator();
    const bFilter = this.ctx.createBiquadFilter();
    const bGain = this.ctx.createGain();
    bass.type = 'sawtooth';
    bass.frequency.setValueAtTime(hz(bassMidi), t);
    bFilter.type = 'lowpass';
    bFilter.frequency.setValueAtTime(520 * drive, t);
    bFilter.frequency.exponentialRampToValueAtTime(160, t + dur * 0.9);
    bGain.gain.setValueAtTime(0.22, t);
    bGain.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.92);
    bass.connect(bFilter).connect(bGain).connect(this.bus);
    bass.start(t);
    bass.stop(t + dur * 0.95);

    // Synth arpeggio shimmer
    const arpMidi = root + arpSteps[beat];
    const arp = this.ctx.createOscillator();
    const aFilter = this.ctx.createBiquadFilter();
    const aGain = this.ctx.createGain();
    arp.type = 'triangle';
    arp.frequency.setValueAtTime(hz(arpMidi), t);
    aFilter.type = 'lowpass';
    aFilter.frequency.value = 2400 * drive;
    aGain.gain.setValueAtTime(0.09, t);
    aGain.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.8);
    arp.connect(aFilter).connect(aGain).connect(this.bus);
    arp.start(t);
    arp.stop(t + dur * 0.85);

    // Catchy arcade lead melody
    const deg = leadPattern[step % leadPattern.length];
    if (deg >= 0) {
      const leadMidi = root + 12 + scale[deg % scale.length];
      const lead = this.ctx.createOscillator();
      const lFilter = this.ctx.createBiquadFilter();
      const lGain = this.ctx.createGain();
      lead.type = 'square';
      lead.frequency.setValueAtTime(hz(leadMidi), t);
      lFilter.type = 'lowpass';
      lFilter.frequency.value = 1900 * drive;
      lGain.gain.setValueAtTime(0.085, t);
      lGain.gain.exponentialRampToValueAtTime(0.001, t + dur * 1.15);
      lead.connect(lFilter).connect(lGain).connect(this.bus);
      lead.start(t);
      lead.stop(t + dur * 1.2);
    }
  }
}

export function playSynthStinger(ctx: AudioContext, destination: AudioNode, timedOut: boolean) {
  const t0 = ctx.currentTime;
  const notes = timedOut ? [64, 62, 60, 55] : [60, 64, 67, 72];
  const step = timedOut ? 0.22 : 0.11;
  notes.forEach((midi, i) => {
    const t = t0 + i * step;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = timedOut ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(hz(midi), t);
    filter.type = 'lowpass';
    filter.frequency.value = timedOut ? 900 : 2800;
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (timedOut ? 0.35 : 0.55));
    osc.connect(filter).connect(g).connect(destination);
    osc.start(t);
    osc.stop(t + (timedOut ? 0.4 : 0.6));
  });
}
