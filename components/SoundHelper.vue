<template>
  <div style="display: none;"></div>
</template>

<script>
export default {
  name: 'SoundHelper',
  data() {
    return {
      audioContext: null,
    }
  },

  beforeDestroy() {
    if (this.audioContext) {
      this.audioContext.close();
    }
  },

  methods: {
    initAudio() {
      if (!this.audioContext) {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
    },
    
    playTone(frequency = 440, duration = 0.5, volume = 0.3, waveType = 'sine') {
      this.initAudio();
      
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = waveType;
      
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    },
    
    playChord(frequencies = [440, 550, 659], duration = 1, volume = 0.3, waveType = 'sine') {
      frequencies.forEach(freq => {
        this.playTone(freq, duration, volume / frequencies.length, waveType);
      });
    },
    
    playScale(baseFreq = 440, duration = 0.3, volume = 0.3, waveType = 'sine') {
      const scaleRatios = [1, 9/8, 5/4, 4/3, 3/2, 5/3, 15/8, 2];
      scaleRatios.forEach((ratio, index) => {
        setTimeout(() => {
          this.playTone(baseFreq * ratio, duration * 0.8, volume, waveType);
        }, index * duration * 200);
      });
    },
    
    playChirp(startFreq = 400, endFreq = 800, duration = 0.2, volume = 0.3) {
      this.initAudio();
      
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.setValueAtTime(startFreq, this.audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(endFreq, this.audioContext.currentTime + duration);
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + duration);
    },
    
    // Preset sounds
    beep() {
      this.playTone(800, 0.2, 0.3, 'sine');
    },
    
    boop() {
      this.playTone(200, 0.3, 0.4, 'square');
    },
    
    chirp() {
      this.playChirp(400, 800, 0.2, 0.3);
    },
    
    // UI feedback sounds
    success() {
      this.playChord([523, 659, 784], 0.5, 0.2, 'sine'); 
    },
    
    error() {
      this.playTone(150, 0.4, 0.3, 'square');
    },
    
    warning() {
      this.playTone(440, 0.1, 0.2, 'triangle');
      setTimeout(() => this.playTone(440, 0.1, 0.2, 'triangle'), 150);
    },
    
    notification() {
      this.playTone(880, 0.15, 0.2, 'sine');
      setTimeout(() => this.playTone(1108, 0.15, 0.15, 'sine'), 100);
    },
    
    click() {
      this.playTone(1200, 0.05, 0.1, 'square');
    },
    
    hover() {
      this.playTone(600, 0.03, 0.05, 'sine');
    },
    
    // Game-style sounds
    powerUp() {
      [261, 329, 392, 523, 659].forEach((freq, i) => {
        setTimeout(() => this.playTone(freq, 0.1, 0.15, 'square'), i * 50);
      });
    },
    
    powerDown() {
      [659, 523, 392, 329, 261].forEach((freq, i) => {
        setTimeout(() => this.playTone(freq, 0.1, 0.15, 'square'), i * 50);
      });
    },
    
    coin() {
      this.playTone(988, 0.1, 0.2, 'square');
      setTimeout(() => this.playTone(1319, 0.2, 0.15, 'square'), 100);
    },
    
    // Musical notes (4th octave)
    playNote(note = 'C', octave = 4, duration = 0.5, volume = 0.3, waveType = 'sine') {
      const noteFreqs = {
        'C': 261.63, 'C#': 277.18, 'Db': 277.18,
        'D': 293.66, 'D#': 311.13, 'Eb': 311.13,
        'E': 329.63, 'F': 349.23, 'F#': 369.99,
        'Gb': 369.99, 'G': 392.00, 'G#': 415.30,
        'Ab': 415.30, 'A': 440.00, 'A#': 466.16,
        'Bb': 466.16, 'B': 493.88
      };
      
      const baseFreq = noteFreqs[note.toUpperCase()];
      if (!baseFreq) return;
      
      const frequency = baseFreq * Math.pow(2, octave - 4);
      this.playTone(frequency, duration, volume, waveType);
    }
  },
  
  
}
</script>