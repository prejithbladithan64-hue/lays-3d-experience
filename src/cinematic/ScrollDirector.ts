/**
 * Synthesizes a subtle, crisp foil-packet crinkle accent using Web Audio API
 * strictly in response to user-initiated unmute + playback/scrubbing.
 */
export class CrinkleAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = true;
  private lastShakeTriggered: 0 | 1 | 2 = 0;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (!muted) {
      this.ensureContext();
    }
  }

  public resetShakes(): void {
    this.lastShakeTriggered = 0;
  }

  public triggerIfShakeChanged(shakeIndex: 0 | 1 | 2): void {
    if (shakeIndex === 0) {
      this.lastShakeTriggered = 0;
      return;
    }
    if (shakeIndex !== this.lastShakeTriggered) {
      this.lastShakeTriggered = shakeIndex;
      if (!this.muted) {
        this.playCrinkleBurst();
      }
    }
  }

  private ensureContext(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
  }

  private playCrinkleBurst(): void {
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const duration = 0.095;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.pow(1 - i / bufferSize, 2.2);
      const crackle = Math.random() > 0.72 ? (Math.random() * 2 - 1) : (Math.random() * 2 - 1) * 0.25;
      data[i] = crackle * env * 0.55;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(3400, now);
    bandpass.Q.setValueAtTime(1.6, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
  }
}
