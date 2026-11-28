import type { MusicTrack, SfxName } from '../types/game';

interface TrackPattern {
  tempo: number;
  wave: OscillatorType;
  bassWave: OscillatorType;
  melody: number[];
  bass: number[];
}

const TRACKS: Record<MusicTrack, TrackPattern> = {
  title: {
    tempo: 134,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33],
    bass: [130.81, 0, 196.0, 0, 174.61, 0, 196.0, 146.83],
  },
  map: {
    tempo: 114,
    wave: 'sine',
    bassWave: 'triangle',
    melody: [440, 523.25, 659.25, 587.33, 523.25, 493.88, 392, 440],
    bass: [110, 0, 164.81, 0, 130.81, 0, 146.83, 0],
  },
  dojo: {
    tempo: 94,
    wave: 'triangle',
    bassWave: 'sine',
    melody: [440, 493.88, 587.33, 659.25, 880, 659.25, 587.33, 493.88],
    bass: [110, 0, 146.83, 0, 164.81, 0, 146.83, 0],
  },
  lab: {
    tempo: 140,
    wave: 'square',
    bassWave: 'triangle',
    melody: [587.33, 659.25, 739.99, 880, 739.99, 659.25, 587.33, 493.88],
    bass: [146.83, 146.83, 220, 0, 185, 0, 196, 146.83],
  },
  boss: {
    tempo: 164,
    wave: 'sawtooth',
    bassWave: 'square',
    melody: [329.63, 392.0, 440, 493.88, 440, 392.0, 349.23, 329.63],
    bass: [82.41, 82.41, 98.0, 82.41, 110.0, 98.0, 87.31, 82.41],
  },
  final_boss: {
    tempo: 178,
    wave: 'sawtooth',
    bassWave: 'square',
    melody: [293.66, 349.23, 440, 523.25, 587.33, 523.25, 466.16, 440],
    bass: [73.42, 73.42, 87.31, 73.42, 110.0, 116.54, 110.0, 73.42],
  },
  exam_zen: {
    tempo: 78,
    wave: 'sine',
    bassWave: 'sine',
    melody: [392.0, 0, 440.0, 0, 523.25, 0, 493.88, 0],
    bass: [130.81, 0, 0, 0, 146.83, 0, 0, 0],
  },
  twist: {
    tempo: 152,
    wave: 'sawtooth',
    bassWave: 'triangle',
    melody: [311.13, 293.66, 311.13, 369.99, 349.23, 311.13, 277.18, 293.66],
    bass: [77.78, 0, 73.42, 0, 92.5, 0, 77.78, 69.3],
  },
};

class AudioManagerImpl {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private musicVolume = 0.22;
  private sfxVolume = 0.45;
  private currentTrack: MusicTrack | null = null;
  private loopTimer: number | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSettings(enabled: boolean, musicVolume: number, sfxVolume: number) {
    this.enabled = enabled;
    this.musicVolume = Math.max(0, Math.min(1, musicVolume));
    this.sfxVolume = Math.max(0, Math.min(1, sfxVolume));
    if (!enabled || this.musicVolume <= 0.001) {
      this.stopMusic();
    } else if (this.currentTrack && this.loopTimer === null) {
      const track = this.currentTrack;
      this.currentTrack = null;
      this.playMusic(track);
    }
  }

  private playTone(
    freq: number,
    durationSec: number,
    wave: OscillatorType,
    volume: number,
    delaySec = 0,
    endFreq?: number,
  ) {
    const ctx = this.ensureContext();
    if (!ctx || freq <= 0 || volume <= 0.001) return;
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public playMusic(track: MusicTrack) {
    if (this.currentTrack === track && this.loopTimer !== null) return;
    this.stopMusic();
    this.currentTrack = track;
    if (!this.enabled || this.musicVolume <= 0.001 || typeof window === 'undefined') return;

    const pattern = TRACKS[track];
    const stepMs = Math.round((60 / pattern.tempo) * 500);
    this.step = 0;

    this.loopTimer = window.setInterval(() => {
      if (document.hidden || !this.enabled || this.musicVolume <= 0.001) return;
      const idx = this.step % pattern.melody.length;
      const m = pattern.melody[idx];
      const b = pattern.bass[idx];
      const v = this.musicVolume * 0.14;
      if (m > 0) this.playTone(m, (stepMs / 1000) * 0.85, pattern.wave, v);
      if (b > 0) this.playTone(b, (stepMs / 1000) * 0.9, pattern.bassWave, v * 0.9);
      this.step += 1;
    }, stepMs);
  }

  public stopMusic() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public playComboCorrect(combo: number) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const f = scale[Math.min(scale.length - 1, Math.max(0, combo))];
    const v = this.sfxVolume * 0.25;
    this.playTone(f, 0.12, 'triangle', v);
    this.playTone(f * 1.25, 0.16, 'triangle', v, 0.08);
  }

