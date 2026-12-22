// Web Audio API Arcade Racing Synthesizer (zero external audio dependencies)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private musicEnabled = true;
  private musicTimer: number | null = null;
  private stepIdx = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopMusic();
    } else if (this.musicEnabled) {
      this.startMusic();
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopMusic();
    } else if (!this.muted) {
      this.startMusic();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainVal = 0.08,
    delay = 0,
    slideToFreq?: number
  ) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideToFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(540, 0.06, 'triangle', 0.07, 0, 700);
  }

  public playStartJingle() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.11, 'square', 0.055, i * 0.075);
    });
  }

  public playCountdownBeep(isGo: boolean) {
    if (isGo) {
      this.playTone(880, 0.18, 'square', 0.08, 0);
      this.playTone(1174.66, 0.28, 'triangle', 0.09, 0.06);
      this.playTone(220, 0.3, 'sawtooth', 0.045, 0.02, 520);
    } else {
      this.playTone(440, 0.13, 'square', 0.065, 0);
    }
  }

  public playTurboBoost(streak: number) {
    const boostPitch = Math.min(streak, 6) * 32;
    this.playTone(260 + boostPitch, 0.22, 'sawtooth', 0.05, 0, 620 + boostPitch);
    this.playTone(523.25 + boostPitch, 0.1, 'triangle', 0.085, 0.02);
    this.playTone(659.25 + boostPitch, 0.12, 'triangle', 0.085, 0.09);
    this.playTone(783.99 + boostPitch, 0.18, 'triangle', 0.09, 0.16);
  }

  public playSkidWrong() {
    this.playTone(300, 0.16, 'sawtooth', 0.055, 0, 175);
    this.playTone(220, 0.22, 'triangle', 0.06, 0.12, 145);
  }

  public playFinishFanfare(placement: 1 | 2 | 3 | 4) {
    if (placement === 1) {
      const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.09, 0.18, 0.28, 0.42, 0.52];
      const durs = [0.1, 0.1, 0.1, 0.16, 0.1, 0.35];
      melody.forEach((f, i) => {
        this.playTone(f, durs[i], 'square', 0.065, times[i]);
        this.playTone(f / 2, durs[i], 'triangle', 0.055, times[i]);
      });
    } else if (placement <= 3) {
      const melody = [440, 554.37, 659.25, 880];
      melody.forEach((f, i) => {
        this.playTone(f, 0.18, 'triangle', 0.08, i * 0.1);
      });
    } else {
      const melody = [392, 440, 523.25];
      melody.forEach((f, i) => {
        this.playTone(f, 0.18, 'triangle', 0.07, i * 0.12);
      });
    }
  }

  public startMusic() {
    if (this.muted || !this.musicEnabled || typeof window === 'undefined') return;
    if (this.musicTimer !== null) return;

    // Energetic, light arcade racing groove (C major / G major loop)
    const lead: (number | null)[] = [
      523.25, null, 659.25, 783.99, 880.0, null, 783.99, 659.25,
      587.33, null, 698.46, 880.0, 783.99, null, 659.25, null,
      523.25, null, 659.25, 783.99, 1046.5, null, 880.0, 783.99,
      698.46, 659.25, 587.33, 493.88, 523.25, null, null, null,
    ];
    const bass: (number | null)[] = [
      130.81, null, 196.0, null, 130.81, null, 196.0, null,
      146.83, null, 220.0, null, 196.0, null, 146.83, null,
      130.81, null, 196.0, null, 174.61, null, 220.0, null,
      196.0, null, 146.83, null, 130.81, null, 196.0, null,
    ];

    this.musicTimer = window.setInterval(() => {
      if (this.muted || !this.musicEnabled) return;
      const idx = this.stepIdx % lead.length;
      const leadNote = lead[idx];
      const bassNote = bass[idx];
      if (leadNote) {
        this.playTone(leadNote, 0.13, 'square', 0.018);
      }
      if (bassNote) {
        this.playTone(bassNote, 0.15, 'triangle', 0.028);
      }
      this.stepIdx = (this.stepIdx + 1) % lead.length;
    }, 165);
  }

  public stopMusic() {
    if (this.musicTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
