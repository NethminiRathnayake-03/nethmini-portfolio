/**
 * Calm, generative record-player music made live with the Web Audio API:
 * soft chord pads, sparse piano-like notes, a little echo and vinyl crackle.
 * Nothing is downloaded and nothing is copyrighted.
 */

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

// Am9 · Fmaj7 · Cmaj7 · G6  (midi notes)
const CHORDS = [
  [45, 52, 55, 59, 60, 64],
  [41, 48, 52, 57, 60, 64],
  [48, 52, 55, 59, 64],
  [43, 50, 55, 59, 62, 64],
];
const SCALE = [69, 72, 74, 76, 79, 81, 84]; // A minor pentatonic-ish, upper octave
const BEAT = 0.95; // seconds per beat (~63 bpm)

export class CalmPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bus: GainNode | null = null;
  private timer: number | null = null;
  private nextBar = 0;
  private bar = 0;
  private noise: AudioBufferSourceNode | null = null;
  playing = false;

  async start() {
    if (this.playing) return;
    const Ctor: typeof AudioContext | undefined =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    await ctx.resume();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.gain.linearRampToValueAtTime(0.75, ctx.currentTime + 2.5);
    const warm = ctx.createBiquadFilter();
    warm.type = "lowpass";
    warm.frequency.value = 3200;
    master.connect(warm).connect(ctx.destination);
    this.master = master;

    // shared bus with a soft echo
    const bus = ctx.createGain();
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = 0.46;
    const fb = ctx.createGain();
    fb.gain.value = 0.38;
    const dl = ctx.createBiquadFilter();
    dl.type = "lowpass";
    dl.frequency.value = 1800;
    bus.connect(master);
    bus.connect(delay);
    delay.connect(dl).connect(fb).connect(delay);
    dl.connect(master);
    this.bus = bus;

    // vinyl hiss
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const pop = Math.random() < 0.0006 ? (Math.random() * 2 - 1) * 0.9 : 0;
      d[i] = (Math.random() * 2 - 1) * 0.12 + pop;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1800;
    const ng = ctx.createGain();
    ng.gain.value = 0.045;
    src.connect(hp).connect(ng).connect(master);
    src.start();
    this.noise = src;

    this.playing = true;
    this.nextBar = ctx.currentTime + 0.3;
    this.bar = 0;
    this.pump();
    this.timer = window.setInterval(() => this.pump(), 400);
  }

  private pump() {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    while (this.nextBar < ctx.currentTime + 3) {
      this.scheduleBar(this.nextBar, this.bar);
      this.nextBar += BEAT * 4;
      this.bar++;
    }
  }

  private scheduleBar(t: number, bar: number) {
    const ctx = this.ctx!;
    const chord = CHORDS[bar % CHORDS.length];
    // pad
    for (const note of chord) {
      const o = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const g = ctx.createGain();
      const f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 900;
      o.type = "triangle";
      o2.type = "sine";
      o.frequency.value = hz(note);
      o2.frequency.value = hz(note) * 1.003;
      const end = t + BEAT * 4 + 1.6;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.028, t + 1.4);
      g.gain.linearRampToValueAtTime(0.0001, end);
      o.connect(f);
      o2.connect(f);
      f.connect(g).connect(this.bus!);
      o.start(t);
      o2.start(t);
      o.stop(end + 0.1);
      o2.stop(end + 0.1);
    }
    // sparse notes
    for (let b = 0; b < 8; b++) {
      if (Math.random() < 0.52) {
        const note = SCALE[Math.floor(Math.random() * SCALE.length)] - (Math.random() < 0.25 ? 12 : 0);
        this.pluck(t + b * BEAT * 0.5 + (Math.random() * 0.05), note);
      }
    }
  }

  private pluck(t: number, note: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o2.type = "triangle";
    o.frequency.value = hz(note);
    o2.frequency.value = hz(note) * 2;
    const peak = 0.05 + Math.random() * 0.025;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
    const o2g = ctx.createGain();
    o2g.gain.value = 0.18;
    o.connect(g);
    o2.connect(o2g).connect(g);
    g.connect(this.bus!);
    o.start(t);
    o2.start(t);
    o.stop(t + 2.8);
    o2.stop(t + 2.8);
  }

  stop() {
    const ctx = this.ctx;
    if (!ctx) return;
    this.playing = false;
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    if (this.master) {
      this.master.gain.cancelScheduledValues(ctx.currentTime);
      this.master.gain.setValueAtTime(this.master.gain.value, ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
    }
    window.setTimeout(() => {
      try {
        this.noise?.stop();
      } catch {}
      ctx.close();
    }, 1400);
    this.ctx = null;
    this.master = null;
    this.bus = null;
    this.noise = null;
  }
}
