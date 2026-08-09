// FOSS (Festival of Sound & Speed) Procedural Web Audio Engine
// Real synthesized DJ EDM beats & V10/V12 Supercar Engine Revs (Zero external audio samples required)

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isDjPlaying: boolean = false;

  // DJ Synth Nodes
  private djTimer: number | null = null;
  private djStep: number = 0;
  private djGainNode: GainNode | null = null;

  public init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();
  }

  // -------------------------------------------------------------
  // 1. DJ EDM BEAT SYNTHESIZER (128 BPM Procedural Electronic Track)
  // -------------------------------------------------------------
  public toggleDjBeats(): boolean {
    this.init();
    if (!this.ctx) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isDjPlaying) {
      this.stopDjBeats();
    } else {
      this.startDjBeats();
    }

    return this.isDjPlaying;
  }

  public startDjBeats() {
    if (!this.ctx || this.isDjPlaying) return;

    this.isDjPlaying = true;
    this.djGainNode = this.ctx.createGain();
    this.djGainNode.gain.setValueAtTime(0.12, this.ctx.currentTime);
    this.djGainNode.connect(this.ctx.destination);

    this.djStep = 0;
    // 128 BPM -> 16th note interval = (60 / 128) / 4 = 117.1875 ms
    const stepDuration = (60 / 128) / 4;

    this.djTimer = window.setInterval(() => {
      this.playDj16thStep();
    }, stepDuration * 1000);
  }

  private playDj16thStep() {
    if (!this.ctx || !this.djGainNode) return;
    const now = this.ctx.currentTime;
    const step = this.djStep % 16;

    // 1. KICK DRUM (Steps 0, 4, 8, 12 - 4-on-the-floor EDM kick)
    if (step % 4 === 0) {
      const kickOsc = this.ctx.createOscillator();
      const kickGain = this.ctx.createGain();
      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(150, now);
      kickOsc.frequency.exponentialRampToValueAtTime(35, now + 0.08);

      kickGain.gain.setValueAtTime(0.7, now);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      kickOsc.connect(kickGain);
      kickGain.connect(this.djGainNode);
      kickOsc.start(now);
      kickOsc.stop(now + 0.12);
    }

    // 2. HI-HAT (Steps 2, 6, 10, 14 - Off-beat open/closed hat)
    if (step % 2 === 2) {
      const bufferSize = this.ctx.sampleRate * 0.04;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const hatFilter = this.ctx.createBiquadFilter();
      hatFilter.type = 'highpass';
      hatFilter.frequency.setValueAtTime(7000, now);

      const hatGain = this.ctx.createGain();
      hatGain.gain.setValueAtTime(0.2, now);
      hatGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      whiteNoise.connect(hatFilter);
      hatFilter.connect(hatGain);
      hatGain.connect(this.djGainNode);
      whiteNoise.start(now);
    }

    // 3. EDM SUB BASSLINE (Pulsing synth note)
    if (step % 2 === 0) {
      const bassNotes = [55, 55, 65.41, 55, 58.27, 55, 65.41, 73.42]; // A1, C2, Bb1, D2
      const noteFreq = bassNotes[(Math.floor(this.djStep / 2)) % bassNotes.length];

      const bassOsc = this.ctx.createOscillator();
      const bassFilter = this.ctx.createBiquadFilter();
      const bassGain = this.ctx.createGain();

      bassOsc.type = 'sawtooth';
      bassOsc.frequency.setValueAtTime(noteFreq, now);

      bassFilter.type = 'lowpass';
      bassFilter.frequency.setValueAtTime(450, now);
      bassFilter.Q.setValueAtTime(6, now);

      bassGain.gain.setValueAtTime(0.25, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(this.djGainNode);

      bassOsc.start(now);
      bassOsc.stop(now + 0.15);
    }

    // 4. EDM LEAD SYNTH STAB (Steps 0, 3, 6, 10, 12 - Arpeggiated melody)
    if ([0, 3, 6, 10, 12].includes(step)) {
      const leadNotes = [220, 261.63, 329.63, 392.00, 440.00]; // A3, C4, E4, G4, A4
      const freq = leadNotes[step % leadNotes.length];

      const leadOsc = this.ctx.createOscillator();
      const leadGain = this.ctx.createGain();

      leadOsc.type = 'square';
      leadOsc.frequency.setValueAtTime(freq, now);

      leadGain.gain.setValueAtTime(0.08, now);
      leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      leadOsc.connect(leadGain);
      leadGain.connect(this.djGainNode);
      leadOsc.start(now);
      leadOsc.stop(now + 0.1);
    }

    this.djStep++;
  }

  public stopDjBeats() {
    if (this.djTimer !== null) {
      clearInterval(this.djTimer);
      this.djTimer = null;
    }
    if (this.djGainNode && this.ctx) {
      this.djGainNode.gain.setValueAtTime(this.djGainNode.gain.value, this.ctx.currentTime);
      this.djGainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.3);
    }
    this.isDjPlaying = false;
  }

  // -------------------------------------------------------------
  // 2. SUPERCAR ENGINE REV SOUND SYNTHESIZER
  // -------------------------------------------------------------
  public triggerEngineRev() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    // V10 / V12 Dual Sawtooth engine hum
    osc1.type = 'sawtooth';
    osc2.type = 'square';

    // Idle at 90Hz (~1200 RPM) -> Rev up to 480Hz (~7500 RPM) -> Drop back
    osc1.frequency.setValueAtTime(90, now);
    osc1.frequency.linearRampToValueAtTime(450, now + 0.6);
    osc1.frequency.exponentialRampToValueAtTime(110, now + 1.6);

    osc2.frequency.setValueAtTime(92, now);
    osc2.detune.setValueAtTime(15, now);
    osc2.frequency.linearRampToValueAtTime(458, now + 0.6);
    osc2.frequency.exponentialRampToValueAtTime(112, now + 1.6);

    // Throttle filter opening up
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.linearRampToValueAtTime(2800, now + 0.6);
    filter.frequency.exponentialRampToValueAtTime(400, now + 1.6);
    filter.Q.setValueAtTime(5, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.6);
    osc2.stop(now + 1.6);
  }

  // -------------------------------------------------------------
  // 3. UI CLICK & FEEDBACK SOUNDS
  // -------------------------------------------------------------
  public playClickSound() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  public getIsDjPlaying(): boolean {
    return this.isDjPlaying;
  }
}

export const audioEngine = new AudioEngine();
