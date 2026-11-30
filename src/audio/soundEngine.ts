class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public triggerHaptic(durationMs = 10): void {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(durationMs);
      } catch {
        // Ignore on unsupported devices
      }
    }
  }

  public playArcadePress(variant: 'red' | 'yellow' = 'yellow'): void {
    this.triggerHaptic(12);
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pitchFactor = variant === 'red' ? 0.96 : 1.04;

    // 1. Crisp microswitch leaf-spring snap
    const snapOsc = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snapOsc.type = 'triangle';
    snapOsc.frequency.setValueAtTime(1950 * pitchFactor, now);
    snapOsc.frequency.exponentialRampToValueAtTime(360 * pitchFactor, now + 0.018);

    snapGain.gain.setValueAtTime(0.28, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

    snapOsc.connect(snapGain);
    snapGain.connect(ctx.destination);
    snapOsc.start(now);
    snapOsc.stop(now + 0.024);

    // 2. Plastic arcade plunger bottom-out thud
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(210 * pitchFactor, now + 0.003);
    bodyOsc.frequency.exponentialRampToValueAtTime(78, now + 0.042);

    bodyGain.gain.setValueAtTime(0.24, now + 0.003);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    bodyOsc.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    bodyOsc.start(now + 0.003);
    bodyOsc.stop(now + 0.048);

    // 3. Short filtered noise burst for tactile click texture
    this.playNoiseBurst(ctx, now, 0.014, 2400 * pitchFactor, 0.18);
  }

  public playArcadeRelease(variant: 'red' | 'yellow' = 'yellow'): void {
    this.triggerHaptic(6);
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pitchFactor = variant === 'red' ? 0.96 : 1.04;

    const relOsc = ctx.createOscillator();
    const relGain = ctx.createGain();
    relOsc.type = 'triangle';
    relOsc.frequency.setValueAtTime(1250 * pitchFactor, now);
    relOsc.frequency.exponentialRampToValueAtTime(290 * pitchFactor, now + 0.015);

    relGain.gain.setValueAtTime(0.14, now);
    relGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

    relOsc.connect(relGain);
    relGain.connect(ctx.destination);
    relOsc.start(now);
    relOsc.stop(now + 0.02);

    this.playNoiseBurst(ctx, now, 0.01, 1750 * pitchFactor, 0.1);
  }

  public playPageFlip(): void {
    this.triggerHaptic(8);
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Soft air sweep of thick board page turning
    const bufferSize = Math.floor(ctx.sampleRate * 0.22);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(780, now + 0.09);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.21);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    // Gentle cardboard settle thump against tabletop stack
    const thumpOsc = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(118, now + 0.16);
    thumpOsc.frequency.exponentialRampToValueAtTime(48, now + 0.25);

    thumpGain.gain.setValueAtTime(0.15, now + 0.16);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    thumpOsc.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    thumpOsc.start(now + 0.16);
    thumpOsc.stop(now + 0.27);
  }

  private playNoiseBurst(
    ctx: AudioContext,
    startTime: number,
    duration: number,
    centerFreq: number,
    volume: number
  ): void {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = centerFreq;
    filter.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    whiteNoise.start(startTime);
  }
}

export const soundEngine = new SoundEngine();