  public playSfx(name: SfxName) {
    if (!this.enabled || this.sfxVolume <= 0.001) return;
    const v = this.sfxVolume * 0.24;
    switch (name) {
      case 'click':
        this.playTone(620, 0.045, 'triangle', v * 0.7, 0, 780);
        break;
      case 'talk':
        this.playTone(340 + Math.random() * 140, 0.04, 'square', v * 0.35);
        break;
      case 'correct':
        this.playTone(523.25, 0.1, 'triangle', v);
        this.playTone(659.25, 0.12, 'triangle', v, 0.07);
        this.playTone(783.99, 0.18, 'triangle', v, 0.14);
        break;
      case 'wrong':
        this.playTone(230, 0.14, 'sawtooth', v * 0.85, 0, 155);
        this.playTone(170, 0.2, 'sawtooth', v * 0.85, 0.12, 110);
        break;
      case 'gong':
        this.playTone(196, 0.55, 'triangle', v * 1.1, 0, 146.83);
        this.playTone(392, 0.38, 'sine', v * 0.65, 0.02, 293.66);
        break;
      case 'overdrive':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          this.playTone(f, 0.14, 'sawtooth', v * 0.9, i * 0.055);
        });
        break;
      case 'hit_boss':
        this.playTone(160, 0.14, 'sawtooth', v * 1.1, 0, 62);
        this.playTone(520, 0.09, 'square', v * 0.6, 0.03, 210);
        break;
      case 'hit_player':
        this.playTone(190, 0.18, 'sawtooth', v, 0, 82);
        break;
      case 'star':
        this.playTone(880, 0.11, 'sine', v);
        this.playTone(1174.66, 0.18, 'sine', v, 0.08);
        break;
      case 'unlock':
        [440, 554.37, 659.25, 880].forEach((f, i) => this.playTone(f, 0.14, 'triangle', v, i * 0.065));
        break;
      case 'plot_twist':
        this.playTone(220, 0.28, 'sawtooth', v * 1.1, 0, 110);
        this.playTone(233.08, 0.35, 'sawtooth', v * 1.0, 0.18, 98);
        break;
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
          this.playTone(f, i === 3 ? 0.38 : 0.13, 'triangle', v, i * 0.1),
        );
        break;
      case 'aion_chirp':
        this.playTone(680, 0.07, 'sine', v * 0.9, 0, 980);
        this.playTone(880, 0.09, 'sine', v * 0.9, 0.07, 1240);
        break;
      case 'shield':
        this.playTone(392, 0.15, 'sine', v, 0, 622);
        break;
      case 'laser':
        this.playTone(1200, 0.14, 'sawtooth', v * 0.7, 0, 240);
        break;
      case 'tick':
        this.playTone(820, 0.03, 'square', v * 0.45);
        break;
      case 'easter_egg':
        [659.25, 783.99, 987.77, 1318.5].forEach((f, i) =>
          this.playTone(f, 0.12, 'sine', v, i * 0.06),
        );
        break;
      case 'stamp':
        this.playTone(140, 0.09, 'square', v, 0, 70);
        break;
      case 'whoosh':
        this.playTone(460, 0.15, 'triangle', v * 0.65, 0, 140);
        break;
      case 'level_up':
        [440, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
          this.playTone(f, 0.16, 'triangle', v, i * 0.075),
        );
        break;
    }
  }
}

export const AudioManager = new AudioManagerImpl();
