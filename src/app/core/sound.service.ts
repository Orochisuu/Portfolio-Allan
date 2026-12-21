import { Injectable, signal } from '@angular/core';

export type Cue = 'move' | 'confirm' | 'back' | 'switch' | 'whoosh';

const STORAGE_KEY = 'portfolio-sound';

/**
 * Efectos de sonido propios, sintetizados en el navegador con Web Audio
 * (no hay archivos de audio): un "tic" cristalino al moverse, un acorde
 * al confirmar, un barrido de aire en las transiciones y un tono que baja al volver.
 *
 * El navegador no deja sonar nada hasta el primer clic o tecla, así que el
 * audio se activa en ese primer gesto.
 */
@Injectable({ providedIn: 'root' })
export class SoundService {
  readonly enabled = signal(this.readPreference());

  private ctx?: AudioContext;
  private out?: GainNode;
  private noise?: AudioBuffer;
  private readonly lastPlayed = new Map<Cue, number>();

  constructor() {
    const unlock = () => {
      this.context();
      removeEventListener('pointerdown', unlock, true);
      removeEventListener('keydown', unlock, true);
    };
    addEventListener('pointerdown', unlock, true);
    addEventListener('keydown', unlock, true);
  }

  toggle(): void {
    const on = !this.enabled();
    this.enabled.set(on);
    try {
      localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      /* modo privado: solo dura esta visita */
    }
    if (on) this.play('confirm');
  }

  play(cue: Cue): void {
    if (!this.enabled()) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    // Evita el "ametrallado" al pasar el ratón muy rápido por encima de varias opciones
    const now = performance.now();
    if (now - (this.lastPlayed.get(cue) ?? 0) < 40) return;
    this.lastPlayed.set(cue, now);

    const t = ctx.currentTime + 0.005;
    switch (cue) {
      case 'move':
        this.tone(1975, t, 0.09, 0.16, 'sine', 2350);
        this.tone(3950, t, 0.05, 0.04, 'triangle');
        this.hiss(t, 0.03, 0.05, 6000, 9000, 2);
        break;

      case 'confirm':
        [1046, 1568, 2093].forEach((f, i) => {
          this.tone(f, t + i * 0.045, 0.32, 0.13, 'sine');
          this.tone(f * 1.006, t + i * 0.045, 0.24, 0.04, 'triangle');
        });
        this.hiss(t, 0.28, 0.09, 900, 6500, 0.9, [-0.4, 0.4]);
        break;

      case 'back':
        this.tone(1568, t, 0.12, 0.12, 'sine', 1318);
        this.tone(988, t + 0.06, 0.22, 0.11, 'sine', 880);
        this.hiss(t, 0.16, 0.05, 3000, 700, 1);
        break;

      case 'switch':
        this.tone(1318, t, 0.07, 0.11, 'triangle', 1760);
        this.hiss(t, 0.14, 0.08, 1800, 7000, 1.4, [-0.6, 0.6]);
        break;

      case 'whoosh':
        this.hiss(t, 0.5, 0.2, 350, 3200, 0.7, [-0.8, 0.8]);
        this.hiss(t + 0.05, 0.38, 0.07, 2500, 9000, 3, [-0.5, 0.7]);
        break;
    }
  }

  private context(): AudioContext | undefined {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return this.ctx;
    }
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return undefined;

    const ctx = new Ctor();
    const out = ctx.createGain();
    out.gain.value = 0.55;
    out.connect(ctx.destination);

    // Un segundo de ruido blanco para los barridos de aire
    const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    this.ctx = ctx;
    this.out = out;
    this.noise = noise;
    return ctx;
  }

  /** Nota corta con ataque rápido y caída exponencial. */
  private tone(freq: number, at: number, dur: number, vol: number, type: OscillatorType, freqEnd?: number): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, at);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, at + dur * 0.7);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(vol, at + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

    osc.connect(gain).connect(this.out!);
    osc.start(at);
    osc.stop(at + dur + 0.03);
  }

  /** Ruido filtrado que barre de una frecuencia a otra (y de un lado al otro). */
  private hiss(at: number, dur: number, vol: number, from: number, to: number, q: number, pan?: [number, number]): void {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise!;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    filter.frequency.exponentialRampToValueAtTime(to, at + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(vol, at + dur * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);

    let node: AudioNode = src.connect(filter).connect(gain);
    if (pan && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(pan[0], at);
      panner.pan.linearRampToValueAtTime(pan[1], at + dur);
      node = node.connect(panner);
    }
    node.connect(this.out!);
    src.start(at, Math.random() * 0.5);
    src.stop(at + dur + 0.03);
  }

  private readPreference(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch {
      return true;
    }
  }
}
