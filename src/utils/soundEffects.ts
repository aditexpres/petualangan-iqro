// Web Audio API & Offline Audio Player for Iqro Kids Game

class SoundManager {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean = true;
  private currentAudio: HTMLAudioElement | null = null;
  private currentAudioCleanup: (() => void) | null = null;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public stopAll() {
    if (this.currentAudioCleanup) {
      this.currentAudioCleanup();
      this.currentAudioCleanup = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    if (!enabled) {
      this.stopAll();
    }
  }

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  // Play button click pop sound
  public playClick() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // ignore
    }
  }

  // Play correct answer sound: happy ascending chord chime
  public playCorrect() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + idx * 0.09);

        const startTime = this.ctx!.currentTime + idx * 0.09;
        gain.gain.setValueAtTime(0.25, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.35);
      });
    } catch {
      // ignore
    }
  }

  // Play wrong answer sound: gentle and non-intimidating for kids
  public playWrong() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch {
      // ignore
    }
  }

  // Play level victory fanfare
  public playVictory() {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const melody = [
        { note: 523.25, duration: 0.15 }, // C5
        { note: 659.25, duration: 0.15 }, // E5
        { note: 783.99, duration: 0.15 }, // G5
        { note: 1046.50, duration: 0.4 }, // C6
      ];

      let delay = 0;
      melody.forEach(({ note, duration }) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, this.ctx!.currentTime + delay);

        const startTime = this.ctx!.currentTime + delay;
        gain.gain.setValueAtTime(0.3, startTime);
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(startTime);
        osc.stop(startTime + duration);

        delay += duration * 0.9;
      });
    } catch {
      // ignore
    }
  }

  // Play star earned chime
  public playStar(starIndex: number = 0) {
    if (!this.soundEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const freqs = [659.25, 783.99, 1046.50];
      const freq = freqs[starIndex % freqs.length];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch {
      // ignore
    }
  }

  // Play question audio: bundled offline Arabic MP3 with SpeechSynthesis fallback
  public async playArabicAudio(questionId?: string, arabicText?: string, fallbackLatin?: string): Promise<void> {
    if (!this.soundEnabled) return;
    this.initContext();

    // Stop currently playing audio if any
    this.stopAll();

    // 1. Primary: Bundled local offline Arabic MP3 file (only when a verified pre-recorded base ID starting with q- is present)
    if (questionId && questionId.startsWith('q-')) {
      let wasCancelled = false;
      try {
        const audio = new Audio(`audio/${questionId}.mp3`);
        this.currentAudio = audio;
        await new Promise<void>((resolve, reject) => {
          this.currentAudioCleanup = () => {
            wasCancelled = true;
            audio.onended = null;
            audio.onerror = null;
            resolve();
          };
          audio.onended = () => {
            this.currentAudioCleanup = null;
            resolve();
          };
          audio.onerror = (err) => {
            this.currentAudioCleanup = null;
            reject(err);
          };
          audio.play().catch((err) => {
            this.currentAudioCleanup = null;
            reject(err);
          });
        });
        return;
      } catch {
        if (wasCancelled) return;
        // Local file not available, continue to SpeechSynthesis
      }
    }

    // 2. Fallback: SpeechSynthesis with clean Arabic text and Indonesian phonetic fallback
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const cleanArabic = (arabicText || '').replace(/\s*\([^)]*\)/g, '').trim();
      const cleanLatin = (fallbackLatin || '').replace(/\s*\([^)]*\)/g, '').replace(/\s*-\s*/g, ', ').trim();

      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find(v => v.lang.startsWith('ar'));
      const idVoice = voices.find(v => v.lang.startsWith('id'));

      if (cleanArabic) {
        const utterance = new SpeechSynthesisUtterance(cleanArabic);
        utterance.lang = 'ar-SA';
        if (arabicVoice) utterance.voice = arabicVoice;
        utterance.rate = 0.75;

        utterance.onerror = () => {
          if (cleanLatin) {
            const latUtterance = new SpeechSynthesisUtterance(cleanLatin);
            latUtterance.lang = 'id-ID';
            if (idVoice) latUtterance.voice = idVoice;
            latUtterance.rate = 0.85;
            window.speechSynthesis.speak(latUtterance);
          }
        };

        window.speechSynthesis.speak(utterance);
      } else if (cleanLatin) {
        const utterance = new SpeechSynthesisUtterance(cleanLatin);
        utterance.lang = 'id-ID';
        if (idVoice) utterance.voice = idVoice;
        utterance.rate = 0.85;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // ignore
    }
  }

  // Speak Indonesian cheering/feedback for kids
  public speakPraise(praiseType: 'great' | 'tryAgain') {
    if (!this.soundEnabled || !('speechSynthesis' in window)) return;
    try {
      const phrases = praiseType === 'great' 
        ? ['Masya Allah, Hebat!', 'Pintar sekali!', 'Alhamdulillah, Benar!', 'Luar biasa!']
        : ['Ayo coba lagi ya!', 'Hampir benar, semangat!'];
      const text = phrases[Math.floor(Math.random() * phrases.length)];

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 1.0;
      utterance.pitch = 1.2;

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang.startsWith('id'));
      if (idVoice) {
        utterance.voice = idVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch {
      // ignore
    }
  }
}

export const soundManager = new SoundManager();
