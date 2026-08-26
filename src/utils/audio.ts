/**
 * Pure Web Audio synthesizer for ambient sound effects, generative focus soundscapes, and harmonic interaction.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true; // default muted for clean respectful UX
  private isAmbientDronePlaying: boolean = false;
  private ambientGainNode: GainNode | null = null;
  private ambientOscillators: OscillatorNode[] = [];

  private pentatonicScale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (!this.isMuted) {
      this.initCtx();
      this.playChime(523.25); // C5 chime on unmute
    } else {
      if (this.isAmbientDronePlaying) {
        this.stopAmbientSoundscape();
      }
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!muted) {
      this.initCtx();
    }
  }

  /**
   * Ambient Lo-Fi / Generative Flow Drone generator using subtle multi-oscillator chords + lowpass filtering
   */
  public toggleAmbientSoundscape(): boolean {
    if (this.isAmbientDronePlaying) {
      this.stopAmbientSoundscape();
      return false;
    } else {
      this.startAmbientSoundscape();
      return true;
    }
  }

  public isAmbientPlaying(): boolean {
    return this.isAmbientDronePlaying;
  }

  public startAmbientSoundscape() {
    this.setMuted(false);
    this.initCtx();
    if (!this.ctx) return;

    this.stopAmbientSoundscape(); // clear any previous

    try {
      const baseFreqs = [110, 164.81, 220, 329.63]; // A minor warm ambient drone chord (A2, E3, A3, E4)
      const masterGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, this.ctx.currentTime);
      filter.Q.setValueAtTime(2.0, this.ctx.currentTime);

      masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.035, this.ctx.currentTime + 3.0); // Gentle fade in

      baseFreqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), this.ctx.currentTime);

        // Subtle slow pitch drifting LFO for organic vinyl warmth
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.1 + idx * 0.05, this.ctx.currentTime);
        lfoGain.gain.setValueAtTime(0.8, this.ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        osc.connect(filter);
        lfo.start();
        osc.start();

        this.ambientOscillators.push(osc);
        this.ambientOscillators.push(lfo);
      });

      filter.connect(masterGain);
      masterGain.connect(this.ctx.destination);

      this.ambientGainNode = masterGain;
      this.isAmbientDronePlaying = true;
    } catch {
      // safe fallback
    }
  }

  public stopAmbientSoundscape() {
    if (!this.ambientDronePlayingOrOscs()) return;
    if (this.ctx && this.ambientGainNode) {
      try {
        this.ambientGainNode.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 1.2);
        setTimeout(() => {
          this.ambientOscillators.forEach(osc => {
            try { osc.stop(); osc.disconnect(); } catch { /* ignore */ }
          });
          this.ambientOscillators = [];
          this.ambientGainNode = null;
        }, 1300);
      } catch {
        this.ambientOscillators = [];
        this.ambientGainNode = null;
      }
    }
    this.isAmbientDronePlaying = false;
  }

  private ambientDronePlayingOrOscs(): boolean {
    return this.isAmbientDronePlaying || this.ambientOscillators.length > 0;
  }

  /**
   * Play dynamic tile hover tone mapped to grid position or color
   */
  public playTileHoverNote(index: number = 0) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const scaleIndex = Math.abs(index) % this.pentatonicScale.length;
      const freq = this.pentatonicScale[scaleIndex];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.025, this.ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.28);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch {
      // safe fallback
    }
  }

  public playWhoosh(speedFactor: number = 1) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(140 * speedFactor, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320 * speedFactor, this.ctx.currentTime + 0.35);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.45);
    } catch {
      // safe fallback
    }
  }

  public playChime(freq: number = 659.25) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.35, this.ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.55);
    } catch {
      // safe fallback
    }
  }

  public playUpvoteSound() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const freqs = [523.25, 659.25, 783.99, 1046.50]; // Bright uplifting arpeggio (C-E-G-C)
      freqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.04);

        gain.gain.setValueAtTime(0.001, this.ctx.currentTime + idx * 0.04);
        gain.gain.linearRampToValueAtTime(0.04, this.ctx.currentTime + idx * 0.04 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + idx * 0.04 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(this.ctx.currentTime + idx * 0.04);
        osc.stop(this.ctx.currentTime + idx * 0.04 + 0.4);
      });
    } catch {
      // safe fallback
    }
  }

  public playConvergenceHarmonic() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      const chords = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Luminous C Major
      chords.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.05);

        gain.gain.setValueAtTime(0.001, this.ctx.currentTime + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.045, this.ctx.currentTime + idx * 0.05 + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + idx * 0.05 + 1.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(this.ctx.currentTime + idx * 0.05);
        osc.stop(this.ctx.currentTime + idx * 0.05 + 1.5);
      });
    } catch {
      // safe fallback
    }
  }

  public playFusionExplosion() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    try {
      // Deep sub boom + rising sparkle
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + 0.6);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.85);

      // Sparkle cascade
      this.playConvergenceHarmonic();
    } catch {
      // safe fallback
    }
  }
}

export const soundFx = new SoundEngine();
