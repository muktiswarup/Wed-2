/**
 * Generative ambient Indian instrumental (tanpura-style drone + soft flute-like
 * melody in a raga-inspired scale), synthesized with the Web Audio API.
 * No audio files needed — starts only after a user gesture, fades in/out
 * smoothly, and survives navigation since it lives outside React state.
 */

type Voice = { osc: OscillatorNode; gain: GainNode };

class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private drone: Voice[] = [];
  private melodyTimer: number | null = null;
  private _playing = false;
  private listeners = new Set<(p: boolean) => void>();

  get playing() {
    return this._playing;
  }

  subscribe(fn: (p: boolean) => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    this.listeners.forEach((fn) => fn(this._playing));
  }

  /** Must be called from a user gesture. Returns false if audio unavailable. */
  async start() {
    try {
      if (!this.ctx) this.build();
      if (!this.ctx || !this.master) return false;
      await this.ctx.resume();
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0.16, this.ctx.currentTime, 1.2);
      this._playing = true;
      this.startMelody();
      this.emit();
      return true;
    } catch {
      return false;
    }
  }

  stop() {
    if (!this.ctx || !this.master) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.5);
    this._playing = false;
    this.stopMelody();
    this.emit();
  }

  async toggle() {
    if (this._playing) this.stop();
    else await this.start();
  }

  private build() {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0001;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1400;

    master.connect(lp);
    lp.connect(ctx.destination);
    this.master = master;

    // Tanpura-style drone: Sa (A2) + Pa (E3) with slow shimmer
    const droneFreqs = [110, 164.81, 220];
    droneFreqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = f * 1.003; // gentle detune shimmer

      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.35 : 0.16;
      const g2 = ctx.createGain();
      g2.gain.value = 0.05;

      osc.connect(g); g.connect(master);
      osc2.connect(g2); g2.connect(master);
      osc.start(); osc2.start();
      this.drone.push({ osc, gain: g }, { osc: osc2, gain: g2 });
    });

    // Very slow breathing LFO on the drone
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.04;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    lfo.start();
  }

  /** Soft flute-like notes from a raga-Bhairavi inspired scale. */
  private note(freq: number, when: number, dur = 2.2, vol = 0.05) {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, when);
    // gentle vibrato
    const vib = ctx.createOscillator();
    vib.frequency.value = 4.5;
    const vibG = ctx.createGain();
    vibG.gain.value = freq * 0.006;
    vib.connect(vibG);
    vibG.connect(osc.frequency);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol, when + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    osc.connect(g);
    g.connect(this.master);
    osc.start(when);
    vib.start(when);
    osc.stop(when + dur + 0.1);
    vib.stop(when + dur + 0.1);
  }

  private startMelody() {
    if (this.melodyTimer !== null) return;
    // A minor-ish Bhairavi scale around A4
    const scale = [220, 246.94, 261.63, 293.66, 329.63, 369.99, 392, 440];
    const phrase = () => {
      if (!this._playing || !this.ctx) return;
      const now = this.ctx.currentTime + 0.05;
      const len = 2 + Math.floor(Math.random() * 3);
      let idx = Math.floor(Math.random() * scale.length);
      for (let i = 0; i < len; i++) {
        const step = [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
        idx = Math.min(scale.length - 1, Math.max(0, idx + step));
        this.note(scale[idx], now + i * 0.9, 1.8 + Math.random(), 0.045);
      }
      this.melodyTimer = window.setTimeout(phrase, len * 900 + 1200 + Math.random() * 2200);
    };
    phrase();
  }

  private stopMelody() {
    if (this.melodyTimer !== null) {
      clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
  }
}

export const music = new MusicEngine();
