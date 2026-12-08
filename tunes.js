// 20 Built-in Synthesized Notification Tunes using Web Audio API
// Zero external MP3 dependencies — works 100% offline and on GitHub Pages!

const DEFAULT_TUNES = [
  { id: "tune_01", name: "01. Morning Chime", notes: [523.25, 659.25, 783.99, 1046.50], type: "sine", tempo: 0.16 },
  { id: "tune_02", name: "02. Gentle Harp", notes: [440, 554.37, 659.25, 880, 1108.73], type: "triangle", tempo: 0.14 },
  { id: "tune_03", name: "03. Digital Beep", notes: [880, 880, 1174.66], type: "square", tempo: 0.12 },
  { id: "tune_04", name: "04. Crystal Bell", notes: [1046.5, 1318.5, 1567.98], type: "sine", tempo: 0.22 },
  { id: "tune_05", name: "05. Sunrise Marimba", notes: [392, 493.88, 587.33, 783.99], type: "triangle", tempo: 0.15 },
  { id: "tune_06", name: "06. Urgent Pulse", notes: [987.77, 783.99, 987.77, 783.99], type: "sawtooth", tempo: 0.13 },
  { id: "tune_07", name: "07. Zen Flute", notes: [587.33, 659.25, 880, 783.99], type: "sine", tempo: 0.25 },
  { id: "tune_08", name: "08. Retro Arcade", notes: [523.25, 659.25, 783.99, 659.25, 1046.5], type: "square", tempo: 0.10 },
  { id: "tune_09", name: "09. Soft Piano", notes: [329.63, 392.00, 493.88, 659.25], type: "triangle", tempo: 0.20 },
  { id: "tune_10", name: "10. Cosmic Ping", notes: [1200, 900, 1500], type: "sine", tempo: 0.15 },
  { id: "tune_11", name: "11. Classic Alarm", notes: [800, 1000, 800, 1000, 800], type: "square", tempo: 0.11 },
  { id: "tune_12", name: "12. Temple Bell", notes: [659.25, 987.77, 1318.51], type: "sine", tempo: 0.30 },
  { id: "tune_13", name: "13. Joyful Triad", notes: [440, 554.37, 659.25, 880], type: "triangle", tempo: 0.13 },
  { id: "tune_14", name: "14. Echo Drop", notes: [783.99, 587.33, 440, 392], type: "sine", tempo: 0.18 },
  { id: "tune_15", name: "15. Cyber Alert", notes: [600, 900, 1200, 1500], type: "sawtooth", tempo: 0.09 },
  { id: "tune_16", name: "16. Breeze Chime", notes: [698.46, 880, 1046.5, 1396.91], type: "sine", tempo: 0.19 },
  { id: "tune_17", name: "17. Double Knock", notes: [300, 450, 300, 450], type: "triangle", tempo: 0.14 },
  { id: "tune_18", name: "18. Starlight", notes: [987.77, 1174.66, 1479.98, 1975.53], type: "sine", tempo: 0.17 },
  { id: "tune_19", name: "19. Focus Ping", notes: [523.25, 783.99, 1046.5], type: "triangle", tempo: 0.16 },
  { id: "tune_20", name: "20. Grand Finale", notes: [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98], type: "sine", tempo: 0.12 }
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.customAudioElement = null;
    this.alarmInterval = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playBuiltInTune(tuneId) {
    this.initContext();
    const tune = DEFAULT_TUNES.find(t => t.id === tuneId) || DEFAULT_TUNES[0];
    const now = this.ctx.currentTime;

    tune.notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = tune.type;
      osc.frequency.setValueAtTime(freq, now + idx * tune.tempo);

      gain.gain.setValueAtTime(0.001, now + idx * tune.tempo);
      gain.gain.exponentialRampToValueAtTime(0.28, now + idx * tune.tempo + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (idx + 1) * tune.tempo + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + idx * tune.tempo);
      osc.stop(now + (idx + 1) * tune.tempo + 0.1);
    });
  }

  playTuneOnce(tuneId, customAudioDataUrl) {
    this.stopAll();
    if (customAudioDataUrl) {
      this.customAudioElement = new Audio(customAudioDataUrl);
      this.customAudioElement.play().catch(() => {
        this.playBuiltInTune(tuneId);
      });
    } else {
      this.playBuiltInTune(tuneId);
    }
  }

  startAlarmLoop(tuneId, customAudioDataUrl, englishSpeechText, enableVoice) {
    this.stopAll();

    // Speak English notification clearly
    if (enableVoice && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(englishSpeechText);
      utterance.lang = "en-US";
      utterance.rate = 0.98;
      window.speechSynthesis.speak(utterance);
    }

    if (customAudioDataUrl) {
      this.customAudioElement = new Audio(customAudioDataUrl);
      this.customAudioElement.loop = true;
      this.customAudioElement.play().catch(() => {
        this.playBuiltInTune(tuneId);
      });
    } else {
      this.playBuiltInTune(tuneId);
      this.alarmInterval = setInterval(() => {
        this.playBuiltInTune(tuneId);
      }, 2200);
    }
  }

  stopAll() {
    if (this.alarmInterval) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
    if (this.customAudioElement) {
      this.customAudioElement.pause();
      this.customAudioElement.currentTime = 0;
      this.customAudioElement = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }
}

window.soundEngine = new SoundEngine();
