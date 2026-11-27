/**
 * Synthesizes an authentic, subtle 28,800 vph (8 beats/sec) Swiss lever escapement
 * acoustic tick via Web Audio API without external audio files.
 */
export class EscapementSoundEngine {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private isTick = true;
  private speedMultiplier = 1;

  public start(speedMultiplier = 1) {
    if (typeof window === "undefined") return;
    this.speedMultiplier = speedMultiplier;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.scheduleNext();
  }

  public setSpeed(multiplier: number) {
    this.speedMultiplier = Math.max(0.15, multiplier);
  }

  public stop() {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  private scheduleNext() {
    this.stop();
    // 4 Hz = 8 beats/sec = 125ms interval at 1.0x
    const intervalMs = 125 / this.speedMultiplier;
    this.triggerBeat();
    this.timerId = window.setTimeout(() => {
      this.scheduleNext();
    }, intervalMs);
  }

  private triggerBeat() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    // Alternating subtle "tick" and "tock" resonance of impulse jewel
    const baseFreq = this.isTick ? 2850 : 2420;
    this.isTick = !this.isTick;

    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.016);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(baseFreq, now);
    filter.Q.setValueAtTime(3.2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.025);
  }
}
