
class SoundSystem {
  private audioContext: AudioContext | null = null;
  private sounds: Map<string, AudioBuffer> = new Map();
  private isEnabled: boolean = true;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  constructor() {
    this.init();
  }

  private async init() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Create gain nodes for different audio types
      this.ambientGain = this.audioContext.createGain();
      this.sfxGain = this.audioContext.createGain();
      
      this.ambientGain.connect(this.audioContext.destination);
      this.sfxGain.connect(this.audioContext.destination);
      
      this.ambientGain.gain.value = 0.3;
      this.sfxGain.gain.value = 0.7;
      
      // Preload essential sounds
      await this.loadSounds();
    } catch (error) {
      console.warn('Sound system initialization failed:', error);
      this.isEnabled = false;
    }
  }

  private async loadSounds() {
    // Generate procedural sounds for the system
    const sounds = {
      'ui-click': this.generateUIClick(),
      'quest-complete': this.generateQuestComplete(),
      'level-up': this.generateLevelUp(),
      'skill-unlock': this.generateSkillUnlock(),
      'ambient-flow': this.generateAmbientFlow(),
    };

    for (const [name, buffer] of Object.entries(sounds)) {
      this.sounds.set(name, buffer);
    }
  }

  private generateUIClick(): AudioBuffer {
    if (!this.audioContext) return new AudioBuffer({ length: 1, sampleRate: 44100 });
    
    const length = this.audioContext.sampleRate * 0.1; // 0.1 seconds
    const buffer = this.audioContext.createBuffer(1, length, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < length; i++) {
      const t = i / this.audioContext.sampleRate;
      const frequency = 800 + Math.sin(t * 50) * 200;
      const envelope = Math.exp(-t * 30);
      data[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.1;
    }
    
    return buffer;
  }

  private generateQuestComplete(): AudioBuffer {
    if (!this.audioContext) return new AudioBuffer({ length: 1, sampleRate: 44100 });
    
    const length = this.audioContext.sampleRate * 0.5;
    const buffer = this.audioContext.createBuffer(1, length, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < length; i++) {
      const t = i / this.audioContext.sampleRate;
      const frequency = 440 + Math.sin(t * 10) * 100 + t * 200;
      const envelope = Math.exp(-t * 3);
      data[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.2;
    }
    
    return buffer;
  }

  private generateLevelUp(): AudioBuffer {
    if (!this.audioContext) return new AudioBuffer({ length: 1, sampleRate: 44100 });
    
    const length = this.audioContext.sampleRate * 2;
    const buffer = this.audioContext.createBuffer(1, length, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < length; i++) {
      const t = i / this.audioContext.sampleRate;
      const frequency = 220 + Math.pow(t, 0.5) * 440;
      const envelope = Math.exp(-t * 1.5);
      const harmonics = Math.sin(2 * Math.PI * frequency * t) + 
                       0.5 * Math.sin(2 * Math.PI * frequency * 2 * t) +
                       0.25 * Math.sin(2 * Math.PI * frequency * 3 * t);
      data[i] = harmonics * envelope * 0.15;
    }
    
    return buffer;
  }

  private generateSkillUnlock(): AudioBuffer {
    if (!this.audioContext) return new AudioBuffer({ length: 1, sampleRate: 44100 });
    
    const length = this.audioContext.sampleRate * 0.8;
    const buffer = this.audioContext.createBuffer(1, length, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < length; i++) {
      const t = i / this.audioContext.sampleRate;
      const frequency = 660 + Math.sin(t * 20) * 150;
      const envelope = Math.exp(-t * 4);
      data[i] = Math.sin(2 * Math.PI * frequency * t) * envelope * 0.12;
    }
    
    return buffer;
  }

  private generateAmbientFlow(): AudioBuffer {
    if (!this.audioContext) return new AudioBuffer({ length: 1, sampleRate: 44100 });
    
    const length = this.audioContext.sampleRate * 4; // 4 seconds loop
    const buffer = this.audioContext.createBuffer(1, length, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < length; i++) {
      const t = i / this.audioContext.sampleRate;
      const lowFreq = 40 + Math.sin(t * 0.5) * 10;
      const midFreq = 110 + Math.sin(t * 0.3) * 20;
      const wave = Math.sin(2 * Math.PI * lowFreq * t) * 0.3 + 
                   Math.sin(2 * Math.PI * midFreq * t) * 0.2;
      data[i] = wave * 0.05;
    }
    
    return buffer;
  }

  play(soundName: string, gain: number = 1) {
    if (!this.isEnabled || !this.audioContext || !this.sfxGain) return;

    const buffer = this.sounds.get(soundName);
    if (!buffer) return;

    const source = this.audioContext.createBufferSource();
    const gainNode = this.audioContext.createGain();
    
    source.buffer = buffer;
    gainNode.gain.value = gain;
    
    source.connect(gainNode);
    gainNode.connect(this.sfxGain);
    source.start();
  }

  startAmbient(soundName: string) {
    if (!this.isEnabled || !this.audioContext || !this.ambientGain) return;

    const buffer = this.sounds.get(soundName);
    if (!buffer) return;

    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(this.ambientGain);
    source.start();
    
    return source;
  }

  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }
}

export const soundSystem = new SoundSystem();
