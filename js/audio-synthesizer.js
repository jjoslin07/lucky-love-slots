// ============================================================
// Web Audio API sound synthesizer
// Part of Bubu & Dudu Lucky Love Slots (load order matters - see HTML)
// ============================================================

/********************************************************************
 * 4. WEB AUDIO SYNTHESIZER (Cute Chimes, Boops & Fanfares)
 ********************************************************************/
class AudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, type = 'sine', duration = 0.12, delay = 0, gainVal = 0.12) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(gainVal, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch (e) {
      // Ignore audio context restrictions if not yet interacted
    }
  }

  playSpinStart() {
    // Ascending cute bubble arpeggio
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => this.playTone(n, 'triangle', 0.09, idx * 0.045, 0.1));
  }

  playReelStop(reelIndex) {
    // Soft woody kawaii pop per reel
    const pitches = [330, 392, 440];
    this.playTone(pitches[reelIndex] || 392, 'sine', 0.11, 0, 0.14);
  }

  playWin(isBigWin = false) {
    if (isBigWin) {
      // Mega love jackpot fanfare
      const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      chord.forEach((n, idx) => this.playTone(n, 'triangle', 0.28, idx * 0.08, 0.15));
    } else {
      // Cheerful win chime
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => this.playTone(n, 'sine', 0.2, idx * 0.07, 0.13));
    }
  }

  playBoop() {
    this.playTone(587.33, 'sine', 0.08, 0, 0.1);
    this.playTone(880, 'sine', 0.1, 0.06, 0.1);
  }

  playCoinTopUp() {
    [659.25, 783.99, 987.77, 1318.51].forEach((n, idx) =>
      this.playTone(n, 'triangle', 0.16, idx * 0.06, 0.12)
    );
  }
}
