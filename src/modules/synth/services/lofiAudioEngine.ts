import { LOFI_TRACKS, type ILofiTrack } from "../constants/tracks";

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private crackleSource: AudioBufferSourceNode | null = null;
  private crackleGain: GainNode | null = null;

  private schedulerId: number | null = null;
  private step = 0;
  private isRunning = false;
  private currentTrack: ILofiTrack = LOFI_TRACKS[0];
  private volume = 0.65;
  private warmthHz = 2200;
  private vinylEnabled = true;
  private onStepChange: ((step: number) => void) | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = "lowpass";
      this.filterNode.frequency.value = this.warmthHz;
      this.filterNode.Q.value = 0.8;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private startVinylCrackle() {
    if (!this.ctx || !this.filterNode || !this.vinylEnabled) return;
    this.stopVinylCrackle();

    const length = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Sparse vinyl dust pops + subtle warm hiss
      const pop = Math.random() > 0.9985 ? (Math.random() * 2 - 1) * 0.45 : 0;
      const hiss = (Math.random() * 2 - 1) * 0.015;
      data[i] = pop + hiss;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 1800;
    bandpass.Q.value = 0.7;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.25;

    src.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(this.filterNode);
    src.start();

    this.crackleSource = src;
    this.crackleGain = gain;
  }

  private stopVinylCrackle() {
    if (this.crackleSource) {
      try {
        this.crackleSource.stop();
        this.crackleSource.disconnect();
      } catch {
        // Ignore stop errors
      }
      this.crackleSource = null;
    }
    if (this.crackleGain) {
      this.crackleGain.disconnect();
      this.crackleGain = null;
    }
  }

  private playChord(notes: number[], durationSec: number, time: number) {
    if (!this.ctx || !this.filterNode) return;
    for (const midi of notes) {
      const freq = midiToFreq(midi);
      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      oscA.type = "triangle";
      oscB.type = "sine";
      oscA.frequency.setValueAtTime(freq, time);
      oscB.frequency.setValueAtTime(freq * 1.003, time); // Gentle lo-fi detune

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.055, time + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, time + durationSec);

      oscA.connect(gain);
      oscB.connect(gain);
      gain.connect(this.filterNode);

      oscA.start(time);
      oscB.start(time);
      oscA.stop(time + durationSec + 0.05);
      oscB.stop(time + durationSec + 0.05);
    }
  }

  private playBass(midi: number, durationSec: number, time: number) {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, time + durationSec);

    osc.connect(gain);
    gain.connect(this.filterNode);
    osc.start(time);
    osc.stop(time + durationSec + 0.05);
  }

  private playBell(midi: number, time: number) {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.05, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.55);

    osc.connect(gain);
    gain.connect(this.filterNode);
    osc.start(time);
    osc.stop(time + 0.6);
  }

  private playKick(time: number) {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);

    osc.connect(gain);
    gain.connect(this.filterNode);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private playSnare(time: number) {
    if (!this.ctx || !this.filterNode || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, time);
    filter.Q.value = 0.9;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.14, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.filterNode);

    src.start(time);
    src.stop(time + 0.17);
  }

  private playHat(time: number, accent = false) {
    if (!this.ctx || !this.filterNode || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(6500, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(accent ? 0.06 : 0.03, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.filterNode);

    src.start(time);
    src.stop(time + 0.06);
  }

  private triggerStep() {
    if (!this.ctx || !this.isRunning) return;
    const stepInBar = this.step % 16;
    const barIndex = Math.floor(this.step / 16) % this.currentTrack.chords.length;
    const sixteenthSec = 60 / this.currentTrack.bpm / 4;
    // Subtle lo-fi swing on odd 16th steps
    const swingOffset = stepInBar % 2 === 1 ? sixteenthSec * 0.12 : 0;
    const time = this.ctx.currentTime + 0.03 + swingOffset;

    if (stepInBar === 0) {
      this.playChord(
        this.currentTrack.chords[barIndex],
        sixteenthSec * 15,
        time,
      );
      this.playBass(
        this.currentTrack.bass[barIndex],
        sixteenthSec * 7.5,
        time,
      );
    }

    if (stepInBar === 10) {
      this.playBass(
        this.currentTrack.bass[barIndex],
        sixteenthSec * 5,
        time,
      );
    }

    // Boom-bap lo-fi drum groove
    if (stepInBar === 0 || stepInBar === 7 || stepInBar === 10) {
      this.playKick(time);
    }
    if (stepInBar === 4 || stepInBar === 12) {
      this.playSnare(time);
    }
    if (stepInBar % 2 === 0) {
      this.playHat(time, stepInBar % 4 === 0);
    }

    // Sparse delicate bell lead
    if (
      (stepInBar === 3 || stepInBar === 9 || stepInBar === 14) &&
      Math.random() > 0.32
    ) {
      const pool = this.currentTrack.leadPool;
      const note = pool[(this.step + barIndex) % pool.length];
      this.playBell(note, time);
    }

    this.onStepChange?.(stepInBar);
    this.step = (this.step + 1) % (16 * this.currentTrack.chords.length);
  }

  async play(trackIndex?: number) {
    if (typeof trackIndex === "number") {
      this.currentTrack = LOFI_TRACKS[trackIndex] || LOFI_TRACKS[0];
    }
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (this.isRunning) {
      this.restartScheduler();
      return;
    }

    this.isRunning = true;
    this.startVinylCrackle();
    this.restartScheduler();
  }

  private restartScheduler() {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
    }
    const sixteenthMs = (60 / this.currentTrack.bpm / 4) * 1000;
    this.triggerStep();
    this.schedulerId = window.setInterval(() => {
      this.triggerStep();
    }, sixteenthMs);
  }

  pause() {
    this.isRunning = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    this.stopVinylCrackle();
  }

  setTrack(trackIndex: number) {
    this.currentTrack = LOFI_TRACKS[trackIndex] || LOFI_TRACKS[0];
    this.step = 0;
    if (this.isRunning) {
      this.restartScheduler();
    }
  }

  setVolume(vol: number) {
    this.volume = Math.min(1, Math.max(0, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.03,
      );
    }
  }

  setWarmthHz(hz: number) {
    this.warmthHz = Math.min(6500, Math.max(500, hz));
    if (this.filterNode && this.ctx) {
      this.filterNode.frequency.setTargetAtTime(
        this.warmthHz,
        this.ctx.currentTime,
        0.04,
      );
    }
  }

  setVinylEnabled(enabled: boolean) {
    this.vinylEnabled = enabled;
    if (!this.isRunning) return;
    if (enabled) {
      this.startVinylCrackle();
    } else {
      this.stopVinylCrackle();
    }
  }

  setStepListener(cb: ((step: number) => void) | null) {
    this.onStepChange = cb;
  }

  getFrequencyData(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser || !this.isRunning) return false;
    this.analyser.getByteFrequencyData(target);
    return true;
  }
}

export const lofiAudioEngine = new LofiAudioEngine();
